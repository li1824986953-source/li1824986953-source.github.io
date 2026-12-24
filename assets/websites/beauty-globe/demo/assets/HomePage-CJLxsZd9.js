var T2=Object.defineProperty;var w2=(i,e,t)=>e in i?T2(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Te=(i,e,t)=>w2(i,typeof e!="symbol"?e+"":e,t);import{p as R2,r as Ja,b as C2,h as Yt,d as Dt,u as Tn,c as ei,w as wt,T as P2,a as le,e as $,t as ye,f as ve,g as kn,o as re,_ as Jt,n as vn,i as St,j as vo,k as yn,l as pi,m as ja,q as P1,s as ki,v as Vn,x as ii,y as L2,z as En,A as Ss,B as D2,F as rt,C as ft,D as it,E as I2,G as Bn,H as Ve,I as L1,J as U2,K as ti,L as bn,M as nn,N as mr,O as Hn,P as xo,Q as N2,R as Yr,S as Mo,U as F2,V as fs,W as yo,X as O2,Y as B2}from"./index-fgcVbwZP.js";import{c as D1,a as z2,P as I1,b as k2,l as Sn,w as So,o as H2,d as G2,e as V2}from"./ProductCard-CsNJ3gBh.js";import{S as Qa}from"./SectionHeader-BUVxvyli.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eo="169",W2=0,Eo=1,X2=2,U1=1,$2=2,Un=3,ni=0,Ht=1,Nn=2,jn=0,Hi=1,bo=2,Ao=3,To=4,N1=5,mi=100,q2=101,Y2=102,K2=103,Z2=104,to=200,rs=201,J2=202,j2=203,ss=204,gr=205,Q2=206,e0=207,t0=208,n0=209,i0=210,r0=211,s0=212,a0=213,o0=214,ca=0,ua=1,ha=2,Xi=3,da=4,fa=5,pa=6,ma=7,F1=0,l0=1,c0=2,Qn=0,u0=1,h0=2,d0=3,f0=4,p0=5,m0=6,O1=7,B1=300,$i=301,qi=302,ga=303,_a=304,ps=306,va=1e3,_i=1001,xa=1002,on=1003,g0=1004,br=1005,mn=1006,Es=1007,vi=1008,Gn=1009,z1=1010,k1=1011,_r=1012,no=1013,Mi=1014,Fn=1015,xr=1016,io=1017,ro=1018,Yi=1020,H1=35902,G1=1021,V1=1022,_n=1023,W1=1024,X1=1025,Gi=1026,Ki=1027,$1=1028,so=1029,q1=1030,ao=1031,oo=1033,Kr=33776,Zr=33777,Jr=33778,jr=33779,Ma=35840,ya=35841,Sa=35842,Ea=35843,ba=36196,Aa=37492,Ta=37496,wa=37808,Ra=37809,Ca=37810,Pa=37811,La=37812,Da=37813,Ia=37814,Ua=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,ka=37821,Qr=36492,Ha=36494,Ga=36495,Y1=36283,Va=36284,Wa=36285,Xa=36286,_0=3200,v0=3201,K1=0,x0=1,Jn="",pn="srgb",ri="srgb-linear",lo="display-p3",ms="display-p3-linear",as="linear",dt="srgb",os="rec709",ls="p3",Ei=7680,wo=519,M0=512,y0=513,S0=514,Z1=515,E0=516,b0=517,A0=518,T0=519,Ro=35044,Co=35048,Po="300 es",On=2e3,cs=2001;class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bs=Math.PI/180,$a=180/Math.PI;function Mr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function w0(i,e){return(i%e+e)%e}function As(i,e,t){return(1-t)*i+t*e}function ir(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,r,s,a,o,l,c){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],f=n[5],g=n[8],v=r[0],m=r[3],d=r[6],b=r[1],x=r[4],E=r[7],P=r[2],w=r[5],T=r[8];return s[0]=a*v+o*b+l*P,s[3]=a*m+o*x+l*w,s[6]=a*d+o*E+l*T,s[1]=c*v+u*b+h*P,s[4]=c*m+u*x+h*w,s[7]=c*d+u*E+h*T,s[2]=p*v+f*b+g*P,s[5]=p*m+f*x+g*w,s[8]=p*d+f*E+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*s,f=c*s-a*l,g=t*h+n*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=p*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ts.makeScale(e,t)),this}rotate(e){return this.premultiply(Ts.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ts.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ts=new Ye;function J1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){const i=us("canvas");return i.style.display="block",i}const Lo={};function es(i){i in Lo||(Lo[i]=!0,console.warn(i))}function C0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function P0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function L0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Do=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Io=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rr={[ri]:{transfer:as,primaries:os,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[pn]:{transfer:dt,primaries:os,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ms]:{transfer:as,primaries:ls,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Io),fromReference:i=>i.applyMatrix3(Do)},[lo]:{transfer:dt,primaries:ls,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Io),fromReference:i=>i.applyMatrix3(Do).convertLinearToSRGB()}},D0=new Set([ri,ms]),lt={enabled:!0,_workingColorSpace:ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!D0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=rr[e].toReference,r=rr[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return rr[i].primaries},getTransfer:function(i){return i===Jn?as:rr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(rr[e].luminanceCoefficients)}};function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class I0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bi===void 0&&(bi=us("canvas")),bi.width=e.width,bi.height=e.height;const n=bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let U0=0;class j1{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Rs(r[a].image)):s.push(Rs(r[a]))}else s=Rs(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Rs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?I0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let N0=0;class Kt extends Ji{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=_i,r=_i,s=mn,a=vi,o=_n,l=Gn,c=Kt.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Mr(),this.name="",this.source=new j1(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==B1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case va:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case va:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=B1;Kt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,r=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,E=(f+1)/2,P=(d+1)/2,w=(u+p)/4,T=(h+v)/4,L=(g+m)/4;return x>E&&x>P?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=w/n,s=T/n):E>P?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=w/r,s=L/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=T/s,r=L/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(p-u)/b,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F0 extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Kt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new j1(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends F0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Q1 extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const p=s[a+0],f=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==p||c!==f||u!==g){let m=1-o;const d=l*p+c*f+u*g+h*v,b=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const P=Math.sqrt(x),w=Math.atan2(P,d*b);m=Math.sin(m*w)/P,o=Math.sin(o*w)/P}const E=o*b;if(l=l*m+p*E,c=c*m+f*E,u=u*m+g*E,h=h*m+v*E,m===1-o){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*p,e[t+1]=l*g+u*p+c*h-o*f,e[t+2]=c*g+u*f+o*p-l*h,e[t+3]=u*g-o*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),p=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"YXZ":this._x=p*u*h+c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"ZXY":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h-p*f*g;break;case"ZYX":this._x=p*u*h-c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h+p*f*g;break;case"YZX":this._x=p*u*h+c*f*g,this._y=c*f*h+p*u*g,this._z=c*u*g-p*f*h,this._w=c*u*h-p*f*g;break;case"XZY":this._x=p*u*h-c*f*g,this._y=c*f*h-p*u*g,this._z=c*u*g+p*f*h,this._w=c*u*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+o+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cs.copy(this).projectOnVector(e),this.sub(Cs)}reflect(e){return this.sub(Cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cs=new U,Uo=new yr;class Sr{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(s,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),Tr.subVectors(this.max,sr),Ai.subVectors(e.a,sr),Ti.subVectors(e.b,sr),wi.subVectors(e.c,sr),Xn.subVectors(Ti,Ai),$n.subVectors(wi,Ti),ai.subVectors(Ai,wi);let t=[0,-Xn.z,Xn.y,0,-$n.z,$n.y,0,-ai.z,ai.y,Xn.z,0,-Xn.x,$n.z,0,-$n.x,ai.z,0,-ai.x,-Xn.y,Xn.x,0,-$n.y,$n.x,0,-ai.y,ai.x,0];return!Ps(t,Ai,Ti,wi,Tr)||(t=[1,0,0,0,1,0,0,0,1],!Ps(t,Ai,Ti,wi,Tr))?!1:(wr.crossVectors(Xn,$n),t=[wr.x,wr.y,wr.z],Ps(t,Ai,Ti,wi,Tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,Ar=new Sr,Ai=new U,Ti=new U,wi=new U,Xn=new U,$n=new U,ai=new U,sr=new U,Tr=new U,wr=new U,oi=new U;function Ps(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){oi.fromArray(i,s);const o=r.x*Math.abs(oi.x)+r.y*Math.abs(oi.y)+r.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const B0=new Sr,ar=new U,Ls=new U;class gs{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ar,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Ls)),this.expandByPoint(ar.copy(e.center).sub(Ls))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new U,Ds=new U,Rr=new U,qn=new U,Is=new U,Cr=new U,Us=new U;class e2{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ds.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Ds);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=qn.dot(this.direction),l=-qn.dot(Rr),c=qn.lengthSq(),u=Math.abs(1-a*a);let h,p,f,g;if(u>0)if(h=a*l-o,p=a*o-l,g=s*u,h>=0)if(p>=-g)if(p<=g){const v=1/u;h*=v,p*=v,f=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ds).addScaledVector(Rr,p),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),r=Pn.dot(Pn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,r,s){Is.subVectors(t,e),Cr.subVectors(n,e),Us.crossVectors(Is,Cr);let a=this.direction.dot(Us),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);const l=o*this.direction.dot(Cr.crossVectors(qn,Cr));if(l<0)return null;const c=o*this.direction.dot(Is.cross(qn));if(c<0||l+c>a)return null;const u=-o*qn.dot(Us);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,r,s,a,o,l,c,u,h,p,f,g,v,m){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,p,f,g,v,m)}set(e,t,n,r,s,a,o,l,c,u,h,p,f,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,f=l*h,g=c*u,v=c*h;t[0]=p+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,f=l*h,g=c*u,v=c*h;t[0]=p-v*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,f=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-p*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=p-v*h}else if(e.order==="XZY"){const p=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+v,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,k0)}lookAt(e,t,n){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Yn.crossVectors(n,en),Yn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Yn.crossVectors(n,en)),Yn.normalize(),Pr.crossVectors(en,Yn),r[0]=Yn.x,r[4]=Pr.x,r[8]=en.x,r[1]=Yn.y,r[5]=Pr.y,r[9]=en.y,r[2]=Yn.z,r[6]=Pr.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],f=n[13],g=n[2],v=n[6],m=n[10],d=n[14],b=n[3],x=n[7],E=n[11],P=n[15],w=r[0],T=r[4],L=r[8],J=r[12],_=r[1],y=r[5],z=r[9],I=r[13],G=r[2],B=r[6],F=r[10],Z=r[14],C=r[3],k=r[7],q=r[11],Q=r[15];return s[0]=a*w+o*_+l*G+c*C,s[4]=a*T+o*y+l*B+c*k,s[8]=a*L+o*z+l*F+c*q,s[12]=a*J+o*I+l*Z+c*Q,s[1]=u*w+h*_+p*G+f*C,s[5]=u*T+h*y+p*B+f*k,s[9]=u*L+h*z+p*F+f*q,s[13]=u*J+h*I+p*Z+f*Q,s[2]=g*w+v*_+m*G+d*C,s[6]=g*T+v*y+m*B+d*k,s[10]=g*L+v*z+m*F+d*q,s[14]=g*J+v*I+m*Z+d*Q,s[3]=b*w+x*_+E*G+P*C,s[7]=b*T+x*y+E*B+P*k,s[11]=b*L+x*z+E*F+P*q,s[15]=b*J+x*I+E*Z+P*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*o*p+n*c*p+r*o*f-n*l*f)+v*(+t*l*f-t*c*p+s*a*p-r*a*f+r*c*u-s*l*u)+m*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+d*(-r*o*u-t*l*h+t*o*p+r*a*h-n*a*p+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],g=e[12],v=e[13],m=e[14],d=e[15],b=h*m*c-v*p*c+v*l*f-o*m*f-h*l*d+o*p*d,x=g*p*c-u*m*c-g*l*f+a*m*f+u*l*d-a*p*d,E=u*v*c-g*h*c+g*o*f-a*v*f-u*o*d+a*h*d,P=g*h*l-u*v*l-g*o*p+a*v*p+u*o*m-a*h*m,w=t*b+n*x+r*E+s*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=b*T,e[1]=(v*p*s-h*m*s-v*r*f+n*m*f+h*r*d-n*p*d)*T,e[2]=(o*m*s-v*l*s+v*r*c-n*m*c-o*r*d+n*l*d)*T,e[3]=(h*l*s-o*p*s-h*r*c+n*p*c+o*r*f-n*l*f)*T,e[4]=x*T,e[5]=(u*m*s-g*p*s+g*r*f-t*m*f-u*r*d+t*p*d)*T,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*d-t*l*d)*T,e[7]=(a*p*s-u*l*s+u*r*c-t*p*c-a*r*f+t*l*f)*T,e[8]=E*T,e[9]=(g*h*s-u*v*s-g*n*f+t*v*f+u*n*d-t*h*d)*T,e[10]=(a*v*s-g*o*s+g*n*c-t*v*c-a*n*d+t*o*d)*T,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*T,e[12]=P*T,e[13]=(u*v*r-g*h*r+g*n*p-t*v*p-u*n*m+t*h*m)*T,e[14]=(g*o*r-a*v*r-g*n*l+t*v*l+a*n*m-t*o*m)*T,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*p+t*o*p)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,p=s*c,f=s*u,g=s*h,v=a*u,m=a*h,d=o*h,b=l*c,x=l*u,E=l*h,P=n.x,w=n.y,T=n.z;return r[0]=(1-(v+d))*P,r[1]=(f+E)*P,r[2]=(g-x)*P,r[3]=0,r[4]=(f-E)*w,r[5]=(1-(p+d))*w,r[6]=(m+b)*w,r[7]=0,r[8]=(g+x)*T,r[9]=(m-b)*T,r[10]=(1-(p+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ri.set(r[0],r[1],r[2]).length();const a=Ri.set(r[4],r[5],r[6]).length(),o=Ri.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],dn.copy(this);const c=1/s,u=1/a,h=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=u,dn.elements[5]*=u,dn.elements[6]*=u,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=On){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let f,g;if(o===On)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===cs)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=On){const l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(a-s),p=(t+e)*c,f=(n+r)*u;let g,v;if(o===On)g=(a+s)*h,v=-2*h;else if(o===cs)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new U,dn=new mt,z0=new U(0,0,0),k0=new U(1,1,1),Yn=new U,Pr=new U,en=new U,No=new mt,Fo=new yr;class An{constructor(e=0,t=0,n=0,r=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return No.makeRotationFromQuaternion(e),this.setFromRotationMatrix(No,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fo.setFromEuler(this),this.setFromQuaternion(Fo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class t2{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H0=0;const Oo=new U,Ci=new yr,Ln=new mt,Lr=new U,or=new U,G0=new U,V0=new yr,Bo=new U(1,0,0),zo=new U(0,1,0),ko=new U(0,0,1),Ho={type:"added"},W0={type:"removed"},Pi={type:"childadded",child:null},Ns={type:"childremoved",child:null};class Ot extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new U,t=new An,n=new yr,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ye}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new t2,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Bo,e)}rotateY(e){return this.rotateOnAxis(zo,e)}rotateZ(e){return this.rotateOnAxis(ko,e)}translateOnAxis(e,t){return Oo.copy(e).applyQuaternion(this.quaternion),this.position.add(Oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bo,e)}translateY(e){return this.translateOnAxis(zo,e)}translateZ(e){return this.translateOnAxis(ko,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(or,Lr,this.up):Ln.lookAt(Lr,or,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ho),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ho),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ot.DEFAULT_UP=new U(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new U,Dn=new U,Fs=new U,In=new U,Li=new U,Di=new U,Go=new U,Os=new U,Bs=new U,zs=new U,ks=new _t,Hs=new _t,Gs=new _t;class gn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fn.subVectors(e,t),r.cross(fn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){fn.subVectors(r,t),Dn.subVectors(n,t),Fs.subVectors(e,t);const a=fn.dot(fn),o=fn.dot(Dn),l=fn.dot(Fs),c=Dn.dot(Dn),u=Dn.dot(Fs),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,f=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ks.setScalar(0),Hs.setScalar(0),Gs.setScalar(0),ks.fromBufferAttribute(e,t),Hs.fromBufferAttribute(e,n),Gs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ks,s.x),a.addScaledVector(Hs,s.y),a.addScaledVector(Gs,s.z),a}static isFrontFacing(e,t,n,r){return fn.subVectors(n,t),Dn.subVectors(e,t),fn.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Li.subVectors(r,n),Di.subVectors(s,n),Os.subVectors(e,n);const l=Li.dot(Os),c=Di.dot(Os);if(l<=0&&c<=0)return t.copy(n);Bs.subVectors(e,r);const u=Li.dot(Bs),h=Di.dot(Bs);if(u>=0&&h<=u)return t.copy(r);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Li,a);zs.subVectors(e,s);const f=Li.dot(zs),g=Di.dot(zs);if(g>=0&&f<=g)return t.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Di,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Go.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(Go,o);const d=1/(m+v+p);return a=v*d,o=p*d,t.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const n2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Vs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=w0(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Vs(a,s,e+1/3),this.g=Vs(a,s,e),this.b=Vs(a,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){const n=n2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return lt.fromWorkingColorSpace(kt.copy(this),e),Math.round(Ft(kt.r*255,0,255))*65536+Math.round(Ft(kt.g*255,0,255))*256+Math.round(Ft(kt.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(kt.copy(this),t);const n=kt.r,r=kt.g,s=kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=pn){lt.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,r=kt.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Dr);const n=As(Kn.h,Dr.h,t),r=As(Kn.s,Dr.s,t),s=As(Kn.l,Dr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ce;Ce.NAMES=n2;let X0=0;class ji extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Hi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ss,this.blendDst=gr,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ss&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hs extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=F1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new U,Ir=new Be;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}}class i2 extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class r2 extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let $0=0;const sn=new mt,Ws=new Ot,Ii=new U,tn=new Sr,lr=new Sr,Lt=new U;class Gt extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J1(e)?r2:i2)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Ws.lookAt(e),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(tn.min,lr.min),tn.expandByPoint(Lt),Lt.addVectors(tn.max,lr.max),tn.expandByPoint(Lt)):(tn.expandByPoint(lr.min),tn.expandByPoint(lr.max))}tn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Lt.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(e,c),Lt.add(Ii)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;const c=new U,u=new U,h=new U,p=new Be,f=new Be,g=new Be,v=new U,m=new U;function d(L,J,_){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,J),h.fromBufferAttribute(n,_),p.fromBufferAttribute(s,L),f.fromBufferAttribute(s,J),g.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(p),g.sub(p);const y=1/(f.x*g.y-g.x*f.y);isFinite(y)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(y),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(y),o[L].add(v),o[J].add(v),o[_].add(v),l[L].add(m),l[J].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let L=0,J=b.length;L<J;++L){const _=b[L],y=_.start,z=_.count;for(let I=y,G=y+z;I<G;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const x=new U,E=new U,P=new U,w=new U;function T(L){P.fromBufferAttribute(r,L),w.copy(P);const J=o[L];x.copy(J),x.sub(P.multiplyScalar(P.dot(J))).normalize(),E.crossVectors(w,J);const y=E.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,y)}for(let L=0,J=b.length;L<J;++L){const _=b[L],y=_.start,z=_.count;for(let I=y,G=y+z;I<G;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let d=0;d<u;d++)p[g++]=c[f++]}return new Zt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],f=e(p,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vo=new mt,li=new e2,Ur=new gs,Wo=new U,Nr=new U,Fr=new U,Or=new U,Xs=new U,Br=new U,Xo=new U,zr=new U;class Et extends Ot{constructor(e=new Gt,t=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Br.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Xs.fromBufferAttribute(h,e),a?Br.addScaledVector(Xs,u):Br.addScaledVector(Xs.sub(t),u))}t.add(Br)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(Ur.containsPoint(li.origin)===!1&&(li.intersectSphere(Ur,Wo)===null||li.origin.distanceToSquared(Wo)>(e.far-e.near)**2))&&(Vo.copy(s).invert(),li.copy(e.ray).applyMatrix4(Vo),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,P=x;E<P;E+=3){const w=o.getX(E),T=o.getX(E+1),L=o.getX(E+2);r=kr(this,d,e,n,c,u,h,w,T,L),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const b=o.getX(m),x=o.getX(m+1),E=o.getX(m+2);r=kr(this,a,e,n,c,u,h,b,x,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const m=p[g],d=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=b,P=x;E<P;E+=3){const w=E,T=E+1,L=E+2;r=kr(this,d,e,n,c,u,h,w,T,L),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,d=v;m<d;m+=3){const b=m,x=m+1,E=m+2;r=kr(this,a,e,n,c,u,h,b,x,E),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function q0(i,e,t,n,r,s,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ni,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:i}}function kr(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Nr),i.getVertexPosition(l,Fr),i.getVertexPosition(c,Or);const u=q0(i,e,t,n,Nr,Fr,Or,Xo);if(u){const h=new U;gn.getBarycoord(Xo,Nr,Fr,Or,h),r&&(u.uv=gn.getInterpolatedAttribute(r,o,l,c,h,new Be)),s&&(u.uv1=gn.getInterpolatedAttribute(s,o,l,c,h,new Be)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new U,materialIndex:0};gn.getNormal(Nr,Fr,Or,p.normal),u.face=p,u.barycoord=h}return u}class Er extends Gt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function g(v,m,d,b,x,E,P,w,T,L,J){const _=E/T,y=P/L,z=E/2,I=P/2,G=w/2,B=T+1,F=L+1;let Z=0,C=0;const k=new U;for(let q=0;q<F;q++){const Q=q*y-I;for(let j=0;j<B;j++){const oe=j*_-z;k[v]=oe*b,k[m]=Q*x,k[d]=G,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[d]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(j/T),h.push(1-q/L),Z+=1}}for(let q=0;q<L;q++)for(let Q=0;Q<T;Q++){const j=p+Q+B*q,oe=p+Q+B*(q+1),W=p+(Q+1)+B*(q+1),Y=p+(Q+1)+B*q;l.push(j,oe,Y),l.push(oe,W,Y),C+=6}o.addGroup(f,C,J),f+=C,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const r in n)e[r]=n[r]}return e}function Y0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function s2(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const K0={clone:Zi,merge:Wt};var Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class a2 extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new U,$o=new Be,qo=new Be;class an extends a2{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,$o,qo),t.subVectors(qo,$o)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ni=1;class j0 extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(Ui,Ni,e,t);r.layers=this.layers,this.add(r);const s=new an(Ui,Ni,e,t);s.layers=this.layers,this.add(s);const a=new an(Ui,Ni,e,t);a.layers=this.layers,this.add(a);const o=new an(Ui,Ni,e,t);o.layers=this.layers,this.add(o);const l=new an(Ui,Ni,e,t);l.layers=this.layers,this.add(l);const c=new an(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class o2 extends Kt{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Q0 extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new o2(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Er(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:jn});s.uniforms.tEquirect.value=t;const a=new Et(r,s),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=mn),new j0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const $s=new U,el=new U,tl=new Ye;class di{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=$s.subVectors(n,t).cross(el.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta($s),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tl.getNormalMatrix(e),r=this.coplanarPoint($s).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new gs,Hr=new U;class co{constructor(e=new di,t=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],p=r[7],f=r[8],g=r[9],v=r[10],m=r[11],d=r[12],b=r[13],x=r[14],E=r[15];if(n[0].setComponents(l-s,p-c,m-f,E-d).normalize(),n[1].setComponents(l+s,p+c,m+f,E+d).normalize(),n[2].setComponents(l+a,p+u,m+g,E+b).normalize(),n[3].setComponents(l-a,p-u,m-g,E-b).normalize(),n[4].setComponents(l-o,p-h,m-v,E-x).normalize(),t===On)n[5].setComponents(l+o,p+h,m+v,E+x).normalize();else if(t===cs)n[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Hr.x=r.normal.x>0?e.max.x:e.min.x,Hr.y=r.normal.y>0?e.max.y:e.min.y,Hr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function l2(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function nl(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Qi extends Gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,p=t/l,f=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const b=d*p-a;for(let x=0;x<c;x++){const E=x*h-s;g.push(E,-b,0),v.push(0,0,1),m.push(x/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){const x=b+c*d,E=b+c*(d+1),P=b+1+c*(d+1),w=b+1+c*d;f.push(x,E,w),f.push(E,P,w)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.width,e.height,e.widthSegments,e.heightSegments)}}var il=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rl=`#ifdef USE_ALPHAHASH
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
#endif`,sl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,al=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ol=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ll=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cl=`#ifdef USE_AOMAP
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
#endif`,ul=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hl=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,dl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ml=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gl=`#ifdef USE_IRIDESCENCE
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
#endif`,_l=`#ifdef USE_BUMPMAP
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
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ml=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,El=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Al=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tl=`#define PI 3.141592653589793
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
} // validated`,wl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rl=`vec3 transformedNormal = objectNormal;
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
#endif`,Cl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ll=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Il="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ul=`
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
}`,Nl=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Fl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ol=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zl=`#ifdef USE_ENVMAP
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
#endif`,kl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wl=`#ifdef USE_GRADIENTMAP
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
}`,Xl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$l=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yl=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Kl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Zl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ec=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,tc=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,nc=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,ic=`#if defined( RE_IndirectDiffuse )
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
#endif`,rc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ac=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dc=`#if defined( USE_POINTS_UV )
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
#endif`,fc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_c=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ac=`#ifdef USE_NORMALMAP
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
#endif`,Tc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,Dc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ic=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vc=`#ifdef USE_SKINNING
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
#endif`,Wc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xc=`#ifdef USE_SKINNING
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
#endif`,$c=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kc=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zc=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jc=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iu=`uniform sampler2D t2D;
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
}`,ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,su=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ou=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lu=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,cu=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uu=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,hu=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mu=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gu=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,_u=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,vu=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,xu=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Mu=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,yu=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Su=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Eu=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bu=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Au=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Tu=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,wu=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Ru=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,Cu=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Pu=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,Lu=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Du=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Iu=`uniform vec3 color;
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
}`,Uu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,Nu=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,$e={alphahash_fragment:il,alphahash_pars_fragment:rl,alphamap_fragment:sl,alphamap_pars_fragment:al,alphatest_fragment:ol,alphatest_pars_fragment:ll,aomap_fragment:cl,aomap_pars_fragment:ul,batching_pars_vertex:hl,batching_vertex:dl,begin_vertex:fl,beginnormal_vertex:pl,bsdfs:ml,iridescence_fragment:gl,bumpmap_pars_fragment:_l,clipping_planes_fragment:vl,clipping_planes_pars_fragment:xl,clipping_planes_pars_vertex:Ml,clipping_planes_vertex:yl,color_fragment:Sl,color_pars_fragment:El,color_pars_vertex:bl,color_vertex:Al,common:Tl,cube_uv_reflection_fragment:wl,defaultnormal_vertex:Rl,displacementmap_pars_vertex:Cl,displacementmap_vertex:Pl,emissivemap_fragment:Ll,emissivemap_pars_fragment:Dl,colorspace_fragment:Il,colorspace_pars_fragment:Ul,envmap_fragment:Nl,envmap_common_pars_fragment:Fl,envmap_pars_fragment:Ol,envmap_pars_vertex:Bl,envmap_physical_pars_fragment:Kl,envmap_vertex:zl,fog_vertex:kl,fog_pars_vertex:Hl,fog_fragment:Gl,fog_pars_fragment:Vl,gradientmap_pars_fragment:Wl,lightmap_pars_fragment:Xl,lights_lambert_fragment:$l,lights_lambert_pars_fragment:ql,lights_pars_begin:Yl,lights_toon_fragment:Zl,lights_toon_pars_fragment:Jl,lights_phong_fragment:jl,lights_phong_pars_fragment:Ql,lights_physical_fragment:ec,lights_physical_pars_fragment:tc,lights_fragment_begin:nc,lights_fragment_maps:ic,lights_fragment_end:rc,logdepthbuf_fragment:sc,logdepthbuf_pars_fragment:ac,logdepthbuf_pars_vertex:oc,logdepthbuf_vertex:lc,map_fragment:cc,map_pars_fragment:uc,map_particle_fragment:hc,map_particle_pars_fragment:dc,metalnessmap_fragment:fc,metalnessmap_pars_fragment:pc,morphinstance_vertex:mc,morphcolor_vertex:gc,morphnormal_vertex:_c,morphtarget_pars_vertex:vc,morphtarget_vertex:xc,normal_fragment_begin:Mc,normal_fragment_maps:yc,normal_pars_fragment:Sc,normal_pars_vertex:Ec,normal_vertex:bc,normalmap_pars_fragment:Ac,clearcoat_normal_fragment_begin:Tc,clearcoat_normal_fragment_maps:wc,clearcoat_pars_fragment:Rc,iridescence_pars_fragment:Cc,opaque_fragment:Pc,packing:Lc,premultiplied_alpha_fragment:Dc,project_vertex:Ic,dithering_fragment:Uc,dithering_pars_fragment:Nc,roughnessmap_fragment:Fc,roughnessmap_pars_fragment:Oc,shadowmap_pars_fragment:Bc,shadowmap_pars_vertex:zc,shadowmap_vertex:kc,shadowmask_pars_fragment:Hc,skinbase_vertex:Gc,skinning_pars_vertex:Vc,skinning_vertex:Wc,skinnormal_vertex:Xc,specularmap_fragment:$c,specularmap_pars_fragment:qc,tonemapping_fragment:Yc,tonemapping_pars_fragment:Kc,transmission_fragment:Zc,transmission_pars_fragment:Jc,uv_pars_fragment:jc,uv_pars_vertex:Qc,uv_vertex:eu,worldpos_vertex:tu,background_vert:nu,background_frag:iu,backgroundCube_vert:ru,backgroundCube_frag:su,cube_vert:au,cube_frag:ou,depth_vert:lu,depth_frag:cu,distanceRGBA_vert:uu,distanceRGBA_frag:hu,equirect_vert:du,equirect_frag:fu,linedashed_vert:pu,linedashed_frag:mu,meshbasic_vert:gu,meshbasic_frag:_u,meshlambert_vert:vu,meshlambert_frag:xu,meshmatcap_vert:Mu,meshmatcap_frag:yu,meshnormal_vert:Su,meshnormal_frag:Eu,meshphong_vert:bu,meshphong_frag:Au,meshphysical_vert:Tu,meshphysical_frag:wu,meshtoon_vert:Ru,meshtoon_frag:Cu,points_vert:Pu,points_frag:Lu,shadow_vert:Du,shadow_frag:Iu,sprite_vert:Uu,sprite_frag:Nu},de={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Mn={basic:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ce(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Wt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Wt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ce(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Wt([de.points,de.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Wt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Wt([de.common,de.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Wt([de.sprite,de.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Wt([de.common,de.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Wt([de.lights,de.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Mn.physical={uniforms:Wt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Gr={r:0,b:0,g:0},ui=new An,Fu=new mt;function Ou(i,e,t,n,r,s,a){const o=new Ce(0);let l=s===!0?0:1,c,u,h=null,p=0,f=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1;const E=g(b);E===null?d(o,l):E&&E.isColor&&(d(E,1),x=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===ps)?(u===void 0&&(u=new Et(new Er(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Zi(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ui.copy(x.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fu.makeRotationFromEuler(ui)),u.material.toneMapped=lt.getTransfer(E.colorSpace)!==dt,(h!==E||p!==E.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,p=E.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Et(new Qi(2,2),new Bt({name:"BackgroundMaterial",uniforms:Zi(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,x){b.getRGB(Gr,s2(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(o,l)},render:v,addToRenderList:m}}function Bu(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(_,y,z,I,G){let B=!1;const F=h(I,z,y);s!==F&&(s=F,c(s.object)),B=f(_,I,z,G),B&&g(_,I,z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,E(_,y,z,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,y,z){const I=z.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let B=G[y.id];B===void 0&&(B={},G[y.id]=B);let F=B[I];return F===void 0&&(F=p(l()),B[I]=F),F}function p(_){const y=[],z=[],I=[];for(let G=0;G<t;G++)y[G]=0,z[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:z,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,y,z,I){const G=s.attributes,B=y.attributes;let F=0;const Z=z.getAttributes();for(const C in Z)if(Z[C].location>=0){const q=G[C];let Q=B[C];if(Q===void 0&&(C==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),C==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;F++}return s.attributesNum!==F||s.index!==I}function g(_,y,z,I){const G={},B=y.attributes;let F=0;const Z=z.getAttributes();for(const C in Z)if(Z[C].location>=0){let q=B[C];q===void 0&&(C==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),C==="instanceColor"&&_.instanceColor&&(q=_.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),G[C]=Q,F++}s.attributes=G,s.attributesNum=F,s.index=I}function v(){const _=s.newAttributes;for(let y=0,z=_.length;y<z;y++)_[y]=0}function m(_){d(_,0)}function d(_,y){const z=s.newAttributes,I=s.enabledAttributes,G=s.attributeDivisors;z[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),G[_]!==y&&(i.vertexAttribDivisor(_,y),G[_]=y)}function b(){const _=s.newAttributes,y=s.enabledAttributes;for(let z=0,I=y.length;z<I;z++)y[z]!==_[z]&&(i.disableVertexAttribArray(z),y[z]=0)}function x(_,y,z,I,G,B,F){F===!0?i.vertexAttribIPointer(_,y,z,G,B):i.vertexAttribPointer(_,y,z,I,G,B)}function E(_,y,z,I){v();const G=I.attributes,B=z.getAttributes(),F=y.defaultAttributeValues;for(const Z in B){const C=B[Z];if(C.location>=0){let k=G[Z];if(k===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){const q=k.normalized,Q=k.itemSize,j=e.get(k);if(j===void 0)continue;const oe=j.buffer,W=j.type,Y=j.bytesPerElement,he=W===i.INT||W===i.UNSIGNED_INT||k.gpuType===no;if(k.isInterleavedBufferAttribute){const ue=k.data,De=ue.stride,Pe=k.offset;if(ue.isInstancedInterleavedBuffer){for(let Ne=0;Ne<C.locationSize;Ne++)d(C.location+Ne,ue.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ne=0;Ne<C.locationSize;Ne++)m(C.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ne=0;Ne<C.locationSize;Ne++)x(C.location+Ne,Q/C.locationSize,W,q,De*Y,(Pe+Q/C.locationSize*Ne)*Y,he)}else{if(k.isInstancedBufferAttribute){for(let ue=0;ue<C.locationSize;ue++)d(C.location+ue,k.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ue=0;ue<C.locationSize;ue++)m(C.location+ue);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ue=0;ue<C.locationSize;ue++)x(C.location+ue,Q/C.locationSize,W,q,Q*Y,Q/C.locationSize*ue*Y,he)}}else if(F!==void 0){const q=F[Z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(C.location,q);break;case 3:i.vertexAttrib3fv(C.location,q);break;case 4:i.vertexAttrib4fv(C.location,q);break;default:i.vertexAttrib1fv(C.location,q)}}}}b()}function P(){L();for(const _ in n){const y=n[_];for(const z in y){const I=y[z];for(const G in I)u(I[G].object),delete I[G];delete y[z]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const y=n[_.id];for(const z in y){const I=y[z];for(const G in I)u(I[G].object),delete I[G];delete y[z]}delete n[_.id]}function T(_){for(const y in n){const z=n[y];if(z[_.id]===void 0)continue;const I=z[_.id];for(const G in I)u(I[G].object),delete I[G];delete z[_.id]}}function L(){J(),a=!0,s!==r&&(s=r,c(s.object))}function J(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:J,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function zu(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,p){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v];for(let v=0;v<p.length;v++)t.update(g,n,p[v])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ku(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==_n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Gn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){const T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:E,vertexTextures:P,maxSamples:w}}function Hu(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new di,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||n!==0||r;return r=p,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const b=s?0:n,x=b*4;let E=d.clippingState||null;l.value=E,E=u(g,p,x,f);for(let P=0;P!==x;++P)E[P]=t[P];d.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=f+v*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,E=f;x!==v;++x,E+=4)a.copy(h[x]).applyMatrix4(b,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Gu(i){let e=new WeakMap;function t(a,o){return o===ga?a.mapping=$i:o===_a&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ga||o===_a)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Q0(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class c2 extends a2{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const zi=4,Yo=[.125,.215,.35,.446,.526,.582],gi=20,qs=new c2,Ko=new Ce;let Ys=null,Ks=0,Zs=0,Js=!1;const fi=(1+Math.sqrt(5))/2,Fi=1/fi,Zo=[new U(-fi,Fi,0),new U(fi,Fi,0),new U(-Fi,0,fi),new U(Fi,0,fi),new U(0,fi,-Fi),new U(0,fi,Fi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class qa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ys=this._renderer.getRenderTarget(),Ks=this._renderer.getActiveCubeFace(),Zs=this._renderer.getActiveMipmapLevel(),Js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ys,Ks,Zs),this._renderer.xr.enabled=Js,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ys=this._renderer.getRenderTarget(),Ks=this._renderer.getActiveCubeFace(),Zs=this._renderer.getActiveMipmapLevel(),Js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:xr,format:_n,colorSpace:ri,depthBuffer:!1},r=Jo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jo(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vu(s)),this._blurMaterial=Wu(s,e,t)}return r}_compileMaterial(e){const t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,qs)}_sceneToCubeUV(e,t,n,r){const o=new an(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Ko),u.toneMapping=Qn,u.autoClear=!1;const f=new hs({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Et(new Er,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Ko),v=!0);for(let d=0;d<6;d++){const b=d%3;b===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):b===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const x=this._cubeSize;Vr(r,b*x,d>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===$i||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jo());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Vr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Zo[(r-s-1)%Zo.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Et(this._lodPlanes[r],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const d=[];let b=0;for(let T=0;T<gi;++T){const L=T/v,J=Math.exp(-L*L/2);d.push(J),T===0?b+=J:T<m&&(b+=2*J)}for(let T=0;T<d.length;T++)d[T]=d[T]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=g,p.mipInt.value=x-n;const E=this._sizeLods[r],P=3*E*(r>x-zi?r-x+zi:0),w=4*(this._cubeSize-E);Vr(t,P,w,3*E,2*E),l.setRenderTarget(t),l.render(h,qs)}}function Vu(i){const e=[],t=[],n=[];let r=i;const s=i-zi+1+Yo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-zi?l=Yo[a-i+zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,d=1,b=new Float32Array(v*g*f),x=new Float32Array(m*g*f),E=new Float32Array(d*g*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,L=w>2?0:-1,J=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];b.set(J,v*g*w),x.set(p,m*g*w);const _=[w,w,w,w,w,w];E.set(_,d*g*w)}const P=new Gt;P.setAttribute("position",new Zt(b,v)),P.setAttribute("uv",new Zt(x,m)),P.setAttribute("faceIndex",new Zt(E,d)),e.push(P),r>zi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jo(i,e,t){const n=new yi(i,e,t);return n.texture.mapping=ps,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Wu(i,e,t){const n=new Float32Array(gi),r=new U(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function jo(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uo(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Qo(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function uo(){return`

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
	`}function Xu(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ga||l===_a,u=l===$i||l===qi;if(c||u){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new qa(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new qa(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $u(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function qu(i,e,t,n){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}p.removeEventListener("dispose",a),delete r[p.id];const f=s.get(p);f&&(e.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const g in p)e.update(p[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(h){const p=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let x=0,E=b.length;x<E;x+=3){const P=b[x+0],w=b[x+1],T=b[x+2];p.push(P,w,w,T,T,P)}}else if(g!==void 0){const b=g.array;v=g.version;for(let x=0,E=b.length/3-1;x<E;x+=3){const P=x+0,w=x+1,T=x+2;p.push(P,w,w,T,T,P)}}else return;const m=new(J1(p)?r2:i2)(p,1);m.version=v;const d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){const p=s.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Yu(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,s,p*a),t.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,p*a,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];t.update(m,n,1)}function h(p,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,v,0,g);let d=0;for(let b=0;b<g;b++)d+=f[b];for(let b=0;b<v.length;b++)t.update(d,n,v[b])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ku(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Zu(i,e,t){const n=new WeakMap,r=new _t;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let J=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",J)};p!==void 0&&p.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let E=o.attributes.position.count*x,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const w=new Float32Array(E*P*4*h),T=new Q1(w,E,P,h);T.type=Fn,T.needsUpdate=!0;const L=x*4;for(let _=0;_<h;_++){const y=m[_],z=d[_],I=b[_],G=E*P*4*_;for(let B=0;B<y.count;B++){const F=B*L;f===!0&&(r.fromBufferAttribute(y,B),w[G+F+0]=r.x,w[G+F+1]=r.y,w[G+F+2]=r.z,w[G+F+3]=0),g===!0&&(r.fromBufferAttribute(z,B),w[G+F+4]=r.x,w[G+F+5]=r.y,w[G+F+6]=r.z,w[G+F+7]=0),v===!0&&(r.fromBufferAttribute(I,B),w[G+F+8]=r.x,w[G+F+9]=r.y,w[G+F+10]=r.z,w[G+F+11]=I.itemSize===4?r.w:1)}}p={count:h,texture:T,size:new Be(E,P)},n.set(o,p),o.addEventListener("dispose",J)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Ju(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class u2 extends Kt{constructor(e,t,n,r,s,a,o,l,c,u=Gi){if(u!==Gi&&u!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Gi&&(n=Mi),n===void 0&&u===Ki&&(n=Yi),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const h2=new Kt,e1=new u2(1,1),d2=new Q1,f2=new O0,p2=new o2,t1=[],n1=[],i1=new Float32Array(16),r1=new Float32Array(9),s1=new Float32Array(4);function er(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=t1[r];if(s===void 0&&(s=new Float32Array(r),t1[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _s(i,e){let t=n1[e];t===void 0&&(t=new Int32Array(e),n1[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ju(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qu(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function eh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function th(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function nh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;s1.set(n),i.uniformMatrix2fv(this.addr,!1,s1),Ct(t,n)}}function ih(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;r1.set(n),i.uniformMatrix3fv(this.addr,!1,r1),Ct(t,n)}}function rh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;i1.set(n),i.uniformMatrix4fv(this.addr,!1,i1),Ct(t,n)}}function sh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ah(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function oh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function lh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function ch(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function hh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function dh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function fh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(e1.compareFunction=Z1,s=e1):s=h2,t.setTexture2D(e||s,r)}function ph(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||f2,r)}function mh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||p2,r)}function gh(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||d2,r)}function _h(i){switch(i){case 5126:return ju;case 35664:return Qu;case 35665:return eh;case 35666:return th;case 35674:return nh;case 35675:return ih;case 35676:return rh;case 5124:case 35670:return sh;case 35667:case 35671:return ah;case 35668:case 35672:return oh;case 35669:case 35673:return lh;case 5125:return ch;case 36294:return uh;case 36295:return hh;case 36296:return dh;case 35678:case 36198:case 36298:case 36306:case 35682:return fh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return gh}}function vh(i,e){i.uniform1fv(this.addr,e)}function xh(i,e){const t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function Mh(i,e){const t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function yh(i,e){const t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Sh(i,e){const t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Eh(i,e){const t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bh(i,e){const t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ah(i,e){i.uniform1iv(this.addr,e)}function Th(i,e){i.uniform2iv(this.addr,e)}function wh(i,e){i.uniform3iv(this.addr,e)}function Rh(i,e){i.uniform4iv(this.addr,e)}function Ch(i,e){i.uniform1uiv(this.addr,e)}function Ph(i,e){i.uniform2uiv(this.addr,e)}function Lh(i,e){i.uniform3uiv(this.addr,e)}function Dh(i,e){i.uniform4uiv(this.addr,e)}function Ih(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||h2,s[a])}function Uh(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||f2,s[a])}function Nh(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||p2,s[a])}function Fh(i,e,t){const n=this.cache,r=e.length,s=_s(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||d2,s[a])}function Oh(i){switch(i){case 5126:return vh;case 35664:return xh;case 35665:return Mh;case 35666:return yh;case 35674:return Sh;case 35675:return Eh;case 35676:return bh;case 5124:case 35670:return Ah;case 35667:case 35671:return Th;case 35668:case 35672:return wh;case 35669:case 35673:return Rh;case 5125:return Ch;case 36294:return Ph;case 36295:return Lh;case 36296:return Dh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ih;case 35679:case 36299:case 36307:return Uh;case 35680:case 36300:case 36308:case 36293:return Nh;case 36289:case 36303:case 36311:case 36292:return Fh}}class Bh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_h(t.type)}}class zh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Oh(t.type)}}class kh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const js=/(\w+)(\])?(\[|\.)?/g;function a1(i,e){i.seq.push(e),i.map[e.id]=e}function Hh(i,e,t){const n=i.name,r=n.length;for(js.lastIndex=0;;){const s=js.exec(n),a=js.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){a1(t,c===void 0?new Bh(o,i,e):new zh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new kh(o),a1(t,h)),t=h}}}class ts{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Hh(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function o1(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Gh=37297;let Vh=0;function Wh(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Xh(i){const e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(i);let n;switch(e===t?n="":e===ls&&t===os?n="LinearDisplayP3ToLinearSRGB":e===os&&t===ls&&(n="LinearSRGBToLinearDisplayP3"),i){case ri:case ms:return[n,"LinearTransferOETF"];case pn:case lo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function l1(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Wh(i.getShaderSource(e),a)}else return r}function $h(i,e){const t=Xh(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qh(i,e){let t;switch(e){case u0:t="Linear";break;case h0:t="Reinhard";break;case d0:t="Cineon";break;case f0:t="ACESFilmic";break;case m0:t="AgX";break;case O1:t="Neutral";break;case p0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new U;function Yh(){lt.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kh(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Zh(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jh(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function cr(i){return i!==""}function c1(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function u1(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jh=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(i){return i.replace(jh,e5)}const Qh=new Map;function e5(i,e){let t=$e[e];if(t===void 0){const n=Qh.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ya(t)}const t5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h1(i){return i.replace(t5,n5)}function n5(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function d1(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===U1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function r5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case qi:e="ENVMAP_TYPE_CUBE";break;case ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s5(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function a5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case F1:e="ENVMAP_BLENDING_MULTIPLY";break;case l0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function o5(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function l5(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i5(t),c=r5(t),u=s5(t),h=a5(t),p=o5(t),f=Kh(t),g=Zh(s),v=r.createProgram();let m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(cr).join(`
`),d.length>0&&(d+=`
`)):(m=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),d=[d1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Qn?qh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,$h("linearToOutputTexel",t.outputColorSpace),Yh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cr).join(`
`)),a=Ya(a),a=c1(a,t),a=u1(a,t),o=Ya(o),o=c1(o,t),o=u1(o,t),a=h1(a),o=h1(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=b+m+a,E=b+d+o,P=o1(r,r.VERTEX_SHADER,x),w=o1(r,r.FRAGMENT_SHADER,E);r.attachShader(v,P),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(y){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(v).trim(),I=r.getShaderInfoLog(P).trim(),G=r.getShaderInfoLog(w).trim();let B=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,P,w);else{const Z=l1(r,P,"vertex"),C=l1(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+z+`
`+Z+`
`+C)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(I===""||G==="")&&(F=!1);F&&(y.diagnostics={runnable:B,programLog:z,vertexShader:{log:I,prefix:m},fragmentShader:{log:G,prefix:d}})}r.deleteShader(P),r.deleteShader(w),L=new ts(r,v),J=Jh(r,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let J;this.getAttributes=function(){return J===void 0&&T(this),J};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Gh)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vh++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}let c5=0;class u5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new h5(e),t.set(e,n)),n}}class h5{constructor(e){this.id=c5++,this.code=e,this.usedTimes=0}}function d5(i,e,t,n,r,s,a){const o=new t2,l=new u5,c=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.reverseDepthBuffer,f=r.vertexTextures;let g=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function d(_,y,z,I,G){const B=I.fog,F=G.geometry,Z=_.isMeshStandardMaterial?I.environment:null,C=(_.isMeshStandardMaterial?t:e).get(_.envMap||Z),k=C&&C.mapping===ps?C.image.height:null,q=v[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=Q!==void 0?Q.length:0;let oe=0;F.morphAttributes.position!==void 0&&(oe=1),F.morphAttributes.normal!==void 0&&(oe=2),F.morphAttributes.color!==void 0&&(oe=3);let W,Y,he,ue;if(q){const It=Mn[q];W=It.vertexShader,Y=It.fragmentShader}else W=_.vertexShader,Y=_.fragmentShader,l.update(_),he=l.getVertexShaderID(_),ue=l.getFragmentShaderID(_);const De=i.getRenderTarget(),Pe=G.isInstancedMesh===!0,Ne=G.isBatchedMesh===!0,Xe=!!_.map,Ke=!!_.matcap,R=!!C,Pt=!!_.aoMap,je=!!_.lightMap,qe=!!_.bumpMap,Le=!!_.normalMap,et=!!_.displacementMap,Ue=!!_.emissiveMap,A=!!_.metalnessMap,M=!!_.roughnessMap,H=_.anisotropy>0,te=_.clearcoat>0,ie=_.dispersion>0,ee=_.iridescence>0,we=_.sheen>0,ce=_.transmission>0,me=H&&!!_.anisotropyMap,Ze=te&&!!_.clearcoatMap,se=te&&!!_.clearcoatNormalMap,Me=te&&!!_.clearcoatRoughnessMap,Fe=ee&&!!_.iridescenceMap,He=ee&&!!_.iridescenceThicknessMap,xe=we&&!!_.sheenColorMap,Je=we&&!!_.sheenRoughnessMap,ze=!!_.specularMap,We=!!_.specularColorMap,D=!!_.specularIntensityMap,ge=ce&&!!_.transmissionMap,K=ce&&!!_.thicknessMap,ne=!!_.gradientMap,fe=!!_.alphaMap,_e=_.alphaTest>0,Qe=!!_.alphaHash,vt=!!_.extensions;let xt=Qn;_.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(xt=i.toneMapping);const tt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:Y,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:Ne,batchingColor:Ne&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ri,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:Ke,envMap:R,envMapMode:R&&C.mapping,envMapCubeUVHeight:k,aoMap:Pt,lightMap:je,bumpMap:qe,normalMap:Le,displacementMap:f&&et,emissiveMap:Ue,normalMapObjectSpace:Le&&_.normalMapType===x0,normalMapTangentSpace:Le&&_.normalMapType===K1,metalnessMap:A,roughnessMap:M,anisotropy:H,anisotropyMap:me,clearcoat:te,clearcoatMap:Ze,clearcoatNormalMap:se,clearcoatRoughnessMap:Me,dispersion:ie,iridescence:ee,iridescenceMap:Fe,iridescenceThicknessMap:He,sheen:we,sheenColorMap:xe,sheenRoughnessMap:Je,specularMap:ze,specularColorMap:We,specularIntensityMap:D,transmission:ce,transmissionMap:ge,thicknessMap:K,gradientMap:ne,opaque:_.transparent===!1&&_.blending===Hi&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:_e,alphaHash:Qe,combine:_.combine,mapUv:Xe&&m(_.map.channel),aoMapUv:Pt&&m(_.aoMap.channel),lightMapUv:je&&m(_.lightMap.channel),bumpMapUv:qe&&m(_.bumpMap.channel),normalMapUv:Le&&m(_.normalMap.channel),displacementMapUv:et&&m(_.displacementMap.channel),emissiveMapUv:Ue&&m(_.emissiveMap.channel),metalnessMapUv:A&&m(_.metalnessMap.channel),roughnessMapUv:M&&m(_.roughnessMap.channel),anisotropyMapUv:me&&m(_.anisotropyMap.channel),clearcoatMapUv:Ze&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:He&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Je&&m(_.sheenRoughnessMap.channel),specularMapUv:ze&&m(_.specularMap.channel),specularColorMapUv:We&&m(_.specularColorMap.channel),specularIntensityMapUv:D&&m(_.specularIntensityMap.channel),transmissionMapUv:ge&&m(_.transmissionMap.channel),thicknessMapUv:K&&m(_.thicknessMap.channel),alphaMapUv:fe&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Le||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!F.attributes.uv&&(Xe||fe),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:p,skinning:G.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function b(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)y.push(z),y.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(x(y,_),E(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function E(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.alphaToCoverage&&o.enable(20),_.push(o.mask)}function P(_){const y=v[_.type];let z;if(y){const I=Mn[y];z=K0.clone(I.uniforms)}else z=_.uniforms;return z}function w(_,y){let z;for(let I=0,G=u.length;I<G;I++){const B=u[I];if(B.cacheKey===y){z=B,++z.usedTimes;break}}return z===void 0&&(z=new l5(i,y,_,s),u.push(z)),z}function T(_){if(--_.usedTimes===0){const y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function L(_){l.remove(_)}function J(){l.dispose()}return{getParameters:d,getProgramCacheKey:b,getUniforms:P,acquireProgram:w,releaseProgram:T,releaseShaderCache:L,programs:u,dispose:J}}function f5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function p5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function f1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function p1(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,p,f,g,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function o(h,p,f,g,v,m){const d=a(h,p,f,g,v,m);f.transmission>0?n.push(d):f.transparent===!0?r.push(d):t.push(d)}function l(h,p,f,g,v,m){const d=a(h,p,f,g,v,m);f.transmission>0?n.unshift(d):f.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,p){t.length>1&&t.sort(h||p5),n.length>1&&n.sort(p||f1),r.length>1&&r.sort(p||f1)}function u(){for(let h=e,p=i.length;h<p;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function m5(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new p1,i.set(n,[a])):r>=s.length?(a=new p1,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function g5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ce};break;case"SpotLight":t={position:new U,direction:new U,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function _5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let v5=0;function x5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function M5(i){const e=new g5,t=_5(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const r=new U,s=new mt,a=new mt;function o(c){let u=0,h=0,p=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let f=0,g=0,v=0,m=0,d=0,b=0,x=0,E=0,P=0,w=0,T=0;c.sort(x5);for(let J=0,_=c.length;J<_;J++){const y=c[J],z=y.color,I=y.intensity,G=y.distance,B=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=z.r*I,h+=z.g*I,p+=z.b*I;else if(y.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(y.sh.coefficients[F],I);T++}else if(y.isDirectionalLight){const F=e.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const Z=y.shadow,C=t.get(y);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,n.directionalShadow[f]=C,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=y.shadow.matrix,b++}n.directional[f]=F,f++}else if(y.isSpotLight){const F=e.get(y);F.position.setFromMatrixPosition(y.matrixWorld),F.color.copy(z).multiplyScalar(I),F.distance=G,F.coneCos=Math.cos(y.angle),F.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),F.decay=y.decay,n.spot[v]=F;const Z=y.shadow;if(y.map&&(n.spotLightMap[P]=y.map,P++,Z.updateMatrices(y),y.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,y.castShadow){const C=t.get(y);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,n.spotShadow[v]=C,n.spotShadowMap[v]=B,E++}v++}else if(y.isRectAreaLight){const F=e.get(y);F.color.copy(z).multiplyScalar(I),F.halfWidth.set(y.width*.5,0,0),F.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=F,m++}else if(y.isPointLight){const F=e.get(y);if(F.color.copy(y.color).multiplyScalar(y.intensity),F.distance=y.distance,F.decay=y.decay,y.castShadow){const Z=y.shadow,C=t.get(y);C.shadowIntensity=Z.intensity,C.shadowBias=Z.bias,C.shadowNormalBias=Z.normalBias,C.shadowRadius=Z.radius,C.shadowMapSize=Z.mapSize,C.shadowCameraNear=Z.camera.near,C.shadowCameraFar=Z.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=y.shadow.matrix,x++}n.point[g]=F,g++}else if(y.isHemisphereLight){const F=e.get(y);F.skyColor.copy(y.color).multiplyScalar(I),F.groundColor.copy(y.groundColor).multiplyScalar(I),n.hemi[d]=F,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==b||L.numPointShadows!==x||L.numSpotShadows!==E||L.numSpotMaps!==P||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=E+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=b,L.numPointShadows=x,L.numSpotShadows=E,L.numSpotMaps=P,L.numLightProbes=T,n.version=v5++)}function l(c,u){let h=0,p=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){const x=c[d];if(x.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),h++}else if(x.isSpotLight){const E=n.spot[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const E=n.hemi[v];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function m1(i){const e=new M5(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function y5(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new m1(i),e.set(r,[o])):s>=a.length?(o=new m1(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class S5 extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class E5 extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const b5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A5=`uniform sampler2D shadow_pass;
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
}`;function T5(i,e,t){let n=new co;const r=new Be,s=new Be,a=new _t,o=new S5({depthPacking:v0}),l=new E5,c={},u=t.maxTextureSize,h={[ni]:Ht,[Ht]:ni,[Nn]:Nn},p=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:b5,fragmentShader:A5}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Gt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Et(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=U1;let d=this.type;this.render=function(w,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const J=i.getRenderTarget(),_=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),z=i.state;z.setBlending(jn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const I=d!==Un&&this.type===Un,G=d===Un&&this.type!==Un;for(let B=0,F=w.length;B<F;B++){const Z=w[B],C=Z.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const k=C.getFrameExtents();if(r.multiply(k),s.copy(C.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,C.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,C.mapSize.y=s.y)),C.map===null||I===!0||G===!0){const Q=this.type!==Un?{minFilter:on,magFilter:on}:{};C.map!==null&&C.map.dispose(),C.map=new yi(r.x,r.y,Q),C.map.texture.name=Z.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();const q=C.getViewportCount();for(let Q=0;Q<q;Q++){const j=C.getViewport(Q);a.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),z.viewport(a),C.updateMatrices(Z,Q),n=C.getFrustum(),E(T,L,C.camera,Z,this.type)}C.isPointLightShadow!==!0&&this.type===Un&&b(C,L),C.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(J,_,y)};function b(w,T){const L=e.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new yi(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,L,p,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,L,f,v,null)}function x(w,T,L,J){let _=null;const y=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(y!==void 0)_=y;else if(_=L.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=_.uuid,I=T.uuid;let G=c[z];G===void 0&&(G={},c[z]=G);let B=G[I];B===void 0&&(B=_.clone(),G[I]=B,T.addEventListener("dispose",P)),_=B}if(_.visible=T.visible,_.wireframe=T.wireframe,J===Un?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:h[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=i.properties.get(_);z.light=L}return _}function E(w,T,L,J,_){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const I=e.update(w),G=w.material;if(Array.isArray(G)){const B=I.groups;for(let F=0,Z=B.length;F<Z;F++){const C=B[F],k=G[C.materialIndex];if(k&&k.visible){const q=x(w,k,J,_);w.onBeforeShadow(i,w,T,L,I,q,C),i.renderBufferDirect(L,null,I,q,w,C),w.onAfterShadow(i,w,T,L,I,q,C)}}}else if(G.visible){const B=x(w,G,J,_);w.onBeforeShadow(i,w,T,L,I,B,null),i.renderBufferDirect(L,null,I,B,w,null),w.onAfterShadow(i,w,T,L,I,B,null)}}const z=w.children;for(let I=0,G=z.length;I<G;I++)E(z[I],T,L,J,_)}function P(w){w.target.removeEventListener("dispose",P);for(const L in c){const J=c[L],_=w.target.uuid;_ in J&&(J[_].dispose(),delete J[_])}}}const w5={[ca]:ua,[ha]:pa,[da]:ma,[Xi]:fa,[ua]:ca,[pa]:ha,[ma]:da,[fa]:Xi};function R5(i){function e(){let D=!1;const ge=new _t;let K=null;const ne=new _t(0,0,0,0);return{setMask:function(fe){K!==fe&&!D&&(i.colorMask(fe,fe,fe,fe),K=fe)},setLocked:function(fe){D=fe},setClear:function(fe,_e,Qe,vt,xt){xt===!0&&(fe*=vt,_e*=vt,Qe*=vt),ge.set(fe,_e,Qe,vt),ne.equals(ge)===!1&&(i.clearColor(fe,_e,Qe,vt),ne.copy(ge))},reset:function(){D=!1,K=null,ne.set(-1,0,0,0)}}}function t(){let D=!1,ge=!1,K=null,ne=null,fe=null;return{setReversed:function(_e){ge=_e},setTest:function(_e){_e?he(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(_e){K!==_e&&!D&&(i.depthMask(_e),K=_e)},setFunc:function(_e){if(ge&&(_e=w5[_e]),ne!==_e){switch(_e){case ca:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case ha:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=_e}},setLocked:function(_e){D=_e},setClear:function(_e){fe!==_e&&(i.clearDepth(_e),fe=_e)},reset:function(){D=!1,K=null,ne=null,fe=null}}}function n(){let D=!1,ge=null,K=null,ne=null,fe=null,_e=null,Qe=null,vt=null,xt=null;return{setTest:function(tt){D||(tt?he(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(tt){ge!==tt&&!D&&(i.stencilMask(tt),ge=tt)},setFunc:function(tt,It,ln){(K!==tt||ne!==It||fe!==ln)&&(i.stencilFunc(tt,It,ln),K=tt,ne=It,fe=ln)},setOp:function(tt,It,ln){(_e!==tt||Qe!==It||vt!==ln)&&(i.stencilOp(tt,It,ln),_e=tt,Qe=It,vt=ln)},setLocked:function(tt){D=tt},setClear:function(tt){xt!==tt&&(i.clearStencil(tt),xt=tt)},reset:function(){D=!1,ge=null,K=null,ne=null,fe=null,_e=null,Qe=null,vt=null,xt=null}}}const r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,p=[],f=null,g=!1,v=null,m=null,d=null,b=null,x=null,E=null,P=null,w=new Ce(0,0,0),T=0,L=!1,J=null,_=null,y=null,z=null,I=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,F=0;const Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Z)[1]),B=F>=1):Z.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),B=F>=2);let C=null,k={};const q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),j=new _t().fromArray(q),oe=new _t().fromArray(Q);function W(D,ge,K,ne){const fe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<K;Qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ge+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return _e}const Y={};Y[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),he(i.DEPTH_TEST),s.setFunc(Xi),je(!1),qe(Eo),he(i.CULL_FACE),R(jn);function he(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function ue(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function De(D,ge){return u[D]!==ge?(i.bindFramebuffer(D,ge),u[D]=ge,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Pe(D,ge){let K=p,ne=!1;if(D){K=h.get(ge),K===void 0&&(K=[],h.set(ge,K));const fe=D.textures;if(K.length!==fe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Qe=fe.length;_e<Qe;_e++)K[_e]=i.COLOR_ATTACHMENT0+_e;K.length=fe.length,ne=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ne=!0);ne&&i.drawBuffers(K)}function Ne(D){return f!==D?(i.useProgram(D),f=D,!0):!1}const Xe={[mi]:i.FUNC_ADD,[q2]:i.FUNC_SUBTRACT,[Y2]:i.FUNC_REVERSE_SUBTRACT};Xe[K2]=i.MIN,Xe[Z2]=i.MAX;const Ke={[to]:i.ZERO,[rs]:i.ONE,[J2]:i.SRC_COLOR,[ss]:i.SRC_ALPHA,[i0]:i.SRC_ALPHA_SATURATE,[t0]:i.DST_COLOR,[Q2]:i.DST_ALPHA,[j2]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[n0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[s0]:i.ONE_MINUS_CONSTANT_COLOR,[a0]:i.CONSTANT_ALPHA,[o0]:i.ONE_MINUS_CONSTANT_ALPHA};function R(D,ge,K,ne,fe,_e,Qe,vt,xt,tt){if(D===jn){g===!0&&(ue(i.BLEND),g=!1);return}if(g===!1&&(he(i.BLEND),g=!0),D!==N1){if(D!==v||tt!==L){if((m!==mi||x!==mi)&&(i.blendEquation(i.FUNC_ADD),m=mi,x=mi),tt)switch(D){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case Ao:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ao:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case To:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}d=null,b=null,E=null,P=null,w.set(0,0,0),T=0,v=D,L=tt}return}fe=fe||ge,_e=_e||K,Qe=Qe||ne,(ge!==m||fe!==x)&&(i.blendEquationSeparate(Xe[ge],Xe[fe]),m=ge,x=fe),(K!==d||ne!==b||_e!==E||Qe!==P)&&(i.blendFuncSeparate(Ke[K],Ke[ne],Ke[_e],Ke[Qe]),d=K,b=ne,E=_e,P=Qe),(vt.equals(w)===!1||xt!==T)&&(i.blendColor(vt.r,vt.g,vt.b,xt),w.copy(vt),T=xt),v=D,L=!1}function Pt(D,ge){D.side===Nn?ue(i.CULL_FACE):he(i.CULL_FACE);let K=D.side===Ht;ge&&(K=!K),je(K),D.blending===Hi&&D.transparent===!1?R(jn):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);const ne=D.stencilWrite;a.setTest(ne),ne&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(D){J!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),J=D)}function qe(D){D!==W2?(he(i.CULL_FACE),D!==_&&(D===Eo?i.cullFace(i.BACK):D===X2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),_=D}function Le(D){D!==y&&(B&&i.lineWidth(D),y=D)}function et(D,ge,K){D?(he(i.POLYGON_OFFSET_FILL),(z!==ge||I!==K)&&(i.polygonOffset(ge,K),z=ge,I=K)):ue(i.POLYGON_OFFSET_FILL)}function Ue(D){D?he(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+G-1),C!==D&&(i.activeTexture(D),C=D)}function M(D,ge,K){K===void 0&&(C===null?K=i.TEXTURE0+G-1:K=C);let ne=k[K];ne===void 0&&(ne={type:void 0,texture:void 0},k[K]=ne),(ne.type!==D||ne.texture!==ge)&&(C!==K&&(i.activeTexture(K),C=K),i.bindTexture(D,ge||Y[D]),ne.type=D,ne.texture=ge)}function H(){const D=k[C];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function te(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function xe(D){oe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),oe.copy(D))}function Je(D,ge){let K=l.get(ge);K===void 0&&(K=new WeakMap,l.set(ge,K));let ne=K.get(D);ne===void 0&&(ne=i.getUniformBlockIndex(ge,D.name),K.set(D,ne))}function ze(D,ge){const ne=l.get(ge).get(D);o.get(ge)!==ne&&(i.uniformBlockBinding(ge,ne,D.__bindingPointIndex),o.set(ge,ne))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},C=null,k={},u={},h=new WeakMap,p=[],f=null,g=!1,v=null,m=null,d=null,b=null,x=null,E=null,P=null,w=new Ce(0,0,0),T=0,L=!1,J=null,_=null,y=null,z=null,I=null,j.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:he,disable:ue,bindFramebuffer:De,drawBuffers:Pe,useProgram:Ne,setBlending:R,setMaterial:Pt,setFlipSided:je,setCullFace:qe,setLineWidth:Le,setPolygonOffset:et,setScissorTest:Ue,activeTexture:A,bindTexture:M,unbindTexture:H,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:Me,texImage3D:Fe,updateUBOMapping:Je,uniformBlockBinding:ze,texStorage2D:Ze,texStorage3D:se,texSubImage2D:ee,texSubImage3D:we,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:He,viewport:xe,reset:We}}function g1(i,e,t,n){const r=C5(n);switch(t){case G1:return i*e;case W1:return i*e;case X1:return i*e*2;case $1:return i*e/r.components*r.byteLength;case so:return i*e/r.components*r.byteLength;case q1:return i*e*2/r.components*r.byteLength;case ao:return i*e*2/r.components*r.byteLength;case V1:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case oo:return i*e*4/r.components*r.byteLength;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:case Ea:return Math.max(i,16)*Math.max(e,8)/4;case Ma:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case ba:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Qr:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Y1:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C5(i){switch(i){case Gn:case z1:return{byteLength:1,components:1};case _r:case k1:case xr:return{byteLength:2,components:1};case io:case ro:return{byteLength:2,components:4};case Mi:case no:case Fn:return{byteLength:4,components:1};case H1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function P5(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return f?new OffscreenCanvas(A,M):us("canvas")}function v(A,M,H){let te=1;const ie=Ue(A);if((ie.width>H||ie.height>H)&&(te=H/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ee=Math.floor(te*ie.width),we=Math.floor(te*ie.height);h===void 0&&(h=g(ee,we));const ce=M?g(ee,we):h;return ce.width=ee,ce.height=we,ce.getContext("2d").drawImage(A,0,0,ee,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ee+"x"+we+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function m(A){return A.generateMipmaps&&A.minFilter!==on&&A.minFilter!==mn}function d(A){i.generateMipmap(A)}function b(A,M,H,te,ie=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=M;if(M===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),M===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),M===i.RGBA){const we=ie?as:lt.getTransfer(te);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=we===dt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(A,M){let H;return A?M===null||M===Mi||M===Yi?H=i.DEPTH24_STENCIL8:M===Fn?H=i.DEPTH32F_STENCIL8:M===_r&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mi||M===Yi?H=i.DEPTH_COMPONENT24:M===Fn?H=i.DEPTH_COMPONENT32F:M===_r&&(H=i.DEPTH_COMPONENT16),H}function E(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){const M=A.target;M.removeEventListener("dispose",P),T(M),M.isVideoTexture&&u.delete(M)}function w(A){const M=A.target;M.removeEventListener("dispose",w),J(M)}function T(A){const M=n.get(A);if(M.__webglInit===void 0)return;const H=A.source,te=p.get(H);if(te){const ie=te[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&L(A),Object.keys(te).length===0&&p.delete(H)}n.remove(A)}function L(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const H=A.source,te=p.get(H);delete te[M.__cacheKey],a.memory.textures--}function J(A){const M=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let ie=0;ie<M.__webglFramebuffer[te].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[te][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=A.textures;for(let te=0,ie=H.length;te<ie;te++){const ee=n.get(H[te]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(H[te])}n.remove(A)}let _=0;function y(){_=0}function z(){const A=_;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),_+=1,A}function I(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function G(A,M){const H=n.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const te=A.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(H,A,M);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function B(A,M){const H=n.get(A);if(A.version>0&&H.__version!==A.version){oe(H,A,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function F(A,M){const H=n.get(A);if(A.version>0&&H.__version!==A.version){oe(H,A,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function Z(A,M){const H=n.get(A);if(A.version>0&&H.__version!==A.version){W(H,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const C={[va]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},k={[on]:i.NEAREST,[g0]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Es]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},q={[M0]:i.NEVER,[T0]:i.ALWAYS,[y0]:i.LESS,[Z1]:i.LEQUAL,[S0]:i.EQUAL,[A0]:i.GEQUAL,[E0]:i.GREATER,[b0]:i.NOTEQUAL};function Q(A,M){if(M.type===Fn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Es||M.magFilter===br||M.magFilter===vi||M.minFilter===mn||M.minFilter===Es||M.minFilter===br||M.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,C[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,C[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,C[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,k[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,k[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,q[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==br&&M.minFilter!==vi||M.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function j(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",P));const te=M.source;let ie=p.get(te);ie===void 0&&(ie={},p.set(te,ie));const ee=I(M);if(ee!==A.__cacheKey){ie[ee]===void 0&&(ie[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ie[ee].usedTimes++;const we=ie[A.__cacheKey];we!==void 0&&(ie[A.__cacheKey].usedTimes--,we.usedTimes===0&&L(M)),A.__cacheKey=ee,A.__webglTexture=ie[ee].texture}return H}function oe(A,M,H){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const ie=j(A,M),ee=M.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+H);const we=n.get(ee);if(ee.version!==we.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);const ce=lt.getPrimaries(lt.workingColorSpace),me=M.colorSpace===Jn?null:lt.getPrimaries(M.colorSpace),Ze=M.colorSpace===Jn||ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let se=v(M.image,!1,r.maxTextureSize);se=et(M,se);const Me=s.convert(M.format,M.colorSpace),Fe=s.convert(M.type);let He=b(M.internalFormat,Me,Fe,M.colorSpace,M.isVideoTexture);Q(te,M);let xe;const Je=M.mipmaps,ze=M.isVideoTexture!==!0,We=we.__version===void 0||ie===!0,D=ee.dataReady,ge=E(M,se);if(M.isDepthTexture)He=x(M.format===Ki,M.type),We&&(ze?t.texStorage2D(i.TEXTURE_2D,1,He,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,He,se.width,se.height,0,Me,Fe,null));else if(M.isDataTexture)if(Je.length>0){ze&&We&&t.texStorage2D(i.TEXTURE_2D,ge,He,Je[0].width,Je[0].height);for(let K=0,ne=Je.length;K<ne;K++)xe=Je[K],ze?D&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,xe.width,xe.height,Me,Fe,xe.data):t.texImage2D(i.TEXTURE_2D,K,He,xe.width,xe.height,0,Me,Fe,xe.data);M.generateMipmaps=!1}else ze?(We&&t.texStorage2D(i.TEXTURE_2D,ge,He,se.width,se.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,Me,Fe,se.data)):t.texImage2D(i.TEXTURE_2D,0,He,se.width,se.height,0,Me,Fe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ze&&We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,He,Je[0].width,Je[0].height,se.depth);for(let K=0,ne=Je.length;K<ne;K++)if(xe=Je[K],M.format!==_n)if(Me!==null)if(ze){if(D)if(M.layerUpdates.size>0){const fe=g1(xe.width,xe.height,M.format,M.type);for(const _e of M.layerUpdates){const Qe=xe.data.subarray(_e*fe/xe.data.BYTES_PER_ELEMENT,(_e+1)*fe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,_e,xe.width,xe.height,1,Me,Qe,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,se.depth,Me,xe.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,He,xe.width,xe.height,se.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xe.width,xe.height,se.depth,Me,Fe,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,He,xe.width,xe.height,se.depth,0,Me,Fe,xe.data)}else{ze&&We&&t.texStorage2D(i.TEXTURE_2D,ge,He,Je[0].width,Je[0].height);for(let K=0,ne=Je.length;K<ne;K++)xe=Je[K],M.format!==_n?Me!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,K,He,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?D&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,xe.width,xe.height,Me,Fe,xe.data):t.texImage2D(i.TEXTURE_2D,K,He,xe.width,xe.height,0,Me,Fe,xe.data)}else if(M.isDataArrayTexture)if(ze){if(We&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,He,se.width,se.height,se.depth),D)if(M.layerUpdates.size>0){const K=g1(se.width,se.height,M.format,M.type);for(const ne of M.layerUpdates){const fe=se.data.subarray(ne*K/se.data.BYTES_PER_ELEMENT,(ne+1)*K/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,se.width,se.height,1,Me,Fe,fe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,se.width,se.height,se.depth,0,Me,Fe,se.data);else if(M.isData3DTexture)ze?(We&&t.texStorage3D(i.TEXTURE_3D,ge,He,se.width,se.height,se.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,He,se.width,se.height,se.depth,0,Me,Fe,se.data);else if(M.isFramebufferTexture){if(We)if(ze)t.texStorage2D(i.TEXTURE_2D,ge,He,se.width,se.height);else{let K=se.width,ne=se.height;for(let fe=0;fe<ge;fe++)t.texImage2D(i.TEXTURE_2D,fe,He,K,ne,0,Me,Fe,null),K>>=1,ne>>=1}}else if(Je.length>0){if(ze&&We){const K=Ue(Je[0]);t.texStorage2D(i.TEXTURE_2D,ge,He,K.width,K.height)}for(let K=0,ne=Je.length;K<ne;K++)xe=Je[K],ze?D&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Me,Fe,xe):t.texImage2D(i.TEXTURE_2D,K,He,Me,Fe,xe);M.generateMipmaps=!1}else if(ze){if(We){const K=Ue(se);t.texStorage2D(i.TEXTURE_2D,ge,He,K.width,K.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,He,Me,Fe,se);m(M)&&d(te),we.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function W(A,M,H){if(M.image.length!==6)return;const te=j(A,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const ee=n.get(ie);if(ie.version!==ee.__version||te===!0){t.activeTexture(i.TEXTURE0+H);const we=lt.getPrimaries(lt.workingColorSpace),ce=M.colorSpace===Jn?null:lt.getPrimaries(M.colorSpace),me=M.colorSpace===Jn||we===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!Ze&&!se?Me[ne]=v(M.image[ne],!0,r.maxCubemapSize):Me[ne]=se?M.image[ne].image:M.image[ne],Me[ne]=et(M,Me[ne]);const Fe=Me[0],He=s.convert(M.format,M.colorSpace),xe=s.convert(M.type),Je=b(M.internalFormat,He,xe,M.colorSpace),ze=M.isVideoTexture!==!0,We=ee.__version===void 0||te===!0,D=ie.dataReady;let ge=E(M,Fe);Q(i.TEXTURE_CUBE_MAP,M);let K;if(Ze){ze&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Je,Fe.width,Fe.height);for(let ne=0;ne<6;ne++){K=Me[ne].mipmaps;for(let fe=0;fe<K.length;fe++){const _e=K[fe];M.format!==_n?He!==null?ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,_e.width,_e.height,He,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,Je,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,_e.width,_e.height,He,xe,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,Je,_e.width,_e.height,0,He,xe,_e.data)}}}else{if(K=M.mipmaps,ze&&We){K.length>0&&ge++;const ne=Ue(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(se){ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,He,xe,Me[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,Me[ne].width,Me[ne].height,0,He,xe,Me[ne].data);for(let fe=0;fe<K.length;fe++){const Qe=K[fe].image[ne].image;ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,Qe.width,Qe.height,He,xe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,Je,Qe.width,Qe.height,0,He,xe,Qe.data)}}else{ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,He,xe,Me[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,He,xe,Me[ne]);for(let fe=0;fe<K.length;fe++){const _e=K[fe];ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,He,xe,_e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,Je,He,xe,_e.image[ne])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),ee.__version=ie.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Y(A,M,H,te,ie,ee){const we=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),me=b(H.internalFormat,we,ce,H.colorSpace);if(!n.get(M).__hasExternalTextures){const se=Math.max(1,M.width>>ee),Me=Math.max(1,M.height>>ee);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ee,me,se,Me,M.depth,0,we,ce,null):t.texImage2D(ie,ee,me,se,Me,0,we,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ie,n.get(H).__webglTexture,0,je(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ie,n.get(H).__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(A,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const te=M.depthTexture,ie=te&&te.isDepthTexture?te.type:null,ee=x(M.stencilBuffer,ie),we=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=je(M);qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,ee,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,A)}else{const te=M.textures;for(let ie=0;ie<te.length;ie++){const ee=te[ie],we=s.convert(ee.format,ee.colorSpace),ce=s.convert(ee.type),me=b(ee.internalFormat,we,ce,ee.colorSpace),Ze=je(M);H&&qe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,me,M.width,M.height):qe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const te=n.get(M.depthTexture).__webglTexture,ie=je(M);if(M.depthTexture.format===Gi)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(M.depthTexture.format===Ki)qe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function De(A){const M=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=te}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ue(M.__webglFramebuffer,A)}else if(H){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),he(M.__webglDepthbuffer[te],A,!1);else{const ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),he(M.__webglDepthbuffer,A,!1);else{const te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(A,M,H){const te=n.get(A);M!==void 0&&Y(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&De(A)}function Ne(A){const M=A.texture,H=n.get(A),te=n.get(M);A.addEventListener("dispose",w);const ie=A.textures,ee=A.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,a.memory.textures++),ee){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let me=0;me<M.mipmaps.length;me++)H.__webglFramebuffer[ce][me]=i.createFramebuffer()}else H.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)H.__webglFramebuffer[ce]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(we)for(let ce=0,me=ie.length;ce<me;ce++){const Ze=n.get(ie[ce]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&qe(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){const me=ie[ce];H.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const Ze=s.convert(me.format,me.colorSpace),se=s.convert(me.type),Me=b(me.internalFormat,Ze,se,me.colorSpace,A.isXRRenderTarget===!0),Fe=je(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),he(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Q(i.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)Y(H.__webglFramebuffer[ce][me],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else Y(H.__webglFramebuffer[ce],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(M)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ce=0,me=ie.length;ce<me;ce++){const Ze=ie[ce],se=n.get(Ze);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Q(i.TEXTURE_2D,Ze),Y(H.__webglFramebuffer,A,Ze,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),m(Ze)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),Q(ce,M),M.mipmaps&&M.mipmaps.length>0)for(let me=0;me<M.mipmaps.length;me++)Y(H.__webglFramebuffer[me],A,M,i.COLOR_ATTACHMENT0,ce,me);else Y(H.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,ce,0);m(M)&&d(ce),t.unbindTexture()}A.depthBuffer&&De(A)}function Xe(A){const M=A.textures;for(let H=0,te=M.length;H<te;H++){const ie=M[H];if(m(ie)){const ee=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,we=n.get(ie).__webglTexture;t.bindTexture(ee,we),d(ee),t.unbindTexture()}}}const Ke=[],R=[];function Pt(A){if(A.samples>0){if(qe(A)===!1){const M=A.textures,H=A.width,te=A.height;let ie=i.COLOR_BUFFER_BIT;const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(A),ce=M.length>1;if(ce)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let me=0;me<M.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const Ze=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,ie,i.NEAREST),l===!0&&(Ke.length=0,R.length=0,Ke.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ke.push(ee),R.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const Ze=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function je(A){return Math.min(r.maxSamples,A.samples)}function qe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(A){const M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function et(A,M){const H=A.colorSpace,te=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ri&&H!==Jn&&(lt.getTransfer(H)===dt?(te!==_n||ie!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=y,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=F,this.setTextureCube=Z,this.rebindTextures=Pe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=qe}function L5(i,e){function t(n,r=Jn){let s;const a=lt.getTransfer(r);if(n===Gn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===H1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===z1)return i.BYTE;if(n===k1)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===G1)return i.ALPHA;if(n===V1)return i.RGB;if(n===_n)return i.RGBA;if(n===W1)return i.LUMINANCE;if(n===X1)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===$1)return i.RED;if(n===so)return i.RED_INTEGER;if(n===q1)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===Kr||n===Zr||n===Jr||n===jr)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Kr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Kr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===ya||n===Sa||n===Ea)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Aa||n===Ta)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ba||n===Aa)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ta)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===Ha||n===Ga)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qr)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Y1||n===Va||n===Wa||n===Xa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class D5 extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ur extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I5={type:"move"};class Qs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ur,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ur,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ur,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I5)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ur;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const U5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class F5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Kt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bt({vertexShader:U5,fragmentShader:N5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O5 extends Ji{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,g=null;const v=new F5,m=t.getContextAttributes();let d=null,b=null;const x=[],E=[],P=new Be;let w=null;const T=new an;T.layers.enable(1),T.viewport=new _t;const L=new an;L.layers.enable(2),L.viewport=new _t;const J=[T,L],_=new D5;_.layers.enable(1),_.layers.enable(2);let y=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=x[W];return Y===void 0&&(Y=new Qs,x[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=x[W];return Y===void 0&&(Y=new Qs,x[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=x[W];return Y===void 0&&(Y=new Qs,x[W]=Y),Y.getHandSpace()};function I(W){const Y=E.indexOf(W.inputSource);if(Y===-1)return;const he=x[Y];he!==void 0&&(he.update(W.inputSource,W.frame,c||a),he.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",B);for(let W=0;W<x.length;W++){const Y=E[W];Y!==null&&(E[W]=null,x[W].disconnect(Y))}y=null,z=null,v.reset(),e.setRenderTarget(d),f=null,p=null,h=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",G),r.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new yi(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,he=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Ki:Gi,he=m.stencil?Yi:Mi);const De={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(De),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new yi(p.textureWidth,p.textureHeight,{format:_n,type:Gn,depthTexture:new u2(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(W){for(let Y=0;Y<W.removed.length;Y++){const he=W.removed[Y],ue=E.indexOf(he);ue>=0&&(E[ue]=null,x[ue].disconnect(he))}for(let Y=0;Y<W.added.length;Y++){const he=W.added[Y];let ue=E.indexOf(he);if(ue===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=E.length){E.push(he),ue=Pe;break}else if(E[Pe]===null){E[Pe]=he,ue=Pe;break}if(ue===-1)break}const De=x[ue];De&&De.connect(he)}}const F=new U,Z=new U;function C(W,Y,he){F.setFromMatrixPosition(Y.matrixWorld),Z.setFromMatrixPosition(he.matrixWorld);const ue=F.distanceTo(Z),De=Y.projectionMatrix.elements,Pe=he.projectionMatrix.elements,Ne=De[14]/(De[10]-1),Xe=De[14]/(De[10]+1),Ke=(De[9]+1)/De[5],R=(De[9]-1)/De[5],Pt=(De[8]-1)/De[0],je=(Pe[8]+1)/Pe[0],qe=Ne*Pt,Le=Ne*je,et=ue/(-Pt+je),Ue=et*-Pt;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ue),W.translateZ(et),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),De[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const A=Ne+et,M=Xe+et,H=qe-Ue,te=Le+(ue-Ue),ie=Ke*Xe/M*A,ee=R*Xe/M*A;W.projectionMatrix.makePerspective(H,te,ie,ee,A,M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function k(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Y=W.near,he=W.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(he=v.depthFar)),_.near=L.near=T.near=Y,_.far=L.far=T.far=he,(y!==_.near||z!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),y=_.near,z=_.far);const ue=W.parent,De=_.cameras;k(_,ue);for(let Pe=0;Pe<De.length;Pe++)k(De[Pe],ue);De.length===2?C(_,T,L):_.projectionMatrix.copy(T.projectionMatrix),q(W,_,ue)};function q(W,Y,he){he===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=$a*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Q=null;function j(W,Y){if(u=Y.getViewerPose(c||a),g=Y,u!==null){const he=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ue=!1;he.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let Pe=0;Pe<he.length;Pe++){const Ne=he[Pe];let Xe=null;if(f!==null)Xe=f.getViewport(Ne);else{const R=h.getViewSubImage(p,Ne);Xe=R.viewport,Pe===0&&(e.setRenderTargetTextures(b,R.colorTexture,p.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(b))}let Ke=J[Pe];Ke===void 0&&(Ke=new an,Ke.layers.enable(Pe),Ke.viewport=new _t,J[Pe]=Ke),Ke.matrix.fromArray(Ne.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ne.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Pe===0&&(_.matrix.copy(Ke.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(Ke)}const De=r.enabledFeatures;if(De&&De.includes("depth-sensing")){const Pe=h.getDepthInformation(he[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,r.renderState)}}for(let he=0;he<x.length;he++){const ue=E[he],De=x[he];ue!==null&&De!==void 0&&De.update(ue,Y,c||a)}Q&&Q(W,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const oe=new l2;oe.setAnimationLoop(j),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}}const hi=new An,B5=new mt;function z5(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,s2(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,b,x,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,E)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,b,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ht&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ht&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const b=e.get(d),x=b.envMap,E=b.envMapRotation;x&&(m.envMap.value=x,hi.copy(E),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(B5.makeRotationFromEuler(hi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function k5(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){const E=x.program;n.uniformBlockBinding(b,E)}function c(b,x){let E=r[b.id];E===void 0&&(g(b),E=u(b),r[b.id]=E,b.addEventListener("dispose",m));const P=x.program;n.updateUBOMapping(b,P);const w=e.render.frame;s[b.id]!==w&&(p(b),s[b.id]=w)}function u(b){const x=h();b.__bindingPointIndex=x;const E=i.createBuffer(),P=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,E),E}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){const x=r[b.id],E=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,T=E.length;w<T;w++){const L=Array.isArray(E[w])?E[w]:[E[w]];for(let J=0,_=L.length;J<_;J++){const y=L[J];if(f(y,w,J,P)===!0){const z=y.__offset,I=Array.isArray(y.value)?y.value:[y.value];let G=0;for(let B=0;B<I.length;B++){const F=I[B],Z=v(F);typeof F=="number"||typeof F=="boolean"?(y.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,z+G,y.__data)):F.isMatrix3?(y.__data[0]=F.elements[0],y.__data[1]=F.elements[1],y.__data[2]=F.elements[2],y.__data[3]=0,y.__data[4]=F.elements[3],y.__data[5]=F.elements[4],y.__data[6]=F.elements[5],y.__data[7]=0,y.__data[8]=F.elements[6],y.__data[9]=F.elements[7],y.__data[10]=F.elements[8],y.__data[11]=0):(F.toArray(y.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,E,P){const w=b.value,T=x+"_"+E;if(P[T]===void 0)return typeof w=="number"||typeof w=="boolean"?P[T]=w:P[T]=w.clone(),!0;{const L=P[T];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return P[T]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(b){const x=b.uniforms;let E=0;const P=16;for(let T=0,L=x.length;T<L;T++){const J=Array.isArray(x[T])?x[T]:[x[T]];for(let _=0,y=J.length;_<y;_++){const z=J[_],I=Array.isArray(z.value)?z.value:[z.value];for(let G=0,B=I.length;G<B;G++){const F=I[G],Z=v(F),C=E%P,k=C%Z.boundary,q=C+k;E+=k,q!==0&&P-q<Z.storage&&(E+=P-q),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=Z.storage}}}const w=E%P;return w>0&&(E+=P-w),b.__size=E,b.__cache={},this}function v(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const E=a.indexOf(x.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class H5{constructor(e={}){const{canvas:t=R0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const d=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Qn,this.toneMappingExposure=1;const x=this;let E=!1,P=0,w=0,T=null,L=-1,J=null;const _=new _t,y=new _t;let z=null;const I=new Ce(0);let G=0,B=t.width,F=t.height,Z=1,C=null,k=null;const q=new _t(0,0,B,F),Q=new _t(0,0,B,F);let j=!1;const oe=new co;let W=!1,Y=!1;const he=new mt,ue=new mt,De=new U,Pe=new _t,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ke(){return T===null?Z:1}let R=n;function Pt(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eo}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),R===null){const N="webgl2";if(R=Pt(N,S),R===null)throw Pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let je,qe,Le,et,Ue,A,M,H,te,ie,ee,we,ce,me,Ze,se,Me,Fe,He,xe,Je,ze,We,D;function ge(){je=new $u(R),je.init(),ze=new L5(R,je),qe=new ku(R,je,e,ze),Le=new R5(R),qe.reverseDepthBuffer&&Le.buffers.depth.setReversed(!0),et=new Ku(R),Ue=new f5,A=new P5(R,je,Le,Ue,qe,ze,et),M=new Gu(x),H=new Xu(x),te=new nl(R),We=new Bu(R,te),ie=new qu(R,te,et,We),ee=new Ju(R,ie,te,et),He=new Zu(R,qe,A),se=new Hu(Ue),we=new d5(x,M,H,je,qe,We,se),ce=new z5(x,Ue),me=new m5,Ze=new y5(je),Fe=new Ou(x,M,H,Le,ee,p,l),Me=new T5(x,ee,qe),D=new k5(R,et,qe,Le),xe=new zu(R,je,et),Je=new Yu(R,je,et),et.programs=we.programs,x.capabilities=qe,x.extensions=je,x.properties=Ue,x.renderLists=me,x.shadowMap=Me,x.state=Le,x.info=et}ge();const K=new O5(x,R);this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=je.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=je.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(S){S!==void 0&&(Z=S,this.setSize(B,F,!1))},this.getSize=function(S){return S.set(B,F)},this.setSize=function(S,N,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,F=N,t.width=Math.floor(S*Z),t.height=Math.floor(N*Z),V===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(B*Z,F*Z).floor()},this.setDrawingBufferSize=function(S,N,V){B=S,F=N,Z=V,t.width=Math.floor(S*V),t.height=Math.floor(N*V),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(_)},this.getViewport=function(S){return S.copy(q)},this.setViewport=function(S,N,V,X){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,N,V,X),Le.viewport(_.copy(q).multiplyScalar(Z).round())},this.getScissor=function(S){return S.copy(Q)},this.setScissor=function(S,N,V,X){S.isVector4?Q.set(S.x,S.y,S.z,S.w):Q.set(S,N,V,X),Le.scissor(y.copy(Q).multiplyScalar(Z).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(S){Le.setScissorTest(j=S)},this.setOpaqueSort=function(S){C=S},this.setTransparentSort=function(S){k=S},this.getClearColor=function(S){return S.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(S=!0,N=!0,V=!0){let X=0;if(S){let O=!1;if(T!==null){const ae=T.texture.format;O=ae===oo||ae===ao||ae===so}if(O){const ae=T.texture.type,pe=ae===Gn||ae===Mi||ae===_r||ae===Yi||ae===io||ae===ro,Ee=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Oe=Ee.r,ke=Ee.g,Re=Ee.b;pe?(f[0]=Oe,f[1]=ke,f[2]=Re,f[3]=Ae,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=Oe,g[1]=ke,g[2]=Re,g[3]=Ae,R.clearBufferiv(R.COLOR,0,g))}else X|=R.COLOR_BUFFER_BIT}N&&(X|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),me.dispose(),Ze.dispose(),Ue.dispose(),M.dispose(),H.dispose(),ee.dispose(),We.dispose(),D.dispose(),we.dispose(),K.dispose(),K.removeEventListener("sessionstart",tr),K.removeEventListener("sessionend",nr),xn.stop()};function ne(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=et.autoReset,N=Me.enabled,V=Me.autoUpdate,X=Me.needsUpdate,O=Me.type;ge(),et.autoReset=S,Me.enabled=N,Me.autoUpdate=V,Me.needsUpdate=X,Me.type=O}function _e(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Qe(S){const N=S.target;N.removeEventListener("dispose",Qe),vt(N)}function vt(S){xt(S),Ue.remove(S)}function xt(S){const N=Ue.get(S).programs;N!==void 0&&(N.forEach(function(V){we.releaseProgram(V)}),S.isShaderMaterial&&we.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,V,X,O,ae){N===null&&(N=Ne);const pe=O.isMesh&&O.matrixWorld.determinant()<0,Ee=si(S,N,V,X,O);Le.setMaterial(X,pe);let Ae=V.index,Oe=1;if(X.wireframe===!0){if(Ae=ie.getWireframeAttribute(V),Ae===void 0)return;Oe=2}const ke=V.drawRange,Re=V.attributes.position;let nt=ke.start*Oe,ut=(ke.start+ke.count)*Oe;ae!==null&&(nt=Math.max(nt,ae.start*Oe),ut=Math.min(ut,(ae.start+ae.count)*Oe)),Ae!==null?(nt=Math.max(nt,0),ut=Math.min(ut,Ae.count)):Re!=null&&(nt=Math.max(nt,0),ut=Math.min(ut,Re.count));const pt=ut-nt;if(pt<0||pt===1/0)return;We.setup(O,X,Ee,V,Ae);let jt,at=xe;if(Ae!==null&&(jt=te.get(Ae),at=Je,at.setIndex(jt)),O.isMesh)X.wireframe===!0?(Le.setLineWidth(X.wireframeLinewidth*Ke()),at.setMode(R.LINES)):at.setMode(R.TRIANGLES);else if(O.isLine){let Ie=X.linewidth;Ie===void 0&&(Ie=1),Le.setLineWidth(Ie*Ke()),O.isLineSegments?at.setMode(R.LINES):O.isLineLoop?at.setMode(R.LINE_LOOP):at.setMode(R.LINE_STRIP)}else O.isPoints?at.setMode(R.POINTS):O.isSprite&&at.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)at.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ie=O._multiDrawStarts,Nt=O._multiDrawCounts,ot=O._multiDrawCount,un=Ae?te.get(Ae).bytesPerElement:1,Si=Ue.get(X).currentProgram.getUniforms();for(let Qt=0;Qt<ot;Qt++)Si.setValue(R,"_gl_DrawID",Qt),at.render(Ie[Qt]/un,Nt[Qt])}else if(O.isInstancedMesh)at.renderInstances(nt,pt,O.count);else if(V.isInstancedBufferGeometry){const Ie=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nt=Math.min(V.instanceCount,Ie);at.renderInstances(nt,pt,Nt)}else at.render(nt,pt)};function tt(S,N,V){S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=Ht,S.needsUpdate=!0,st(S,N,V),S.side=ni,S.needsUpdate=!0,st(S,N,V),S.side=Nn):st(S,N,V)}this.compile=function(S,N,V=null){V===null&&(V=S),m=Ze.get(V),m.init(N),b.push(m),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),S!==V&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const X=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ae=O.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){const Ee=ae[pe];tt(Ee,V,O),X.add(Ee)}else tt(ae,V,O),X.add(ae)}),b.pop(),m=null,X},this.compileAsync=function(S,N,V=null){const X=this.compile(S,N,V);return new Promise(O=>{function ae(){if(X.forEach(function(pe){Ue.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){O(S);return}setTimeout(ae,10)}je.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let It=null;function ln(S){It&&It(S)}function tr(){xn.stop()}function nr(){xn.start()}const xn=new l2;xn.setAnimationLoop(ln),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(S){It=S,K.setAnimationLoop(S),S===null?xn.stop():xn.start()},K.addEventListener("sessionstart",tr),K.addEventListener("sessionend",nr),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(N),N=K.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,T),m=Ze.get(S,b.length),m.init(N),b.push(m),ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),oe.setFromProjectionMatrix(ue),Y=this.localClippingEnabled,W=se.init(this.clippingPlanes,Y),v=me.get(S,d.length),v.init(),d.push(v),K.enabled===!0&&K.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&Se(ae,N,-1/0,x.sortObjects)}Se(S,N,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(C,k),Xe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xe&&Fe.addToRenderList(v,S),this.info.render.frame++,W===!0&&se.beginShadows();const V=m.state.shadowsArray;Me.render(V,S,N),W===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,O=v.transmissive;if(m.setupLights(),N.isArrayCamera){const ae=N.cameras;if(O.length>0)for(let pe=0,Ee=ae.length;pe<Ee;pe++){const Ae=ae[pe];be(X,O,S,Ae)}Xe&&Fe.render(S);for(let pe=0,Ee=ae.length;pe<Ee;pe++){const Ae=ae[pe];Ge(v,S,Ae,Ae.viewport)}}else O.length>0&&be(X,O,S,N),Xe&&Fe.render(S),Ge(v,S,N);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(x,S,N),We.resetDefaultState(),L=-1,J=null,b.pop(),b.length>0?(m=b[b.length-1],W===!0&&se.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Se(S,N,V,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||oe.intersectsSprite(S)){X&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ue);const pe=ee.update(S),Ee=S.material;Ee.visible&&v.push(S,pe,Ee,V,Pe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||oe.intersectsObject(S))){const pe=ee.update(S),Ee=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Pe.copy(pe.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(ue)),Array.isArray(Ee)){const Ae=pe.groups;for(let Oe=0,ke=Ae.length;Oe<ke;Oe++){const Re=Ae[Oe],nt=Ee[Re.materialIndex];nt&&nt.visible&&v.push(S,pe,nt,V,Pe.z,Re)}}else Ee.visible&&v.push(S,pe,Ee,V,Pe.z,null)}}const ae=S.children;for(let pe=0,Ee=ae.length;pe<Ee;pe++)Se(ae[pe],N,V,X)}function Ge(S,N,V,X){const O=S.opaque,ae=S.transmissive,pe=S.transparent;m.setupLightsView(V),W===!0&&se.setGlobalState(x.clippingPlanes,V),X&&Le.viewport(_.copy(X)),O.length>0&&At(O,N,V),ae.length>0&&At(ae,N,V),pe.length>0&&At(pe,N,V),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function be(S,N,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new yi(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?xr:Gn,minFilter:vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ae=m.state.transmissionRenderTarget[X.id],pe=X.viewport||_;ae.setSize(pe.z,pe.w);const Ee=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(I),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Fe.render(V);const Ae=x.toneMapping;x.toneMapping=Qn;const Oe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),W===!0&&se.setGlobalState(x.clippingPlanes,X),At(S,V,X),A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae),je.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Re=0,nt=N.length;Re<nt;Re++){const ut=N[Re],pt=ut.object,jt=ut.geometry,at=ut.material,Ie=ut.group;if(at.side===Nn&&pt.layers.test(X.layers)){const Nt=at.side;at.side=Ht,at.needsUpdate=!0,Ut(pt,V,X,jt,at,Ie),at.side=Nt,at.needsUpdate=!0,ke=!0}}ke===!0&&(A.updateMultisampleRenderTarget(ae),A.updateRenderTargetMipmap(ae))}x.setRenderTarget(Ee),x.setClearColor(I,G),Oe!==void 0&&(X.viewport=Oe),x.toneMapping=Ae}function At(S,N,V){const X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ae=S.length;O<ae;O++){const pe=S[O],Ee=pe.object,Ae=pe.geometry,Oe=X===null?pe.material:X,ke=pe.group;Ee.layers.test(V.layers)&&Ut(Ee,N,V,Ae,Oe,ke)}}function Ut(S,N,V,X,O,ae){S.onBeforeRender(x,N,V,X,O,ae),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,N,V,X,S,ae),O.transparent===!0&&O.side===Nn&&O.forceSinglePass===!1?(O.side=Ht,O.needsUpdate=!0,x.renderBufferDirect(V,N,X,O,S,ae),O.side=ni,O.needsUpdate=!0,x.renderBufferDirect(V,N,X,O,S,ae),O.side=Nn):x.renderBufferDirect(V,N,X,O,S,ae),S.onAfterRender(x,N,V,X,O,ae)}function st(S,N,V){N.isScene!==!0&&(N=Ne);const X=Ue.get(S),O=m.state.lights,ae=m.state.shadowsArray,pe=O.state.version,Ee=we.getParameters(S,O.state,ae,N,V),Ae=we.getProgramCacheKey(Ee);let Oe=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?H:M).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",Qe),Oe=new Map,X.programs=Oe);let ke=Oe.get(Ae);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===pe)return $t(S,Ee),ke}else Ee.uniforms=we.getUniforms(S),S.onBeforeCompile(Ee,x),ke=we.acquireProgram(Ee,Ae),Oe.set(Ae,ke),X.uniforms=Ee.uniforms;const Re=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=se.uniform),$t(S,Ee),X.needsLights=cn(S),X.lightsStateVersion=pe,X.needsLights&&(Re.ambientLightColor.value=O.state.ambient,Re.lightProbe.value=O.state.probe,Re.directionalLights.value=O.state.directional,Re.directionalLightShadows.value=O.state.directionalShadow,Re.spotLights.value=O.state.spot,Re.spotLightShadows.value=O.state.spotShadow,Re.rectAreaLights.value=O.state.rectArea,Re.ltc_1.value=O.state.rectAreaLTC1,Re.ltc_2.value=O.state.rectAreaLTC2,Re.pointLights.value=O.state.point,Re.pointLightShadows.value=O.state.pointShadow,Re.hemisphereLights.value=O.state.hemi,Re.directionalShadowMap.value=O.state.directionalShadowMap,Re.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Re.spotShadowMap.value=O.state.spotShadowMap,Re.spotLightMatrix.value=O.state.spotLightMatrix,Re.spotLightMap.value=O.state.spotLightMap,Re.pointShadowMap.value=O.state.pointShadowMap,Re.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function Mt(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=ts.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function $t(S,N){const V=Ue.get(S);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function si(S,N,V,X,O){N.isScene!==!0&&(N=Ne),A.resetTextureUnits();const ae=N.fog,pe=X.isMeshStandardMaterial?N.environment:null,Ee=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ri,Ae=(X.isMeshStandardMaterial?H:M).get(X.envMap||pe),Oe=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ke=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,ut=!!V.morphAttributes.color;let pt=Qn;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pt=x.toneMapping);const jt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,at=jt!==void 0?jt.length:0,Ie=Ue.get(X),Nt=m.state.lights;if(W===!0&&(Y===!0||S!==J)){const rn=S===J&&X.id===L;se.setState(X,S,rn)}let ot=!1;X.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Nt.state.version||Ie.outputColorSpace!==Ee||O.isBatchedMesh&&Ie.batching===!1||!O.isBatchedMesh&&Ie.batching===!0||O.isBatchedMesh&&Ie.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ie.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ie.instancing===!1||!O.isInstancedMesh&&Ie.instancing===!0||O.isSkinnedMesh&&Ie.skinning===!1||!O.isSkinnedMesh&&Ie.skinning===!0||O.isInstancedMesh&&Ie.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ie.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ie.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ie.instancingMorph===!1&&O.morphTexture!==null||Ie.envMap!==Ae||X.fog===!0&&Ie.fog!==ae||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==se.numPlanes||Ie.numIntersection!==se.numIntersection)||Ie.vertexAlphas!==Oe||Ie.vertexTangents!==ke||Ie.morphTargets!==Re||Ie.morphNormals!==nt||Ie.morphColors!==ut||Ie.toneMapping!==pt||Ie.morphTargetsCount!==at)&&(ot=!0):(ot=!0,Ie.__version=X.version);let un=Ie.currentProgram;ot===!0&&(un=st(X,N,O));let Si=!1,Qt=!1,xs=!1;const yt=un.getUniforms(),Wn=Ie.uniforms;if(Le.useProgram(un.program)&&(Si=!0,Qt=!0,xs=!0),X.id!==L&&(L=X.id,Qt=!0),Si||J!==S){qe.reverseDepthBuffer?(he.copy(S.projectionMatrix),P0(he),L0(he),yt.setValue(R,"projectionMatrix",he)):yt.setValue(R,"projectionMatrix",S.projectionMatrix),yt.setValue(R,"viewMatrix",S.matrixWorldInverse);const rn=yt.map.cameraPosition;rn!==void 0&&rn.setValue(R,De.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&yt.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,Qt=!0,xs=!0)}if(O.isSkinnedMesh){yt.setOptional(R,O,"bindMatrix"),yt.setOptional(R,O,"bindMatrixInverse");const rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),yt.setValue(R,"boneTexture",rn.boneTexture,A))}O.isBatchedMesh&&(yt.setOptional(R,O,"batchingTexture"),yt.setValue(R,"batchingTexture",O._matricesTexture,A),yt.setOptional(R,O,"batchingIdTexture"),yt.setValue(R,"batchingIdTexture",O._indirectTexture,A),yt.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&yt.setValue(R,"batchingColorTexture",O._colorsTexture,A));const Ms=V.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&He.update(O,V,un),(Qt||Ie.receiveShadow!==O.receiveShadow)&&(Ie.receiveShadow=O.receiveShadow,yt.setValue(R,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Wn.envMap.value=Ae,Wn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Wn.envMapIntensity.value=N.environmentIntensity),Qt&&(yt.setValue(R,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&Rn(Wn,xs),ae&&X.fog===!0&&ce.refreshFogUniforms(Wn,ae),ce.refreshMaterialUniforms(Wn,X,Z,F,m.state.transmissionRenderTarget[S.id]),ts.upload(R,Mt(Ie),Wn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ts.upload(R,Mt(Ie),Wn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(R,"center",O.center),yt.setValue(R,"modelViewMatrix",O.modelViewMatrix),yt.setValue(R,"normalMatrix",O.normalMatrix),yt.setValue(R,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let ys=0,A2=rn.length;ys<A2;ys++){const _o=rn[ys];D.update(_o,un),D.bind(_o,un)}}return un}function Rn(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function cn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,N,V){Ue.get(S.texture).__webglTexture=N,Ue.get(S.depthTexture).__webglTexture=V;const X=Ue.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const V=Ue.get(S);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,V=0){T=S,P=N,w=V;let X=!0,O=null,ae=!1,pe=!1;if(S){const Ae=Ue.get(S);if(Ae.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Ae.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Ae.__hasExternalTextures)A.rebindTextures(S,Ue.get(S.texture).__webglTexture,Ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Re=S.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&Ue.has(Re)&&(S.width!==Re.image.width||S.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Oe=S.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(pe=!0);const ke=Ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?O=ke[N][V]:O=ke[N],ae=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?O=Ue.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[V]:O=ke,_.copy(S.viewport),y.copy(S.scissor),z=S.scissorTest}else _.copy(q).multiplyScalar(Z).floor(),y.copy(Q).multiplyScalar(Z).floor(),z=j;if(Le.bindFramebuffer(R.FRAMEBUFFER,O)&&X&&Le.drawBuffers(S,O),Le.viewport(_),Le.scissor(y),Le.setScissorTest(z),ae){const Ae=Ue.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,V)}else if(pe){const Ae=Ue.get(S.texture),Oe=N||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ae.__webglTexture,V||0,Oe)}L=-1},this.readRenderTargetPixels=function(S,N,V,X,O,ae,pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Ee=Ee[pe]),Ee){Le.bindFramebuffer(R.FRAMEBUFFER,Ee);try{const Ae=S.texture,Oe=Ae.format,ke=Ae.type;if(!qe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&V>=0&&V<=S.height-O&&R.readPixels(N,V,X,O,ze.convert(Oe),ze.convert(ke),ae)}finally{const Ae=T!==null?Ue.get(T).__webglFramebuffer:null;Le.bindFramebuffer(R.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,N,V,X,O,ae,pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(Ee=Ee[pe]),Ee){const Ae=S.texture,Oe=Ae.format,ke=Ae.type;if(!qe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-X&&V>=0&&V<=S.height-O){Le.bindFramebuffer(R.FRAMEBUFFER,Ee);const Re=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Re),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),R.readPixels(N,V,X,O,ze.convert(Oe),ze.convert(ke),0);const nt=T!==null?Ue.get(T).__webglFramebuffer:null;Le.bindFramebuffer(R.FRAMEBUFFER,nt);const ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await C0(R,ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Re),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.deleteBuffer(Re),R.deleteSync(ut),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,V=0){S.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-V),O=Math.floor(S.image.width*X),ae=Math.floor(S.image.height*X),pe=N!==null?N.x:0,Ee=N!==null?N.y:0;A.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,pe,Ee,O,ae),Le.unbindTexture()},this.copyTextureToTexture=function(S,N,V=null,X=null,O=0){S.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],N=arguments[2],O=arguments[3]||0,V=null);let ae,pe,Ee,Ae,Oe,ke;V!==null?(ae=V.max.x-V.min.x,pe=V.max.y-V.min.y,Ee=V.min.x,Ae=V.min.y):(ae=S.image.width,pe=S.image.height,Ee=0,Ae=0),X!==null?(Oe=X.x,ke=X.y):(Oe=0,ke=0);const Re=ze.convert(N.format),nt=ze.convert(N.type);A.setTexture2D(N,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const ut=R.getParameter(R.UNPACK_ROW_LENGTH),pt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),jt=R.getParameter(R.UNPACK_SKIP_PIXELS),at=R.getParameter(R.UNPACK_SKIP_ROWS),Ie=R.getParameter(R.UNPACK_SKIP_IMAGES),Nt=S.isCompressedTexture?S.mipmaps[O]:S.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,Nt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Nt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ee),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ae),S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,O,Oe,ke,ae,pe,Re,nt,Nt.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,O,Oe,ke,Nt.width,Nt.height,Re,Nt.data):R.texSubImage2D(R.TEXTURE_2D,O,Oe,ke,ae,pe,Re,nt,Nt),R.pixelStorei(R.UNPACK_ROW_LENGTH,ut),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,at),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ie),O===0&&N.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),Le.unbindTexture()},this.copyTextureToTexture3D=function(S,N,V=null,X=null,O=0){S.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,X=arguments[1]||null,S=arguments[2],N=arguments[3],O=arguments[4]||0);let ae,pe,Ee,Ae,Oe,ke,Re,nt,ut;const pt=S.isCompressedTexture?S.mipmaps[O]:S.image;V!==null?(ae=V.max.x-V.min.x,pe=V.max.y-V.min.y,Ee=V.max.z-V.min.z,Ae=V.min.x,Oe=V.min.y,ke=V.min.z):(ae=pt.width,pe=pt.height,Ee=pt.depth,Ae=0,Oe=0,ke=0),X!==null?(Re=X.x,nt=X.y,ut=X.z):(Re=0,nt=0,ut=0);const jt=ze.convert(N.format),at=ze.convert(N.type);let Ie;if(N.isData3DTexture)A.setTexture3D(N,0),Ie=R.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)A.setTexture2DArray(N,0),Ie=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const Nt=R.getParameter(R.UNPACK_ROW_LENGTH),ot=R.getParameter(R.UNPACK_IMAGE_HEIGHT),un=R.getParameter(R.UNPACK_SKIP_PIXELS),Si=R.getParameter(R.UNPACK_SKIP_ROWS),Qt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ae),R.pixelStorei(R.UNPACK_SKIP_ROWS,Oe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ke),S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Ie,O,Re,nt,ut,ae,pe,Ee,jt,at,pt.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Ie,O,Re,nt,ut,ae,pe,Ee,jt,pt.data):R.texSubImage3D(Ie,O,Re,nt,ut,ae,pe,Ee,jt,at,pt),R.pixelStorei(R.UNPACK_ROW_LENGTH,Nt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ot),R.pixelStorei(R.UNPACK_SKIP_PIXELS,un),R.pixelStorei(R.UNPACK_SKIP_ROWS,Si),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qt),O===0&&N.generateMipmaps&&R.generateMipmap(Ie),Le.unbindTexture()},this.initRenderTarget=function(S){Ue.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Le.unbindTexture()},this.resetState=function(){P=0,w=0,T=null,Le.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===lo?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===ms?"display-p3":"srgb"}}class m2 extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hr extends Zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}class G5 extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _1=new mt,Ka=new e2,Xr=new gs,$r=new U;class vs extends Ot{constructor(e=new Gt,t=new G5){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Xr.radius+=s,e.ray.intersectsSphere(Xr)===!1)return;_1.copy(r).invert(),Ka.copy(e.ray).applyMatrix4(_1);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,v=f;g<v;g++){const m=c.getX(g);$r.fromBufferAttribute(h,m),v1($r,m,l,r,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=p,v=f;g<v;g++)$r.fromBufferAttribute(h,g),v1($r,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function v1(i,e,t,n,r,s,a){const o=Ka.distanceSqToPoint(i);if(o<t){const l=new U;Ka.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);const u=n[r],p=n[r+1]-u,f=(a-u)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new U,r=[],s=[],a=[],o=new U,l=new mt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ft(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ft(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class g2 extends wn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Be){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class V5 extends g2{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ho(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;p*=u,f*=u,r(a,o,p,f)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const qr=new U,ea=new ho,ta=new ho,na=new ho;class W5 extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(qr.subVectors(r[0],r[1]).add(r[0]),c=qr);const h=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(qr.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=qr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ea.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,g,v,m),ta.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,g,v,m),na.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),ta.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),na.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(ea.calc(l),ta.calc(l),na.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function x1(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function X5(i,e){const t=1-i;return t*t*e}function $5(i,e){return 2*(1-i)*i*e}function q5(i,e){return i*i*e}function dr(i,e,t,n){return X5(i,e)+$5(i,t)+q5(i,n)}function Y5(i,e){const t=1-i;return t*t*t*e}function K5(i,e){const t=1-i;return 3*t*t*i*e}function Z5(i,e){return 3*(1-i)*i*i*e}function J5(i,e){return i*i*i*e}function fr(i,e,t,n,r){return Y5(i,e)+K5(i,t)+Z5(i,n)+J5(i,r)}class j5 extends wn{constructor(e=new Be,t=new Be,n=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Be){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,r.x,s.x,a.x,o.x),fr(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Q5 extends wn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fr(e,r.x,s.x,a.x,o.x),fr(e,r.y,s.y,a.y,o.y),fr(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class e4 extends wn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class t4 extends wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class n4 extends wn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,r.x,s.x,a.x),dr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _2 extends wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(dr(e,r.x,s.x,a.x),dr(e,r.y,s.y,a.y),dr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class i4 extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(x1(o,l.x,c.x,u.x,h.x),x1(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Be().fromArray(r))}return this}}var r4=Object.freeze({__proto__:null,ArcCurve:V5,CatmullRomCurve3:W5,CubicBezierCurve:j5,CubicBezierCurve3:Q5,EllipseCurve:g2,LineCurve:e4,LineCurve3:t4,QuadraticBezierCurve:n4,QuadraticBezierCurve3:_2,SplineCurve:i4});class fo extends Gt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const p=(t-e)/r,f=new U,g=new Be;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const d=s+m/n*a;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=p}for(let v=0;v<r;v++){const m=v*(n+1);for(let d=0;d<n;d++){const b=d+m,x=b,E=b+n+1,P=b+n+2,w=b+1;o.push(x,E,w),o.push(E,P,w)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wi extends Gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new U,p=new U,f=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const b=[],x=d/n;let E=0;d===0&&a===0?E=.5/t:d===n&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){const w=P/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),m.push(w+E,1-x),b.push(c++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){const x=u[d][b+1],E=u[d][b],P=u[d+1][b],w=u[d+1][b+1];(d!==0||a>0)&&f.push(x,E,w),(d!==n-1||l<Math.PI)&&f.push(E,P,w)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class po extends Gt{constructor(e=new _2(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new U,l=new U,c=new Be;let u=new U;const h=[],p=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(p,3)),this.setAttribute("uv",new ct(f,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),d()}function m(x){u=e.getPointAt(x/t,u);const E=a.normals[x],P=a.binormals[x];for(let w=0;w<=r;w++){const T=w/r*Math.PI*2,L=Math.sin(T),J=-Math.cos(T);l.x=J*E.x+L*P.x,l.y=J*E.y+L*P.y,l.z=J*E.z+L*P.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let E=1;E<=r;E++){const P=(r+1)*(x-1)+(E-1),w=(r+1)*x+(E-1),T=(r+1)*x+E,L=(r+1)*(x-1)+E;g.push(P,w,L),g.push(w,T,L)}}function b(){for(let x=0;x<=t;x++)for(let E=0;E<=r;E++)c.x=x/t,c.y=E/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new po(new r4[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class s4 extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=K1,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mo extends s4{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class a4 extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ia=new mt,M1=new U,y1=new U;class o4{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;M1.setFromMatrixPosition(e.matrixWorld),t.position.copy(M1),y1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y1),t.updateMatrixWorld(),ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class l4 extends o4{constructor(){super(new c2(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c4 extends a4{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new l4}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class v2 extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);const ht=Math.PI/180,Xt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>i+(e-i)*t;function xi(i,e,t=1){const n=i*ht,r=e*ht;return new U(Math.cos(n)*Math.sin(r),Math.sin(n),Math.cos(n)*Math.cos(r)).multiplyScalar(t)}function u4(i,e,t,n,r=new U){if(t<1e-6)return r.copy(i);const s=Math.sin(t);return r.copy(i).multiplyScalar(Math.sin((1-n)*t)/s).addScaledVector(e,Math.sin(n*t)/s)}function go(i,e,t,n,r){const s=Xt(i);if(s===0||s===1)return s;const a=(c,u,h)=>((1-c)*(3*u*(1-c)+3*h*c)+c*c)*c;let o=0,l=1;for(let c=0;c<12;c++){const u=(o+l)/2;a(u,e,n)<s?o=u:l=u}return a((o+l)/2,t,r)}const zn=i=>go(i,.22,1,.36,1),x2=i=>go(i,.65,0,.35,1),h4=`
float easeOut(float p) {
  p = clamp(p, 0.0, 1.0);
  if (p == 0.0 || p == 1.0) return p;
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 10; i++) {
    float t = (lo + hi) * 0.5;
    float s = 1.0 - t;
    float x = (s * (0.66 * s + 1.08 * t) + t * t) * t;
    if (x < p) lo = t; else hi = t;
  }
  return 1.0 - pow(1.0 - (lo + hi) * 0.5, 3.0);
}
`;function d4(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Gt;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let p=0;p<i.length;++p){const f=i[p].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[p].attributes.position.count}l.setIndex(h)}for(const u in s){const h=S1(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){const f=[];for(let v=0;v<a[u].length;++v)f.push(a[u][v][p]);const g=S1(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function S1(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Zt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<t;g++){const v=u.getComponent(p,g);o.setComponent(p+h,g,v)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}const E1=new Map(R2.map(i=>[i.id,i])),Oi={theme:new Ce("#2D58C0"),mist:new Ce("#839CD8"),tail:new Ce("#4B73D2"),head:new Ce("#FFFFFF")},ra=7,Vt=Ja.length;class f4 extends wn{constructor(t,n){super();Te(this,"angle");Te(this,"height");this.start=t,this.end=n,this.angle=t.angleTo(n),this.height=Xt(.05+this.angle*.26,.07,.3)}getPoint(t,n=new U){return u4(this.start,this.end,this.angle,t,n).multiplyScalar(1+this.height*Math.sin(Math.PI*t))}}function p4(){const i=[...new Set(C2)],e=Math.min(i.length,2+Math.floor(Math.random()*2));return Array.from({length:e},()=>i.splice(Math.floor(Math.random()*i.length),1)[0])}function m4(i=!1){const e=Ja.map(([I,G,B],F)=>{const Z=E1.get(I),C=E1.get(G),k=new f4(xi(Z.lat,Z.lng),xi(C.lat,C.lng));return{from:Z,to:C,trunk:!!B,curve:k,began:-1,next:2400+F*135,landed:-1/0,lastStart:-1/0}}),t=new Float32Array(Vt),n=new Float32Array(Vt),r=new Float32Array(Vt).fill(-1),s=new Float32Array(Vt),a=new Float32Array(Vt),o=new Float32Array(Vt),l=new Float32Array(Vt),c=e.map(({curve:I,trunk:G},B)=>{const F=new po(I,63,.0024*(G?1.6:1),5,!1),{count:Z}=F.getAttribute("position");F.setAttribute("route",new ct(new Float32Array(Z).fill(B),1)),F.setAttribute("trunk",new ct(new Float32Array(Z).fill(G?1:0),1));const C=F.getAttribute("uv"),k=Float32Array.from({length:Z},(q,Q)=>{const j=I.getUtoTmapping(C.getX(Q),0);return go(j,0,.65,1,.35)*(1800+I.angle*900)});return F.setAttribute("passage",new ct(k,1)),F}),u=d4(c);c.forEach(I=>I.dispose());const h=new Bt({transparent:!0,depthWrite:!1,uniforms:{draw:{value:t},baseAlpha:{value:n},headAt:{value:r},elapsed:{value:o},previous:{value:l},startBlue:{value:Oi.theme},endBlue:{value:Oi.mist},tailBlue:{value:Oi.tail}},vertexShader:`
      attribute float route, trunk, passage;
      uniform float draw[${Vt}], baseAlpha[${Vt}], headAt[${Vt}], elapsed[${Vt}], previous[${Vt}];
      varying vec2 ages;
      varying float depth, t, revealed, base, comet, mainline;
      void main() {
        vec4 view = modelViewMatrix * vec4(position,1.0);
        vec4 surface = modelViewMatrix * vec4(normalize(position),1.0);
        depth = dot(normalize(normalMatrix * position), normalize(-surface.xyz));
        t = uv.x; revealed = draw[int(route)]; base = baseAlpha[int(route)]; comet = headAt[int(route)]; mainline = trunk;
        ages = vec2(elapsed[int(route)], previous[int(route)]) - passage;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform vec3 startBlue, endBlue, tailBlue;
      varying float depth, t, revealed, base, comet, mainline;
      varying vec2 ages;
      void main() {
        if (depth <= -.25 || t > revealed) discard;
        float visibility = mix(.12, 1.0, max(0.0, depth)) * smoothstep(-.25, .15, depth);
        float lag = comet - t;
        float trail = (lag >= 0.0 && lag <= .16) ? 1.0 - smoothstep(0.0, .16, lag) : 0.0;
        vec3 ordinary = mix(startBlue, endBlue, t);
        vec3 cargo = mix(tailBlue, startBlue, trail);
        float age = ages.x >= 0. ? ages.x : ages.y;
        float afterglow = step(0., age) * (1. - smoothstep(0., 1200., age));
        gl_FragColor = vec4(mix(ordinary, cargo, trail), visibility * min(1., mix(base + .35 * afterglow, .82 + .164 * mainline, trail)));
        #include <colorspace_fragment>
      }`}),p=new Et(u,h);p.renderOrder=3;const f=new Float32Array(ra*3),g=new Float32Array(ra),v=new Gt,m=new Zt(f,3).setUsage(Co),d=new Zt(g,1).setUsage(Co);v.setAttribute("position",m),v.setAttribute("brightness",d);const b=new Bt({uniforms:{dpr:{value:1},blue:{value:Oi.mist},white:{value:Oi.head}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float dpr;
      attribute float brightness;
      varying float visible, power;
      void main() {
        vec4 surface = modelViewMatrix * vec4(normalize(position), 1.0);
        visible = dot(normalize(normalMatrix * position), normalize(-surface.xyz));
        power = brightness;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        gl_PointSize = 10.0 * dpr * mix(1.0, 1.15, step(1.1, brightness));
      }`,fragmentShader:`
      uniform vec3 blue, white;
      varying float visible, power;
      void main() {
        if (visible <= -.25) discard;
        float r = length(gl_PointCoord - .5) * 2.0;
        float bloom = 1.0 - smoothstep(0.0, 1.0, r);
        float alpha = min(1.0, (0.55 + .45 * max(0.0, visible)) * bloom * power * smoothstep(-.25, .15, visible));
        if (alpha < .01) discard;
        gl_FragColor = vec4(mix(white, blue, smoothstep(.10, .42, r)), alpha);
        #include <colorspace_fragment>
      }`}),x=new vs(v,b);x.frustumCulled=!1,x.renderOrder=6;const E=new fo(.94,1,48),P=new v2;P.index=E.index,P.setAttribute("position",E.attributes.position),P.setAttribute("anchor",new hr(new Float32Array(e.flatMap(I=>I.curve.end.toArray())),3)),P.setAttribute("route",new hr(new Float32Array(e.map((I,G)=>G)),1)),P.instanceCount=Vt,E.dispose();const w=new Bt({uniforms:{radius:{value:s},alpha:{value:a},blue:{value:Oi.theme}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 anchor;
      attribute float route;
      uniform float radius[${Vt}], alpha[${Vt}];
      varying float opacity, depth;
      void main() {
        vec3 tangent = normalize(cross(vec3(0.0, 1.0, 0.0), anchor));
        vec3 bitangent = cross(anchor, tangent);
        vec4 view = modelViewMatrix * vec4(anchor * 1.003 + radius[int(route)] * (position.x * tangent + position.y * bitangent), 1.0);
        opacity = alpha[int(route)];
        depth = dot(normalize(normalMatrix * anchor), normalize(-view.xyz));
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform vec3 blue;
      varying float opacity, depth;
      void main() {
        if (depth < 0.0 || opacity <= 0.0) discard;
        gl_FragColor = vec4(blue, opacity * mix(.12, 1.0, depth));
        #include <colorspace_fragment>
      }`}),T=new Et(P,w);T.frustumCulled=!1,T.renderOrder=5;const L=new U,J=[],_=Float32Array.from(e,I=>I.trunk?.55:.32);let y="",z=0;return{mesh:p,sparks:x,ripples:T,landings:J,resize(I){b.uniforms.dpr.value=I},update(I,G,B,F){G!==y&&(_.set(n),z=I,y=G);const Z=F?1:zn((I-z)/300),C=B?4:ra,k=j=>!i||j.from.id===G||j.to.id===G;let q=0;for(const j of e)if(!(j.began<0)){if(!k(j)){j.began=-1,j.lastStart=-1/0,j.landed=-1/0;continue}F||I>=j.began+1800+j.curve.angle*900?(j.lastStart=j.began,j.began=-1,j.next=I+600+Math.random()*1600,F||(j.landed=I,J.push({from:j.from,to:j.to,location:j.curve.end,time:I,used:!1}))):q>=C?(j.began=-1,j.next=I+600+Math.random()*1600):q++}for(;J.length&&I-J[0].time>4500;)J.shift();for(;!F&&q<C;){let j;for(const oe of e)k(oe)&&oe.began<0&&oe.next<=I&&(!j||oe.next<j.next)&&(j=oe);if(!j)break;j.began=I,q++}let Q=0;e.forEach((j,oe)=>{t[oe]=F?1:zn((I-1800-oe*40)/800);const W=G?j.from.id===G||j.to.id===G?.85:i?.1:.14:j.trunk?.55:.32;n[oe]=gt(_[oe],W,Z),o[oe]=!F&&j.began>=0?I-j.began:-1,l[oe]=!F&&k(j)&&Number.isFinite(j.lastStart)?I-j.lastStart:-1;const Y=zn((I-j.landed)/900);if(s[oe]=.05*Y,a[oe]=F||!k(j)?0:.5*(1-Y),F||j.began<0){r[oe]=-1;return}r[oe]=x2((I-j.began)/(1800+j.curve.angle*900)),j.curve.getPoint(r[oe],L).toArray(f,Q*3),g[Q]=j.trunk?1.2:1,Q++}),v.setDrawRange(0,Q),m.needsUpdate=Q>0,d.needsUpdate=Q>0,x.visible=Q>0,T.visible=!F&&a.some(j=>j>0)}}}class g4{constructor(){Te(this,"lng",95*ht);Te(this,"lat",22*ht);Te(this,"tiltX",0);Te(this,"tiltY",0);Te(this,"mouseX",0);Te(this,"mouseY",0);Te(this,"dragging",!1);Te(this,"moved",!1);Te(this,"movedAt",0);Te(this,"lastX",0);Te(this,"lastY",0);Te(this,"velocityX",0);Te(this,"velocityY",0);Te(this,"released",-1/0);Te(this,"slow",1);Te(this,"slowStart",1);Te(this,"slowChanged",0);Te(this,"hover",!1)}start(e,t,n){this.dragging=!0,this.moved=!1,this.movedAt=n,this.lastX=e,this.lastY=t,this.velocityX=this.velocityY=0}move(e,t,n,r){if(!this.dragging)return;const s=e-this.lastX,a=t-this.lastY,o=Math.PI/r,l=Xt((n-this.movedAt)/1e3,1/120,.1);Math.abs(s)+Math.abs(a)>2&&(this.moved=!0),this.lng-=s*o,this.lat=Xt(this.lat+a*o,-30*ht,30*ht),this.velocityX=Xt(-s*o/l,-8,8),this.velocityY=Xt(a*o/l,-8,8),this.lastX=e,this.lastY=t,this.movedAt=n}end(e){this.dragging&&(e-this.movedAt>90&&(this.velocityX=this.velocityY=0),this.moved&&(this.released=e),this.dragging=!1)}update(e,t,n,r,s){if(n!==this.hover&&(this.hover=n,this.slowStart=this.slow,this.slowChanged=e),this.slow=gt(this.slowStart,+!n,zn((e-this.slowChanged)/(n?400:600))),!s&&!this.dragging){const l=Math.pow(.92,t*60),c=(1-l)/(-60*Math.log(.92));this.lng+=this.velocityX*c,this.lat=Xt(this.lat+this.velocityY*c,-30*ht,30*ht),this.velocityX*=l,this.velocityY*=l,this.lng+=.045*t*zn((e-this.released-2500)/1200)*this.slow}const a=1-Math.pow(.94,t*60),o=r||s;this.dragging||(this.tiltX=gt(this.tiltX,o?0:this.mouseX*5*ht,a),this.tiltY=gt(this.tiltY,o?0:this.mouseY*4*ht,a))}}const _4=[8316,-3134,-29,-1240,-11,-3246,-7,5252,-27,-1240,-10,-3246,-26,-1240,-6,5252,-10,-3246,-15,2006,-10,-3246,-15,2007,-9,-3247,-5,5253,-15,2006,-9,-3246,-8,-3246,-6,5252,-8,-3246,-14,2006,-8,-3246,-6,5252,-8,-3246,-13,2006,-5,5253,-3,-8499,-8,-3246,-5,5253,-2,13750,-6,-16997,-5,5253,-8,-3246,-8,-3246,-4,5252,-5,5252,-15,-6492,-8,-3246,-4,5252,-5,5253,-3,-8499,-7,-3246,-5,5252,-1,13751,-3,-8498,-7,-3247,-3,-8498,-5,5252,-7,-3246,-4,5253,-5,5252,-2,-8499,-12,2007,-7,-3246,-4,5252,-7,-3246,-7,-3246,-4,5252,-1,13751,-3,-8499,-3,-8498,-7,-3246,-4,5252,-7,-3246,-4,5252,-6,-3246,-11,2006,-10,2007,-7,-3247,-10,2007,-7,-3246,-10,2006,-7,-3246,-3,5252,-7,-3246,-10,2006,-3,5252,-13,-6492,-6,-3246,-4,5252,-6,-3246,-6,-3246,-4,5252,-9,2007,-6,-3246,-6,-3247,-4,5253,-1,13751,-1,-22250,-4,5253,-9,2006,-6,-3246,-3,5252,-2,13751,-4,-16997,-6,-3246,-4,5252,-6,10505,-3,-8499,-6,-3246,-9,2006,-1,13751,-13,-14990,-7,10504,-2,-8498,-1,13751,-5,-16997,-5,-3246,-4,5252,-1,13751,-10,-20243,-3,5252,-4,19003,-1,-22249,-4,5252,-1,13751,-1,-22249,-9,2006,-3,5252,-1,13751,-3,5252,-4,-16997,-3,-8498,-3,5252,-5,-3246,-3,5253,-1,13750,-10,-20243,-3,5253,-1,13750,-3,5253,-2,-8499,-2,-8498,-1,13751,-2,-22250,-8,2007,-3,5252,-1,13751,-12,-14991,-6,-3246,-3,5252,-1,13751,-12,-14991,-1,13751,-7,-11744,-5,-3247,-8,2007,-1,13750,-1,-22249,-11,7259,-1,13751,-5,-3247,-2,-8498,-1,13751,-9,-20243,-3,5252,-1,13751,-7,-11745,-5,-3246,0,13751,-7,-11745,-1,13751,-1,-22249,-7,24255,-1,-22249,-3,5252,-1,13751,-4,-16997,-3,5253,0,13750,-12,-14990,-1,13751,-1,-22250,-10,7259,-1,13751,-4,-16997,-1,13751,-2,-8499,-1,13751,-1,-22249,-6,24255,-1,-22249,-3,5252,-1,13751,-7,2006,-1,-22249,-4,19003,-4,-16997,-2,5252,-1,13751,-1,-22249,-4,19003,-3,5252,-1,-22249,-2,5253,-1,13750,-3,5253,-4,-16997,-1,13751,-1,-22250,-10,7259,-1,13751,0,-22250,-7,24256,-3,-16997,-1,13751,-4,-16997,-1,13751,-2,-8499,0,13751,-1,-22249,-4,19003,-3,5252,-1,-22249,-2,5252,-1,13751,-3,5252,-1,-22249,-2,5252,-1,13751,-1,-22249,-4,19003,-3,-16997,-3,5253,-1,13750,-1,-22249,-6,24256,-3,-16997,-1,13750,-3,5253,-1,-22249,-2,5252,-1,13751,-1,-22250,-6,24256,-1,-22249,-3,5252,-1,13751,-2,5252,-1,-22249,-3,19003,-1,-22249,-3,5252,-1,13751,-2,5252,-1,-22249,-3,5252,-1,13751,-1,-22249,-3,19003,-3,5252,0,-22249,-3,5252,-1,13751,-2,5252,-1,-22249,-3,5253,-1,13750,-1,-22249,-3,19003,-6,-11744,-1,13750,-2,5253,-3,-30748,-1,27502,-4,-16997,-1,13751,-2,5252,-1,-22249,-1,13750,-2,-8498,0,13751,-1,-22249,-4,19003,-2,5252,-1,-22249,-2,27501,-1,-22249,0,13751,-3,5252,-1,-22249,-2,5252,-1,13751,-1,-22249,-1,13751,-2,5252,-3,5252,-1,-22249,-2,5252,-1,13751,-2,5252,-2,-8498,-1,-22249,-1,27501,-4,-16997,-1,13751,-2,5253,-1,-22250,-2,5253,-1,13750,-1,-22249,-1,13751,-2,5252,-3,5253,-1,-22250,-2,5253,-1,13751,-2,5252,-1,-22249,-2,-8499,-1,27502,-1,-22249,-3,5252,0,13751,-3,5252,-1,-22249,-2,5252,-1,13751,-2,5252,-2,-8498,-1,-22249,-1,27501,-4,-16997,0,13751,-3,5252,-1,-22249,-2,5252,-1,13751,-1,-22249,0,13751,-3,5252,-2,5252,-3,-16997,-1,13751,-3,5253,0,-22250,-1,13751,-1,-22249,-2,27501,0,-22249,-3,5253,-1,13750,-2,5253,-1,-22250,-2,5253,-1,13751,-1,-22250,-1,13751,-2,5252,-1,-22249,-1,27502,-1,-22249,-2,5252,-1,13751,-1,-22250,-2,27502,0,-22249,-2,-8499,-2,27502,0,-22249,-1,13750,-2,5253,-3,5252,-3,-16997,-1,13751,-2,5252,-2,-8498,0,-22249,-2,27501,-2,5253,-1,-22250,-1,13751,-1,-22249,-1,27501,-3,-16996,-1,13750,-1,-22249,-1,13751,0,13751,-2,-8499,-1,-22249,-1,27501,-1,-22249,-2,5253,-1,13750,-1,-22249,-2,27502,0,-22250,-2,-8498,-1,27502,-1,-22250,-1,13751,-1,13751,-1,-8499,-3,5253,0,-22249,-3,5252,0,13751,-2,-8499,-1,13751,-2,-30748,-2,27502,0,-22249,-2,27501,-1,-22249,0,13751,-1,-22249,-2,27501,-2,-30748,-1,27502,-1,-22249,-1,13751,-1,13750,-1,-8498,-1,-22249,-2,27501,0,-22249,-3,5252,0,13751,-1,-22249,-2,27501,0,-22249,-2,-8498,-1,27501,-2,-8498,-1,13751,0,-22250,-1,13751,-1,-22249,-1,27501,-1,-22249,-2,5253,-1,13750,-2,-8498,-1,13751,-1,-8499,-1,-22249,-1,27502,-1,-22250,-2,5253,-1,13750,-1,-22249,-1,27502,-1,-22249,-1,13750,-1,-22249,-1,27502,-1,-22250,-1,13751,0,13751,-2,-8498,0,-22250,-2,27502,-3,-16997,-1,13751,0,-22249,-1,13750,-1,13751,-1,-8498,-1,-22250,-2,27502,-2,5252,-1,-22249,0,13751,-1,-22249,-2,27501,-1,-8498,-1,-22249,-1,27501,-2,-8498,-1,13750,-1,-8498,-1,-22249,-1,27501,-1,-22249,-2,5252,-1,13751,-1,-22249,-1,27502,-1,-22250,-1,13751,0,-22249,-2,27501,-1,-8498,-1,13751,-1,-22250,0,13751,-1,-22249,-2,27502,0,-22250,-1,13751,-2,5252,-1,-22249,-1,13751,-1,13751,-2,-30748,-1,27502,-2,5252,-1,-22249,-1,13751,-1,-22250,-1,27502,-1,-22249,0,13750,-1,-22249,-2,27502,-1,-8499,-1,13751,-1,-8498,-1,-22250,-1,27502,-3,-16997,-1,13751,-1,-22249,-1,13750,0,13751,-1,-22249,-1,13751,0,-22249,-2,27501,-1,-8498,-1,13750,-1,-22249,0,13751,-1,-22249,-2,27501,-1,-8498,-2,5252,-1,-22249,-1,13751,0,13751,-2,-8499,-1,-22249,-1,27501,-1,-22249,0,13751,-1,-22249,-1,13750,-1,13751,0,-22249,-2,27502,0,-22250,-1,13751,-1,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-22249,-1,13750,-1,-22249,-1,27502,-1,-22250,0,13751,-3,5253,0,-22250,-1,13751,-1,13751,0,-22249,-1,13750,-1,-22249,-1,27502,-1,-22249,-1,13750,0,13751,-1,-22249,-1,13751,0,-22250,-2,27502,-1,-8498,-1,-22250,-1,27502,-1,-22249,-1,13750,-1,13751,-1,-8498,-1,-22249,-1,27501,-1,-22249,-2,5252,-1,13751,0,-22249,-1,13751,-1,13750,0,-22249,-1,13751,-1,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-22250,-1,13751,0,-22249,-2,27501,-1,-22249,0,13751,-2,5252,-1,-22249,-1,13751,0,13751,-2,-8499,-1,-22249,-1,27501,-1,-22249,-1,-8498,-1,13751,0,13750,-1,-22249,-2,27502,-1,-8499,-1,-22249,-1,27502,-1,-22250,0,13751,-1,13751,-2,-8499,0,-22249,-2,27502,0,-22249,-1,13750,-1,-22249,0,13751,-1,13751,-1,-22250,0,13751,-1,13751,-1,-22249,-1,13751,0,-22250,-2,27502,0,-22249,-1,13750,-1,13751,0,-22249,-1,13751,-1,-22249,-1,27501,-2,-8498,-2,5252,0,-22249,-1,13751,-1,13750,-1,-8498,-1,-22249,-1,27501,-1,-22249,0,13751,-1,-22249,-1,13750,-1,13751,0,-22249,-1,13751,-1,13750,0,-22249,-1,13751,-1,-22249,-1,27501,-1,-22249,-1,27502,-1,-22250,0,13751,-1,-22249,-2,27501,0,-22249,-1,13751,-2,5252,-1,-22249,0,13751,-1,13751,-1,-22250,0,13751,-1,-22249,-1,27502,-1,-22250,-1,27502,-1,-22249,-1,13750,0,-22249,-2,27502,-1,-8499,-1,-22249,-1,27502,-1,-22250,-1,13751,0,13751,-2,-8498,0,-22250,-2,27502,0,-22249,-1,13750,-1,-22249,0,13751,-1,13751,-1,-22249,0,13750,-1,13751,-1,-22249,0,13751,-1,-22250,-1,13751,0,13751,-1,-22249,-1,27501,-1,-22249,-1,13751,-1,-22249,-1,27501,-1,-8498,-1,-22249,-1,27501,-1,-22249,-1,13751,0,13750,-2,-8498,0,-22249,-2,27501,0,-22249,-1,13751,-1,-22249,0,13750,-1,13751,-1,-22249,-1,27502,-1,-22250,0,13751,-1,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-22250,-1,13751,0,-22249,-2,27502,-1,-8499,-1,-22249,-1,27501,-1,-22249,0,13751,-1,13751,-1,-22249,0,13750,-1,-22249,-1,27502,-1,-22250,-1,27502,-1,-22249,-1,13751,0,-22250,-2,27502,-1,-8499,-1,-22249,-1,27502,-1,-22249,0,13750,-1,13751,-1,-8498,-1,-22250,-1,27502,-1,-22249,-1,13751,0,-22250,-2,27502,0,-22249,-1,13750,-1,13751,0,-22249,-1,13751,-1,-22249,0,13750,-1,13751,-1,-22249,0,13751,-1,13750,-1,-22249,0,13751,-1,-22249,-1,27501,-1,-8498,-2,5252,-1,-22249,-1,27502,-2,-8499,0,-22249,-2,27501,0,-22249,-1,13751,-1,13751,0,-22250,-1,13751,-1,-22249,-1,27502,-1,-8499,-1,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-8499,-1,-22249,-1,27502,-1,-22250,-1,13751,0,-22249,-2,27502,0,-22250,-1,13751,-1,13751,0,-22249,-1,13750,-1,-22249,0,13751,-1,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-1,-22250,-1,27502,-1,-8498,-1,-22250,-1,27502,-1,-22249,-1,27501,-2,-8498,0,-22249,-2,27501,0,-22249,-1,13751,-2,5252,0,-22249,-1,13751,-1,13750,0,-22249,-1,13751,-1,-22249,0,13750,-1,13751,-1,-22249,0,13751,-1,13751,-1,-22250,0,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-2,5252,-1,-22249,-1,13751,0,13751,-2,-8499,0,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-22249,-1,13750,0,-22249,-2,27502,0,-22250,-1,13751,-1,-22249,-1,27502,0,-22250,-1,13751,-1,13751,-1,-8499,-1,-22249,-1,27502,-1,-22249,0,13750,-1,-22249,-1,27502,-1,-22250,0,13751,-1,13751,-1,-22249,0,13751,-1,-22250,-1,13751,0,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-1,-22249,-1,27501,-2,-8498,-2,5252,0,-22249,-1,27501,-2,-8498,0,-22249,-2,27501,0,-22249,-1,13751,-1,-8499,-1,13751,0,-22249,-1,13751,-1,13750,0,-22249,-1,13751,-1,-22249,0,13751,-1,13750,0,-22249,-1,13751,-1,13751,-1,-8499,-1,-22249,-1,27501,-1,-8498,-2,5252,-1,-22249,0,13751,-1,13751,-1,-22250,0,13751,-1,-22249,-1,27502,-1,-22250,0,13751,-1,13751,-1,-22249,0,13750,-1,-22249,-1,27502,-1,-8499,-2,5253,-1,-22250,0,13751,-1,13751,-1,-8498,-1,-22250,-1,27502,-1,-22249,-1,13750,-1,5253,-1,-22249,-1,13750,0,13751,-1,-22249,-1,13751,0,-22250,-1,13751,0,13751,-1,-22249,-1,13751,0,13750,-1,-22249,-1,13751,0,-22249,-1,27501,-1,-22249,-1,13751,-1,5252,-1,-22249,-1,27501,-2,-8498,0,-22249,-1,27501,-1,-22249,-1,13751,-1,-8499,-1,13751,0,-22249,-1,27502,-2,-8499,-2,5252,0,-22249,-1,13751,0,13751,-2,-8499,0,-22249,-1,27502,-2,-8499,-2,5252,0,-22249,-1,13751,0,13751,-1,-22249,-1,13750,0,-22249,-2,27502,0,-22250,-1,13751,0,13751,-1,-22249,-1,13751,0,-22250,-1,27502,-1,-22249,-1,13750,-2,5253,0,-22249,-1,13750,0,13751,-2,-8498,0,-22250,-1,27502,-1,-22249,-1,13751,-2,5252,0,-22249,-1,13750,0,13751,-2,-8498,0,-22249,-1,27501,-1,-22249,-1,13751,0,13750,-1,-8498,-1,-22249,-1,27501,-1,-22249,-1,13751,0,-22249,-1,27501,-1,-22249,-1,27502,-1,-22250,0,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-1,13751,-1,-22249,0,13750,-1,-22249,-1,27502,-1,-8499,-2,5252,-1,-22249,0,13751,-1,13751,-1,-8499,-1,-22249,-1,27502,-1,-8499,-2,5253,-1,-22250,0,13751,-1,13751,0,-22249,-1,13750,-1,-22249,-1,27502,0,-22249,-1,13750,-1,13751,0,-22249,-1,13751,-1,-22250,-1,27502,-1,-8498,-2,5252,0,-22249,-1,13750,-1,13751,-1,-8498,0,-22249,-2,27501,0,-22249,-1,13751,-1,-8499,-1,13751,0,-22249,-1,13751,0,13750,-2,-8498,0,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-8499,-1,-22249,-1,27501,-1,-8498,-2,5252,-1,-22249,0,13751,-1,13751,-1,-8499,-1,-22249,-1,27501,-1,-22249,0,13751,-1,13751,0,-22249,-1,13750,-1,-22249,-1,27502,-1,-8499,-1,-22249,-1,27502,0,-22250,-1,13751,-1,13751,-1,-8499,0,-22249,-2,27502,-1,-8499,-1,5253,-1,-22250,-1,13751,0,13751,-1,-8498,-1,-22250,-1,27502,-1,-22249,0,13750,-1,13751,-1,-8498,-1,-22249,-1,27501,-1,-8498,-2,5252,-1,-22249,-1,27501,-1,-8498,-1,-22249,-1,27501,0,-22249,-1,13751,0,13751,-1,-22250,-1,13751,0,-22249,-1,13751,0,13750,-2,-8498,0,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-8499,-1,-22249,-1,27502,-1,-8499,-2,5252,-1,-22249,0,13751,-1,13751,0,-22250,-1,13751,-1,-22249,-1,27502,0,-22250,-1,13751,-1,13751,0,-22249,-1,13750,0,-22249,-1,27502,-2,-8499,-1,5253,-1,-22250,-1,13751,0,13751,-1,-8498,-1,-22250,-1,27502,-1,-22249,0,13750,-2,5253,-1,-22249,0,13750,-1,13751,0,-22249,-1,13751,-1,-22250,-1,27502,0,-22249,-1,13751,0,13750,-2,-8498,0,-22249,-1,27501,-2,-8498,-1,5252,-1,-22249,-1,27501,-1,-8498,-1,-22249,-1,27501,0,-22249,-1,13751,-1,-8499,-1,13751,0,-22249,-1,13751,-1,13751,-1,-8499,0,-22249,-1,27501,-1,-22249,-1,13751,0,13751,-1,-8499,-1,-22249,-1,27502,-1,-8499,-2,5252,-1,-22249,0,13751,-1,13751,-1,-8499,0,-22249,-2,27502,0,-22250,-1,13751,0,13751,-2,-8498,0,-22250,-1,27502,-1,-8499,-2,5253,-1,-22249,0,13750,-1,13751,-1,-8498,-1,-22250,-1,27502,0,-22249,-1,13751,-1,-8499,-1,13751,0,-22249,-1,13750,0,13751,-1,-22249,0,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-1,13750,-1,-8498,-1,-22249,-1,27501,-1,-8498,-2,5252,0,-22249,-1,13751,0,13751,-2,-8499,0,-22249,-1,27501,-1,-22249,0,13751,-2,-8498,0,13750,-1,-22249,-1,27502,-1,-8499,-1,-22249,-1,27501,0,-22249,-1,13751,-2,5252,0,-22249,-1,27502,-1,-8499,-2,5253,-1,-22250,0,13751,-1,13751,0,-22249,-1,13750,0,-22249,-2,27502,0,-22249,-1,13750,0,13751,-1,-8498,-1,-22250,-1,27502,-1,-8498,-2,5252,-1,-22249,-2,19003,0,-22249,-2,27501,0,-22249,-1,13751,-1,-8499,0,13751,-1,-22249,0,13751,-1,13750,-1,-22249,0,13751,-1,-22249,-1,27501,0,-22249,-1,13751,-1,13751,-1,-8499,0,-22249,-1,27501,-2,-8498,-1,5252,-1,-22249,0,13751,-1,13751,0,-22250,-1,13751,-1,-22249,-1,27501,0,-22249,-1,13751,-2,5252,0,-22249,-1,27502,-1,-8499,-2,5253,-1,-22250,0,13751,-1,13751,-1,-8499,0,-22249,-2,27502,0,-22249,-1,13750,-1,5253,-1,-22250,0,13751,-1,13751,-1,-22249,0,13751,-1,-22250,-1,27502,0,-22249,-1,13750,0,13751,-2,-8498,0,-22249,-1,27501,-1,-8498,-2,5252,-1,-22249,-2,19003,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,13750,-1,-8498,-1,-22249,-1,27501,0,-22249,-1,13751,0,13751,-2,-8499,0,-22249,-1,27502,-1,-8499,-2,5252,-1,-22249,0,13751,-1,13751,0,-22250,-1,13751,0,-22249,-1,27502,-1,-22250,-1,13751,-1,5252,-1,-22249,-1,27502,-1,-8499,-2,5253,0,-22250,-2,19004,-1,-22250,-1,27502,-1,-22249,0,13750,-1,-8498,-1,13751,0,-22249,-1,13750,0,13751,-1,-22249,-1,13751,0,-22250,-1,27502,-1,-22249,0,13751,-1,13750,-1,-8498,-1,-22249,-1,27501,-1,-8498,-1,5252,-1,-22249,0,13751,-1,13750,-1,-8498,-1,-22249,-1,27501,0,-22249,-1,13751,-2,5252,0,-22249,-1,27502,-1,-8499,-1,-22249,-1,27501,0,-22249,-1,13751,-1,13751,-1,-8499,-1,5253,-1,-8499,-2,5252,-1,-22249,0,13751,-1,13751,0,-22249,-1,13750,0,-22249,-1,27502,-1,-22250,0,13751,-2,5253,-1,-22250,-1,27502,-1,-8499,-1,5253,-1,-22249,-2,19003,-1,-22250,-1,27502,0,-22249,-1,13751,-2,5252,0,-22249,-1,13750,0,13751,-1,-8498,-2,5252,0,-22249,-2,27501,-1,-8498,-1,5252,-1,-8498,-2,5252,0,-22249,-1,13751,-1,13751,0,-22250,-1,13751,0,-22249,-1,27501,-1,-22249,0,13751,-2,5252,-1,-22249,-1,27502,-1,-8499,-1,5252,-1,-22249,-2,19003,-2,5253,0,-22250,-1,13751,-1,5253,-1,-22250,0,13751,-1,13751,0,-22249,-1,13750,-1,-22249,-1,27502,0,-22249,-1,13750,-1,5253,-2,5252,-1,-8498,-2,5252,0,-22249,-1,13750,-1,5253,-2,5252,0,-22249,-1,13751,-2,5252,0,-22249,-1,27501,-1,-8498,-2,5252,0,-22249,-1,13751,0,13751,-2,-8499,-1,5252,-1,-8498,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,-22249,-1,27502,-1,-22250,0,13751,-2,5252,0,-22249,-1,27502,-1,-8499,-2,5253,-1,-22250,-1,5253,-1,13750,-1,5253,-1,-22249,0,13750,-2,5253,0,-22250,-1,13751,-1,-8498,-1,13751,0,-22250,-1,27502,-1,-22249,0,13750,-2,5253,-1,5252,-1,-8498,-2,5252,-1,-22249,0,13751,-1,13750,-1,-8498,0,-22249,-1,27501,-1,-22249,0,13751,-2,5252,0,-22249,-2,27501,-1,-8498,-1,5252,-1,-22249,0,13751,-1,13751,-1,-8499,-1,5253,-1,-22250,0,13751,-2,5252,-1,-22249,0,13751,-1,-8499,-1,13751,0,-22249,-1,27502,-1,-22250,0,13751,-2,5252,-1,5253,-1,-8499,-2,5253,-1,-22250,-1,5253,-1,13751,-1,5252,-1,-22249,0,13750,-2,5253,0,-22249,-1,13750,-2,5253,-1,5252,-1,-22249,0,13751,-2,5252,-1,5252,-1,-8498,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,-22249,-1,27501,-1,-22249,0,13751,-2,5252,0,-22249,-1,27502,-1,-8499,-2,5252,0,-22249,-1,27502,-1,-22249,0,13750,-2,5253,-1,-22250,0,13751,-2,5252,0,-22249,-2,5253,0,13750,-2,5253,0,-22250,-1,13751,-1,5253,-2,5252,-1,-8499,-2,5253,0,-22249,-2,5252,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-2,19003,-1,5252,-1,-22249,0,13751,-2,5252,-1,5252,-2,-8498,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,-1,5253,-1,-8499,-2,5252,0,-22249,-2,5253,0,13750,-2,5253,-1,-22250,0,13751,-2,5253,0,-22250,-2,19003,-2,5253,0,-22249,-1,13750,-1,5253,-1,-8499,-1,13751,-1,-8498,-1,5252,-1,-22249,0,13750,-1,-8498,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,-3,-3246,-1,5252,-1,-22249,-1,27502,0,-22250,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-2,5253,0,-22250,-1,13751,-1,5252,-2,5253,-1,-8499,-1,5253,-1,-22250,-1,5253,-1,13750,-1,5253,-1,-22249,0,13750,-2,5253,0,-22250,-2,19004,-2,5252,-1,-22249,0,13750,-2,5253,-1,5252,-1,-8498,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,-22249,-1,27501,0,-22249,-1,13751,-1,5252,-2,5252,-1,-8498,-1,5252,-1,-22249,-1,27502,0,-22250,-1,13751,-1,5253,-1,-22250,0,13751,-2,5252,0,-22249,-2,5252,0,13751,-2,5253,0,-22250,-1,13751,-1,5252,-1,-8498,-1,13751,-1,-8499,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13751,0,-22250,-1,27502,-1,-22249,0,13750,-2,5253,-2,-3246,-2,5252,0,-22249,-1,13751,0,13750,-1,-8498,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-1,5252,-1,13751,0,-22249,-1,27501,-1,-22249,0,13751,-2,5252,-1,5253,-1,-8499,-2,5252,0,-22249,-1,27502,-1,-22249,0,13750,-2,5253,0,-22250,-1,13751,-1,5252,-1,-22249,-2,19003,-1,5253,-1,-22250,0,13751,-2,5253,-1,-8499,0,13751,-1,-22249,0,13750,-2,5253,0,-22249,-1,13750,-1,-8498,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-3,-3246,-1,5252,-1,-22249,0,13751,-1,13750,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,-1,5253,-1,-8499,-2,5252,0,-22249,-2,5253,0,13750,-2,5253,0,-22250,-1,13751,-1,5253,-3,-3247,-1,5253,-1,-22249,0,13750,-1,13751,-1,-8498,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-1,5252,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,-2,-3246,-2,5252,0,-22249,-1,27502,-1,-22250,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-2,19003,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,13751,0,-22250,-1,13751,-1,5253,-1,-22250,-1,5253,-1,13750,-1,5253,-1,-22249,0,13750,-2,5253,-2,-3246,-2,5252,0,-22249,-1,13750,0,13751,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-2,5252,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,0,27502,-1,-22250,0,13751,-2,5253,0,-22250,-1,13751,-1,5252,-1,-22249,-2,19003,-1,5253,-1,-22250,0,13751,-2,5252,-1,5253,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13751,-1,5252,-1,-22249,0,13750,-2,5253,-2,-3246,-2,5252,0,-22249,0,13751,-1,13750,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,13751,-1,-22250,0,13751,-2,5252,0,-22249,-2,5253,0,13750,-2,5253,0,-22250,-1,13751,-1,5252,-2,-3246,-2,5253,0,-22250,-1,13751,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,-1,13750,-1,5253,-1,-22249,0,13750,-1,-8498,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-2,-16997,-1,13751,-1,5252,-1,-22249,0,27501,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-1,5252,-1,13751,0,-22249,-1,27501,0,-22249,-1,13751,-1,-8498,0,13750,-2,5253,0,-22250,-1,13751,-1,5253,-1,-22250,-1,5253,-1,13750,-1,5253,0,-22250,-1,13751,-1,5253,-2,-16997,-1,13750,-1,5253,-1,-22249,0,13750,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-1,5252,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,-1,13750,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-3,-3246,-1,5253,0,-22250,-1,13751,-1,-8498,0,13750,-1,-8498,-1,13751,0,-22250,-1,13751,-1,5253,-1,-22250,-1,5253,0,13750,-2,5253,0,-22249,-1,13750,-1,5253,-2,-16997,0,13751,-2,5252,0,-22249,-1,13750,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,0,-22249,-2,5252,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-2,5252,-2,-3246,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13750,-1,-8498,0,13751,-1,-22249,0,13750,-2,5253,0,-22250,0,13751,-1,-8498,-1,13751,-1,5252,-1,-22249,0,13750,-2,5253,0,-8499,-1,13751,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,13750,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-2,-16997,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-2,5253,0,-22250,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8498,0,13750,-2,5253,0,-22250,-1,13751,-1,5252,-1,5253,-1,-22249,0,13750,-2,5253,0,-22250,-1,13751,0,13751,0,-22249,-1,13751,-1,5252,-1,-22249,0,13750,-2,5253,0,-22249,0,13750,-1,-8498,-1,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-8499,-1,13751,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-22249,-1,27502,0,-8499,-2,5252,0,-22249,-1,13751,-1,-8498,0,13750,-1,-8498,0,13751,-1,-22250,0,13751,-2,5253,0,-22250,-1,13751,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-2,5253,-1,-8499,0,13751,0,-22249,-1,13750,-1,5253,-1,-22249,0,13750,-1,13751,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-2,5252,-1,5253,0,-22250,-1,13751,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13750,-1,5253,0,-22250,-1,13751,-1,5253,-1,-22250,0,13751,-1,-8498,0,13750,-2,5253,0,-22249,-1,13750,-1,5253,-1,-8499,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,-1,13750,0,-8498,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-2,5252,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,-8498,-1,13750,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-2,5253,0,-22250,0,13751,-2,5252,-1,-8498,0,13751,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-2,5252,0,-22249,-1,13750,-1,-8498,0,13751,-1,-8499,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-3,-3246,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,-8498,-1,13751,0,-22250,0,13751,-2,5252,0,-22249,-1,13751,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-2,5252,0,-8498,-1,13751,0,-22249,-1,13750,-1,5253,-1,-22250,0,13751,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,5253,-1,-22250,0,13751,-2,5252,0,-22249,0,13751,-1,-8498,-1,13750,-1,5253,0,-22250,-1,13751,-1,5253,-1,-22250,0,13751,-1,-8498,0,13750,-2,5253,0,-22250,-1,13751,-1,5253,-1,-8499,0,13751,-1,-22249,0,13750,-2,5253,0,-22249,0,13750,-1,-8498,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8499,-1,13751,0,-8498,-2,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,13751,-1,-22250,0,13751,-2,5253,0,-22250,-1,13751,0,-8498,-1,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,0,13750,-1,-8498,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,0,13751,-1,-22249,0,13750,-2,5253,0,-22250,0,13751,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-2,5252,0,-22249,-1,13750,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-2,5253,0,-8499,-1,13751,0,-22249,-1,13750,-1,5253,0,-22250,-1,13751,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-2,5253,-1,-8499,0,-8498,-1,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,0,13751,-2,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-2,5253,0,-22250,0,13751,-2,5252,0,-22249,-1,13751,0,-8498,-1,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,0,13750,-2,5253,0,-22250,-1,13751,0,-8498,-1,13751,-1,-8499,0,13751,-1,-22249,0,13750,-1,5253,-1,-22249,0,13750,-1,-8498,0,13751,-2,5252,0,-22249,-1,13751,-1,5252,-1,-8499,0,13751,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-2,5252,0,-22249,0,13751,-2,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-2,5253,0,-22250,0,13751,-2,5253,0,-22250,-1,13751,0,-8498,-1,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,-1,13751,0,-22249,0,13750,-2,5253,0,-22249,0,13750,-2,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-22249,0,13750,-1,-8498,0,13751,-2,5252,0,-22249,0,13751,-2,5252,-1,-8498,0,13750,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-2,5252,0,-8498,-1,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,-8498,0,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-2,5252,0,-22249,0,13751,-2,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-2,5252,0,-22249,0,13751,-2,5252,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,0,13751,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-2,5253,-1,5252,0,-22249,-1,13750,-1,5253,0,-22250,-1,13751,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,-8499,-1,13751,0,-22249,0,13751,-2,5252,0,-22249,0,13751,-2,5252,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,13751,0,-22249,0,13750,-2,5253,0,-22250,0,13751,-2,5253,-1,5252,0,-22249,-1,13750,-1,5253,0,-22249,-1,13750,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8499,-1,13751,0,-22249,0,13751,-2,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,-8498,-1,13750,-1,5253,0,-22250,-1,13751,-1,5253,0,-22250,-1,13751,0,-8498,-1,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13750,-1,5253,-1,-22249,0,13750,-2,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,-8498,0,13750,-1,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,-8498,0,13750,-1,5253,-1,-22249,0,13750,-2,5253,0,-8499,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,0,13751,0,-22249,-1,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,0,-8499,-1,13751,-1,-8498,0,13750,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-2,5253,0,-22250,0,13751,-2,5253,-1,5252,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,-8498,0,13751,-1,-8499,0,13751,-1,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-2,5253,0,-22250,0,13751,-2,5253,0,-8499,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,5252,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,-8499,-1,13751,0,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,13751,-1,-22250,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,0,13750,-2,5253,0,-22249,0,13750,-2,5253,0,-8499,-1,13751,0,-22249,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-2,5252,0,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,-8498,0,13751,-1,-8499,-1,13751,0,-22249,-2,19003,0,-22249,0,13750,-1,-8498,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-2,5253,0,-22250,0,13751,-2,5253,-1,5252,0,-22249,-1,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,0,13750,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-2,5253,0,-22250,0,13751,-2,5252,0,-8498,-1,-8498,-1,13750,-1,5253,0,-22250,-1,13751,-1,5253,-1,-8499,0,13751,0,-22249,-2,19003,0,-22249,-1,13750,0,-8498,-1,13751,-1,5252,0,-22249,-1,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-2,5252,0,-22249,0,13751,-2,5252,-1,5253,0,-22250,-1,13751,-1,5253,-1,-8499,0,-8498,-1,13750,-1,5253,0,-22249,-2,19003,-1,5252,0,-22249,-2,19003,0,-22249,-1,13750,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-2,5253,0,-22250,0,13751,-1,-8498,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,0,-8499,-1,-8498,-1,13751,-1,5252,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-2,19003,0,-22249,-1,13750,0,-8498,-1,13751,-1,5252,0,-22249,-2,19003,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5253,-1,-22250,-1,19003,-1,-8498,0,13751,-1,-22249,-1,19003,-1,-22250,0,13751,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-2,5252,0,-22249,0,13750,-1,5253,-2,5252,0,-22249,0,13751,-2,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5252,0,-22249,0,13751,-2,5252,0,-8498,-1,-8499,-1,13751,-1,5252,0,-22249,0,13751,-1,-8499,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,0,-8498,-1,13750,-1,5253,0,-22250,-2,19004,-1,5252,0,-22249,-2,19003,0,-22249,-1,13750,0,-8498,-1,13751,-1,5252,0,-22249,-1,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,-2,-16997,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,0,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,5252,-1,-22249,-1,19003,-1,-22249,0,13750,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,5253,-1,-22250,-1,19004,-1,-22250,0,13751,-1,5252,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,-1,-22249,-1,5252,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5253,-1,-22250,-1,19003,-1,5253,-1,-22249,-1,19003,-1,-22250,0,13751,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,0,13751,-1,-22249,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,0,13751,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,5252,-1,-22249,-1,19003,-1,-22249,-1,5252,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-2,-16997,0,13751,-1,5252,0,-22249,-2,19003,-1,-16997,-2,19003,0,-22249,-1,13751,-1,5252,-1,5253,0,-22250,-2,19004,-1,-8499,0,13751,0,-22249,-1,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-1,13751,-1,5252,0,-22249,0,13751,-2,5252,-1,5252,0,-22249,0,13751,-2,5252,-1,-16997,0,13751,-2,5252,0,-22249,-1,19003,-1,-8498,-1,13751,0,-22250,-2,19004,0,-22250,-1,19003,-2,5253,0,-22249,-1,19003,-1,-8499,-1,13751,0,-22249,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-1,-8499,0,13751,-1,-22249,0,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,5252,0,-22249,-2,19003,-1,5253,0,-22250,-1,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,0,13751,0,-22249,-1,13750,-1,5253,0,-22250,-1,5253,-1,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-1,13751,-1,5252,0,-22249,0,13750,-2,5253,-1,5252,0,-22249,0,13751,-2,5252,-1,-16997,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8498,-1,-8499,-1,19003,-1,-22249,-1,19003,-1,5253,-1,-22250,-1,19003,-1,5253,-1,-22249,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,0,13751,0,-22249,-1,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-2,19003,-1,-8499,0,-8498,-2,19003,0,-22249,-1,13751,-1,5252,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-2,5252,0,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,5253,-1,-22250,-1,19004,-1,-8499,0,13751,-1,-22249,0,13750,-1,5253,-1,-22249,0,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-16997,-1,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-2,19003,0,-22249,-2,19003,-1,5252,0,-22249,-1,19003,-2,5253,0,-22250,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5253,-1,-22250,0,13751,-1,-8498,0,13750,-1,5253,-1,-22249,-1,19003,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-1,13751,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,-1,19003,-1,-22249,-1,19003,-1,5252,-1,-22249,-1,19003,-2,-16997,0,13751,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,0,13751,0,-22249,-1,13750,-1,5253,-1,-16997,-1,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-2,19003,0,-22249,-1,19003,-2,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-1,13751,-1,-8499,0,13751,-1,5253,0,-22250,-1,13751,-1,5252,-1,-8498,0,-8498,-1,13750,-1,5253,0,-22250,0,13751,-2,5253,-1,5252,0,-22249,0,13750,-1,5253,-2,-16997,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,-1,-8498,-1,19003,0,-22249,-2,19003,-1,5252,0,-22249,-2,19003,-1,-16997,-1,13751,-1,5252,0,-22249,0,13751,-2,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,-1,19003,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-2,19003,-1,-16997,-1,13751,-1,5252,0,-22249,0,13751,-2,5252,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,5253,-1,-22250,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,5253,0,-22250,-1,13751,-1,5253,-1,-16997,-1,13750,-1,5253,0,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,-1,19003,-1,-22249,-1,19003,-1,5252,-1,-22249,0,13751,-1,5252,-1,-16997,-1,13751,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-1,5252,-1,-22249,0,13751,-1,5252,-2,-16997,-1,19004,-1,-22250,0,13751,-1,5252,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,0,13750,-2,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13750,-1,5253,-2,-16997,0,13751,-1,5252,-2,-16997,0,13751,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,-1,13751,-1,5252,-1,-3246,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,-1,19003,0,-22250,-1,13751,-1,5253,-1,5252,0,-22249,-1,13750,-1,5253,-1,-16997,-1,13751,-1,5252,0,-22249,0,13751,-1,5252,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-22249,-2,19003,-1,5253,0,-22250,0,13751,-1,5252,-2,-16996,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,-1,19003,0,-22249,-1,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,-1,-16997,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-1,13751,-1,5252,-1,-16997,0,13751,-2,5252,0,-22249,0,13751,-1,5252,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,-8498,0,13750,-1,5253,0,-22249,-1,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,0,13750,-1,5253,-2,-16997,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,0,-22249,-2,19003,-1,-8498,0,-8499,-1,13751,-1,5252,-1,-3246,-2,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,-1,19004,0,-22250,-2,19003,-1,-16996,-1,13750,-1,5253,-1,-16997,-1,13751,-1,5252,0,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,-1,-16997,-1,13751,-1,5252,0,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5253,0,-22250,-1,13751,-1,5252,0,-8498,-1,-8498,-2,19003,0,-22250,-1,19004,-2,-16997,0,13750,-1,5253,-2,-16997,0,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,-1,13751,-1,5252,-1,-3246,-1,5252,-1,-22249,0,13751,-1,5252,-2,-16997,-1,19003,0,-22249,-2,19003,-1,5253,0,-22250,0,13751,-2,5252,-1,-16996,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,0,-8498,-1,13750,-1,5253,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-2,5252,0,-22249,0,13751,-1,5252,-1,-22249,-1,19003,-1,-8499,0,-8498,-1,13751,-1,5252,-2,-3246,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,-1,19003,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5253,-1,-16997,0,13750,-2,5253,0,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-2,-3246,-1,-16997,-1,13751,-1,5252,-1,-16997,-1,19003,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-16997,-1,13751,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,-1,19004,-1,-22250,-1,19003,-1,-16996,-1,13750,-1,5253,-1,-16997,-1,13751,-1,5252,0,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,-1,19003,-1,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-16997,-1,13751,-1,5253,0,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,-1,-22250,-1,19004,-1,-16997,-1,13750,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,-1,19003,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,-1,-16996,0,13750,-2,5253,0,-22250,-1,19004,-1,-8499,-1,-8498,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-2,-16997,-1,19003,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,-1,-16997,0,13751,-2,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-2,19003,-1,5253,0,-22250,0,13751,-1,5253,-2,-16997,0,13750,-1,5253,-1,-22249,-1,19003,-1,5252,0,-22249,-1,13751,-1,5252,-1,-3246,-1,5252,-1,-22249,0,13751,-1,5252,-2,-16997,-1,19003,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-2,-16997,0,13751,-1,5252,0,-22249,-2,19003,-1,-8498,0,-8499,-1,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-22249,0,13750,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-22249,0,13750,-2,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,5252,-1,-22249,0,13751,-1,5252,-1,-16997,-1,13751,-1,5253,0,-22250,-1,19003,-1,-8498,-1,-8498,0,13750,-1,5253,-2,-3246,-1,5252,0,-22249,-1,13750,-1,5253,-1,-16997,-1,19003,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,-2,-3246,-1,5253,0,-22250,0,13751,-1,5252,-1,5253,-1,-22249,0,13750,-1,5253,0,-22250,-1,13751,-1,5253,-1,5252,0,-22249,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,-1,-16997,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-2,-3246,-1,5253,0,-22250,-1,13751,-1,5253,-1,5252,0,-22249,0,13750,-1,5253,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-2,19003,-1,5253,0,-22250,0,13751,-1,5253,-2,-3247,-1,5253,0,-22249,-2,19003,-1,5252,0,-22249,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-1,19003,-1,-8498,0,13751,-1,-22250,0,13751,-1,5253,0,-22250,-2,19003,-1,5253,0,-22249,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-2,-3246,-1,5253,0,-22250,-1,19003,-1,-8498,0,13751,-1,-22249,0,13750,-1,5253,0,-22250,-2,19004,-1,-16997,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-2,-3246,-1,-16997,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,5253,0,-22250,-1,13751,-1,5252,-1,-3246,-1,5253,-1,-22250,-1,19004,-1,-8499,0,13751,0,-22249,-1,13750,-1,5253,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-2,19003,0,-8498,-1,13751,0,-22250,0,13751,-1,5252,-1,-22249,-1,19003,-1,5253,0,-22250,-1,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-22249,-1,19003,-1,-8499,0,13751,0,-22249,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-1,19003,-1,-8498,0,13751,-1,-22250,0,13751,-1,5253,0,-22250,-2,19003,-1,-16996,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,0,-22249,-2,19003,0,-8499,-1,13751,0,-22249,0,13751,-1,5252,-2,-3246,-1,-16997,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-2,19003,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5253,0,-22250,-2,19003,0,-8498,-1,13751,0,-22249,0,13750,-1,5253,-1,-22250,-1,19004,-1,-16997,-1,13750,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,-1,-3246,-1,5252,-1,-22249,-1,19003,-1,-8498,0,-8499,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5253,0,-22250,-1,19004,-1,-8499,-1,-8498,0,13750,-1,5253,-2,-3246,-1,-16997,0,13751,-1,5252,-1,-8499,0,-8498,-1,13751,-1,5252,0,-22249,-1,19003,-2,-16997,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-1,19003,-1,-8498,0,13751,-1,-22250,0,13751,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-1,5253,-1,-8499,-1,-8498,0,13750,-1,5253,0,-22249,-2,19003,0,-8499,-1,13751,0,-22249,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-2,19003,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-2,19003,0,-8498,-1,13751,0,-22250,0,13751,-1,5253,-2,-3247,-1,-16996,-1,13750,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,0,13751,-1,5252,-2,-3246,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,-1,19003,-1,-8498,0,13751,0,-22249,-1,13750,-1,5253,-1,-3246,-1,5252,0,-22249,-1,13750,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,-1,19003,-1,-8498,0,-8499,-1,13751,-1,5252,-1,-3246,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,-1,19004,-1,-8499,0,13751,0,-22249,-1,13750,-1,5253,-1,-3246,-1,5252,-1,-22249,-1,19003,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,-1,19003,-1,-8498,0,-8499,-1,13751,-1,5252,-1,-3246,-1,-16997,-1,13751,-1,5253,0,-8499,-1,-8498,0,13750,-1,5253,-1,-22249,-1,19003,-1,-8499,0,-8498,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-22249,-1,19003,0,-8498,-1,-8499,0,13751,-1,5252,-2,-3246,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,-1,19003,-1,-8498,0,-8499,0,13751,-1,5253,-2,-3247,-1,5253,0,-22249,-2,19003,0,-8499,-1,-8498,0,13751,-1,5252,-1,-22249,-1,19003,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-2,-3246,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,0,-22250,-2,19003,0,-8498,-1,13751,0,-22249,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-2,19003,0,-8499,-1,-8498,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-2,-3246,-1,5253,0,-22250,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,0,-22250,-1,19004,-1,-8499,-1,-8498,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-3246,-2,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-1,19003,-1,-8498,0,13751,-1,-22250,0,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,-1,19004,-1,-8499,0,-8498,-1,13750,-1,5253,0,-22249,0,13750,-1,5253,-1,-16997,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-22249,-1,19003,-1,-8498,0,-8499,-1,13751,0,5252,-2,-3246,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5253,-1,-8499,-1,5252,-1,5253,0,-22249,-2,19003,0,-8499,-1,-8498,0,13751,-1,5252,-1,-8499,-1,5253,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-1,19003,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5253,0,-8499,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,-1,-8499,-1,5253,0,5252,-1,-22249,0,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,-1,-3246,-2,-16997,0,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,0,13750,0,-22249,-1,13751,0,5252,-1,-8498,-1,5252,-1,5253,0,-22250,-2,19003,0,-8498,-1,-8498,0,13750,-1,5253,-1,-8499,-1,5253,-1,-16997,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-1,19003,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,5252,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,0,-8498,-1,13750,-1,5253,-1,-3246,-1,-16997,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-22249,0,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,-1,13751,0,5252,-1,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,-1,-16997,0,13751,-1,5253,-1,-8499,-1,5252,-1,5253,0,-22249,0,13750,-1,5253,-1,-8499,-1,-8498,0,13751,-1,5252,0,-8499,-1,5253,-2,-16997,0,13751,-1,5252,-1,-8498,-1,5252,0,5252,-1,-22249,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5253,-1,-8499,-1,5252,-1,-16996,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-1,13750,0,5253,-1,-8499,-1,-8498,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-8498,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,0,5252,-1,5253,-1,-8499,-1,5253,-1,-16997,-1,13750,0,5253,-1,-8499,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-8499,-1,-8498,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-8498,-1,5252,-2,-16997,0,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,10505,-1,-8499,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-2,-16997,0,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-22249,0,13750,-1,5253,-1,-8499,0,-8498,0,13751,-1,5252,-1,-8499,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-2,10505,0,-8499,-1,5252,-2,-16996,0,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-22249,0,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,-1,-8498,0,5252,-2,-16997,0,13751,-1,5252,-1,-8498,-1,5252,0,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-2,10505,0,-8499,-1,5253,-1,5252,0,-22249,-1,13750,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,0,-22249,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-2,-16997,0,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,0,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,5252,-1,5252,-1,-22249,0,13751,-1,5252,-1,-8498,-1,10504,-1,-8498,-1,5252,-1,-16997,-1,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5252,-1,5253,0,-22249,0,13750,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-8499,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-2,10504,-1,-8498,-1,5252,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-1,5253,-1,5252,0,-22249,-1,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-2,10504,0,-8498,-1,5252,-2,-16997,0,13751,-1,5252,0,-8498,-1,-8498,0,13750,-1,5253,-1,-22250,0,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,-1,5253,0,-22250,-1,19004,-1,-8499,0,-8498,-1,13750,-1,5253,0,-8499,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8499,-1,5253,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-2,10504,-1,-8498,-1,5252,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-1,5252,-1,5253,0,-22249,-1,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,-1,5252,0,-22249,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-16997,-1,13751,0,5252,-1,-8498,-1,-8499,0,13751,-1,5253,0,-22250,-1,13751,0,5252,-1,-8498,-1,5252,-1,5253,-1,-8499,0,5253,-1,5252,-1,-22249,0,13750,-1,5253,-1,-8499,-1,10505,-1,-8498,-1,5252,-1,-16997,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,5253,-1,-22250,-1,19003,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,0,13751,-1,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-16997,-1,13751,-1,5252,0,-8498,-1,-8499,-1,19003,0,-22249,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,5253,-1,-22250,0,13751,-1,5253,-1,-8499,-1,10505,-1,-8499,-1,5253,-1,-8499,0,-8498,-1,13751,0,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,5252,-1,-22249,-1,19003,0,-8498,-2,10504,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5252,-1,5253,0,-22249,0,13750,-1,5253,-1,-8499,-2,10505,0,-8499,-1,5253,-1,-16997,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,0,5252,-1,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,10505,-1,-8499,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5253,-1,5252,0,-22249,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-16997,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,5253,-1,-22250,0,13751,-1,5252,-1,-8498,-1,10505,-1,-8499,-1,5253,-1,-8499,0,-8498,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-2,19003,0,-8498,-2,10504,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,5253,-1,-22250,0,13751,-1,5253,-1,-8499,0,5252,-1,5253,-1,-8499,-1,5253,-1,-16997,0,13751,-1,5252,-1,-8499,-2,10505,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,5252,0,-22249,-1,13751,-1,5252,0,-8498,-2,10504,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,0,5252,-1,5253,-1,-8499,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-1,5253,-1,-16997,-1,19003,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,5253,0,-22250,-1,13751,0,5252,-1,-8498,-1,5252,-1,5253,-1,-8499,0,5252,-1,-8498,-1,-8498,0,13750,-1,5253,0,-8499,-2,10505,-1,-22249,0,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-2,10504,0,-22249,0,13751,-1,5252,-1,-8498,-1,10504,-1,-8498,-1,5252,-1,-8498,-1,5252,0,5252,-1,-8498,-2,10505,0,-8499,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-1,5253,-1,5252,0,-22249,-2,19003,0,-8499,-2,10505,-1,-8498,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-1,10504,-1,-22249,0,13751,-1,5252,0,-8498,-2,10504,-1,-8498,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,-8498,-2,19003,0,-8499,-1,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-1,5253,-1,-16997,-1,13751,0,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-2,10504,0,-22249,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5252,0,-8498,-1,-8499,0,13751,-1,5253,-1,-8499,-1,10505,-1,-8499,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-2,10505,0,-22249,0,13751,-1,5252,-1,-8498,-2,10504,0,-8498,-1,5252,-1,-8498,-1,5252,0,5252,-1,-8498,-2,10505,0,-8499,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-1,5252,-1,5253,0,-22249,-2,19003,0,-8499,-1,5253,-1,5252,-1,-8499,0,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-2,10504,-1,-22249,0,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-1,10505,-1,-22250,0,13751,-1,5252,-1,-8498,0,5252,-1,5253,-1,-8499,-2,-11744,0,13750,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8499,-1,5253,0,5252,-1,-8498,-2,10504,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,0,-8499,-2,19003,0,-8498,-1,5252,-1,5253,-1,-8499,0,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-2,10505,-1,-22249,0,13751,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,10504,-1,-22249,0,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-2,10505,0,-22250,0,13751,-1,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-1,5253,-1,-8499,0,5253,-1,5252,-1,-8499,-2,10505,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,0,-8499,-2,19003,0,-8498,-1,5252,-1,5253,0,-8499,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-2,-11744,-1,13750,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,0,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-2,10504,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,-3246,-1,-8499,-1,19003,-1,-8498,0,5252,-1,5253,-1,-8499,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-2,-11744,0,13750,-1,5253,-1,-8499,-1,5253,0,5252,-1,-8498,-1,5252,0,-8499,-1,-8498,0,13751,-1,5252,-1,-8498,-2,10504,0,-8498,-1,5252,-1,-8498,-1,5252,0,5252,-1,-8498,-2,-11745,0,13751,-1,5252,-1,-8498,-1,-8498,0,13750,-1,5253,0,-8499,-1,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-2,10505,-1,-8498,0,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8498,0,-8499,-2,19003,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-2,-11745,-1,13751,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-1,5253,0,-8499,-1,5253,-1,5252,0,-8499,-2,10505,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,10504,-1,-22249,0,13751,-1,5252,0,-8498,-1,-8499,0,13751,-1,5253,-1,-8499,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-2,2006,-1,5253,-1,-8499,0,5253,-1,5252,-1,-8499,-1,5253,0,-8499,-1,-8498,-2,10505,0,-8499,-1,13751,0,5252,-1,-8498,-1,5252,-1,-8498,0,5252,-1,5252,-1,-8498,-2,-11745,0,13751,-1,5252,-1,-8498,0,-8498,-1,13750,-1,5253,0,-8499,-1,5252,-1,-8498,0,5252,-1,5253,-1,-8499,-2,2006,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8499,0,-8498,0,13751,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-2,-11745,0,13751,-1,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-1,5253,-1,-8499,0,-8498,-1,13750,-1,5253,0,-8499,-1,-8498,-1,19003,0,-8498,-1,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-2,-11745,-1,13751,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-1,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-3,2006,-1,5253,0,-8499,-1,5252,-1,5253,0,-8499,-1,5253,-1,-8499,-1,-8498,-1,10504,-1,5253,-1,5252,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-2,-11745,-1,13751,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,0,5252,-1,-8498,-1,5252,-1,5253,0,-8499,-3,2006,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-1,-3246,-1,-8498,0,13751,-1,-3246,-1,5252,-2,-3246,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-2,2006,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,5252,0,-8498,-1,-8498,-1,10504,-1,-8498,-2,10504,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-2,-11745,0,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-2,2006,-1,5253,0,-8499,-1,-8498,0,13750,-1,5253,-1,-8499,-1,-3246,-1,-8498,-1,10504,-1,5253,-1,5252,-1,-8498,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-2,-11745,0,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,-3246,-1,-8499,0,13751,-1,5253,-1,-8499,0,-8498,-2,10504,-1,5253,0,-8499,-1,-8498,0,13750,-1,5253,-1,-8499,-2,-11744,0,13751,-1,-3247,-1,5253,-2,-3246,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-2,2006,-1,5252,0,-8498,-1,5252,-1,5253,-1,-8499,-1,-3246,-1,-8498,-2,10504,0,5252,-2,-3246,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8499,-2,-11744,0,13751,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,0,-8499,-2,10505,-1,5252,0,-8498,-1,-8498,0,13750,-1,5253,-1,-8499,-1,-3246,-1,-8498,0,13750,-1,-3246,-1,5253,-2,-3247,-1,5253,0,-8499,-1,5253,-1,5252,-1,-8498,-2,2006,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-1,-3246,-1,-8499,-1,10505,-3,2006,-1,5253,0,-8499,-1,-8498,0,13750,-1,5253,0,-8499,-3,-11744,0,13750,-1,-3246,-1,5253,-2,-3246,0,5252,-1,-8499,-1,5253,-1,5252,0,-8498,-1,-8499,-2,10505,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-2,-3246,0,-8499,-2,10505,-2,10505,-1,-8499,0,5253,-1,-8499,-1,5252,-1,5253,0,-8499,-1,-8498,-1,-3246,-1,13751,-1,5252,0,-8499,-1,5253,-1,5252,0,-8498,-1,5252,-1,-8498,0,-8499,-2,10505,-2,2006,-1,5252,-1,-8498,-1,-8499,0,13751,-1,5253,0,-8499,-2,-11744,-1,13750,-1,-3246,-1,5252,-1,-3246,-1,5253,-1,-8499,-1,5253,-1,5252,0,-8499,-2,2007,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-2,-3246,0,-8499,-2,10505,-2,2006,-1,5252,-1,-8498,-1,5252,0,5253,-1,-8499,-1,-8498,-1,-3246,0,13750,-2,-3246,-1,5253,-1,-3247,-1,5253,-1,-8499,0,5253,-1,5252,-1,-8498,-2,2006,-1,5252,-1,-8498,0,-8499,0,13751,-1,5252,-1,-8498,-1,-3246,-1,-8499,0,13751,-2,-3246,-1,5252,0,5253,-1,-8499,-1,5253,0,-8499,-1,5252,-1,5253,-1,-8499,-2,2006,-1,-3246,-1,5253,-1,5252,-1,-8498,-1,-3247,-1,-8498,-2,10505,-2,2006,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,-8498,-2,-3247,0,13751,-1,-3246,-1,5252,-2,-3246,-1,5253,0,-8499,-1,5252,-1,5253,0,-8499,-3,2007,-1,5252,0,-8499,-1,5253,-1,5252,0,-8498,-2,-3246,0,-8499,-2,10505,-3,2006,0,5252,-1,-8498,-1,-8499,0,13751,-1,5253,0,-8499,-1,-8498,-2,10504,-1,-3246,-1,5252,-1,5253,0,-8499,-1,5253,-1,-8499,0,-8498,-2,10504,-2,2007,-1,5252,-1,-8498,0,-8499,-1,13751,-1,5252,0,-8498,-1,-8499,-1,-3246,0,13751,-2,-3246,-1,5252,-1,5253,0,-8499,-1,5252,-1,-8498,0,5252,-1,5253,-1,-8499,0,-8498,-2,10504,-2,-3246,0,5253,-1,5252,-1,-8499,0,-8498,-1,5252,-1,-8498,-2,10505,0,-8499,-2,10505,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,0,-8499,-2,-3246,0,13751,-1,-3246,-1,5252,-2,-3246,-1,5253,0,-8499,-1,-8498,0,13750,-1,5253,0,-8499,-3,2006,-1,5253,0,-8499,-1,5253,-1,5252,0,-8498,-2,-3247,0,-8498,-1,13751,-1,-3246,-3,2006,0,5252,-1,-8498,-1,-8499,0,13751,-1,5252,0,-8498,-3,2006,-1,-3246,-1,5252,-1,5253,0,-8499,-2,-3246,0,-8498,-2,10504,-1,-8498,-1,10505,-1,5252,-1,-8499,0,-8498,-1,13751,0,5252,-1,-8498,-2,10504,0,-8498,-2,-3246,-2,2006,-1,5252,0,-8498,-1,-8499,0,13751,-1,5253,-1,-8499,-2,2006,-1,-3246,-1,5253,-1,5252,-1,-8499,-1,-3246,-1,-8498,0,13751,-1,-3247,-3,2007,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-2,2006,-1,-3246,-1,5252,-1,5253,-1,-8499,0,5252,-1,-8498,-1,-8498,-1,10504,-3,2006,0,5253,-1,-8499,-1,-8498,0,13751,-1,5252,0,-8499,-2,-3246,0,13751,0,-22249,-1,13751,-1,-3246,-2,2006,-1,5252,-1,-8498,0,-8499,-1,13751,0,5252,-1,-8498,-2,2006,-2,-3246,-1,5252,0,5253,-1,-8499,-1,-3246,-1,-8498,-2,10504,-2,2006,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-8498,-2,2006,-1,-3246,-1,5252,-2,-3246,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,0,-8498,-3,2006,-1,-3246,-1,5252,-1,5253,0,-8499,-2,-3246,0,-8498,-1,13750,-1,-3246,-2,2007,-1,5252,-1,-8499,0,-8498,-1,13751,-1,5252,0,-8498,-2,2006,-2,-3246,-1,5252,0,5252,-1,-8498,-1,-3246,-1,-8499,-2,10505,-2,2006,-1,5253,0,-8499,-1,-8498,0,13751,-1,5252,-1,-8499,-1,-3246,0,13751,-1,-8498,-1,-3247,-3,2007,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,0,-8498,-3,2006,-1,-3246,-1,5252,-1,5253,0,-8499,-2,-3246,0,-8498,-1,13750,-1,-3246,-2,2006,-1,5253,-1,-8499,0,-8498,-1,13751,-1,5252,0,-8499,-2,2007,-2,-3246,-2,10504,0,-8498,-1,5252,-1,-8498,0,-8499,-1,19003,-1,-8498,-2,2006,-1,-3246,-1,5252,-1,5253,-1,-8499,-1,-3246,0,13751,-1,-8499,-1,-3246,-3,2006,-1,5253,0,-8499,-1,-8498,0,13751,-1,-3246,-3,2006,-1,-3246,-2,10504,0,-8498,-2,-3246,0,-8499,-2,10505,-2,2006,-1,5253,-1,-8499,0,-8498,-1,13750,0,5253,-1,-8499,-2,10505,0,-8499,-2,-3246,-1,10505,-1,-8498,-1,5252,0,-8499,-1,5253,-1,5252,-1,-8498,-2,2006,-1,-3246,-1,5252,-1,5252,-1,-8498,-1,-3246,-1,5252,-1,-3246,-3,2006,0,5253,-1,-8499,-1,-8498,0,13751,-1,5252,0,-8499,-3,2007,-1,-3247,-2,10505,0,-8498,-2,-3246,0,-8499,-2,10505,-2,2006,-2,-3246,0,-8499,0,13751,-1,5253,-1,-8499,-1,-3246,-1,13751,0,-8499,-2,-3246,-2,2006,-1,5253,0,-8499,-1,5253,-2,-3247,-2,2007,-1,-3246,-1,-8499,0,13751,-1,5252,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5252,-1,-8498,0,-8498,-1,13750,-1,5253,0,-8499,-2,2006,-2,-3246,-1,10505,-1,-8499,-1,5253,0,-8499,-3,2007,-2,2006,-1,-3246,-1,-8499,0,13751,-1,5252,-1,-8498,-1,-3246,-1,5252,-1,-3246,-3,2006,0,5253,-1,-8499,-1,-8498,0,13750,-1,5253,0,-8499,-3,2007,-1,-3247,-1,-8498,-1,19003,0,-8498,-2,-3247,-2,2007,-2,2006,-2,-3246,0,-8499,0,13751,-1,5252,-1,-8498,-1,-3246,-1,13751,0,-8499,-2,-3246,-1,10505,-1,-8499,-1,5253,0,-8499,-1,5253,-1,-3247,-3,2007,-1,-3247,-1,-8498,-1,19003,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5252,-1,-8498,0,-8499,-1,13751,0,5253,-1,-8499,-2,2006,-2,-3246,0,-8498,-1,19003,-1,-8499,-1,-3246,-3,2006,-2,2007,-1,-3246,-1,-8499,0,13751,-1,5252,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5252,-1,-8498,-1,5252,-1,-3246,-2,2006,-2,-3246,0,-8498,-1,19003,-1,-8499,-1,-3246,-1,5253,-2,-3246,-2,2006,-1,5252,0,-8498,-1,-8499,0,13751,-1,5252,-1,-8498,-2,2006,-1,-3246,-2,10505,0,-8499,-1,5253,-1,-8499,-2,2006,-2,2007,-2,-3247,0,-8498,-1,19003,-1,-8498,-1,-3247,-1,5253,-2,-3246,-2,2006,-1,5252,0,-8498,-1,5252,-1,5252,-1,-8498,-2,2006,-1,-3246,-1,-8498,-1,19003,-1,-8499,-1,-3246,-1,5253,-1,-3247,-2,2007,-2,-3247,0,-8498,-1,13751,-1,5252,0,-8498,-1,-3246,-1,13750,0,-8498,-2,-3246,-1,10504,-1,-8498,-1,5252,0,-8498,-1,5252,-2,-3246,-2,2006,-1,-3246,-1,-8498,-1,19003,-1,-8499,-1,-3246,-1,5253,-1,-3247,-2,2007,-1,5252,-1,-8498,-1,5252,-1,5252,0,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-1,-3246,-3,2006,-2,2006,-1,-3246,-1,-8498,-1,19003,-1,-8499,-1,-3246,0,13751,-1,-8498,-1,-3246,-2,2006,-1,5252,-1,-8498,-1,5252,-1,-3246,-2,2006,-2,-3246,0,-8498,-1,19003,-1,-8499,-1,-3246,-1,5252,-2,-3246,-2,2007,-1,-3247,-3,2007,-1,10504,-1,-8498,-1,-3246,-2,10504,0,-8498,-1,5252,-1,-8498,-2,2006,-2,2006,-2,-3246,0,-8498,-1,19003,-1,-8499,-1,-3246,-1,13751,0,-8498,-2,-3247,-2,2007,-1,5252,0,-8499,-2,10505,0,-8498,-3,2006,-1,-3246,-1,-8499,-1,19003,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-2,-3246,-1,10505,-1,-8499,-1,-3246,-1,5253,-1,-3247,-2,10505,-1,-8498,-1,5252,0,-8498,-1,5252,-1,-3246,-3,2006,-1,-3246,-1,-8499,-1,19004,0,-8499,-2,-3246,0,5252,-2,-3246,-2,2006,-1,5253,-1,-8499,-1,10505,-1,-8498,-2,2006,-1,-3246,-2,10504,-1,-8498,-1,-3246,-1,5252,-1,-3246,-2,2006,-2,-3246,-2,10505,0,-8499,-2,-3246,0,5252,-2,-3246,-2,2007,-1,5252,0,-8499,-3,2007,-2,2006,-1,-3246,-1,-8499,-1,19003,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-2,-3246,-2,2006,-1,-3246,-1,5253,-2,-3247,-1,10505,-1,-8498,-1,5252,0,-8499,-2,2007,-3,2006,-1,-3246,-1,-8499,-1,19003,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5253,-1,-8499,-1,10505,-1,-8499,-2,2007,-1,-3247,-2,10505,-1,-8498,-1,-3246,-1,5252,-1,-3246,-3,2006,-1,-3246,-2,2006,-2,-3246,0,5252,-2,-3246,-2,2006,-1,5253,0,-8499,-3,2007,-2,2006,-1,-3246,-1,-8499,-1,19003,-1,-8498,-1,-3246,0,13750,-1,-8498,-1,-3246,-2,2006,-2,-3246,-2,2006,-1,-8498,-1,10504,-2,-3246,-1,10505,-1,-8498,-1,-3247,-1,5253,-1,-3246,-3,2006,-1,-3246,-1,5252,-1,5252,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5253,-1,-8499,-2,2006,-2,2007,-1,-3247,-1,-8498,-1,19003,-1,-8498,-1,-3247,-1,5253,-1,-3246,-2,2006,-2,-3246,-1,5252,-1,-3246,-1,-8498,-1,10504,-2,-3246,-2,2006,-1,5253,0,-8499,-3,2006,0,-8498,-2,10505,-1,-3247,-2,10505,0,-8498,-2,-3246,-1,5252,-1,-3246,-2,2006,-1,5252,-1,-8498,-1,10505,-1,-8499,0,-8498,-1,19003,-1,-8499,-1,-3246,-2,10505,-1,-8499,-1,-3246,-1,5253,-1,-3246,-2,2006,-2,-3246,-1,5252,-1,-3246,-2,10504,0,-8498,-2,-3246,-2,2006,-1,5252,0,-8498,-3,2006,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,0,-8498,-2,-3247,-1,5253,-1,-3246,-2,2006,-2,-3246,0,5252,-2,-3246,0,-8499,-2,10505,-1,-3246,-3,2006,-1,-3246,-1,5252,-1,-3246,-1,-8498,-1,10505,-2,-3247,-2,2007,-1,-8499,0,5252,-1,13751,0,-8498,-2,-3246,-2,2006,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-1,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,0,-8499,-1,-8498,-1,5252,-1,5253,-1,-3247,-2,2007,-2,-3246,0,5252,-2,-3246,0,-8499,-2,10505,-1,-3246,-3,2006,0,5252,-1,-8498,-1,5252,-1,-3246,-1,-8498,-1,10504,-2,-3246,0,-8498,-2,10504,-1,-8498,0,5252,-1,5253,-2,-3246,-2,2006,-1,-3246,-1,5252,-1,-3246,-1,-8499,-2,10505,-1,-3246,-2,2006,-1,-8498,-1,5252,0,5252,-2,-3246,0,-8498,-2,10504,-1,-3246,-1,5253,-2,-3246,0,-8499,-1,19003,-1,-8498,-1,-3246,-2,2006,-1,5252,-1,-8498,-1,5252,-1,-3246,-2,2006,-2,-3246,0,-8498,-1,19003,-1,-8499,0,-8498,-1,5252,-1,5252,-1,-3246,-3,2007,-1,-3247,-1,5253,-1,-3246,-1,-8499,-1,10505,-2,-3246,-2,2006,-1,-8499,0,5253,-1,5252,-2,-3246,0,-8498,-2,10504,-1,-3246,-2,2006,-1,-8498,-1,5252,-1,5253,-1,-3247,-1,-8498,-1,10505,-2,-3246,0,5252,-1,5252,-1,-8498,0,-8499,-2,10505,-1,-3246,-1,-8499,-2,10505,0,-8498,-1,5252,-1,5252,-1,-3246,-1,-8498,-1,10504,-2,-3246,-1,5253,-1,-3247,-1,-8498,-1,10505,-2,-3246,0,-8499,-2,10505,-1,5252,0,-8498,-1,5252,-1,-3246,-1,-8499,-2,10505,-1,-3246,-2,10505,0,-8499,-1,-8498,-1,5252,0,13751,0,-8499,-2,-3246,-2,2006,-1,5253,0,-8499,-1,5253,-2,-3246,0,-8499,-2,10505,-1,-3246,-1,-8499,-1,10505,-1,-8499,-1,5253,-1,5252,-1,-3246,-1,-8499,-1,10505,-2,-3246,-2,2006,0,-8498,-2,10504,-1,-3246,-3,2007,-1,-3247,-1,5253,-1,5252,0,-8498,-1,-8499,-1,10505,-2,-3246,-2,2006,-1,-8499,0,5253,-1,13751,0,-8499,-2,-3246,0,-8498,-2,10504,-1,-3246,-1,5252,-1,-3246,-1,-8498,-2,10505,-1,-3247,-1,-8498,-1,10505,-1,-8499,-1,5253,0,5252,-2,-3246,0,-8499,-2,10505,-1,-3246,-3,2006,0,-8498,-1,5252,0,13751,-1,-8499,-1,-3246,-1,-8498,-1,10504,-2,-3246,-1,5253,0,5252,-1,-8499,-1,-8498,-1,10505,-2,-3246,-2,2006,0,-8499,-1,5253,-1,5252,-1,-3246,-1,-8499,-2,10505,-1,-3246,-1,5252,-1,-3246,-1,-8498,-1,19003,0,-8499,-2,-3246,-2,2006,0,-8498,-1,5252,-1,5253,-1,-3246,-1,-8499,-2,10505,-1,-3246,-2,2006,-1,-8499,-1,5253,0,13750,0,-8498,-2,-3246,0,-8499,-2,10505,-1,5252,0,-8498,-1,5252,-2,-3246,0,-8498,-2,10504,-1,-3246,-2,2007,-1,-8499,-1,5252,-1,5253,-1,-3246,-1,-8499,-1,10505,-2,-3246,-2,2006,0,-8499,-2,10505,-1,-3246,-3,2006,-1,-3246,-1,5252,-1,-3246,-1,-8498,-1,10505,-2,-3247,-2,2007,0,-8499,-1,5253,-1,5252,-2,-3246,0,-8499,-2,10505,-1,-3246,-1,5252,-1,-3246,-1,-8498,-1,10504,-2,-3246,0,-8498,-2,10504,-1,-8498,0,5252,-1,5253,-2,-3247,0,-8498,-2,10505,-1,-3246,-2,2006,-1,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-1,10505,-1,5252,-1,-8498,0,5252,-1,5253,-1,-8499,0,-8498,-2,10504,-1,-3246,-3,2006,0,-8498,-1,5252,-1,5253,-1,-3246,-1,-8499,-1,10505,-2,-3246,-2,2006,0,-8499,-2,10505,-1,-3246,-3,2006,0,-8498,-1,5252,-1,5252,-1,-3246,-1,-8498,-1,10504,-2,-3246,-2,2007,-1,-8499,0,5252,-1,5253,-2,-3246,0,-8499,-2,10505,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-1,-8499,-2,10505,-1,-3246,-2,2006,-1,-8498,0,5252,-1,5252,-2,-3246,0,-8498,-2,10505,-1,-3247,-2,2007,-1,-8499,-1,19003,-1,-8498,-1,-3246,-2,2006,-1,-8499,-1,5253,0,5252,-2,-3246,0,-8498,-2,10504,-1,-3246,-3,2006,0,-8498,-1,5252,-1,5253,-1,-3247,-1,-8498,-1,10505,-2,-3246,-2,2006,0,-8499,-2,10505,-1,-3246,-3,2006,0,-8498,-1,5252,-1,5252,-1,-3246,-1,-8498,-1,19003,0,-8499,-2,-3246,-2,2006,-1,-8498,-1,19003,0,-8498,-2,-3246,0,-8499,-2,10505,-1,5252,0,-8498,-1,5252,-1,5252,0,-8498,-1,-8499,-2,10505,-3,-1240,-1,-8498,0,5252,-1,5252,-2,-3246,0,-8498,-2,10504,-1,-3246,-2,2007,-1,-8499,-2,10505,-1,-3246,-2,2006,-1,-8499,-1,5253,0,5252,-2,-3246,0,-8499,-2,10505,-4,-1240,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,10505,-2,-3247,-1,10505,-1,-8498,0,-8499,-2,10505,-4,-1240,0,-8499,-1,5253,-1,5252,-1,-3246,-1,-8498,-1,19003,0,-8499,-2,-3246,-2,2006,0,-8498,-2,10505,-1,-3247,-3,2007,0,-8499,-1,5253,-1,5252,-1,-3246,-1,-8499,-1,10505,-4,-1240,-1,-8498,-1,10504,-2,-3246,0,-8498,-2,10504,0,-8498,-1,5252,-2,10505,0,-8499,-1,-8498,-2,10505,-1,-3246,-2,2006,-1,-8499,0,5253,-1,5252,-2,-3246,0,-8499,-1,19003,-1,-8498,-3,-1240,-1,-8498,-2,10504,-1,-3246,0,-8498,-2,10504,-1,-8498,-1,10505,-1,5252,-1,-8498,0,-8499,-2,10505,-3,-1240,-1,-8499,-1,5253,-1,5252,0,5252,-1,-8498,-1,-8499,-1,19004,0,-8499,-1,-8498,-1,5252,-2,2006,0,-8498,-2,10504,-1,-3246,-3,2007,0,-8499,-2,10505,-1,-3246,-1,-8499,-1,10505,-4,-1240,0,-8499,-2,10505,-1,-3246,-1,-8498,-2,10504,0,-8498,-3,15757,0,-8499,-1,-8498,-1,10505,-4,-1240,0,-8499,-1,5253,-1,5252,-1,5252,0,-8498,-1,-8499,-1,19003,-1,-8498,0,-8499,-3,7259,-1,-8498,-1,10504,-2,-3246,-2,2006,0,-8498,-2,10505,-1,-3247,-1,-8498,-2,10505,-3,-1240,-1,-8499,-1,10505,-2,-3246,0,-8499,-1,19003,-1,-8498,-1,-8498,-2,15757,-1,-8499,0,-8498,-2,10504,-3,-1240,-1,-8498,-1,10505,-2,-3246,0,-8499,-2,10505,-4,-1240,0,-8499,-2,10505,-2,-11745,-1,10505,-1,-8498,-2,15757,-1,-8499,0,-8498,-2,10504,-4,-1239,0,-8499,-2,10505,-1,5252,0,-8498,-1,-8499,-1,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-2,10505,-4,-1240,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,10505,-4,-1240,-1,-8499,-1,10505,-2,-3246,0,-8499,-1,19003,-1,-8498,0,-8498,-3,15756,0,-8498,-1,-8498,-1,10504,-4,-1240,-1,-8498,-1,10505,-1,5252,-1,-8499,0,-8498,-2,10505,0,-8499,-3,7259,-1,-8499,-1,10505,-2,-11745,-2,10505,-1,-8498,-3,7258,0,-8498,-2,10504,-3,-1240,-1,-8498,-2,10505,-1,-3246,0,-8499,-2,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-2,10505,-3,-1240,-1,-8498,-2,10504,0,5253,-1,-8499,0,-8498,-2,10504,-1,-8498,-3,7259,0,-8499,-2,10505,-2,-11745,-1,19003,0,-8498,-1,-8499,-2,15757,-1,-8498,-1,-8499,-1,10505,-4,-1240,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,0,-8498,-1,-8499,-3,7259,-1,-8499,-1,10505,-2,-11745,-1,19003,-1,-8498,0,-8498,-3,15756,0,-8498,-1,-8498,-1,10504,-4,-1240,-1,-8498,-1,10505,-2,-3247,0,-8498,-1,19003,-1,-8498,0,-8499,-3,15757,0,-8498,-1,-8499,-1,10505,-4,-1240,-1,-8498,-1,10504,-1,5253,-1,-8499,0,-8498,-2,10504,0,-8498,-3,7258,-1,-8498,-1,10505,-2,-11745,-2,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-2,10505,-3,-1240,-1,-8498,-2,10504,-1,-3246,0,-8498,-2,19003,0,-8499,-1,-8498,-3,7259,0,-8499,-2,10505,-2,-11745,-1,19003,0,-8498,-1,-8499,-2,15757,-1,-8498,0,-8499,-2,10505,-1,-8498,-3,7258,0,-8498,-2,10504,-2,-11744,-1,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-2,10505,-4,-1240,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,0,-8499,-1,-8498,-3,7258,0,-8498,-2,10505,-2,-11745,-1,19003,-1,-8498,0,-8499,-3,15757,0,-8498,-1,-8499,-1,10505,-4,-1240,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,-1,-8499,0,-8498,-3,15757,0,-8499,-1,-8498,-1,10505,-3,7258,-1,-8498,-1,-8499,-3,7259,0,-8499,-2,10505,0,-8498,-3,7258,-1,-8498,-1,10504,-2,-11744,-1,19003,-1,-8499,-1,-8498,-2,15757,-1,-8498,0,-8499,-2,10505,-3,7258,0,-8498,-1,-8499,-1,10505,-2,-3246,0,-8498,-1,19003,-1,-8499,-1,-8498,-3,7258,0,-8498,-2,10504,-2,-11744,-1,19003,0,-8498,-1,-8499,-2,15757,-1,-8498,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8498,-2,10504,-1,-3246,-1,-8498,-1,19003,0,-8499,-1,-8498,-2,15757,-1,-8499,0,-8498,-2,10505,-3,7258,-1,-8498,0,-8499,-3,7259,-1,-8499,-1,19003,0,-8498,-1,-8498,-3,7258,0,-8498,-2,10504,-2,-11744,-1,19003,-1,-8499,0,-8498,-3,15757,0,-8499,-1,-8498,-1,19003,0,-8498,-4,-1240,0,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-1,19004,-1,-8499,0,-8498,-3,7258,-1,-8498,-1,19003,0,-8499,-2,-11744,-1,19003,-1,-8499,0,-8498,-3,7259,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8499,-1,10505,-2,-11744,-1,19003,-1,-8499,0,-8498,-3,15757,0,-8499,-1,-8498,-2,10504,-3,7259,0,-8498,-1,-8499,-3,7259,0,-8499,-1,19003,-1,-8498,0,-8499,-3,7259,-1,-8498,-2,10504,-1,-11744,-2,19003,0,-8499,-1,-8498,-2,15757,-1,-8499,0,-8498,-2,10505,-3,-1240,-1,-8499,-1,19003,-1,-8498,-1,-3246,0,-8499,-2,19003,0,-8498,-1,-8498,-2,15757,-1,-8499,0,-8498,-2,10504,-2,-11744,-1,19003,0,-8499,-1,-8498,-3,7258,-1,-8498,-1,10505,-1,-8499,-3,7259,0,-8499,-2,10505,-2,-11745,-1,19004,0,-8499,-1,-8498,-2,15757,-1,-8499,-1,-8498,-1,10504,-1,-8498,-3,7258,0,-8498,-3,7259,-1,-8499,-1,19003,0,-8498,-1,-8499,-3,7259,-1,-8499,-1,10505,-2,-11744,-1,19003,-1,-8499,0,-8498,-3,7258,-1,-8498,-1,10504,-1,-8498,-3,7259,-1,-8499,-1,10505,-2,-3246,0,-8499,-1,19003,-1,-8498,0,-8499,-3,15757,0,-8498,-1,-8498,-1,10504,-1,-8498,-1,-3246,-1,19003,-1,-8499,-1,-8498,-3,7258,0,-8498,-2,10505,0,-8499,-3,7259,-1,-8499,-1,10505,-2,-11745,-1,19003,-1,-8498,-1,-8498,-1,19003,-1,-3246,-1,-8499,0,-8498,-2,10504,0,-8498,-3,7258,-1,-8498,-3,7258,0,-8498,-1,19003,-1,-8498,-1,-8499,-2,15757,-1,-8498,0,-8499,-2,10505,0,-8498,-2,-3247,-1,19004,0,-8499,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,10504,-1,-8498,-3,7258,0,-8498,-2,10505,-1,-3246,-1,-8499,-1,19003,0,-8498,-1,-8499,-1,19003,-1,-3246,-1,-8498,0,-8499,-1,19004,-1,-8499,-1,-8498,-1,-3246,-2,10504,0,-8498,-3,7258,-1,-8498,-1,10504,-1,-8498,-3,7259,0,-8499,-2,10505,-1,-8499,-1,-3246,-1,19003,-1,-8498,0,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,0,-8499,-1,-8498,-3,7258,0,-8498,-3,7258,-1,-8498,-1,19003,-1,-8498,0,-8499,-3,15757,0,-8498,-1,-8499,-1,10505,-1,-8499,-1,-3246,-1,19003,-1,-8498,0,-8498,-3,7258,-1,-8498,-2,10504,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,10505,-2,-11745,-1,19003,-1,-8498,0,-8499,-2,19003,-1,-3246,0,-8498,-1,-8499,-1,19003,-1,-8498,0,-8498,-3,7258,-1,-8498,-3,7258,0,-8498,-1,19003,-1,-8499,0,-8498,-3,15757,0,-8499,-1,-8498,-2,10505,0,-8499,-2,-3246,-1,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-1,19004,-1,-8499,0,-8498,-2,19003,-1,-11745,-1,-8498,-4,-1240,-1,19003,0,-8499,-1,-8498,-2,15757,-1,-8498,0,-8499,-2,10505,0,-8499,-2,-3246,-1,10505,-1,-8499,-3,7259,-1,-8498,-1,10504,-1,-8498,-1,19003,-1,-3246,-1,-8499,0,-8498,-2,10504,0,-8498,-2,-3246,-1,19003,-1,-8498,0,-8499,-3,7259,-1,-8499,-1,19003,0,-8498,-1,-8499,-1,19004,-2,-11745,0,-8498,-3,7258,-1,-8498,-1,19003,-1,-8499,0,-8498,-3,15757,0,-8499,-1,-8498,-1,10505,-1,-8499,-1,-3246,-1,19003,-1,-8498,0,-8499,-3,7259,-1,13751,0,-22250,-2,10505,0,-8498,-1,19003,-2,-11745,-1,-8498,-2,2006,-1,-3246,-1,19003,-1,-8499,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8498,0,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16996,-1,5252,0,-8499,-2,10505,0,-8498,-1,19003,-2,-3246,0,-8499,-1,-8498,-2,10504,0,-8498,-2,-3246,-1,19003,0,-8499,-1,-8498,-3,7259,0,13750,0,-22249,-1,19003,-1,-8498,0,-8499,-2,19003,-1,-11744,-1,-8499,-2,2007,-2,-3246,-1,19003,0,-8499,-1,-8498,-1,19003,-1,-3246,-1,-8499,0,-8498,-2,10504,0,-8498,-2,19003,0,-22249,-1,10505,-1,-8499,-1,19003,-1,-16997,-1,5253,-1,-8499,-1,10505,-1,-8499,-1,19004,-1,-3247,-1,-8498,0,-8498,-2,2006,-2,-3246,-2,10504,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-3,2006,0,5253,-1,-8499,-1,19003,-1,-8498,0,-8498,-1,19003,-2,-3246,0,-8499,-1,-8498,-1,10504,-1,-8498,-1,19003,0,-22249,-2,10504,0,-8498,-3,2006,0,5252,-1,-8498,-2,10505,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,2007,-1,-3247,-2,10505,0,-8498,-3,7258,-1,-8498,-1,19003,-1,-8499,0,-8498,-1,19003,-1,-22249,-1,10504,-1,-8498,-2,2006,-1,5253,0,-8499,-2,10505,0,-8499,-2,19003,-1,-3246,0,-8498,-1,-8499,-2,2007,-1,19003,-1,-22249,-1,10504,-1,-8498,-3,7258,0,-8498,-1,19003,-1,-8499,-1,-8498,-1,19003,-2,-11744,0,-8499,-2,2006,-2,-3246,-1,10505,-1,-8499,-1,19004,-1,-3247,-1,-8498,0,-8498,-2,10504,-1,-8498,-1,19003,0,-22249,-2,10504,0,-8498,-2,2006,-1,5252,-1,-8498,-1,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-3,2006,-1,-3246,-2,10505,0,-8498,-3,7258,-1,-8498,-1,10504,-1,-8498,-1,19003,0,-22249,-2,10504,0,-8498,-3,2006,-1,-3246,-2,10505,0,-8499,-1,19003,-2,-3246,0,-8498,-1,-8499,-1,10505,-1,-8498,-1,19003,0,-22250,-2,10505,-1,-8498,-2,2006,-1,5252,0,13751,0,-22249,-2,10504,0,-8498,-1,19003,-2,-11745,-1,-8498,-2,2006,-1,-3246,-2,10505,-1,-8499,-3,7259,0,-8499,-2,10505,0,-8498,-1,19003,-1,-22249,-1,10504,-1,-8498,-2,2006,-1,5252,0,13751,0,-22249,-2,10504,-1,-8498,-1,19003,-1,-3246,-1,-8498,0,-8499,-2,2006,-2,19003,0,-22249,-1,10505,-1,-8499,-2,2007,-1,5252,-1,-8498,-1,10504,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-3,7259,-1,-8499,-1,10505,-1,-8499,-1,19004,0,-22250,-2,10505,0,-8498,-3,2006,0,5252,-1,13751,0,-22249,-2,10504,0,-8498,-1,19003,-2,-11745,-1,-8498,-2,2006,-1,-3246,-2,10505,0,-8499,-3,2006,0,5253,-1,-8499,-2,10505,0,-8498,-1,19003,-1,-22250,-1,10505,-1,-8498,-2,2006,-1,19003,0,-22249,-2,10504,-1,-8498,-3,7258,0,-8498,-2,2006,-1,19003,-1,-22249,-1,10505,-1,-8499,-2,2007,-1,5252,0,-8499,-2,10505,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,2006,-2,-3246,-1,10504,-1,-8498,-3,7259,0,13750,0,-22249,-2,10505,-1,-8499,-1,19003,0,-22249,-2,10505,0,-8499,-2,2007,-1,5252,-1,13751,0,-22249,-1,10504,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,19003,0,-22249,-2,10505,0,-8499,-3,2006,0,5253,-1,-8499,-2,10505,0,-8499,-1,19004,-2,-11745,-1,-8498,-2,2006,-1,-3246,-2,10504,0,-8498,-3,7258,-1,-8498,-2,2006,-1,19003,-1,-22249,-1,10505,-1,-8499,-2,2006,-1,5253,0,-8499,-2,10505,-1,-8498,-1,19003,-1,-3246,-1,-8499,0,-8498,-2,2006,-1,19003,-1,-22249,-1,10504,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,2007,-2,-3247,-1,10505,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,19003,0,-22249,-2,10504,0,-8498,-3,2006,0,5253,-1,-8499,-2,10505,0,-8499,-1,19003,-2,-3246,0,-8498,-1,-8499,-2,2007,-1,-3246,-2,10504,0,-8498,-3,7258,-1,-8498,-2,10504,0,-8498,-1,19003,-1,-22249,-1,19003,0,-8498,-1,-8499,-2,2006,-1,5253,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8498,-2,2006,-1,19003,-1,-22249,-1,10504,-1,-8498,-2,2006,-1,5252,-1,-8498,-1,10505,-1,-8499,-1,19003,-1,-3246,-1,-8498,0,-8499,-2,2006,-2,-3246,-2,10505,0,-8498,-3,7258,-1,-8498,-2,2006,-1,19003,0,-22249,-1,19003,-1,-8499,0,-8498,-3,2006,0,5252,-1,-8498,-2,10505,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,2007,-1,19003,0,-22250,-2,10505,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10504,0,-8498,-1,19003,-2,-3246,0,-8499,-1,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-3,7259,0,-8499,-2,2007,-2,-3246,-1,19003,-1,-8499,0,-8498,-2,2006,-1,5252,-1,-8498,-1,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-3,2006,-1,-3246,-2,10505,0,-8499,-3,7259,-1,-8498,-1,10504,-1,-8498,-1,-3246,-1,19003,-1,-8499,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10505,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,2006,-1,19004,-1,-22250,-1,19003,0,-8498,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10504,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-3,7259,-1,-8499,-2,2007,-1,-3247,-2,10505,0,-8498,-3,2006,0,5252,-1,-8498,-1,19003,-1,-8499,0,-8498,-3,7258,-1,-8498,-2,2006,-1,19003,0,-22249,-2,10505,0,-8499,-4,7259,0,-8499,-2,10505,0,-8498,-1,19003,-2,-11745,-1,-8498,-2,2006,-1,5252,0,-8498,-2,19003,0,-8498,-1,-8499,-3,7259,0,-8499,-1,19003,-1,-16997,-2,-3246,-2,10505,0,-8499,-2,2007,-1,5252,-1,-8498,-1,10504,-1,-8498,-1,19003,-2,-11745,0,13751,0,-22249,-3,2006,-1,-3246,-2,10505,0,-8499,-3,7259,-1,-8499,-2,10505,0,-8499,-1,-3246,-2,10505,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10504,0,-8498,-4,7258,0,-8498,-2,2006,-1,19003,-1,-22249,-1,10505,-1,-8499,-3,7259,0,-8499,-2,10505,-1,-8498,-3,7258,0,-8498,-2,2006,-2,-3246,-2,10504,0,-8498,-3,7259,-1,-8499,-2,2006,-1,-3246,-2,10505,0,-8499,-3,2007,-1,5252,0,-8499,-1,19004,-1,-8499,0,-8498,-3,7258,-1,13751,0,-22249,-2,2006,-1,19003,0,-22249,-2,10505,-1,-8499,-3,7259,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8499,-2,2007,-1,5252,-1,-8498,-1,10504,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,-3246,-2,10505,0,-8499,-3,2006,0,5253,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8498,-2,2006,-1,19003,0,-22249,-2,10504,-1,-8498,-3,7258,0,-8498,-2,10505,0,-8499,-2,-3246,-1,10505,-1,-8499,-2,2006,-1,5253,-1,-8499,-1,10505,-1,-8498,-3,7258,0,-8498,-3,2006,-1,-3246,-2,10504,0,-8498,-3,7259,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8499,-2,2007,-1,19003,0,-22250,-2,10505,-1,-8498,-3,7258,0,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-2,2006,-1,5253,-1,-8499,-1,10505,-1,-8499,-3,7259,0,-8499,-3,2007,-1,-3246,-2,10504,0,-8498,-3,7258,-1,-8498,-2,10505,0,-8499,-3,7259,-1,-8499,-2,2006,-1,5253,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8498,-2,2006,-2,-3246,-1,10504,-1,-8498,-3,7258,-1,-8498,-1,10505,-1,-8499,-3,7259,0,-8499,-3,2006,-1,-3246,-2,10505,0,-8498,-3,7258,-1,-8498,-2,10504,0,-8498,-2,-3246,-1,10504,-1,-8498,-1,19003,-1,-16997,-1,5253,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8499,-2,2007,-2,-3247,-1,10505,-1,-8498,-3,7258,-1,-8498,-1,10504,-1,-8498,-3,7259,-1,-8499,-2,2006,-1,-3246,-2,10505,0,-8499,-3,7259,-1,-8499,-2,2007,-2,-3246,-1,10504,-1,-8498,-3,7258,0,-8498,-2,10505,-1,-8499,-3,7259,0,-8499,-3,2006,-1,-3246,-2,10505,0,-8499,-3,7259,-1,-8498,-1,10504,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,5252,0,-8498,-2,10505,0,-8499,-4,7259,0,-8499,-2,2006,-2,-3246,-1,10505,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,10504,-1,-8498,-1,19003,-2,-11745,0,-8498,-3,2006,-1,-3246,-2,10505,0,-8499,-3,7259,-1,-8499,-2,10505,0,-8498,-3,7258,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,10504,-1,-8498,-3,7259,0,-8499,-3,2006,-1,-3246,-2,10505,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,10505,0,-8498,-3,7258,-1,-8498,-1,19003,-1,-16997,-1,5252,0,-8498,-2,10505,-1,-8499,-3,7259,0,-8499,-2,2006,-2,-3246,-2,10505,0,-8499,-1,19004,-1,-8499,-1,-3246,-1,-8498,-1,10504,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,-3246,-2,10505,0,-8499,-4,7259,0,-8499,-2,10505,0,-8499,-3,7259,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,10504,-1,-8498,-3,7258,-1,-8498,-2,2006,-1,-3246,-2,10505,0,-8499,-2,19003,-1,-11744,-1,-8499,-2,10505,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,5252,-1,-8498,-1,10504,-1,-8498,-3,7259,0,-8499,-3,2006,-3,7259,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,10505,0,-8498,-3,7258,-1,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-3,7259,0,-8499,-2,10505,-1,-8499,-3,7259,0,-8499,-1,19004,-2,-11745,-1,-8498,-2,10504,0,-8498,-3,7258,-1,-8498,-2,2006,-2,-3246,-1,10505,-1,-8499,-1,19003,0,-8498,-2,-3246,0,-8499,-2,10505,-1,-8499,-1,19004,-2,-11745,0,-8498,-1,19003,-2,-16997,-1,-3246,-2,10504,0,-8498,-3,7258,-1,-8498,-2,10505,0,-8499,-3,7259,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,10505,-1,-8498,-3,7258,0,-8498,-3,2006,-1,-3246,-2,10504,0,-8498,-1,19003,-2,-11744,-1,-8499,-2,10505,0,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16996,-1,5252,0,-8499,-2,10505,-1,-8498,-3,7258,0,-8498,-2,19003,-1,-16997,-3,7259,0,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8499,-2,2007,-2,-3246,-1,10504,-1,-8498,-3,7258,0,-8498,-2,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19003,-2,-11744,0,-8499,-2,10505,0,-8499,-3,7259,-1,-8498,-1,19003,-1,-16997,-2,-3246,-1,10504,-1,-8498,-1,19003,-1,-8498,-1,-3247,-1,-8498,-1,10505,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16997,-1,5253,0,-8499,-2,10505,0,-8498,-4,7258,0,-8498,-1,19003,-1,-8499,0,-8498,-4,7258,0,-8498,-1,19003,-1,-8498,-1,-3246,-1,-8499,-1,10505,-1,-8499,-3,7259,-1,-8499,-1,19003,-1,-16996,-1,-3247,-2,10505,-1,-8498,-3,7258,0,-8498,-2,10504,-1,-8498,-1,19003,-2,-11744,0,-8499,-1,19003,-2,-11744,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8499,-1,19004,-1,-16997,-3,7258,-1,-8498,-1,19003,-1,-8499,-1,-3246,-1,-8498,-1,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16997,-1,5253,0,-8499,-2,10505,0,-8499,-4,7259,0,-8498,-1,19003,-1,-8499,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8498,-1,-3247,-1,-8498,-1,10505,-1,-8499,-3,7259,-1,-8499,-1,19003,-1,-16997,-3,7259,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,10504,-1,-8498,-1,19003,-2,-11745,0,-8498,-1,19003,-1,-8498,-1,-8499,0,5253,-1,-8499,-2,10505,0,-8499,-3,7259,-1,-8499,-1,19003,-1,-16996,-3,7258,-1,-8498,-1,19003,-1,-8499,-1,-3246,-1,-8498,-1,10504,-1,-8498,-3,7259,-1,-8499,-1,19003,-1,-16997,-3,7259,-1,-8499,-1,19003,-2,-11744,0,-8499,-1,19004,-1,-8499,-1,-8498,-1,19003,-2,-11745,0,-8498,-1,19003,-1,-8499,-1,-3246,-1,-8498,-2,10505,0,-8499,-3,7259,-1,-8499,-1,19003,-1,5253,0,-22250,-3,7259,-1,-8499,-1,19004,-1,-8499,-1,-3246,-1,-8498,-1,10504,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8498,-1,-8499,-1,5252,0,-8498,-2,10505,-1,-8499,-1,19003,-2,-11744,0,-8499,-1,19003,-2,-16997,-1,19004,-2,-11745,0,-8498,-1,19003,-1,-8499,-1,-3246,-1,-8498,-2,10504,0,-8498,-3,7258,-1,-8498,-1,19003,-1,-16997,-3,7259,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,10505,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8499,-2,-3246,0,-8498,-2,10504,-1,-8498,-1,19003,-2,-11744,0,-8499,-1,19003,-2,-16997,-3,7259,0,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-2,10505,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8499,0,-8498,-1,5252,-2,2007,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16997,-1,19004,-2,-11745,-1,-8499,-1,19004,0,-8499,-2,-3246,0,-8498,-2,10504,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-3,7259,-1,-8499,-1,19003,-2,-11744,0,-8499,-1,19003,-2,-16997,-1,19004,-2,-11745,0,-8498,-1,19003,-1,-8499,-1,-8498,0,5252,-3,2006,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,5252,0,-22249,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-1,10505,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-3,7258,-1,-8498,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-2,-3246,-2,2006,-1,-8498,-1,19003,-2,-11745,0,-8498,-1,19003,-2,-16997,-3,7259,0,-8499,-2,19003,-2,-11744,0,-8499,-1,19003,-1,-16997,-2,19004,-2,-11745,0,-8499,-1,19004,-1,-8499,0,-8498,-1,5252,-3,2006,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-8498,-1,-3246,-1,-8499,-1,10505,-1,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,-1,-16997,-3,7258,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-2,-3246,-2,2006,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11745,0,-8498,-2,19003,0,-8498,-2,-3246,0,-8499,-3,2006,-1,19003,-2,-11744,0,-8499,-1,19004,-2,-16997,-3,7258,0,-8498,-2,19003,-2,-11745,0,-8498,-1,19003,-1,-16997,-2,19003,-2,-11744,0,-8499,-1,19003,-1,-8498,-1,-3246,-3,2006,0,-8499,-1,19004,-2,-11745,-1,-8499,-1,19004,-1,-16997,-1,19003,-3,-11745,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-8498,0,-8499,-3,7259,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8498,-1,-3247,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16996,-3,7258,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8498,-2,-3246,-2,2006,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19004,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-1,-8499,-3,7259,-1,-8499,-1,19004,-2,-11745,0,-8499,-2,19004,-1,-16997,-1,19003,-2,-11745,0,13751,-1,-22249,-1,19003,0,-8499,-2,-3246,0,-8498,-1,19003,-2,-16997,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16997,-1,19004,-2,-11745,-1,-8498,-1,19003,-2,-11745,0,-8498,-1,19003,-2,-16997,-1,19003,-2,-11745,0,-8498,-2,19003,0,-8498,-3,7258,-1,-8498,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16996,-1,19003,-2,-11745,0,-8498,-2,19003,-2,-11745,0,-8498,-1,19003,-2,-16997,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-1,-3246,-1,-8498,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19004,-1,-16997,-1,19003,-2,-11745,0,-8498,-2,19003,0,-8499,-2,-3246,-1,10505,-1,-8499,-1,-8498,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19004,-2,-11745,0,-8499,-2,19004,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8499,-4,7259,0,-8498,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16997,-1,19004,-2,-11745,0,13751,-1,-22249,-1,19003,0,-8499,-2,-3246,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-3246,0,-8498,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16996,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8499,-3,7259,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,13751,0,-22250,-1,19003,-2,-11744,-1,-8499,-1,19004,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-8499,-1,10505,-2,-3246,-1,-8499,0,-8498,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16997,-1,19003,-3,-11744,0,-8499,-1,19004,-1,-8499,-1,-3246,-2,10505,-1,-8499,0,-8498,-1,19003,-3,-11745,0,-8498,-1,19003,-2,-16997,-1,19003,-1,-3246,-1,-8498,0,-8499,-2,19003,-2,-11744,0,-8499,-1,19003,-2,-16997,-1,19004,-2,-11745,0,-8498,-2,19003,0,-8499,-2,10505,-1,-3246,-1,-8499,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-2,-11744,0,-8499,-2,19003,-1,-16996,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8499,-2,10505,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-8498,-3,7259,-1,-8499,0,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-2,19003,-1,-3246,-1,-8499,0,-8498,-1,19003,-2,-11744,-1,-8499,-1,19003,-1,-16997,-2,19003,-2,-11744,0,-8499,-1,19004,-1,-8499,-2,10505,-1,-3246,-1,-8499,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-2,-3246,0,-8499,-2,19003,0,-8498,-1,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-1,19003,-3,-11744,0,-8499,-1,19003,-1,-8498,-2,10505,-1,-3247,-1,-8498,0,-8498,-2,19003,-2,-11745,0,-8498,-1,19003,-3,2006,-2,-11745,0,-8498,-2,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-2,10505,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-1,-8498,-3,7258,-1,-8498,0,-8499,-1,19003,-3,-11744,0,-8499,-1,19004,-3,2006,-1,-3246,-1,-8499,0,-8498,-2,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,0,-8498,-2,10504,-2,-3246,0,-8498,-1,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-1,-16997,-2,19003,-2,-11744,0,-8499,-1,19003,-3,2007,-1,-3247,-1,-8498,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-1,-8498,-1,10504,-2,-3246,0,-8498,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-3,2007,-1,-3246,-1,-8499,0,-8498,-2,19003,-2,-11745,0,-8498,-1,19003,-2,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,0,-8498,-2,10504,-2,-3246,0,-8498,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19004,-2,2006,-2,-11745,-1,-8498,-1,19003,-2,-11745,-1,13751,0,-22249,-1,19003,-1,-16997,-2,19003,-2,-11744,0,-8499,-2,19003,-2,2006,-1,-3246,-1,-8498,-1,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-1,-8499,-2,10505,-1,-3246,-1,-16997,-1,19003,-3,-11744,0,-8499,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-2,-11745,0,-8498,-2,19003,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,-1,-8498,0,-8499,-1,19003,-3,-11744,0,-8499,-1,19003,-3,2007,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,-1,-8498,0,-8499,-1,19003,-3,-11744,0,-8499,-1,19004,-3,2006,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11744,-1,-8499,-1,19003,-2,2006,-3,-11744,0,-8499,-1,19004,-3,-11745,0,13751,0,-22249,-1,19003,-2,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,0,-8498,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-3,2007,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,0,-8498,-1,-8499,-1,19003,-2,-11744,-1,-8499,-1,19003,-3,2007,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11744,0,-8499,-2,19003,-2,2007,0,-22250,-2,19004,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-2,-3246,-1,-8499,0,-8498,-1,19003,-3,-11744,0,-8499,-1,19003,-3,2006,-2,-11744,-1,-8499,-1,19004,-2,2006,-2,-3246,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11744,0,-8499,-2,19003,-2,-11744,0,13750,0,-22249,-2,19003,-1,-16997,-1,19004,-2,-11745,-1,-8498,-1,19003,-3,2006,-1,-3246,-1,-8499,0,-8498,-2,19003,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-11744,-1,-8499,-1,19003,-3,2007,-1,-3247,-1,-16996,-2,19003,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11744,0,-8499,-2,19003,-2,2007,-2,-3246,0,-8499,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11745,0,-8498,-2,19003,-2,2006,0,-22249,-2,19003,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19004,-3,2006,-1,-3246,-1,-8499,0,-8498,-2,19003,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-11744,-1,-8499,-1,19003,-3,2006,-1,-3246,-1,-16997,-2,19004,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-3,-20243,-1,19003,-3,2006,-2,-11744,-1,-8499,-1,19003,-2,2007,-2,-3247,0,-8498,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11745,-1,-8498,-1,19003,-2,2006,-1,-22249,-1,19003,-1,-16997,-1,19003,-3,-11744,0,-8499,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19004,-3,2006,-2,-11745,-1,-8498,-1,19003,-2,2006,-1,-22249,-1,19003,-2,2006,-3,-11744,0,-8499,-1,19003,-3,2006,-2,-3246,0,-8498,-1,-8499,-1,19004,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11745,0,-8498,-2,19003,-2,2006,-1,-22249,-1,19003,-1,-16997,-1,19003,-3,-11744,0,-8499,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-3,-20243,-1,19003,-3,2006,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-3246,-1,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-3,2006,0,-22249,-1,19003,-1,-16997,-2,19003,-2,-11745,0,-8498,-2,19003,-2,2006,-2,-11744,-1,-8499,-1,19003,-3,-11744,0,-8499,-1,19004,-3,2006,-2,-11745,-1,-8498,-1,19003,-3,2006,-1,-3246,-1,-16997,-2,19003,-2,-11744,-1,-8499,-1,19003,-2,2006,-3,-11744,0,-8499,-1,19004,-3,-20243,-2,19003,-2,2006,-2,-11745,-1,-8498,-1,19003,-3,2006,-1,-3246,-2,-16997,-1,19003,-2,-11744,-1,-8499,-1,19003,-3,2007,-2,-11745,0,-8498,-2,19003,-2,2006,-1,-22249,-1,19003,-1,-16997,-1,19003,-3,-11745,0,-8498,-1,19003,-3,2006,-2,-11744,-1,-8499,-1,19003,-3,-20243,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-3,2006,-1,-3246,-1,-16997,-2,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-3,-11744,0,-8499,-2,19003,-2,2007,0,-22250,-2,19004,-2,2006,-2,-11745,-1,-8498,-1,19003,-3,2006,-3,-20243,-1,19003,-3,-20243,-1,19003,-3,2006,-2,-11744,-1,-8499,-1,19004,-3,2006,-1,-3246,-1,-16997,-2,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-3,-11744,0,-8499,-2,19003,-2,-20243,-2,19003,-2,2007,-3,-11745,0,-8498,-4,21009,-2,-3246,-1,-16997,-1,19003,-2,-11745,-1,-8498,-1,19003,-3,2006,-2,-11744,-1,-8499,-4,21010,0,-22250,-1,19003,-3,2007,-2,-11745,-1,-8498,-1,19003,-3,2006,-3,-20243,-1,19003,-3,-20243,-1,19003,-3,2006,-2,-11744,-1,-8499,-3,21010,-2,-3246,-1,-16997,-2,19003,-2,-11745,-1,-8498,-1,19003,-2,2006,-3,-11745,0,-8498,-5,-1240,-1,19003,-2,2006,-3,-11744,0,-8499,-4,21010,-2,-3246,-1,-16997,-1,19003,-3,-11745,0,-8498,-2,19003,-2,2006,-2,-11744,-1,-8499,-4,21009,0,-22249,-2,19003,-2,2007,-3,-11745,0,-8498,-4,21009,-3,-20243,-4,-1240,-1,19003,-3,2006,-2,-11744,-1,-8499,-4,21010,-2,-3247,-1,-16996,-1,19003,-2,-11745,-1,-8498,-4,21009,-2,-11745,-1,-8498,-4,-1240,-1,19003,-3,2006,-2,-11744,-1,-8499,-4,21010,-3,-20243,-1,19003,-3,-20243,-1,19003,-3,2006,-2,-11745,-1,-8498,-4,21009,-2,-3246,-2,2006,-2,-11744,-1,-8499,-4,21010,-3,-20243,-4,-1240,-2,19003,-2,2006,-3,-11744,0,-8499,-4,21009,-2,-3246,-1,-16997,-1,19004,-3,-11745,0,-8498,-4,21009,-8,-21483,-1,19003,-2,2006,-3,-11744,0,-8499,-4,21010,-3,-20243,-5,-1240,-4,21009,-3,-20243,-4,21009,-1,-3246,-3,2006,-2,-11744,-1,-8499,-4,21010,-3,-20243,-4,-1240,-4,21009,-3,-20243,-4,21009,-3,-20243,-1,19003,-3,-20243,-4,21010,-3,-20243,-5,-1240,-4,21009,-2,-20243,-4,21009,-8,-21482,-4,21009,-3,-20243,-4,21009,-7,-21483,-4,21010,-3,-20243,-4,-1240,-4,21009,-3,-20243,-5,21009,-7,-21483,-4,21010,-3,-20243,-4,21009,0,-22249,-7,766,-4,21009,-8,-21483,-4,21010,-3,-20243,-4,21009,-7,-21483,-4,21009,-3,-20243,-5,-1239,-7,766,-4,21009,-7,-21483,-3,24256,-1,-3246,-3,-20243,-4,21009,-8,-21483,-4,21009,-3,-20243,-4,-1240,-4,21010,-4,-20243,-4,21009,-7,-21483,-2,24255,-2,-3246,-3,-20243,-5,-1240,-7,767,-4,21009,-7,-21483,-5,21009,-3,-20243,-4,21010,-7,-21483,-4,21009,-3,-20243,-5,-1240,-7,767,-4,21009,-8,-21483,-2,24255,-2,-3246,-3,-20243,-4,-1240,-8,767,-4,21009,-7,-21483,-5,21009,-3,-20243,-11,-473,-3,24255,-2,-3246,-3,-20243,-4,-1240,-8,766,-4,21010,-7,-21483,-8,766,-4,-1240,-7,767,-3,24255,-9,-24729,-8,766,-12,-473,-2,24255,-9,-24729,-8,766,-12,-473,-19,292,-3,24256,-9,-24729,-8,766,-12,-473,-2,24255,-10,-24729,-7,766,-12,-473,-20,292,-2,24256,-10,-24729,-7,766,-13,-474,-12,-473,-7,766,-13,-473,-7,766,-12,-474,-3,24256,-10,-24729,-12,21775,-8,-21483,-2,24256,-18,-23963,-12,-474,-12,21776,-8,-21483,-13,-473,-7,766,-13,-474,-2,24256,-10,-2480,-8,-21483,-13,-474,-7,767,-5,21009,-8,-21483,-13,-474,-8,767,-12,-474,-3,24256,-10,-2480,-8,-21483,-12,-474,-21,293,-21,293,-13,-474,-2,24256,-19,-23963,-15,23782,-6,-23490,-13,-473,-21,293,-13,-474,-2,24255,-19,-23962,-13,-474,-3,24256,-18,-23963,-16,23782,-6,-23490,-13,-473,-3,24255,-18,-23962,-14,-474,-2,24255,-19,-23962,-22,292,-14,-473,-2,24255,-19,-23963,-22,293,-14,-473,-22,292,-14,-473,-8,766,-14,-474,-23,293,-13,-474,-23,293,-14,-473,-9,766,-14,-474,-22,293,-14,-474,-23,293,-24,293,0,13751,-14,-14225,-23,293,-14,-474,-24,293,-38,-181,-24,293,-38,-181,-25,293,-14,-474,-19,1533,-6,-1240,-39,-181,-25,293,-40,-181,-25,292,-15,-473,-51,585,-16,-473,-25,292,-26,293,-16,-474,-26,293],sa={deltas:_4},M2=`
  vec2 ndc = uMap.xy + mapData.xy * uMap.zw;
  vec3 mapPosition = vec3((ndc + projectionMatrix[2].xy) * uMapZ /
      vec2(projectionMatrix[0][0], projectionMatrix[1][1]), -uMapZ);
  view.xyz = mix(view.xyz, mapPosition, uUnroll);`;function v4(){const i=[];let e=0,t=0;for(let d=0;d<sa.deltas.length;d+=2)e+=sa.deltas[d],t+=sa.deltas[d+1],i.push([e/100,t/100]);const n=Yt[0],r=xi(n.lat,n.lng),s=Yt.filter(d=>d.primary).map(d=>xi(d.lat,d.lng)),a=[],o=[],l=[],c=[],u=[],h=[];for(let d=0;d<2;d++)for(let b=d;b<i.length;b+=2){const[x,E]=i[b],P=xi(x,E);c.push(+s.some(L=>P.dot(L)>=Math.cos(8*ht))),l.push(P.angleTo(r));const w=Math.min(1,Math.max(0,Math.min(x-30,46-x,E-122,146-E)/3));u.push(w*w*(3-2*w)),h.push((E+440)%360/360,(75-x)/131,+s.some(L=>P.dot(L)>=Math.cos(2.5*ht))),a.push(...P.multiplyScalar(.945));const T=Math.sin(b*12.9898+78.233)*43758.5453;o.push(.85+(T-Math.floor(T))*.3)}const p=new Gt;p.setAttribute("position",new ct(a,3)),p.setAttribute("aSize",new ct(o,1)),p.setAttribute("aAngle",new ct(l,1)),p.setAttribute("cluster",new ct(c,1)),p.setAttribute("regionalMask",new ct(u,1)),p.setAttribute("mapData",new ct(h,3));const f={time:{value:0},dpr:{value:1},dotSize:{value:2},sourceAngle:{value:14*ht},cobalt:{value:new Ce("#22386D")},sourceBlue:{value:new Ce("#2D58C0")},minimum:{value:.1},maximum:{value:.92},sourceMaximum:{value:.95},transmission:{value:!0},region:{value:0},pale:{value:new Ce("#B4C2E4")},uUnroll:{value:0},uMap:{value:new _t},uMapZ:{value:1},uHubLight:{value:0},uMapAlpha:{value:1},extraInk:{value:1}},g=new Bt({uniforms:f,transparent:!1,depthWrite:!1,blending:N1,blendSrc:ss,blendDst:gr,blendSrcAlpha:to,blendDstAlpha:rs,vertexShader:`
      uniform float dpr, dotSize, uUnroll, uMapZ, extraInk;
      uniform vec4 uMap;
      attribute vec3 mapData;
      attribute float aSize, aAngle, cluster, regionalMask;
      varying float depth, angle, diameter, light, boost, insideRegion;
      varying float inBounds, nearHub, densityAlpha;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vec3 normalDir = normalize(normalMatrix * position);
        depth = dot(normalDir, normalize(-view.xyz));
        light = .55 + .45 * max(0., dot(normalDir, normalize(vec3(-.5,.7,.6))));
        boost = cluster;
        angle = aAngle;
        insideRegion = regionalMask;
        diameter = dotSize * aSize * dpr * mix(1., 1.35, cluster);
        nearHub = mapData.z;
        densityAlpha = gl_VertexID >= ${Math.ceil(i.length/2)} ? extraInk : 1.;
        inBounds = step(0., mapData.y) * step(mapData.y, 1.);
        if (uUnroll > 0.) {
          // Unproject the shared map rectangle to a plane in the camera's view space.
          ${M2}
          diameter = mix(diameter, 2.2*dpr, uUnroll);
        }
        gl_PointSize = ceil(diameter + 2.0);
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform float time, sourceAngle, minimum, maximum, sourceMaximum;
      uniform bool transmission;
      uniform float region, uUnroll, uMapAlpha, uHubLight;
      uniform vec3 cobalt, sourceBlue, pale;
      varying float depth, angle, diameter, light, boost, insideRegion;
      varying float inBounds, nearHub, densityAlpha;
      ${h4}
      void main() {
        if (depth < 0.0 && uUnroll == 0.) discard;
        float r = length(gl_PointCoord - 0.5) * ceil(diameter + 2.0);
        float edge = 1.0 - smoothstep(diameter * 0.5 - 0.5, diameter * 0.5 + 0.5, r);
        float reveal = easeOut((time - 600.0 - angle * 420.0) / 300.0);
        float highlighted = 1.0 - step(sourceAngle, angle);
        float alpha = min(1., mix(minimum, mix(maximum, sourceMaximum, highlighted), depth) * light + .15 * boost) * edge * reveal;
        alpha *= mix(1., mix(.38, 0., insideRegion), region);
        alpha *= smoothstep(.05,.35,depth);
        alpha = mix(alpha, .7 * edge * inBounds * uMapAlpha, smoothstep(0.,1.,uUnroll));
        alpha *= densityAlpha;
        if (alpha <= 0.0) discard;
        // The glass framebuffer blends linear-light values, unlike the sRGB canvas.
        // Convert the ink coverage so its perceived contrast survives refraction.
        float coverage = transmission ? mix(1. - pow(1. - alpha, 2.2), alpha, uUnroll) : alpha;
        vec3 ink = mix(mix(cobalt, sourceBlue, highlighted), pale, region);
        gl_FragColor = vec4(mix(ink, mix(pale, sourceBlue, nearHub*uHubLight), uUnroll), coverage);
        #include <colorspace_fragment>
      }`}),v=new vs(p,g);v.renderOrder=2,v.frustumCulled=!1;const m=d=>p.setDrawRange(0,d?Math.ceil(i.length/2):i.length);return{points:v,uniforms:f,density:m,resize(d,b,x,E){f.dpr.value=d,f.dotSize.value=Math.max(1.4,x*.0085),m(b)}}}const x4={core:"#FDFDFC",mid:"#EEF1F7",rim:"#B4C2E4",iridescentLow:"#FFFFFF",iridescentHigh:"#D3DBEE",highlight:"#FFF8F0",fresnelPower:3,rimStrength:.4,shininess:28,highlightStrength:.35,softShininess:6,softStrength:.12,iridescence:.035,opacity:1,lightX:-.5,lightY:.7,lightZ:.6};function M4(i=!1){const e={...x4},t={core:{value:new Ce(e.core)},mid:{value:new Ce(e.mid)},rim:{value:new Ce(e.rim)},highlight:{value:new Ce(e.highlight)},iridescentLow:{value:new Ce(e.iridescentLow)},iridescentHigh:{value:new Ce(e.iridescentHigh)},light:{value:new U(e.lightX,e.lightY,e.lightZ).normalize()},fresnelPower:{value:e.fresnelPower},rimStrength:{value:e.rimStrength},shininess:{value:e.shininess},highlightStrength:{value:e.highlightStrength},softShininess:{value:e.softShininess},softStrength:{value:e.softStrength},iridescence:{value:e.iridescence},opacity:{value:i?.18:e.opacity},entry:{value:1}},n=new Bt({uniforms:t,transparent:i,depthWrite:!i,vertexShader:`
      varying vec3 vNormal, vEye;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vEye = -view.xyz;
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform vec3 core, mid, rim, highlight, iridescentLow, iridescentHigh, light;
      uniform float fresnelPower, rimStrength, shininess, highlightStrength, softShininess, softStrength, iridescence, opacity, entry;
      varying vec3 vNormal, vEye;
      void main() {
        if (entry <= 0.0) discard;
        vec3 n = normalize(vNormal);
        vec3 eye = normalize(vEye);
        float facing = clamp(dot(n, eye), 0.0, 1.0);
        float fresnel = pow(1.0 - facing, fresnelPower);
        vec3 color = mix(core, mid, smoothstep(0.0, 1.0, 1.0 - facing));
        color = mix(color, rim, fresnel * rimStrength);
        float halfAngle = max(0.0, dot(n, normalize(light + eye)));
        float specular = pow(halfAngle, shininess) * highlightStrength;
        float soft = pow(halfAngle, softShininess) * softStrength;
        color = mix(color, highlight, specular + soft);
        vec3 pearl = mix(iridescentLow, iridescentHigh, smoothstep(-0.85, 0.85, n.x));
        color = mix(color, pearl, fresnel * iridescence);
        gl_FragColor = vec4(color, ${i?"opacity * entry * clamp(fresnel + specular + soft, 0.0, 1.0)":"1.0"});
        #include <colorspace_fragment>
      }`});return n.addEventListener("dispose",()=>{}),{material:n,uniforms:t}}function y2(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",`#undef RE_Direct
#define RE_Direct(a,b,c,d,e,f,g)
#include <lights_fragment_begin>`).replace("#include <envmap_physical_pars_fragment>",$e.envmap_physical_pars_fragment.replace("return envMapColor.rgb * envMapIntensity;","return (envMapColor.rgb + 7.0 * max(envMapColor.rgb - 1.0, vec3(0.0))) * envMapIntensity;"))},i}function y4(){return y2(new mo({color:"#F3F5FA",transmission:1,thickness:.35,ior:1.45,roughness:.06,clearcoat:1,clearcoatRoughness:.06,attenuationColor:"#D3DBEE",attenuationDistance:2.4,specularIntensity:1,envMapIntensity:.9,transparent:!0}))}function S4(){return new Bt({transparent:!0,depthWrite:!1,side:Ht,uniforms:{blue:{value:new Ce("#B4C2E4")}},vertexShader:`
      varying vec3 n, eye;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        n = normalMatrix * normal; eye = -p.xyz;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      uniform vec3 blue;
      varying vec3 n, eye;
      void main() {
        gl_FragColor = vec4(blue, pow(1. - abs(dot(normalize(n), normalize(eye))), 4.) * .32);
        #include <colorspace_fragment>
      }`})}function E4(i,e){i.toneMapping=O1,i.toneMappingExposure=1,i.outputColorSpace=pn,"transmissionResolutionScale"in i&&(i.transmissionResolutionScale=.5);const t=new m2,n=new Wi(10,48,32),r=n.getAttribute("position"),s=new Ce("#EEF1F7"),a=new Ce("#FFFFFF"),o=new Ce("#D3DBEE"),l=new Ce,c=[];for(let m=0;m<r.count;m++){const d=r.getY(m)/10;l.copy(s).lerp(d>=0?a:o,Math.abs(d)),c.push(l.r,l.g,l.b)}n.setAttribute("color",new ct(c,3));const u=new Et(n,new hs({vertexColors:!0,side:Ht,toneMapped:!1}));function h(m,d,b,x,E,P,w,T=0){const L=new Et(new Qi(m,d),new hs({color:new Ce(b).multiplyScalar(x),toneMapped:!1}));return L.position.set(E,P,w),L.lookAt(0,0,0),L.rotateZ(T),L}const p=[u,h(6,.45,"#FFFFFF",2.2,-2.4,2.4,-6.6),h(.6,7,"#DDE6FF",1.4,4.5,.5,-2)];t.add(...p);const f=new qa(i),g=f.fromScene(t,.04);for(const m of p)m.geometry.dispose(),m.material.dispose();f.dispose(),e.environment=g.texture;const v=new c4("#FFF8F0",.9);return v.position.set(-.5,.7,.6),e.add(v),()=>{e.remove(v),e.environment=null,g.dispose()}}function b1(){return new URLSearchParams(location.hash.split("?")[1]).get("glass")??new URLSearchParams(location.search).get("glass")}class b4{constructor(e,t){Te(this,"renderer");Te(this,"scene",new m2);Te(this,"camera",new an(30,1,.1,100));Te(this,"globe",new ur);Te(this,"sphere",M4());Te(this,"dots",v4());Te(this,"width",0);Te(this,"height",0);Te(this,"diameter",0);Te(this,"centerX",0);Te(this,"centerY",0);Te(this,"entryY",0);Te(this,"canvasSize",0);Te(this,"dpr",1);Te(this,"world",new U);Te(this,"fullGlass",y4());Te(this,"liteGlass",y2(new mo({color:"#F3F5FA",transmission:0,transparent:!0,opacity:.22,roughness:.05,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1,depthWrite:!1})));Te(this,"shell");Te(this,"mobile",!1);Te(this,"narrow",!1);Te(this,"restoreTimer",0);Te(this,"graceUntil",0);Te(this,"slowWindows",0);Te(this,"preference",b1());Te(this,"disposeStudio");Te(this,"frameTimes",[]);Te(this,"frameSpan",0);this.exportDpr=t;try{this.renderer=new H5({canvas:e,antialias:!0,alpha:!0})}catch(s){throw console.info("globe: glass fallback (WebGL2 unavailable)"),s}this.renderer.setClearAlpha(0),this.disposeStudio=E4(this.renderer,this.scene);for(const s of[this.fullGlass,this.liteGlass])s.envMap=this.scene.environment,s.envMapRotation=this.scene.environmentRotation;const n=new Et(new Wi(.94,96,72),this.sphere.material);n.renderOrder=1,this.shell=new Et(new Wi(1,96,72),this.fullGlass),this.shell.renderOrder=2;const r=new Et(new Wi(1.14,96,72),S4());this.globe.add(r,n,this.dots.points,this.shell),this.scene.add(this.globe),this.orient(95*ht,22*ht),this.refreshPreference()}get glassFallback(){return this.shell.material===this.liteGlass}get performanceLimited(){return this.preference!=="on"&&sessionStorage.getItem("ab-glass-fps")==="1"}resetSampling(){this.frameTimes=[],this.frameSpan=this.slowWindows=0,this.graceUntil=performance.now()+3e3}refreshPreference(){this.preference=b1(),this.syncGlass(),this.resetSampling()}syncGlass(){const e=!this.renderer.capabilities.isWebGL2||this.narrow||this.preference!=="on";e!==this.glassFallback&&(this.shell.material=e?this.liteGlass:this.fullGlass,this.dots.uniforms.transmission.value=!e,this.dots.resize(this.dpr,this.mobile,this.diameter/2,!e),this.renderer.domElement.dispatchEvent(new Event("glasschange")))}sampleFrame(e){if(!(e>0)||e>250){this.resetSampling();return}if(this.mobile||this.performanceLimited||this.preference==="on"||performance.now()<this.graceUntil||(this.frameTimes.push(e),this.frameSpan+=e,this.frameSpan<4e3))return;const t=this.frameTimes.sort((r,s)=>r-s),n=(t[Math.floor((t.length-1)/2)]+t[Math.floor(t.length/2)])/2;this.slowWindows=n>25?this.slowWindows+1:0,this.slowWindows>=2&&(sessionStorage.setItem("ab-glass-fps","1"),console.info("globe: glass fallback (fps)",{medianMs:n,windowMs:this.frameSpan}),this.syncGlass()),this.frameSpan=0,this.frameTimes=[]}resize(e){const{width:t,height:n,radius:r,canvasSize:s,centerX:a,centerY:o,mobile:l}=e;this.width=t,this.height=n,this.diameter=2*r,this.canvasSize=s,this.centerX=a,this.centerY=o,this.resetSampling(),this.mobile=l,l?(clearTimeout(this.restoreTimer),this.restoreTimer=0,this.narrow=!0,this.syncGlass()):this.narrow&&!this.restoreTimer?this.restoreTimer=window.setTimeout(()=>{this.restoreTimer=0,!(innerWidth<768)&&(this.narrow=!1,this.syncGlass(),this.resetSampling())},300):this.syncGlass(),this.dpr=this.exportDpr??Math.min(window.devicePixelRatio||1,2),this.camera.aspect=1;const c=s/(2*Math.tan(15*ht));this.camera.position.z=Math.sqrt(1+(c/r)**2),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(s,s,!1);const u=s/2-a,h=s/2+o-n-1;this.renderer.setScissor(Math.max(0,u),Math.max(0,h),Math.min(s,t+Math.min(0,u)),Math.min(s,n+26+Math.min(0,h))),this.renderer.setScissorTest(!0),this.dots.resize(this.dpr,l,r,!this.glassFallback)}orient(e,t,n=0,r=0){this.globe.rotation.set(t+r,-e+n,-12*ht,"ZXY")}project(e,t){return t.copy(e).applyMatrix4(this.globe.matrixWorld).project(this.camera),t.x=this.centerX+t.x*this.canvasSize/2,t.y=this.centerY+this.entryY-t.y*this.canvasSize/2,t}facing(e){const t=this.world.copy(e).applyMatrix4(this.globe.matrixWorld);return(t.z*this.camera.position.z-t.lengthSq())/(t.length()*this.camera.position.distanceTo(t))}update(e,t){const n=t?1:zn((e-300)/1400);this.sphere.uniforms.entry.value=n,this.shell.visible=n>0;const r=Math.max(0,Math.min(1,(e-600)/1400));this.scene.environmentRotation.y=t?0:e<2e3?-1.1*(1-r)**3:12*ht*Math.sin((e-2e3)*Math.PI/1e4),this.globe.scale.setScalar(gt(.96,1,n)),this.entryY=gt(24,0,n),this.dots.uniforms.time.value=t?4e3:e,this.globe.updateMatrixWorld(!0)}render(){this.renderer.render(this.scene,this.camera)}dispose(){clearTimeout(this.restoreTimer),(this.glassFallback?this.fullGlass:this.liteGlass).dispose(),this.scene.traverse(e=>{(e instanceof Et||e instanceof vs)&&(e.geometry.dispose(),Array.isArray(e.material)||e.material.dispose())}),this.disposeStudio(),this.renderer.dispose()}}const ds=Yt.map(i=>xi(i.lat,i.lng,1.002));function A4(){const i=new Qi(2,2),e=new v2;e.index=i.index,e.attributes.position=i.attributes.position,e.setAttribute("center",new hr(new Float32Array(ds.flatMap(a=>a.toArray())),3)),e.setAttribute("slot",new hr(new Float32Array(Yt.map((a,o)=>o)),1)),e.setAttribute("primary",new hr(new Float32Array(Yt.map(a=>+a.primary)),1)),e.instanceCount=Yt.length,i.dispose();const t=new Float32Array(Yt.length),n=new Float32Array(Yt.length),r=new Bt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{growth:{value:t},pulse:{value:n},viewport:{value:[1,1]},enabled:{value:1},blue:{value:new Ce("#2D58C0")},porcelain:{value:new Ce("#F6F5F2")}},vertexShader:`
      attribute vec3 center;
      attribute float slot, primary;
      uniform vec2 viewport;
      uniform float growth[${Yt.length}], pulse[${Yt.length}];
      varying vec2 p;
      varying float depth, phase, isPrimary;
      void main() {
        vec4 eyeCenter = modelViewMatrix * vec4(center,1.0);
        depth = dot(normalize(normalMatrix * center), normalize(-eyeCenter.xyz));
        phase = pulse[int(slot)]; isPrimary = primary;
        p = 24.0 * position.xy;
        gl_Position = projectionMatrix * eyeCenter;
        gl_Position.xy += (p * growth[int(slot)] * mix(.8, 1.0, primary) * 2.0 / viewport) * gl_Position.w;
      }`,fragmentShader:`
      uniform vec3 blue, porcelain;
      uniform float enabled;
      varying vec2 p;
      varying float depth, phase, isPrimary;
      void main() {
        if (depth < 0.0) discard;
        float r = length(p);
        float aa = max(fwidth(r), .4);
        float border = 1.0 - smoothstep(5.0 - aa * .5, 5.0 + aa * .5, r);
        float core = 1.0 - smoothstep(3.0 - aa * .5, 3.0 + aa * .5, r);
        float ring = (1.0 - smoothstep(.35, 1.15, abs(r - mix(6.0, 22.0, phase)))) * .5 * (1.0 - phase) * isPrimary * enabled * step(0., phase);
        gl_FragColor = vec4(mix(porcelain, blue, max(core, step(.001, ring))), max(border, ring));
        #include <colorspace_fragment>
      }`}),s=new Et(e,r);return s.frustumCulled=!1,s.renderOrder=7,{mesh:s,growth:t,resize(a,o){r.uniforms.viewport.value=[a,o]},update(a,o,l){r.uniforms.enabled.value=+!o,Yt.forEach((c,u)=>{const h=Xt((a-1500-u*90)/420);t[u]=o?1:h<.68?1.15*zn(h/.68):gt(1.15,1,zn((h-.68)/.32)),l===c.id&&(t[u]*=1.6),n[u]=l&&l!==c.id?-1:x2((a+u*600)%2400/2400)})}}}function T4(i,e){const{left:t,width:n,height:r}=i.getBoundingClientRect(),s=e.querySelector("h1").getBoundingClientRect().right-t,a=innerWidth<768,o=!a&&innerWidth<1200,l=a?.58*n:Math.min((o?.5:.54)*r,(o?.34:.29)*n);return{width:n,height:r,radius:l,mobile:a,tablet:o,centerX:a?n/2:Math.max((o?.74:.71)*n,s+.92*l),centerY:a?l+28:.58*r,canvasSize:Math.ceil(3.2*l)}}const w4={class:"small-label"},R4={class:"hub-title"},C4={class:"hub-detail"},P4={class:"hub-tags"},L4=Dt({__name:"HubTooltip",props:{hub:{}},setup(i){const{t:e}=Tn();return(t,n)=>(re(),ei(P2,{name:"hub-tooltip"},{default:wt(()=>[i.hub?(re(),le("aside",{key:i.hub.id,class:"hub-tooltip",role:"status"},[$("p",w4,ye(ve(e)(`globe.hubs.${i.hub.id}.kind`)),1),$("p",R4,ye(ve(e)(`globe.hubs.${i.hub.id}.title`)),1),$("p",C4,ye(ve(e)(`globe.hubs.${i.hub.id}.subtitle`)),1),$("p",P4,ye(ve(e)(`globe.hubs.${i.hub.id}.tags`)),1)])):kn("",!0)]),_:1}))}}),D4=Jt(L4,[["__scopeId","data-v-d70cd1d8"]]),I4={class:"shipment-toast"},U4={class:"small-label arrival"},N4={class:"shipment-route"},F4={class:"shipment-brands"},O4=Dt({__name:"ShipmentToast",props:{from:{},to:{},brands:{},left:{type:Boolean},leaving:{type:Boolean}},setup(i){const{t:e}=Tn();return(t,n)=>(re(),le("div",{class:vn(["shipment-placement",{left:i.left,leaving:i.leaving}])},[n[1]||(n[1]=$("svg",{class:"shipment-leader",viewBox:"0 0 40 24","aria-hidden":"true"},[$("path",{d:"M.5 23.5 24 .5h16",pathLength:"1"})],-1)),$("div",I4,[$("p",U4,ye(ve(e)("globe.arrival",{city:ve(e)(`globe.cities.${i.to}`)})),1),$("p",N4,[St(ye(ve(e)(`globe.cities.${i.from}`))+" ",1),n[0]||(n[0]=$("span",null,"→",-1)),St(" "+ye(ve(e)(`globe.cities.${i.to}`)),1)]),$("p",F4,ye(i.brands.join(" · ")),1)])],2))}}),B4=Jt(O4,[["__scopeId","data-v-2a2dc4c3"]]),z4=[[3e5,1222221,0],[303464,1305237,2],[306928,1309764,2],[312124,1306092,2],[312124,1308430,2],[313856,1302515,2],[313856,1304858,2],[313856,1309544,2],[315588,1303619,2],[315588,1308314,2],[315588,1310661,2],[315588,1313008,2],[317321,1297673,2],[317321,1304727,2],[317321,1307079,2],[317321,1309430,2],[317321,1311782,2],[317321,1314133,2],[319053,1303483,2],[319053,1305839,2],[319053,1308195,2],[319053,1310551,2],[319053,1312907,2],[320785,1302234,2],[320785,1304594,2],[320785,1306955,2],[320785,1309315,2],[320785,1311675,2],[320785,1314036,2],[322517,1300980,2],[322517,1305709,2],[322517,1308074,2],[322517,1310439,2],[322517,1312804,2],[322517,1315169,2],[324249,1306828,2],[324249,1309198,2],[324249,1311567,2],[324249,1313937,2],[324249,1316306,2],[325981,1286586,2],[325981,1307951,2],[325981,1310325,2],[325981,1312699,2],[325981,1315073,2],[325981,1317447,2],[327713,1299564,2],[327713,1301943,2],[327713,1306700,2],[327713,1309078,2],[327713,1311457,2],[327713,1313836,2],[327713,1316214,2],[327713,1318593,2],[327713,1328107,2],[329445,1291144,2],[329445,1300677,2],[329445,1305443,2],[329445,1307826,2],[329445,1310210,2],[329445,1312593,2],[329445,1314976,2],[329445,1317359,2],[329445,1319743,2],[329445,1326892,2],[329445,1329275,2],[331177,1297017,2],[331177,1299405,2],[331177,1304181,2],[331177,1306569,2],[331177,1308957,2],[331177,1311345,2],[331177,1313733,2],[331177,1316121,2],[331177,1318509,2],[331177,1325672,2],[331177,1328060,2],[331177,1330448,2],[332909,1262239,1],[332909,1264632,1],[332909,1267024,1],[332909,1298129,2],[332909,1300521,2],[332909,1302914,2],[332909,1305307,2],[332909,1307699,2],[332909,1310092,2],[332909,1312485,2],[332909,1314877,2],[332909,1326840,2],[332909,1329233,2],[332909,1331626,2],[334641,1263283,1],[334641,1265680,1],[334641,1268078,1],[334641,1299244,2],[334641,1301641,2],[334641,1304039,2],[334641,1306436,2],[334641,1308834,2],[334641,1311231,2],[334641,1313628,2],[334641,1316026,2],[334641,1323218,2],[334641,1325616,2],[334641,1328013,2],[334641,1330410,2],[334641,1332808,2],[334641,134e4,2],[334641,1342397,2],[336373,1305168,2],[336373,1307570,2],[336373,1309972,2],[336373,1314777,2],[336373,1326788,2],[336373,1329190,2],[336373,1331592,2],[336373,1333994,2],[336373,1336397,2],[336373,1338799,2],[336373,1341201,2],[336373,1343603,2],[336373,1355614,2],[336373,1358017,2],[338105,1296673,2],[338105,1306301,2],[338105,1308708,2],[338105,1320743,2],[338105,1327965,2],[338105,1330372,2],[338105,1332779,2],[338105,1335186,2],[338105,1337593,2],[338105,134e4,2],[338105,1342407,2],[338105,1344814,2],[338105,1354442,2],[338105,1356850,2],[338105,1359257,2],[339837,1312262,2],[339837,1319498,2],[339837,1321910,2],[339837,1329146,2],[339837,1333970,2],[339837,1336382,2],[339837,1338794,2],[339837,1341206,2],[339837,1343618,2],[339837,1346030,2],[339837,1350854,2],[339837,1353266,2],[339837,1355678,2],[339837,1358090,2],[339837,1360502,2],[341569,1310997,2],[341569,1313414,2],[341569,1315831,2],[341569,1318248,2],[341569,1320665,2],[341569,1337583,2],[341569,134e4,2],[341569,1342417,2],[341569,1344834,2],[341569,1352085,2],[341569,1354501,2],[341569,1356918,2],[341569,1359335,2],[341569,1361752,2],[343301,1268554,1],[343301,1309726,2],[343301,1312148,2],[343301,1314570,2],[343301,1316992,2],[343301,1319414,2],[343301,1321836,2],[343301,1326680,2],[343301,1329102,2],[343301,1331523,2],[343301,1338789,2],[343301,1341211,2],[343301,1348477,2],[343301,1353320,2],[343301,1355742,2],[343301,1358164,2],[343301,1360586,2],[343301,1363008,2],[343301,1365430,2],[343301,1367852,2],[345033,1262339,1],[345033,1267193,1],[345033,1293889,2],[345033,1315731,2],[345033,1318158,2],[345033,1320585,2],[345033,1323012,2],[345033,1325439,2],[345033,1327865,2],[345033,1330292,2],[345033,1332719,2],[345033,1335146,2],[345033,1337573,2],[345033,1342427,2],[345033,1349708,2],[345033,1354561,2],[345033,1356988,2],[345033,1359415,2],[345033,1361842,2],[345033,1364269,2],[345033,1366696,2],[346765,1263393,1],[346765,1265825,1],[346765,1268257,1],[346765,1270689,1],[346765,1319328,2],[346765,1321760,2],[346765,1324192,2],[346765,1326624,2],[346765,1329056,2],[346765,1331488,2],[346765,1333920,2],[346765,1336352,2],[346765,1338784,2],[346765,1341216,2],[346765,1350944,2],[346765,1355808,2],[346765,1358240,2],[346765,1360672,2],[346765,1363104,2],[346765,1372832,2],[346765,1375264,2],[346765,1377696,2],[346765,1380128,2],[346765,1389855,2],[348497,1264450,1],[348497,1266888,1],[348497,1269325,1],[348497,1271762,1],[348497,1274199,1],[348497,1279073,1],[348497,1283947,1],[348497,1286384,1],[348497,1320503,2],[348497,1322940,2],[348497,1325378,2],[348497,1327815,2],[348497,1330252,2],[348497,1332689,2],[348497,1335126,2],[348497,1337563,2],[348497,134e4,2],[348497,1342437,2],[348497,1344874,2],[348497,1347311,2],[348497,1349748,2],[348497,1352185,2],[348497,1354622,2],[348497,1357060,2],[348497,1359497,2],[348497,1361934,2],[348497,1364371,2],[348497,1369245,2],[348497,1371682,2],[348497,1374119,2],[348497,1376556,2],[348497,1378993,2],[348497,1381430,2],[348497,1388742,2],[350229,1265512,1],[350229,1267954,1],[350229,1270396,1],[350229,1272839,1],[350229,1275281,1],[350229,1277723,1],[350229,1282607,1],[350229,1324125,2],[350229,1326568,2],[350229,1329010,2],[350229,1331452,2],[350229,1333894,2],[350229,1336337,2],[350229,1338779,2],[350229,1341221,2],[350229,1343663,2],[350229,1346106,2],[350229,1348548,2],[350229,1350990,2],[350229,1353432,2],[350229,1355875,2],[350229,1358317,2],[350229,1360759,2],[350229,1363201,2],[350229,1365643,2],[350229,1370528,2],[350229,1372970,2],[350229,1375412,2],[350229,1377855,2],[350229,1380297,2],[350229,1382739,2],[350229,1390066,2],[350229,1399835,2],[351962,1264130,1],[351962,1266577,1],[351962,1269025,1],[351962,1271472,1],[351962,1273919,1],[351962,1276367,1],[351962,1278814,1],[351962,1281262,1],[351962,1283709,1],[351962,1286157,1],[351962,1288604,1],[351962,1291051,1],[351962,1325315,2],[351962,1327763,2],[351962,1330210,2],[351962,1332658,2],[351962,1335105,2],[351962,1337553,2],[351962,134e4,2],[351962,1342447,2],[351962,1344895,2],[351962,1347342,2],[351962,1349790,2],[351962,1352237,2],[351962,1354685,2],[351962,1357132,2],[351962,1359579,2],[351962,1362027,2],[351962,1364474,2],[351962,1366922,2],[351962,1369369,2],[351962,1371817,2],[351962,1374264,2],[351962,1376711,2],[351962,1379159,2],[351962,1381606,2],[351962,1384054,2],[351962,1386501,2],[351962,1388949,2],[351962,1391396,2],[351962,1396291,2],[351962,1398738,2],[351962,1401186,2],[351962,1403633,2],[353694,1265194,1],[353694,1267646,1],[353694,1270099,1],[353694,1272552,1],[353694,1275004,1],[353694,1277457,1],[353694,1279910,1],[353694,1282362,1],[353694,1284815,1],[353694,1287268,1],[353694,1289720,1],[353694,1292173,1],[353694,1328963,2],[353694,1331416,2],[353694,1333868,2],[353694,1336321,2],[353694,1338774,2],[353694,1341226,2],[353694,1343679,2],[353694,1346132,2],[353694,1348584,2],[353694,1351037,2],[353694,1353490,2],[353694,1355942,2],[353694,1358395,2],[353694,1360848,2],[353694,1363300,2],[353694,1365753,2],[353694,1368206,2],[353694,1370658,2],[353694,1373111,2],[353694,1375564,2],[353694,1378016,2],[353694,1380469,2],[353694,1382922,2],[353694,1385374,2],[353694,1387827,2],[353694,1390280,2],[353694,1392732,2],[353694,1395185,2],[353694,1400090,2],[353694,1402543,2],[355426,1266261,1],[355426,1268719,1],[355426,1271177,1],[355426,1273635,1],[355426,1276093,1],[355426,1278551,1],[355426,1281009,1],[355426,1283467,1],[355426,1285925,1],[355426,1288383,1],[355426,1290841,1],[355426,1293299,1],[355426,1332626,2],[355426,1342458,2],[355426,1344916,2],[355426,1347374,2],[355426,1349832,2],[355426,1352290,2],[355426,1354748,2],[355426,1357206,2],[355426,1359664,2],[355426,1362122,2],[355426,1364580,2],[355426,1367038,2],[355426,1369495,2],[355426,1371953,2],[355426,1374411,2],[355426,1376869,2],[355426,1379327,2],[355426,1381785,2],[355426,1384243,2],[355426,1386701,2],[355426,1389159,2],[355426,1391617,2],[355426,1394075,2],[355426,1396533,2],[355426,1401449,2],[355426,1403907,2],[357158,1267333,1],[357158,1269796,1],[357158,1272260,1],[357158,1274723,1],[357158,1277186,1],[357158,1279649,1],[357158,1282113,1],[357158,1284576,1],[357158,1287039,1],[357158,1289503,1],[357158,1291966,1],[357158,1294429,1],[357158,1351085,2],[357158,1363401,2],[357158,1365865,2],[357158,1368328,2],[357158,1370791,2],[357158,1373254,2],[357158,1375718,2],[357158,1378181,2],[357158,1380644,2],[357158,1383108,2],[357158,1385571,2],[357158,1388034,2],[357158,1390497,2],[357158,1392961,2],[357158,1395424,2],[357158,1397887,2],[357158,1400351,2],[357158,1402814,2],[357158,1405277,2],[357158,1407740,2],[358890,1268409,1],[358890,1270877,1],[358890,1273346,1],[358890,1275815,1],[358890,1278283,1],[358890,1280752,1],[358890,1283221,1],[358890,1285689,1],[358890,1288158,1],[358890,1290627,1],[358890,1293095,1],[358890,1362218,2],[358890,1364687,2],[358890,1367155,2],[358890,1369624,2],[358890,1372093,2],[358890,1374561,2],[358890,1377030,2],[358890,1379499,2],[358890,1381967,2],[358890,1384436,2],[358890,1386905,2],[358890,1389373,2],[358890,1391842,2],[358890,1394311,2],[358890,1396779,2],[358890,1399248,2],[358890,1401717,2],[358890,1404185,2],[358890,1406654,2],[360622,1267014,1],[360622,1269488,1],[360622,1271963,1],[360622,1274437,1],[360622,1276911,1],[360622,1279385,1],[360622,1281859,1],[360622,1284333,1],[360622,1286807,1],[360622,1289281,1],[360622,1291755,1],[360622,1361030,2],[360622,1363504,2],[360622,1365978,2],[360622,1368452,2],[360622,1370926,2],[360622,1373400,2],[360622,1375874,2],[360622,1378348,2],[360622,1380822,2],[360622,1383297,2],[360622,1385771,2],[360622,1388245,2],[360622,1390719,2],[360622,1393193,2],[360622,1395667,2],[360622,1398141,2],[360622,1400615,2],[360622,1403089,2],[360622,1405563,2],[362354,1265613,1],[362354,1268093,1],[362354,1270572,1],[362354,1273052,1],[362354,1275531,1],[362354,1278011,1],[362354,1280491,1],[362354,1282970,1],[362354,1285450,1],[362354,1287929,1],[362354,1290409,1],[362354,1292888,1],[362354,1332561,2],[362354,1362316,2],[362354,1364796,2],[362354,1367275,2],[362354,1369755,2],[362354,1372234,2],[362354,1374714,2],[362354,1377193,2],[362354,1379673,2],[362354,1382152,2],[362354,1384632,2],[362354,1387112,2],[362354,1389591,2],[362354,1392071,2],[362354,1394550,2],[362354,1397030,2],[362354,1399509,2],[362354,1401989,2],[362354,1404469,2],[364086,1266690,1],[364086,1269175,1],[364086,1271660,1],[364086,1274146,1],[364086,1276631,1],[364086,1279116,1],[364086,1281601,1],[364086,1284086,1],[364086,1286571,1],[364086,1289056,1],[364086,1291541,1],[364086,1294026,1],[364086,1366093,2],[364086,1368578,2],[364086,1371063,2],[364086,1373549,2],[364086,1376034,2],[364086,1378519,2],[364086,1381004,2],[364086,1383489,2],[364086,1385974,2],[364086,1388459,2],[364086,1390944,2],[364086,1393429,2],[364086,1395914,2],[364086,1398399,2],[364086,1400884,2],[364086,1403369,2],[364086,1405854,2],[365818,1265281,1],[365818,1267771,1],[365818,1270262,1],[365818,1272753,1],[365818,1275243,1],[365818,1277734,1],[365818,1280225,1],[365818,1282715,1],[365818,1285206,1],[365818,1287697,1],[365818,1290187,1],[365818,1292678,1],[365818,1367397,2],[365818,1369888,2],[365818,1372378,2],[365818,1374869,2],[365818,1377360,2],[365818,1379850,2],[365818,1382341,2],[365818,1384831,2],[365818,1387322,2],[365818,1389813,2],[365818,1392303,2],[365818,1394794,2],[365818,1397285,2],[365818,1399775,2],[365818,1402266,2],[365818,1404757,2],[367550,1261368,1],[367550,1263864,1],[367550,1266361,1],[367550,1268857,1],[367550,1271353,1],[367550,1273849,1],[367550,1276346,1],[367550,1278842,1],[367550,1281338,1],[367550,1283834,1],[367550,1286331,1],[367550,1288827,1],[367550,1291323,1],[367550,1293819,1],[367550,1368707,2],[367550,1371203,2],[367550,1373699,2],[367550,1376196,2],[367550,1378692,2],[367550,1381188,2],[367550,1383684,2],[367550,1386181,2],[367550,1388677,2],[367550,1391173,2],[367550,1393669,2],[367550,1396166,2],[367550,1398662,2],[367550,1401158,2],[367550,1403654,2],[367550,1406151,2],[369282,1222410,0],[369282,1267445,1],[369282,1272448,1],[369282,1274950,1],[369282,1277452,1],[369282,1279954,1],[369282,1282456,1],[369282,1284958,1],[369282,1287460,1],[369282,1289962,1],[369282,1292464,1],[369282,1367521,2],[369282,1370023,2],[369282,1375027,2],[369282,1377529,2],[369282,1380031,2],[369282,1382532,2],[369282,1385034,2],[369282,1387536,2],[369282,1390038,2],[369282,1392540,2],[369282,1395042,2],[369282,1397544,2],[369282,1400046,2],[369282,1402548,2],[369282,1405050,2],[369282,1407552,2],[371014,1220888,0],[371014,1223396,0],[371014,1268533,1],[371014,1271040,1],[371014,1273548,1],[371014,1276056,1],[371014,1278563,1],[371014,1281071,1],[371014,1283579,1],[371014,1286086,1],[371014,1288594,1],[371014,1291101,1],[371014,1293609,1],[371014,1381376,2],[371014,1383883,2],[371014,1386391,2],[371014,1388899,2],[371014,1391406,2],[371014,1393914,2],[371014,1396421,2],[371014,1398929,2],[371014,1401437,2],[371014,1403944,2],[371014,1406452,2],[371014,1408960,2],[372746,1221871,0],[372746,1224385,0],[372746,1264599,1],[372746,1269625,1],[372746,1272139,1],[372746,1274652,1],[372746,1277166,1],[372746,1279679,1],[372746,1282192,1],[372746,1284706,1],[372746,1287219,1],[372746,1289732,1],[372746,1292246,1],[372746,1367647,2],[372746,1370161,2],[372746,1385241,2],[372746,1387754,2],[372746,1390268,2],[372746,1392781,2],[372746,1395294,2],[372746,1397808,2],[372746,1400321,2],[372746,1402834,2],[372746,1405348,2],[372746,1407861,2],[374478,1220339,0],[374478,1268203,1],[374478,1270722,1],[374478,1273242,1],[374478,1275761,1],[374478,1278280,1],[374478,1280799,1],[374478,1283318,1],[374478,1285838,1],[374478,1288357,1],[374478,1290876,1],[374478,1371490,2],[374478,1386605,2],[374478,1389124,2],[374478,1391643,2],[374478,1394162,2],[374478,1396682,2],[374478,1399201,2],[374478,1401720,2],[374478,1404239,2],[374478,1406758,2],[374478,1409278,2],[376210,1264249,1],[376210,1266774,1],[376210,1269299,1],[376210,1271824,1],[376210,1274349,1],[376210,1276874,1],[376210,1279399,1],[376210,1281924,1],[376210,1284449,1],[376210,1286974,1],[376210,1289499,1],[376210,1387976,2],[376210,1390501,2],[376210,1393026,2],[376210,1395551,2],[376210,1398076,2],[376210,1400601,2],[376210,1403126,2],[376210,1405651,2],[376210,1408176,2],[377942,1255213,0],[377942,1262806,1],[377942,1267868,1],[377942,1270399,1],[377942,1272930,1],[377942,1275461,1],[377942,1277992,1],[377942,1280523,1],[377942,1283054,1],[377942,1285585,1],[377942,1288116,1],[377942,1389354,2],[377942,1391884,2],[377942,1394415,2],[377942,1396946,2],[377942,1399477,2],[377942,1402008,2],[377942,1404539,2],[377942,1407070,2],[377942,1409601,2],[379674,1253745,0],[379674,1256282,0],[379674,1258819,0],[379674,1261356,0],[379674,1263893,0],[379674,1266430,0],[379674,1268967,1],[379674,1271503,1],[379674,1274040,1],[379674,1276577,1],[379674,1279114,1],[379674,1281651,1],[379674,1284188,1],[379674,1286725,1],[379674,1393275,2],[379674,1395812,2],[379674,1398349,2],[379674,1400886,2],[379674,1403423,2],[379674,1405960,2],[379674,1408497,2],[381406,1247183,0],[381406,1249726,0],[381406,1252269,0],[381406,1254812,0],[381406,1257355,0],[381406,1259898,0],[381406,1262441,0],[381406,1264984,0],[381406,1267527,0],[381406,1270070,1],[381406,1272613,1],[381406,1275156,1],[381406,1277698,1],[381406,1280241,1],[381406,1282784,1],[381406,1285327,1],[381406,1384501,2],[381406,1394673,2],[381406,1397216,2],[381406,1399759,2],[381406,1402302,2],[381406,1404844,2],[381406,1407387,2],[383138,1250786,0],[383138,1253335,0],[383138,1255884,0],[383138,1258433,0],[383138,1260982,0],[383138,1263531,0],[383138,1266079,0],[383138,1268628,0],[383138,1271177,0],[383138,1273726,1],[383138,1276275,1],[383138,1278824,0],[383138,1281373,1],[383138,1283922,1],[383138,1396078,2],[383138,1398627,2],[383138,1401176,2],[383138,1403725,2],[383138,1406274,2],[383138,1408823,2],[384870,1251849,0],[384870,1254404,0],[384870,1256959,0],[384870,1259514,0],[384870,1262070,0],[384870,1264625,0],[384870,1267180,0],[384870,1269735,0],[384870,1272290,0],[384870,1274845,0],[384870,1277400,0],[384870,1279955,0],[384870,1282510,0],[384870,1397490,2],[384870,1400045,2],[384870,1402600,2],[384870,1405155,2],[384870,1407710,2],[384870,1410265,2],[384870,1412820,2],[384870,1415375,2],[386603,1255478,0],[386603,1258039,0],[386603,1260601,0],[386603,1263162,0],[386603,1265723,0],[386603,1268285,0],[386603,1270846,0],[386603,1273407,0],[386603,1275968,0],[386603,1278530,0],[386603,1281091,0],[386603,1396348,2],[386603,1398909,2],[386603,1401470,2],[386603,1404032,2],[386603,1406593,2],[386603,1409154,2],[386603,1411715,2],[386603,1414277,2],[388335,1253989,0],[388335,1256557,0],[388335,1259124,0],[388335,1261692,0],[388335,1264259,0],[388335,1266827,0],[388335,1269394,0],[388335,1271962,0],[388335,1274529,0],[388335,1277097,0],[388335,1279664,0],[388335,1400336,2],[388335,1402903,2],[388335,1405471,2],[388335,1408038,2],[388335,1410606,2],[388335,1413173,2],[388335,1415741,2],[390067,1252492,0],[390067,1255066,0],[390067,1257640,0],[390067,1260213,0],[390067,1262787,0],[390067,1265361,0],[390067,1267935,0],[390067,1270508,0],[390067,1273082,0],[390067,1275656,0],[390067,1278230,0],[390067,1399197,2],[390067,1401770,2],[390067,1404344,2],[390067,1406918,2],[390067,1409492,2],[390067,1412065,2],[390067,1414639,2],[390067,1417213,2],[391799,1220026,0],[391799,1253567,0],[391799,1256147,0],[391799,1258727,0],[391799,1261307,0],[391799,1263887,0],[391799,1266467,0],[391799,1269048,0],[391799,1271628,0],[391799,1274208,0],[391799,1400632,2],[391799,1403212,2],[391799,1405792,2],[391799,1408372,2],[391799,1410952,2],[391799,1413533,2],[391799,1416113,2],[391799,1418693,2],[393531,1221022,0],[393531,1254646,0],[393531,1257233,0],[393531,1259819,0],[393531,1262406,0],[393531,1264992,0],[393531,1267579,0],[393531,1270165,0],[393531,1272752,0],[393531,1275338,0],[393531,1402075,2],[393531,1404662,2],[393531,1407248,2],[393531,1409835,2],[393531,1412421,2],[393531,1415008,2],[393531,1417594,2],[395263,1222022,0],[395263,1224615,0],[395263,1229801,0],[395263,1255730,0],[395263,1258323,0],[395263,1260916,0],[395263,1263509,0],[395263,1266102,0],[395263,1268695,0],[395263,1271288,0],[395263,1273881,0],[395263,1400933,2],[395263,1403526,2],[395263,1406119,2],[395263,1408712,2],[395263,1411305,2],[395263,1413898,2],[395263,1416491,2],[395263,1419084,2],[396995,1220427,0],[396995,1223027,0],[396995,1225626,0],[396995,1228225,0],[396995,1230825,0],[396995,1246421,0],[396995,1249021,0],[396995,1251620,0],[396995,1254219,0],[396995,1256819,0],[396995,1259418,0],[396995,1262018,0],[396995,1264617,0],[396995,1267217,0],[396995,1269816,0],[396995,1272415,0],[396995,1402386,2],[396995,1404985,2],[396995,1407585,2],[396995,1410184,2],[396995,1412783,2],[396995,1415383,2],[396995,1417982,2],[398727,1221429,0],[398727,1224035,0],[398727,1226641,0],[398727,1229247,0],[398727,1231853,0],[398727,1234459,0],[398727,1237064,0],[398727,1239670,0],[398727,1244882,0],[398727,1247488,0],[398727,1250094,0],[398727,1252700,0],[398727,1255306,0],[398727,1257912,0],[398727,1260518,0],[398727,1263124,0],[398727,1265730,0],[398727,1268336,0],[398727,1270942,0],[398727,1273548,0],[398727,1276154,0],[398727,1401240,2],[398727,1403846,2],[398727,1406452,2],[398727,1409058,2],[398727,1411664,2],[398727,1414270,2],[398727,1416876,2],[398727,1419482,2],[400459,1222434,0],[400459,1225047,0],[400459,1227659,0],[400459,1230272,0],[400459,1232885,0],[400459,1235497,0],[400459,1238110,0],[400459,1240722,0],[400459,1243335,0],[400459,1245947,0],[400459,1248560,0],[400459,1251173,0],[400459,1253785,0],[400459,1256398,0],[400459,1259010,0],[400459,1261623,0],[400459,1264235,0],[400459,1266848,0],[400459,1269461,0],[400459,1272073,0],[400459,1274686,0],[400459,1277298,0],[400459,1279911,0],[400459,1400089,2],[400459,1402702,2],[400459,1405314,2],[400459,1407927,2],[400459,1410539,2],[400459,1413152,2],[400459,1415765,2],[400459,1418377,2],[402191,1220825,0],[402191,1223444,0],[402191,1226063,0],[402191,1228682,0],[402191,1231302,0],[402191,1233921,0],[402191,1236540,0],[402191,1239159,0],[402191,1241779,0],[402191,1244398,0],[402191,1247017,0],[402191,1249636,0],[402191,1252256,0],[402191,1254875,0],[402191,1257494,0],[402191,1260113,0],[402191,1262732,0],[402191,1265352,0],[402191,1267971,0],[402191,1270590,0],[402191,1273209,0],[402191,1275829,0],[402191,1278448,0],[402191,1281067,0],[402191,1283686,0],[402191,1286306,0],[402191,1401552,2],[402191,1404171,2],[402191,1406791,2],[402191,1409410,2],[402191,1412029,2],[402191,1414648,2],[402191,1417268,2],[403923,1224458,0],[403923,1227084,0],[403923,1229710,0],[403923,1232336,0],[403923,1234961,0],[403923,1237587,0],[403923,1240213,0],[403923,1242839,0],[403923,1245465,0],[403923,1248091,0],[403923,1250717,0],[403923,1253343,0],[403923,1255969,0],[403923,1258595,0],[403923,1261221,0],[403923,1263847,0],[403923,1266473,0],[403923,1269099,0],[403923,1271725,0],[403923,1274351,0],[403923,1276977,0],[403923,1279603,0],[403923,1282229,0],[403923,1284855,0],[403923,1287481,0],[403923,1400397,2],[403923,1403023,2],[403923,1405649,2],[403923,1408275,2],[403923,1410901,2],[403923,1413527,2],[403923,1416153,2],[405655,1222843,0],[405655,1225476,0],[405655,1228108,0],[405655,1230741,0],[405655,1233374,0],[405655,1236007,0],[405655,1238639,0],[405655,1241272,0],[405655,1243905,0],[405655,1246537,0],[405655,1249170,0],[405655,1251803,0],[405655,1254436,0],[405655,1257068,0],[405655,1259701,0],[405655,1262334,0],[405655,1264967,0],[405655,1267599,0],[405655,1270232,0],[405655,1272865,0],[405655,1275498,0],[405655,1278130,0],[405655,1280763,0],[405655,1283396,0],[405655,1286029,0],[405655,1288661,0],[405655,1291294,0],[405655,1401870,2],[405655,1404502,2],[405655,1407135,2],[405655,1409768,2],[405655,1412401,2],[407387,1221218,0],[407387,1223858,0],[407387,1226498,0],[407387,1229137,0],[407387,1231777,0],[407387,1234416,0],[407387,1237056,0],[407387,1239696,0],[407387,1242335,0],[407387,1244975,0],[407387,1247614,0],[407387,1250254,0],[407387,1252894,0],[407387,1255533,0],[407387,1258173,0],[407387,1260812,0],[407387,1263452,0],[407387,1266091,0],[407387,1268731,0],[407387,1271371,0],[407387,1274010,0],[407387,1276650,0],[407387,1279289,0],[407387,1281929,0],[407387,1284569,0],[407387,1287208,0],[407387,1289848,0],[407387,1292487,0],[407387,1400711,2],[407387,1403350,2],[407387,1405990,2],[407387,1408629,2],[407387,1411269,2],[407387,1413909,2],[409119,1222231,0],[409119,1224878,0],[409119,1227524,0],[409119,1230171,0],[409119,1232817,0],[409119,1235464,0],[409119,1238110,0],[409119,1240757,0],[409119,1243403,0],[409119,1246050,0],[409119,1248696,0],[409119,1251343,0],[409119,1253989,0],[409119,1256635,0],[409119,1259282,0],[409119,1261928,0],[409119,1264575,0],[409119,1267221,0],[409119,1269868,0],[409119,1272514,0],[409119,1275161,0],[409119,1277807,0],[409119,1280454,0],[409119,1283100,0],[409119,1285747,0],[409119,1288393,0],[409119,1291040,0],[409119,1293686,0],[409119,1296333,0],[409119,1404839,2],[409119,1410132,2],[409119,1412779,2],[410851,1220594,0],[410851,1223248,0],[410851,1225901,0],[410851,1228555,0],[410851,1231208,0],[410851,1233862,0],[410851,1236515,0],[410851,1239169,0],[410851,1241822,0],[410851,1244476,0],[410851,1247129,0],[410851,1249782,0],[410851,1252436,0],[410851,1255089,0],[410851,1257743,0],[410851,1260396,0],[410851,1263050,0],[410851,1265703,0],[410851,1268357,0],[410851,1271010,0],[410851,1273664,0],[410851,1276317,0],[410851,1278971,0],[410851,1281624,0],[410851,1284277,0],[410851,1286931,0],[410851,1289584,0],[410851,1292238,0],[410851,1294891,0],[410851,1403683,2],[412583,1221609,0],[412583,1224269,0],[412583,1226930,0],[412583,1229590,0],[412583,1232251,0],[412583,1234911,0],[412583,1237572,0],[412583,1240232,0],[412583,1242892,0],[412583,1245553,0],[412583,1248213,0],[412583,1250874,0],[412583,1253534,0],[412583,1256195,0],[412583,1258855,0],[412583,1261516,0],[412583,1264176,0],[412583,1266837,0],[412583,1269497,0],[412583,1272158,0],[412583,1274818,0],[412583,1277479,0],[412583,1280139,0],[412583,1282800,0],[412583,1285460,0],[412583,1288121,0],[412583,1290781,0],[412583,1293442,0],[412583,1296102,0],[412583,1407842,2],[412583,1410503,2],[412583,1413163,2],[414315,1222627,0],[414315,1225295,0],[414315,1227962,0],[414315,1230630,0],[414315,1233297,0],[414315,1235965,0],[414315,1238632,0],[414315,1241300,0],[414315,1243968,0],[414315,1246635,0],[414315,1249303,0],[414315,1251970,0],[414315,1254638,0],[414315,1257305,0],[414315,1259973,0],[414315,1262641,0],[414315,1265308,0],[414315,1267976,0],[414315,1270643,0],[414315,1273311,0],[414315,1275978,0],[414315,1278646,0],[414315,1281314,0],[414315,1283981,0],[414315,1286649,0],[414315,1289316,0],[414315,1291984,0],[414315,1294651,0],[414315,1401354,2],[414315,1409357,2],[416047,1220975,0],[416047,1223650,0],[416047,1226325,0],[416047,1228999,0],[416047,1231674,0],[416047,1234349,0],[416047,1237023,0],[416047,1239698,0],[416047,1242373,0],[416047,1245048,0],[416047,1247722,0],[416047,1250397,0],[416047,1253072,0],[416047,1255746,0],[416047,1258421,0],[416047,1261096,0],[416047,1263771,0],[416047,1266445,0],[416047,1269120,0],[416047,1271795,0],[416047,1274469,0],[416047,1277144,0],[416047,1279819,0],[416047,1282494,0],[416047,1285168,0],[416047,1287843,0],[416047,1290518,0],[416047,1293192,0],[416047,1295867,0],[416047,1400181,2],[416047,1402856,2],[417779,1221995,0],[417779,1224677,0],[417779,1227359,0],[417779,1230041,0],[417779,1232723,0],[417779,1235405,0],[417779,1238087,0],[417779,1240769,0],[417779,1243451,0],[417779,1246133,0],[417779,1248814,0],[417779,1251496,0],[417779,1254178,0],[417779,1256860,0],[417779,1259542,0],[417779,1262224,0],[417779,1264906,0],[417779,1267588,0],[417779,1270270,0],[417779,1272952,0],[417779,1275634,0],[417779,1278316,0],[417779,1280998,0],[417779,1283680,0],[417779,1286361,0],[417779,1289043,0],[417779,1291725,0],[417779,1294407,0],[417779,1297089,0],[417779,1401684,2],[417779,1404366,2],[417779,1409730,2],[419512,1220331,0],[419512,1223020,0],[419512,1225709,0],[419512,1228398,0],[419512,1231087,0],[419512,1233777,0],[419512,1236466,0],[419512,1239155,0],[419512,1241844,0],[419512,1244533,0],[419512,1247223,0],[419512,1249912,0],[419512,1252601,0],[419512,1255290,0],[419512,1257979,0],[419512,1260669,0],[419512,1263358,0],[419512,1266047,0],[419512,1268736,0],[419512,1271425,0],[419512,1274115,0],[419512,1276804,0],[419512,1279493,0],[419512,1282182,0],[419512,1284871,0],[419512,1287561,0],[419512,1290250,0],[419512,1292939,0],[419512,1295628,0],[419512,1298317,0],[419512,1403196,2],[419512,1405885,2],[419512,1408575,2],[421244,1221352,0],[421244,1224049,0],[421244,1226745,0],[421244,1229442,0],[421244,1232138,0],[421244,1234835,0],[421244,1237531,0],[421244,1240228,0],[421244,1242925,0],[421244,1245621,0],[421244,1248318,0],[421244,1251014,0],[421244,1253711,0],[421244,1256407,0],[421244,1259104,0],[421244,1261800,0],[421244,1264497,0],[421244,1267193,0],[421244,1269890,0],[421244,1272586,0],[421244,1275283,0],[421244,1277980,0],[421244,1280676,0],[421244,1283373,0],[421244,1286069,0],[421244,1288766,0],[421244,1291462,0],[421244,1294159,0],[421244,1296855,0],[421244,1299552,0],[421244,1402020,2],[421244,1404717,2],[421244,1428986,2],[421244,1431682,2],[422976,1222378,0],[422976,1225082,0],[422976,1227786,0],[422976,1230490,0],[422976,1233194,0],[422976,1235898,0],[422976,1238602,0],[422976,1241306,0],[422976,1244010,0],[422976,1246714,0],[422976,1249418,0],[422976,1252122,0],[422976,1254826,0],[422976,1257530,0],[422976,1260234,0],[422976,1262938,0],[422976,1265641,0],[422976,1268345,0],[422976,1271049,0],[422976,1273753,0],[422976,1276457,0],[422976,1279161,0],[422976,1281865,0],[422976,1284569,0],[422976,1287273,0],[422976,1289977,0],[422976,1292681,0],[422976,1295385,0],[422976,1298089,0],[422976,1300793,0],[422976,1303497,0],[422976,1306201,0],[422976,1398135,2],[422976,1400839,2],[422976,1425174,2],[422976,1427878,2],[422976,1430582,2],[422976,1433286,2],[424708,1220698,0],[424708,1223409,0],[424708,1226121,0],[424708,1228832,0],[424708,1231543,0],[424708,1234255,0],[424708,1236966,0],[424708,1239678,0],[424708,1242389,0],[424708,1245100,0],[424708,1247812,0],[424708,1250523,0],[424708,1253235,0],[424708,1255946,0],[424708,1258658,0],[424708,1261369,0],[424708,1264080,0],[424708,1266792,0],[424708,1269503,0],[424708,1272215,0],[424708,1274926,0],[424708,1277637,0],[424708,1280349,0],[424708,1283060,0],[424708,1285772,0],[424708,1288483,0],[424708,1291195,0],[424708,1293906,0],[424708,1296617,0],[424708,1299329,0],[424708,1302040,0],[424708,1304752,0],[424708,1307463,0],[424708,1399651,2],[424708,1402363,2],[424708,1410497,2],[424708,1421342,2],[424708,1424054,2],[424708,1426765,2],[424708,1429477,2],[424708,1432188,2],[426440,1221726,0],[426440,1224445,0],[426440,1227163,0],[426440,1229882,0],[426440,1232601,0],[426440,1235320,0],[426440,1238039,0],[426440,1240758,0],[426440,1243477,0],[426440,1246196,0],[426440,1248915,0],[426440,1251634,0],[426440,1254353,0],[426440,1257072,0],[426440,1259791,0],[426440,1262510,0],[426440,1265229,0],[426440,1267948,0],[426440,1270667,0],[426440,1273386,0],[426440,1276105,0],[426440,1278824,0],[426440,1281543,0],[426440,1284261,0],[426440,1286980,0],[426440,1289699,0],[426440,1292418,0],[426440,1295137,0],[426440,1297856,0],[426440,1300575,0],[426440,1303294,0],[426440,1306013,0],[426440,1311451,0],[426440,1401176,2],[426440,1403895,2],[426440,1406614,2],[426440,1409333,2],[426440,1412052,2],[426440,1414771,2],[426440,1417490,2],[426440,1420209,2],[426440,1422928,2],[426440,1425647,2],[426440,1428366,2],[426440,1431085,2],[426440,1433804,2],[428172,1220032,0],[428172,1222758,0],[428172,1225485,0],[428172,1228211,0],[428172,1230938,0],[428172,1233664,0],[428172,1236391,0],[428172,1239117,0],[428172,1241844,0],[428172,1244571,0],[428172,1247297,0],[428172,1250024,0],[428172,1252750,0],[428172,1255477,0],[428172,1258203,0],[428172,1260930,0],[428172,1263656,0],[428172,1266383,0],[428172,1269110,0],[428172,1271836,0],[428172,1274563,0],[428172,1277289,0],[428172,1280016,0],[428172,1282742,0],[428172,1285469,0],[428172,1288195,0],[428172,1290922,0],[428172,1293649,0],[428172,1296375,0],[428172,1299102,0],[428172,1301828,0],[428172,1304555,0],[428172,1307281,0],[428172,1310008,0],[428172,1312734,0],[428172,1331820,0],[428172,1334547,0],[428172,1405437,2],[428172,1408164,2],[428172,1410890,2],[428172,1413617,2],[428172,1416344,2],[428172,1419070,2],[428172,1421797,2],[428172,1424523,2],[428172,1427250,2],[428172,1429976,2],[428172,1432703,2],[428172,1435429,2],[428172,1438156,2],[429904,1221061,0],[429904,1223795,0],[429904,1226530,0],[429904,1229264,0],[429904,1231998,0],[429904,1234732,0],[429904,1237466,0],[429904,1240201,0],[429904,1242935,0],[429904,1245669,0],[429904,1248403,0],[429904,1251138,0],[429904,1253872,0],[429904,1256606,0],[429904,1259340,0],[429904,1262075,0],[429904,1264809,0],[429904,1267543,0],[429904,1270277,0],[429904,1273011,0],[429904,1275746,0],[429904,1278480,0],[429904,1281214,0],[429904,1283948,0],[429904,1286683,0],[429904,1289417,0],[429904,1292151,0],[429904,1294885,0],[429904,1297619,0],[429904,1300354,0],[429904,1303088,0],[429904,1305822,0],[429904,1308556,0],[429904,1311291,0],[429904,1314025,0],[429904,1324962,0],[429904,1327696,0],[429904,1330430,0],[429904,1333164,0],[429904,1335899,0],[429904,1338633,0],[429904,1406989,2],[429904,1409723,2],[429904,1412457,2],[429904,1415191,2],[429904,1417925,2],[429904,1420660,2],[429904,1423394,2],[429904,1426128,2],[429904,1428862,2],[429904,1431597,2],[429904,1434331,2],[429904,1437065,2],[429904,1439799,2],[429904,1442534,2],[429904,1445268,2],[431636,1222095,0],[431636,1224837,0],[431636,1227579,0],[431636,1230321,0],[431636,1233063,0],[431636,1235805,0],[431636,1238547,0],[431636,1241289,0],[431636,1244031,0],[431636,1246773,0],[431636,1249515,0],[431636,1252257,0],[431636,1254999,0],[431636,1257741,0],[431636,1260483,0],[431636,1263225,0],[431636,1265967,0],[431636,1268709,0],[431636,1271451,0],[431636,1274193,0],[431636,1276935,0],[431636,1279677,0],[431636,1282419,0],[431636,1285161,0],[431636,1287903,0],[431636,1290645,0],[431636,1293387,0],[431636,1296129,0],[431636,1298871,0],[431636,1301612,0],[431636,1304354,0],[431636,1307096,0],[431636,1309838,0],[431636,1312580,0],[431636,1315322,0],[431636,1323548,0],[431636,1326290,0],[431636,1329032,0],[431636,1331774,0],[431636,1334516,0],[431636,1337258,0],[431636,134e4,0],[431636,1342742,0],[431636,1405807,2],[431636,1408549,2],[431636,1414033,2],[431636,1416775,2],[431636,1419517,2],[431636,1422259,2],[431636,1425001,2],[431636,1427743,2],[431636,1430485,2],[431636,1433227,2],[431636,1435969,2],[431636,1438711,2],[431636,1441453,2],[431636,1444195,2],[431636,1446937,2],[431636,1449679,2],[431636,1452421,2],[433368,1220385,0],[433368,1223135,0],[433368,1225884,0],[433368,1228634,0],[433368,1231384,0],[433368,1234134,0],[433368,1236883,0],[433368,1239633,0],[433368,1242383,0],[433368,1245133,0],[433368,1247883,0],[433368,1250632,0],[433368,1253382,0],[433368,1256132,0],[433368,1258882,0],[433368,1261631,0],[433368,1264381,0],[433368,1267131,0],[433368,1269881,0],[433368,1272631,0],[433368,1275380,0],[433368,1278130,0],[433368,1280880,0],[433368,1283630,0],[433368,1286379,0],[433368,1289129,0],[433368,1291879,0],[433368,1294629,0],[433368,1297378,0],[433368,1300128,0],[433368,1302878,0],[433368,1305628,0],[433368,1308378,0],[433368,1311127,0],[433368,1313877,0],[433368,1316627,0],[433368,1319377,0],[433368,1322126,0],[433368,1324876,0],[433368,1327626,0],[433368,1330376,0],[433368,1333126,0],[433368,1335875,0],[433368,1338625,0],[433368,1341375,0],[433368,1344125,0],[433368,1346874,0],[433368,1404620,2],[433368,1415619,2],[433368,1418369,2],[433368,1421118,2],[433368,1423868,2],[433368,1426618,2],[433368,1429368,2],[433368,1432117,2],[433368,1434867,2],[433368,1437617,2],[433368,1440367,2],[433368,1443117,2],[433368,1445866,2],[433368,1448616,2],[433368,1451366,2],[433368,1456865,2],[435100,1221421,0],[435100,1224179,0],[435100,1226936,0],[435100,1229694,0],[435100,1232452,0],[435100,1235209,0],[435100,1237967,0],[435100,1240724,0],[435100,1243482,0],[435100,1246240,0],[435100,1248997,0],[435100,1251755,0],[435100,1254513,0],[435100,1257270,0],[435100,1260028,0],[435100,1262786,0],[435100,1265543,0],[435100,1268301,0],[435100,1271059,0],[435100,1273816,0],[435100,1276574,0],[435100,1279332,0],[435100,1282089,0],[435100,1284847,0],[435100,1287605,0],[435100,1290362,0],[435100,1293120,0],[435100,1295878,0],[435100,1298635,0],[435100,1301393,0],[435100,1304151,0],[435100,1306908,0],[435100,1309666,0],[435100,1312423,0],[435100,1315181,0],[435100,1317939,0],[435100,1320696,0],[435100,1323454,0],[435100,1326212,0],[435100,1328969,0],[435100,1331727,0],[435100,1334485,0],[435100,1337242,0],[435100,134e4,0],[435100,1342758,0],[435100,1345515,0],[435100,1348273,0],[435100,1351031,0],[435100,1414457,2],[435100,1417214,2],[435100,1419972,2],[435100,1422730,2],[435100,1425487,2],[435100,1428245,2],[435100,1431003,2],[435100,1433760,2],[435100,1436518,2],[435100,1439276,2],[435100,1442033,2],[435100,1444791,2],[435100,1447548,2],[435100,1450306,2],[436832,1222462,0],[436832,1225227,0],[436832,1227993,0],[436832,1230759,0],[436832,1233524,0],[436832,1236290,0],[436832,1239056,0],[436832,1241821,0],[436832,1244587,0],[436832,1247352,0],[436832,1250118,0],[436832,1252884,0],[436832,1255649,0],[436832,1258415,0],[436832,1261180,0],[436832,1263946,0],[436832,1266712,0],[436832,1269477,0],[436832,1272243,0],[436832,1275008,0],[436832,1277774,0],[436832,1280540,0],[436832,1283305,0],[436832,1286071,0],[436832,1288836,0],[436832,1291602,0],[436832,1294368,0],[436832,1297133,0],[436832,1299899,0],[436832,1302664,0],[436832,1305430,0],[436832,1308196,0],[436832,1310961,0],[436832,1313727,0],[436832,1316492,0],[436832,1319258,0],[436832,1322024,0],[436832,1324789,0],[436832,1327555,0],[436832,1330320,0],[436832,1333086,0],[436832,1335852,0],[436832,1338617,0],[436832,1341383,0],[436832,1344148,0],[436832,1346914,0],[436832,1349680,0],[436832,1416054,2],[436832,1418820,2],[436832,1421585,2],[436832,1424351,2],[436832,1427116,2],[436832,1429882,2],[436832,1432648,2],[436832,1435413,2],[436832,1438179,2],[436832,1440944,2],[436832,1443710,2],[436832,1446476,2],[436832,1449241,2],[438564,1220734,0],[438564,1223508,0],[438564,1226281,0],[438564,1229055,0],[438564,1231829,0],[438564,1234602,0],[438564,1237376,0],[438564,1240150,0],[438564,1242923,0],[438564,1245697,0],[438564,1248470,0],[438564,1251244,0],[438564,1254018,0],[438564,1256791,0],[438564,1259565,0],[438564,1262339,0],[438564,1265112,0],[438564,1267886,0],[438564,1270659,0],[438564,1273433,0],[438564,1276207,0],[438564,1278980,0],[438564,1281754,0],[438564,1284528,0],[438564,1287301,0],[438564,1290075,0],[438564,1292848,0],[438564,1295622,0],[438564,1298396,0],[438564,1301169,0],[438564,1303943,0],[438564,1306717,0],[438564,1309490,0],[438564,1312264,0],[438564,1315037,0],[438564,1317811,0],[438564,1320585,0],[438564,1323358,0],[438564,1326132,0],[438564,1328906,0],[438564,1331679,0],[438564,1334453,0],[438564,1337226,0],[438564,134e4,0],[438564,1342774,0],[438564,1345547,0],[438564,1348321,0],[438564,1351094,0],[438564,1353868,0],[438564,1417661,2],[438564,1420435,2],[438564,1423209,2],[438564,1425982,2],[438564,1428756,2],[438564,1431530,2],[438564,1434303,2],[438564,1437077,2],[438564,1439850,2],[438564,1442624,2],[438564,1445398,2],[438564,1448171,2],[438564,1450945,2],[440296,1221777,0],[440296,1224559,0],[440296,1227341,0],[440296,1230122,0],[440296,1232904,0],[440296,1235686,0],[440296,1238467,0],[440296,1241249,0],[440296,1244031,0],[440296,1246813,0],[440296,1249594,0],[440296,1252376,0],[440296,1255158,0],[440296,1257939,0],[440296,1260721,0],[440296,1263503,0],[440296,1266285,0],[440296,1269066,0],[440296,1271848,0],[440296,1274630,0],[440296,1277411,0],[440296,1280193,0],[440296,1282975,0],[440296,1285757,0],[440296,1288538,0],[440296,1291320,0],[440296,1294102,0],[440296,1296883,0],[440296,1299665,0],[440296,1302447,0],[440296,1305229,0],[440296,1308010,0],[440296,1310792,0],[440296,1313574,0],[440296,1316355,0],[440296,1319137,0],[440296,1321919,0],[440296,1324701,0],[440296,1327482,0],[440296,1330264,0],[440296,1333046,0],[440296,1335827,0],[440296,1338609,0],[440296,1341391,0],[440296,1344173,0],[440296,1346954,0],[440296,1349736,0],[440296,1352518,0],[440296,1355299,0],[440296,1419279,2],[440296,1422061,2],[440296,1424842,2],[440296,1427624,2],[440296,1430406,2],[440296,1433187,2],[440296,1435969,2],[440296,1438751,2],[440296,1449878,2],[440296,1458223,0],[442028,1220035,0],[442028,1222825,0],[442028,1225615,0],[442028,1228405,0],[442028,1231195,0],[442028,1233985,0],[442028,1236774,0],[442028,1239564,0],[442028,1242354,0],[442028,1245144,0],[442028,1247934,0],[442028,1250724,0],[442028,1253514,0],[442028,1256304,0],[442028,1259093,0],[442028,1261883,0],[442028,1264673,0],[442028,1267463,0],[442028,1270253,0],[442028,1273043,0],[442028,1275833,0],[442028,1278623,0],[442028,1281412,0],[442028,1284202,0],[442028,1286992,0],[442028,1289782,0],[442028,1292572,0],[442028,1295362,0],[442028,1298152,0],[442028,1300942,0],[442028,1303732,0],[442028,1306521,0],[442028,1309311,0],[442028,1312101,0],[442028,1314891,0],[442028,1317681,0],[442028,1320471,0],[442028,1323261,0],[442028,1326051,0],[442028,1328840,0],[442028,1331630,0],[442028,1334420,0],[442028,1337210,0],[442028,134e4,0],[442028,1342790,0],[442028,1345580,0],[442028,1348370,0],[442028,1351160,0],[442028,1353949,0],[442028,1356739,0],[442028,1418117,2],[442028,1420907,2],[442028,1423696,2],[442028,1426486,2],[442028,1429276,2],[442028,1432066,2],[442028,1434856,2],[442028,1459965,0],[443760,1221080,0],[443760,1223878,0],[443760,1226676,0],[443760,1229474,0],[443760,1232272,0],[443760,1235070,0],[443760,1237869,0],[443760,1240667,0],[443760,1243465,0],[443760,1246263,0],[443760,1249061,0],[443760,1251859,0],[443760,1254657,0],[443760,1257455,0],[443760,1260254,0],[443760,1263052,0],[443760,1265850,0],[443760,1268648,0],[443760,1271446,0],[443760,1274244,0],[443760,1277042,0],[443760,1279840,0],[443760,1282639,0],[443760,1285437,0],[443760,1288235,0],[443760,1291033,0],[443760,1293831,0],[443760,1296629,0],[443760,1299427,0],[443760,1302225,0],[443760,1305023,0],[443760,1307822,0],[443760,1310620,0],[443760,1313418,0],[443760,1316216,0],[443760,1319014,0],[443760,1321812,0],[443760,1324610,0],[443760,1327408,0],[443760,1330207,0],[443760,1333005,0],[443760,1335803,0],[443760,1338601,0],[443760,1341399,0],[443760,1344197,0],[443760,1346995,0],[443760,1349793,0],[443760,1352592,0],[443760,1355390,0],[443760,1358188,0],[443760,1419746,2],[443760,1422545,2],[443760,1425343,2],[443760,1428141,2],[443760,1430939,2],[445492,1222130,0],[445492,1224936,0],[445492,1227743,0],[445492,1230549,0],[445492,1233355,0],[445492,1236162,0],[445492,1238968,0],[445492,1241775,0],[445492,1244581,0],[445492,1247388,0],[445492,1250194,0],[445492,1253001,0],[445492,1255807,0],[445492,1258613,0],[445492,1261420,0],[445492,1264226,0],[445492,1267033,0],[445492,1269839,0],[445492,1272646,0],[445492,1275452,0],[445492,1278258,0],[445492,1281065,0],[445492,1283871,0],[445492,1286678,0],[445492,1289484,0],[445492,1292291,0],[445492,1295097,0],[445492,1297903,0],[445492,1300710,0],[445492,1303516,0],[445492,1306323,0],[445492,1309129,0],[445492,1311936,0],[445492,1314742,0],[445492,1317549,0],[445492,1320355,0],[445492,1323161,0],[445492,1325968,0],[445492,1328774,0],[445492,1331581,0],[445492,1334387,0],[445492,1337194,0],[445492,134e4,0],[445492,1342806,0],[445492,1345613,0],[445492,1348419,0],[445492,1351226,0],[445492,1354032,0],[445492,1356839,0],[445492,1359645,0],[445492,1418580,2],[445492,1421387,2],[445492,1424193,2],[445492,1426999,2],[445492,1429806,2],[447224,1220370,0],[447224,1223185,0],[447224,1226e3,0],[447224,1228814,0],[447224,1231629,0],[447224,1234444,0],[447224,1237259,0],[447224,1240074,0],[447224,1242889,0],[447224,1245703,0],[447224,1248518,0],[447224,1251333,0],[447224,1254148,0],[447224,1256963,0],[447224,1259778,0],[447224,1262592,0],[447224,1265407,0],[447224,1268222,0],[447224,1271037,0],[447224,1273852,0],[447224,1276666,0],[447224,1279481,0],[447224,1282296,0],[447224,1285111,0],[447224,1287926,0],[447224,1290741,0],[447224,1293555,0],[447224,1296370,0],[447224,1299185,0],[447224,1302e3,0],[447224,1304815,0],[447224,1307630,0],[447224,1310444,0],[447224,1313259,0],[447224,1316074,0],[447224,1318889,0],[447224,1321704,0],[447224,1324518,0],[447224,1327333,0],[447224,1330148,0],[447224,1332963,0],[447224,1335778,0],[447224,1338593,0],[447224,1341407,0],[447224,1344222,0],[447224,1347037,0],[447224,1349852,0],[447224,1352667,0],[447224,1355482,0],[447224,1358296,0],[447224,1361111,0],[447224,1420222,2],[447224,1423037,2],[447224,1425852,2],[448956,1221422,0],[448956,1224245,0],[448956,1227068,0],[448956,1229892,0],[448956,1232715,0],[448956,1235538,0],[448956,1238362,0],[448956,1241185,0],[448956,1244008,0],[448956,1246831,0],[448956,1249655,0],[448956,1252478,0],[448956,1255301,0],[448956,1258125,0],[448956,1260948,0],[448956,1263771,0],[448956,1266594,0],[448956,1269418,0],[448956,1272241,0],[448956,1275064,0],[448956,1277888,0],[448956,1280711,0],[448956,1283534,0],[448956,1286358,0],[448956,1289181,0],[448956,1292004,0],[448956,1294827,0],[448956,1297651,0],[448956,1300474,0],[448956,1303297,0],[448956,1306121,0],[448956,1308944,0],[448956,1311767,0],[448956,1314590,0],[448956,1317414,0],[448956,1320237,0],[448956,1323060,0],[448956,1325884,0],[448956,1328707,0],[448956,1331530,0],[448956,1334353,0],[448956,1337177,0],[448956,134e4,0],[448956,1342823,0],[448956,1345647,0],[448956,1348470,0],[448956,1351293,0],[448956,1354116,0],[448956,1356940,0],[448956,1359763,0],[448956,1362586,0],[448956,1365410,0],[448956,1419052,2],[448956,1421875,2],[448956,1424699,2],[450688,1222479,0],[450688,1225311,0],[450688,1228143,0],[450688,1230974,0],[450688,1233806,0],[450688,1236638,0],[450688,1239470,0],[450688,1242302,0],[450688,1245134,0],[450688,1247965,0],[450688,1250797,0],[450688,1253629,0],[450688,1256461,0],[450688,1259293,0],[450688,1262125,0],[450688,1264956,0],[450688,1267788,0],[450688,1270620,0],[450688,1273452,0],[450688,1276284,0],[450688,1279116,0],[450688,1281947,0],[450688,1284779,0],[450688,1287611,0],[450688,1290443,0],[450688,1293275,0],[450688,1296107,0],[450688,1298938,0],[450688,1301770,0],[450688,1304602,0],[450688,1307434,0],[450688,1310266,0],[450688,1313098,0],[450688,1315929,0],[450688,1318761,0],[450688,1321593,0],[450688,1324425,0],[450688,1327257,0],[450688,1330089,0],[450688,1332920,0],[450688,1335752,0],[450688,1338584,0],[450688,1341416,0],[450688,1344248,0],[450688,1347080,0],[450688,1349911,0],[450688,1352743,0],[450688,1355575,0],[450688,1358407,0],[450688,1361239,0],[450688,1364071,0],[450688,1366902,0],[450688,1417875,2],[450688,1420707,2],[450688,1423539,2],[452420,1220701,0],[452420,1223541,0],[452420,1226382,0],[452420,1229222,0],[452420,1232063,0],[452420,1234903,0],[452420,1237744,0],[452420,1240584,0],[452420,1243425,0],[452420,1246265,0],[452420,1249106,0],[452420,1251946,0],[452420,1254786,0],[452420,1257627,0],[452420,1260467,0],[452420,1263308,0],[452420,1266148,0],[452420,1268989,0],[452420,1271829,0],[452420,1274670,0],[452420,1277510,0],[452420,1280351,0],[452420,1283191,0],[452420,1286031,0],[452420,1288872,0],[452420,1291712,0],[452420,1294553,0],[452420,1297393,0],[452420,1300234,0],[452420,1303074,0],[452420,1305915,0],[452420,1308755,0],[452420,1311595,0],[452420,1314436,0],[452420,1317276,0],[452420,1320117,0],[452420,1322957,0],[452420,1325798,0],[452420,1328638,0],[452420,1331479,0],[452420,1334319,0],[452420,1337160,0],[452420,134e4,0],[452420,1342840,0],[452420,1345681,0],[452420,1348521,0],[452420,1351362,0],[452420,1354202,0],[452420,1357043,0],[452420,1359883,0],[452420,1362724,0],[452420,1365564,0],[452420,1368405,0],[452420,1416692,2],[452420,1419533,2],[452420,1422373,2],[454153,1221760,0],[454153,1224609,0],[454153,1227459,0],[454153,1230308,0],[454153,1233157,0],[454153,1236006,0],[454153,1238855,0],[454153,1241704,0],[454153,1244553,0],[454153,1247403,0],[454153,1250252,0],[454153,1253101,0],[454153,1255950,0],[454153,1258799,0],[454153,1261648,0],[454153,1264497,0],[454153,1267347,0],[454153,1270196,0],[454153,1273045,0],[454153,1275894,0],[454153,1278743,0],[454153,1281592,0],[454153,1284442,0],[454153,1287291,0],[454153,1290140,0],[454153,1292989,0],[454153,1295838,0],[454153,1298687,0],[454153,1301536,0],[454153,1304386,0],[454153,1307235,0],[454153,1310084,0],[454153,1312933,0],[454153,1315782,0],[454153,1318631,0],[454153,1321481,0],[454153,1324330,0],[454153,1327179,0],[454153,1330028,0],[454153,1332877,0],[454153,1335726,0],[454153,1338575,0],[454153,1341425,0],[454153,1344274,0],[454153,1347123,0],[454153,1349972,0],[454153,1352821,0],[454153,1355670,0],[454153,1358519,0],[454153,1361369,0],[454153,1364218,0],[454153,1367067,0],[454153,1369916,0],[454153,1418352,2],[455885,1222825,0],[455885,1225683,0],[455885,1228541,0],[455885,1231399,0],[455885,1234257,0],[455885,1237115,0],[455885,1239972,0],[455885,1242830,0],[455885,1245688,0],[455885,1248546,0],[455885,1251404,0],[455885,1254262,0],[455885,1257120,0],[455885,1259978,0],[455885,1262836,0],[455885,1265694,0],[455885,1268552,0],[455885,1271410,0],[455885,1274268,0],[455885,1277126,0],[455885,1279983,0],[455885,1282841,0],[455885,1285699,0],[455885,1288557,0],[455885,1291415,0],[455885,1294273,0],[455885,1297131,0],[455885,1299989,0],[455885,1302847,0],[455885,1305705,0],[455885,1308563,0],[455885,1311421,0],[455885,1314279,0],[455885,1317137,0],[455885,1319994,0],[455885,1322852,0],[455885,1325710,0],[455885,1328568,0],[455885,1331426,0],[455885,1334284,0],[455885,1337142,0],[455885,134e4,0],[455885,1342858,0],[455885,1345716,0],[455885,1348574,0],[455885,1351432,0],[455885,1354290,0],[455885,1357148,0],[455885,1360006,0],[455885,1362863,0],[455885,1365721,0],[455885,1368579,0],[455885,1371437,0],[457617,1221028,0],[457617,1223895,0],[457617,1226762,0],[457617,1229629,0],[457617,1232495,0],[457617,1235362,0],[457617,1238229,0],[457617,1241096,0],[457617,1243963,0],[457617,1246829,0],[457617,1249696,0],[457617,1252563,0],[457617,1255430,0],[457617,1258297,0],[457617,1261163,0],[457617,1264030,0],[457617,1266897,0],[457617,1269764,0],[457617,1272630,0],[457617,1275497,0],[457617,1278364,0],[457617,1281231,0],[457617,1284098,0],[457617,1286964,0],[457617,1289831,0],[457617,1292698,0],[457617,1295565,0],[457617,1298432,0],[457617,1301298,0],[457617,1304165,0],[457617,1307032,0],[457617,1309899,0],[457617,1312766,0],[457617,1315632,0],[457617,1318499,0],[457617,1321366,0],[457617,1324233,0],[457617,1327099,0],[457617,1329966,0],[457617,1332833,0],[457617,1335700,0],[457617,1338567,0],[457617,1341433,0],[457617,1344300,0],[457617,1347167,0],[457617,1350034,0],[457617,1352901,0],[457617,1355767,0],[457617,1358634,0],[457617,1361501,0],[457617,1364368,0],[457617,1367234,0],[457617,1370101,0],[457617,1372968,0],[457617,1375835,0],[459349,1222095,0],[459349,1224971,0],[459349,1227847,0],[459349,1230722,0],[459349,1233598,0],[459349,1236474,0],[459349,1239349,0],[459349,1242225,0],[459349,1245101,0],[459349,1247977,0],[459349,1250852,0],[459349,1253728,0],[459349,1256604,0],[459349,1259480,0],[459349,1262355,0],[459349,1265231,0],[459349,1268107,0],[459349,1270982,0],[459349,1273858,0],[459349,1276734,0],[459349,1279610,0],[459349,1282485,0],[459349,1285361,0],[459349,1288237,0],[459349,1291113,0],[459349,1293988,0],[459349,1296864,0],[459349,1299740,0],[459349,1302616,0],[459349,1305491,0],[459349,1308367,0],[459349,1311243,0],[459349,1314118,0],[459349,1316994,0],[459349,1319870,0],[459349,1322746,0],[459349,1325621,0],[459349,1328497,0],[459349,1331373,0],[459349,1334249,0],[459349,1337124,0],[459349,134e4,0],[459349,1342876,0],[459349,1345751,0],[459349,1348627,0],[459349,1351503,0],[459349,1354379,0],[459349,1357254,0],[459349,1360130,0],[459349,1363006,0],[459349,1365882,0],[459349,1368757,0],[459349,1371633,0],[459349,1374509,0],[459349,1377384,0],[459349,1420520,0]];function k4(i){const e=[],t=[],n=[],r=[];for(const[p,f,g]of z4){const v=p/1e4,m=f/1e4;e.push(...xi(v,m,.945)),t.push(+(g!==0)),n.push(Math.min(m-122,146-m,v-30,46-v)),r.push((m+440)%360/360,(75-v)/131)}const s=new Gt;s.setAttribute("position",new ct(e,3)),s.setAttribute("source",new ct(t,1)),s.setAttribute("border",new ct(n,1)),s.setAttribute("mapData",new ct(r,2));const{uMap:a,uMapZ:o,uUnroll:l}=i.dots.uniforms,c={uMap:a,uMapZ:o,uUnroll:l,strength:{value:0},diameter:{value:1},cobalt:{value:new Ce("#2D58C0")},pale:{value:new Ce("#B4C2E4")}},u=new Bt({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`attribute float source, border;
      attribute vec2 mapData;
      uniform vec4 uMap;
      uniform float uMapZ, uUnroll;
      uniform float strength, diameter;
      varying float alpha, ink;
      void main(){
        alpha = strength * mix(.5 * smoothstep(0., 3., border), 1., source);
        ink = source;
        vec4 view = modelViewMatrix * vec4(position, 1.);
        if (uUnroll > 0.) { ${M2} }
        gl_Position = projectionMatrix * view;
        gl_PointSize = ceil(diameter + 2.);
      }`,fragmentShader:`uniform float diameter;
      uniform vec3 cobalt, pale;
      varying float alpha, ink;
      void main(){
        float r = length(gl_PointCoord - .5) * ceil(diameter + 2.);
        gl_FragColor = vec4(mix(pale, cobalt, ink), alpha * (1. - smoothstep(diameter*.5-.5, diameter*.5+.5, r)));
        #include <colorspace_fragment>
      }`}),h=new vs(s,u);return h.renderOrder=3,h.visible=!1,i.globe.add(h),(p,f)=>{h.visible=p>0,c.strength.value=p,c.diameter.value=Math.min(7,.535*f)*i.dpr}}const Tt=(i,e,t)=>{const n=Xt((i-e)/(t-e));return n*n*(3-2*n)},A1=Ja.findIndex(([i,e])=>i==="tokyo"&&e==="seoul"||i==="seoul"&&e==="tokyo"),Bi=new U,T1=new U,H4=[0,2,3];class G4{constructor(e,t,n){Te(this,"width",0);Te(this,"height",0);Te(this,"z",0);Te(this,"lat",0);Te(this,"lng",0);Te(this,"tilt",0);Te(this,"shells",[]);Te(this,"baseRoute",[]);Te(this,"shellAlpha",{value:1});Te(this,"coreAlpha",{value:1});Te(this,"regional");Te(this,"active",!1);this.scene=e,this.markers=t,this.flights=n;const r=e.sphere.material;r.uniforms.diveAlpha=this.coreAlpha,r.fragmentShader=`uniform float diveAlpha;
${r.fragmentShader}`.replace("#include <colorspace_fragment>",`gl_FragColor.a*=diveAlpha;
#include <colorspace_fragment>`);for(const s of e.globe.children)if(!(!(s instanceof Et)||s===t.mesh||s===n.mesh||s===n.ripples||s.material===r)&&(this.shells.push({mesh:s,opacity:s.material.opacity}),s.material instanceof Bt)){const a=s.material;a.uniforms.diveAlpha=this.shellAlpha,a.fragmentShader=`uniform float diveAlpha;
${a.fragmentShader}`.replace("#include <colorspace_fragment>",`gl_FragColor.a*=diveAlpha;
#include <colorspace_fragment>`)}}enter(){const e=this.scene;this.regional??(this.regional=k4(e)),e.dots.points.material.blendSrcAlpha=rs,e.dots.points.material.blendDstAlpha=gr,this.active=!0,this.width=0,this.z=e.camera.position.z,this.lat=e.globe.rotation.x,this.lng=-e.globe.rotation.y,this.tilt=e.globe.rotation.z,this.baseRoute=Array.from(this.flights.mesh.material.uniforms.baseAlpha.value),this.shells.forEach(t=>{Array.isArray(t.mesh.material)||(t.opacity=t.mesh.material.opacity)})}draw(e,t,n,r,s,a,o,l){this.active||this.enter();const c=this.scene,u=c.camera,h=c.renderer,p=t.mobile;(r!==this.width||s!==this.height)&&(this.width=r,this.height=s,h.setSize(r,s,!1),h.setScissorTest(!1),this.markers.resize(r,s));const f=vo(yn(l?e/.62:(e-.38)/.24)),g=l?f:Tt(e,0,.18),v=l?0:Tt(e,.18,.3),m=gt(t.radius,p?.65*r:.575*s,g),d=p?.5:gt(.57,.5,Tt(e,.18,.24)),b=gt(gt(t.centerX,r*d,g),r*.5,f),x=gt(gt(n,s*.52,g),s*.6,f),P=Math.min(s*.058,r*.043)*(this.z-.945)/(.945*ht),w=m*Math.sqrt(this.z**2-1),T=Math.min(r*.44,s*.4)*Math.sqrt(this.z**2-1),L=1/gt(1/gt(w,P,v),1/T,f),J=L*.945*.2*ht/(this.z-.945);u.aspect=r/s,u.fov=2*Math.atan(s/(2*L))/ht,u.updateProjectionMatrix(),u.projectionMatrix.elements[8]=1-2*b/r,u.projectionMatrix.elements[9]=2*x/s-1,u.projectionMatrixInverse.copy(u.projectionMatrix).invert();const _=gt(132,134,v)*ht-this.lng;c.orient(this.lng+Math.atan2(Math.sin(_),Math.cos(_))*g,gt(this.lat,gt(36,38.6,v)*ht,g)),c.globe.rotation.z=gt(this.tilt,0,g),c.update(5e3,!0),c.globe.updateMatrixWorld(!0);const y=this.shellAlpha.value=l?1-Tt(e,0,.42):1-Tt(e,.18,.28);this.shells.forEach(({mesh:k,opacity:q})=>{k.visible=y>.001,k.material instanceof mo&&(k.material.opacity=q*y)});const z=this.coreAlpha.value=l?1-Tt(e,0,.42):1-Tt(e,.23,.3);c.sphere.material.transparent=z<1;const I=c.globe.children.find(k=>k instanceof Et&&k.material===c.sphere.material);I.visible=z>.001,c.dots.uniforms.dotSize.value=Math.max(1.4,Math.min(5,m*.0085)),this.markers.mesh.visible=!l&&e<.42,this.markers.growth.forEach((k,q)=>this.markers.growth[q]=(q<2?1:1-Tt(e,0,.12))*(1-Tt(e,.38,.42))),this.flights.mesh.visible=!l&&o&&e<.42,this.flights.sparks.visible=this.flights.ripples.visible=!1;const G=this.flights.mesh.material.uniforms;this.baseRoute.forEach((k,q)=>{G.baseAlpha.value[q]=q===A1?gt(k,.8,g)*gt(1,.5,v)*(1-Tt(e,.38,.42)):k*(1-Tt(e,0,.12)),G.draw.value[q]=q===A1||e<.12?1:0,G.headAt.value[q]=-1,G.elapsed.value[q]=G.previous.value[q]=-1});const B=l?0:v*(1-Tt(f,.65,.94));c.dots.uniforms.region.value=B,this.regional(B,J);const F=c.dots.uniforms,Z=P1(r,s,l?.62:e);F.uMap.value.set(2*Z.left/r-1,1-2*Z.top/s,2*Z.width/r,-2*Z.height/s),F.uMapZ.value=this.z,F.uUnroll.value=f,F.uHubLight.value=l?f:Tt(e,.52,.62),F.uMapAlpha.value=l?1:gt(1,.35,vo(yn((e-.62)/.18)));const C=l?f:Tt(e,.18,.38);if(F.extraInk.value=gt(p?0:1,c.performanceLimited?0:1,C),c.dots.density(F.extraInk.value===0),e<.42&&a.forEach((k,q)=>{Bi.copy(ds[q]).applyMatrix4(c.globe.matrixWorld).project(u),k.style.translate=`${(Bi.x+1)*r*.5}px ${(1-Bi.y)*s*.5}px`}),!l&&e>=.52&&e<=.62){const k={};return pi.forEach((q,Q)=>{const j=ja(q,r,s,e),oe=u.projectionMatrix.elements;T1.set((2*j.x/r-1+oe[8])*this.z/oe[0],(1-2*j.y/s+oe[9])*this.z/oe[5],-this.z),Bi.copy(ds[H4[Q]]).setLength(.945).applyMatrix4(c.globe.matrixWorld).applyMatrix4(u.matrixWorldInverse).lerp(T1,f).applyMatrix4(u.projectionMatrix),k[q]={x:(Bi.x+1)*r*.5,y:(1-Bi.y)*s*.5}}),k}}restore(e){var n;if(!this.active)return;this.active=!1;const t=this.scene;(n=this.regional)==null||n.call(this,0,0),t.dots.uniforms.region.value=0,t.dots.uniforms.uUnroll.value=0,t.dots.uniforms.extraInk.value=1,t.dots.points.material.blendSrcAlpha=to,t.dots.points.material.blendDstAlpha=rs,this.coreAlpha.value=this.shellAlpha.value=1,this.shells.forEach(({mesh:r,opacity:s})=>{r.visible=!0,Array.isArray(r.material)||(r.material.opacity=s)}),t.globe.children.forEach(r=>{r instanceof Et&&r.material===t.sphere.material&&(r.visible=!0)}),t.sphere.material.transparent=!1,t.dots.points.visible=!0,t.orient(this.lng,this.lat),t.globe.rotation.z=this.tilt,t.camera.fov=30,t.renderer.domElement.style.opacity="",t.resize(e),this.markers.resize(e.canvasSize,e.canvasSize)}}const V4=["data-routes-visible","data-globe-only"],W4=["inert"],X4=["data-hub","aria-label","aria-expanded","onPointerenter","onFocus","onClick"],$4={class:"hub-label small-label","aria-hidden":"true"},q4=["aria-label"],Y4=Dt({__name:"GlobeStage",emits:["ready","progress"],setup(i,{emit:e}){const t=e,{t:n,locale:r}=Tn(),s=L1(),a=Bn(()=>s.query.capture==="globe"),o=Bn(()=>!a.value&&s.query.routes!=="off"),l=Ve(),c=Ve(),u=Ve(!1),h=Ve(),p=Ve(),f=new Map,g=Ve([]);let v=6e3,m=0;const d="./globe-fallback.png",b=Ve(),x=Ve(!1),E=Ve(!1),P=Ve(!1),w=Ve(!1),T=Ve(),L=Ve(),J=Ve(),_=Bn(()=>J.value??L.value??T.value),y=new g4,z=new U;let I=[],G=[],B,F,Z,C,k,q,Q,j,oe=0,W=0,Y=0,he=-1/0,ue=0,De=!0,Pe=!1,Ne=!1,Xe,Ke=0,R=null,Pt=null,je=[],qe,Le=!1,et=0,Ue=0,A=0,M=0,H=-1,te=0,ie=0,ee=0,we=0,ce,me=null,Ze=null,se="",Me=0;function Fe(){if(!R)return;const Se=Ne?Math.max(0,Me-ie*.18):0;Ue=bn()||E.value?0:Xt((scrollY-Se)/Math.max(1,we-Se)),A=Math.max(0,ee-scrollY),We()}function He(Se){const Ge=B.renderer.domElement;me||(me=Ge.parentNode,Ze=Ge.nextSibling,se=Ge.style.cssText,M=j.centerY+Me-(Ne?Math.max(0,Me-ie*.18):0)),Ge.parentNode!==Se&&Se.append(Ge),Ge.style.cssText="position:absolute;left:0;top:0;width:100%;height:100vh;transform:none;z-index:2;pointer-events:none;display:block"}function xe(){var Ge,be;const Se=B==null?void 0:B.renderer.domElement;!Se||!me||!j||(me.insertBefore(Se,(Ze==null?void 0:Ze.parentNode)===me?Ze:null),Se.style.cssText=se,me=null,Ze=null,qe==null||qe.restore(j),(Ge=l.value)==null||Ge.style.removeProperty("--hero-overlay-alpha"),(be=l.value)==null||be.removeAttribute("data-diving"))}function Je(Se){var Ut,st;if(!B||!j||!qe||!Pt||!R)return;const Ge=B.renderer.domElement;!Le&&Ge.parentNode!==Pt&&He(Pt);const be=Le?0:-A;Ge.style.top=be+"px";const At=qe.draw(Se,j,M,te,ie,Le?[]:je,o.value,Le);if(!Le){R.dataset.progress=Se.toFixed(4),R.dataset.phase=Se<.18?"A":Se<.38?"B":Se<.62?"C":"D";const Mt=Tt(Se,.07,.14),$t=Tt(Se,.18,.28),si=R.style;si.setProperty("--copy-a",String(Mt*(1-$t))),si.setProperty("--copy-y",`${24*(1-Mt-$t)}px`),si.setProperty("--incoming-y",be+"px"),si.setProperty("--label-a",String(Tt(Se,.19,.26)*(1-Tt(Se,.38,.42)))),R.dispatchEvent(new CustomEvent("sourcing-frame",{detail:{progress:Se,points:At}})),H=Se,(Ut=l.value)==null||Ut.style.setProperty("--hero-overlay-alpha",String(1-Tt(Se,0,.08))),(st=l.value)==null||st.setAttribute("data-diving","")}B.render()}function ze(){var Ut;if(!((Ut=l.value)!=null&&Ut.isConnected)||!Q||Le)return;xe(),j=T4(l.value,Q),Me=l.value.getBoundingClientRect().top+scrollY;const{radius:Se,centerX:Ge,centerY:be,canvasSize:At}=j;if(Ne=j.mobile,te=document.documentElement.clientWidth,ie=innerHeight,R){const st=R.getBoundingClientRect();ee=scrollY+st.top,we=scrollY+st.bottom-ie}G=I.map(st=>{var Mt;return((Mt=st.querySelector(".hub-label"))==null?void 0:Mt.offsetWidth)??0}),l.value.style.setProperty("--globe-x",`${Ge}px`),l.value.style.setProperty("--globe-y",`${be}px`),l.value.style.setProperty("--sphere-diameter",`${Se*2}px`),l.value.style.setProperty("--canvas-size",`${At}px`),B&&(B.resize(j),F==null||F.resize(At,At),Z==null||Z.resize(B.dpr)),l.value.dataset.layout=JSON.stringify({...j,locale:r.value,revision:++Ke}),Fe(),We()}function We(){Pe&&De&&!Le&&!document.hidden&&!W&&(W=requestAnimationFrame(ne))}function D(){cancelAnimationFrame(W),W=ue=0}function ge(){B==null||B.refreshPreference(),document.hidden||!De?D():We()}function K(){const Se=(y.lat+y.tiltY)/ht,Ge=(((y.lng-y.tiltX)/ht+180)%360+360)%360-180;return n("globe.view",{latitude:`${Math.abs(Se).toFixed(1)}° ${Se<0?"S":"N"}`,longitude:`${Math.abs(Ge).toFixed(1)}° ${Ge<0?"W":"E"}`})}function ne(Se){var At,Ut;W=0;const Ge=ue?Se-ue:0;ue=Se,Y+=Ge;const be=bn();if((Y-Ge<=2500||be)&&t("progress",Y,be),B&&qe&&!be&&(Ue>0||et>0)&&(et+=(Ue-et)*.22,Math.abs(Ue-et)<5e-4&&(et=Ue),et>0)){Ge>0&&B.sampleFrame(Ge),Je(et),x.value=!0,et!==Ue&&We();return}if(et=0,xe(),R&&H!==0&&(R.dataset.progress="0",R.dataset.phase="A",R.style.setProperty("--copy-a","0"),R.style.setProperty("--label-a","0"),R.dispatchEvent(new CustomEvent("sourcing-frame",{detail:{progress:0}})),H=0),B&&F&&Z){if(!be&&Y>=3e3?B.sampleFrame(Ge):B.resetSampling(),y.update(Y,Math.min(Ge,100)/1e3,!!_.value,Ne,be),a.value?B.orient(95*ht,22*ht):B.orient(y.lng,y.lat,y.tiltX,y.tiltY),B.update(Y,be||a.value),(Y<=1750||be)&&((At=l.value)==null||At.style.setProperty("--entry-y",`${B.entryY}px`)),F.update(Y,be),F.mesh.visible=!a.value,o.value?Z.update(Y,((Ut=_.value)==null?void 0:Ut.id)??"",Ne,be):Z.sparks.visible=Z.ripples.visible=!1,Z.mesh.visible=o.value,Yt.forEach((st,Mt)=>{var pe,Ee,Ae,Oe,ke;const $t=ds[Mt];B.project($t,z);const Rn=z.x>=0&&z.x<=B.width&&z.y>=0&&z.y<=B.height&&B.facing($t)>=0&&F.growth[Mt]>.75,cn=I[Mt],S=G[Mt],N=z.x+12+S<=B.width-12,V=N?"right":"left",X=N?z.x+12:z.x-12-S,O=X+S,ae=Rn&&S>0&&(!Ne||st.id==="seoul")&&X>=12&&O<=B.width-12;if(cn.dataset.side!==V&&(cn.dataset.side=V),cn.dataset.label!==String(ae)&&(cn.dataset.label=String(ae)),cn.style.transform=`translate3d(${z.x}px,${z.y}px,0)`,cn.dataset.visible!==String(Rn)&&(cn.dataset.visible=String(Rn),cn.tabIndex=Rn?0:-1,cn.setAttribute("aria-hidden",String(!Rn))),!Rn&&((pe=_.value)==null?void 0:pe.id)===st.id&&(((Ee=T.value)==null?void 0:Ee.id)===st.id&&(T.value=void 0),((Ae=J.value)==null?void 0:Ae.id)===st.id&&(J.value=void 0),((Oe=L.value)==null?void 0:Oe.id)===st.id&&(L.value=void 0)),Rn&&((ke=_.value)==null?void 0:ke.id)===st.id&&b.value){const Re=z.x+280>B.width,nt=Xt(z.x+(Re?-280:20),8,B.width-268),ut=Ne||z.y+136>B.height,pt=Xt(z.y+(ut?-125:12),8,B.height-124);b.value.style.transform=`translate3d(${nt}px,${pt}px,0)`}}),Ne||be||!o.value)g.value.length&&(g.value=[]),v=Y+6e3;else{if(Y>=v&&(v=Y+6e3,!_.value&&!g.value.length))for(let Mt=Z.landings.length-1;Mt>=0;Mt--){const $t=Z.landings[Mt];if(!($t.used||B.facing($t.location)<=.35)&&(B.project($t.location,z),!(z.x<12||z.x>B.width-12||z.y<103||z.y>=B.height||z.x+252>B.width-12&&z.x-252<12))){$t.used=!0,g.value.push({landing:$t,brands:p4(),born:Y,left:z.x+252>B.width-12,leaving:!1});break}}const st=g.value[0];if(st){B.project(st.landing.location,z),st.left=z.x+252>B.width-12,!st.leaving&&(_.value||Y-st.born>=3200||B.facing(st.landing.location)<=0)&&(st.leaving=!0,m=Y+240);const Mt=f.get(st.born);Mt&&(Mt.style.transform=`translate3d(${z.x}px,${z.y}px,0)`,Mt.style.visibility=(st.left?z.x-252>=12:z.x+252<=B.width-12)?"":"hidden"),st.leaving&&Y>=m&&(g.value=[])}}p.value&&(p.value.style.setProperty("--parallax-x",`${y.tiltX/.0872665*-12}px`),p.value.style.setProperty("--parallax-y",`${y.tiltY/.0698132*-12}px`)),B.render(),!x.value&&(Y>=300||be)&&(x.value=!0)}!u.value&&(Y>=2600||be)&&(u.value=!0),c.value&&j&&!j.mobile&&!j.tablet&&(Y-he>=100||be)&&(c.value.textContent=K(),he=Y),!be&&(!E.value||Y<2950)?We():ue=0}function fe(Se){if(!B||y.dragging||_.value||Ne||bn()||Se.pointerType==="touch"||!q)return;const Ge=q.getBoundingClientRect();y.mouseX=Xt(2*(Se.clientX-Ge.left)/Ge.width-1,-1,1),y.mouseY=Xt(2*(Se.clientY-Ge.top)/Ge.height-1,-1,1)}function _e(){y.mouseX=y.mouseY=0,We()}function Qe(Se){!B||Se.pointerId!==Xe||(y.move(Se.clientX,Se.clientY,Y,B.diameter),We())}function vt(Se){!B||Se.button!==0||Xe!==void 0||(J.value=L.value=T.value=void 0,Xe=Se.pointerId,y.start(Se.clientX,Se.clientY,Y),w.value=!0,window.addEventListener("pointermove",Qe,{passive:!0}),window.addEventListener("pointerup",xt),window.addEventListener("pointercancel",xt),We())}function xt(Se){Xe===void 0||Se&&Se.pointerId!==Xe||(Xe=void 0,y.end(Y),w.value=!1,window.removeEventListener("pointermove",Qe),window.removeEventListener("pointerup",xt),window.removeEventListener("pointercancel",xt),We())}function tt(Se){Ne||(T.value=Se,We())}function It(Se,Ge){var be;!Ne&&(!Se||(be=Ge==null?void 0:Ge.target)!=null&&be.matches(":focus-visible"))&&(L.value=Se,We())}function ln(Se){Ne&&(J.value=J.value===Se?void 0:Se,We())}function tr(){J.value=L.value=T.value=void 0,We()}function nr(){Fe(),We()}function xn(){xt(),E.value=!0,x.value=!0,B==null||B.dispose(),B=void 0,ce==null||ce(),R&&(R.dataset.fallback="true"),g.value=[],J.value=L.value=T.value=void 0}return ki(r,ze,{flush:"post"}),ki(()=>s.query.glass,()=>{B==null||B.refreshPreference(),We()}),ki([o,a],We),Vn(()=>{var Ge;if(Pe=!0,q=(Ge=l.value)==null?void 0:Ge.closest(".hero"),Q=(q==null?void 0:q.querySelector(".copy"))??void 0,R=document.getElementById("section-sourcing"),Pt=(R==null?void 0:R.querySelector(".sourcing-stage"))??null,je=[...(R==null?void 0:R.querySelectorAll(".source-city"))??[]],!h.value||!l.value)return;h.value.addEventListener("glasschange",We);try{B=new b4(h.value)}catch(be){console.warn("globe: static fallback",be),xn()}B&&(F=A4(),Z=m4(),B.globe.add(F.mesh,Z.mesh,Z.sparks,Z.ripples),I=[...l.value.querySelectorAll(".hub-mark")],qe=new G4(B,F,Z),ce=U2({start(be){return D(),xe(),Le=!0,He(be),Je(0),0},draw(be){Le&&Je(Xt(be,0,.62))},end(){Le=!1,xe(),ze()}})),C=new ResizeObserver(()=>{clearTimeout(oe),oe=window.setTimeout(ze,150)}),C.observe(l.value),R&&C.observe(R),Q&&C.observe(Q);const Se=Q==null?void 0:Q.querySelector("h1");Se&&C.observe(Se),document.fonts.addEventListener("loadingdone",ze),ze(),k=new IntersectionObserver(([be])=>{De=be.isIntersecting,ge()}),k.observe((q==null?void 0:q.parentElement)??l.value),window.addEventListener("scroll",Fe,{passive:!0}),document.addEventListener("visibilitychange",ge),q==null||q.addEventListener("pointermove",fe,{passive:!0}),q==null||q.addEventListener("pointerleave",_e),ti.addEventListener("change",nr),t("ready"),We()}),ii(()=>{var Se;Pe=!1,ce==null||ce(),xe(),xt(),D(),clearTimeout(oe),C==null||C.disconnect(),k==null||k.disconnect(),document.removeEventListener("visibilitychange",ge),window.removeEventListener("scroll",Fe),document.fonts.removeEventListener("loadingdone",ze),q==null||q.removeEventListener("pointermove",fe),q==null||q.removeEventListener("pointerleave",_e),ti.removeEventListener("change",nr),B==null||B.dispose(),(Se=h.value)==null||Se.removeEventListener("glasschange",We)}),(Se,Ge)=>(re(),le("div",{ref_key:"stage",ref:l,class:vn(["globe-stage",{dragging:w.value}]),"data-routes-visible":o.value,"data-globe-only":a.value,onKeydown:L2(tr,["esc"])},[$("div",{ref_key:"halo",ref:p,class:"globe-halo","aria-hidden":"true"},null,512),$("div",{class:vn(["globe-loading",{rendered:x.value&&(!E.value||P.value)}]),"aria-hidden":"true"},null,2),En($("canvas",{ref_key:"canvas",ref:h,"aria-hidden":"true",onWebglcontextlost:D2(xn,["prevent"])},null,544),[[Ss,!E.value]]),En($("div",{class:"globe-input","aria-hidden":"true",onPointerdown:vt,onClick:tr},null,544),[[Ss,!E.value]]),E.value?(re(),le("img",{key:0,class:"globe-fallback",src:d,alt:"",onLoad:Ge[0]||(Ge[0]=be=>P.value=!0)},null,32)):kn("",!0),En($("div",{class:"globe-overlay",inert:a.value},[(re(!0),le(rt,null,ft(ve(Yt),be=>{var At;return re(),le("button",{key:be.id,type:"button",class:"hub-mark","data-hub":be.id,"data-visible":"false","aria-label":ve(n)(`globe.cities.${be.id}`),"aria-expanded":((At=_.value)==null?void 0:At.id)===be.id,"aria-hidden":"true",tabindex:"-1",onPointerenter:Ut=>tt(be),onPointerleave:Ge[1]||(Ge[1]=Ut=>tt()),onFocus:Ut=>It(be,Ut),onBlur:Ge[2]||(Ge[2]=Ut=>It()),onClick:Ut=>ln(be)},[be.primary?(re(),le(rt,{key:0},[Ge[3]||(Ge[3]=$("span",{class:"hub-leader","aria-hidden":"true"},null,-1)),$("span",$4,ye(ve(n)(`globe.cities.${be.id}`)),1)],64)):kn("",!0)],40,X4)}),128)),(re(!0),le(rt,null,ft(g.value,be=>(re(),le("div",{key:be.born,class:"shipment-anchor",ref_for:!0,ref:At=>{At?ve(f).set(be.born,At):ve(f).delete(be.born)}},[it(B4,{from:be.landing.from.id,to:be.landing.to.id,brands:be.brands,left:be.left,leaving:be.leaving},null,8,["from","to","brands","left","leaving"])]))),128)),$("div",{ref_key:"tooltip",ref:b,class:"hub-tooltip-anchor"},[it(D4,{hub:_.value},null,8,["hub"])],512)],8,W4),[[Ss,!E.value]]),$("div",{class:vn(["globe-note small-label",{"note-ready":u.value}]),"aria-hidden":"true"},[$("p",null,ye(ve(I2).map(be=>ve(n)(`globe.cities.${be}`)).join(" · ")),1),$("p",{ref_key:"viewNote",ref:c,class:"globe-view"},ye(K()),513)],2),$("ul",{class:"sr-only","aria-label":ve(n)("globe.hubsLabel")},[(re(!0),le(rt,null,ft(ve(Yt),be=>(re(),le("li",{key:be.id},ye(ve(n)(`globe.cities.${be.id}`))+" · "+ye(ve(n)(`globe.hubs.${be.id}.kind`)),1))),128))],8,q4)],42,V4))}}),K4={class:"copy",id:"about"},Z4={class:"eyebrow"},J4={class:"enter eyebrow-text"},j4={class:"keyword"},Q4=["width","height"],e3=["d"],t3={class:"subtitle enter"},n3={class:"actions enter",id:"wholesale"},i3={class:"stats enter"},r3=Dt({__name:"HeroCopy",props:{counts:{}},setup(i){const{t:e,locale:t}=Tn(),n=Ve(),r=Ve(0),s=Ve(0),a=Ve(0);let o;function l(){var g;const u=(g=n.value)==null?void 0:g.querySelector("em");if(!n.value||!u)return;const h=u.getBoundingClientRect(),p=getComputedStyle(u),f=.08*parseFloat(p.fontSize);r.value=h.left-n.value.getBoundingClientRect().left+f,s.value=Math.max(0,h.width-2*f),a.value=Math.min(s.value*.22,parseFloat(p.getPropertyValue("--arc-rise")))}function c(){if(o==null||o.disconnect(),!n.value||!o)return;o.observe(n.value);const u=n.value.querySelector("em");u&&o.observe(u),l()}return Vn(()=>{o=new ResizeObserver(l),c()}),ki(t,c,{flush:"post"}),ii(()=>o==null?void 0:o.disconnect()),(u,h)=>{const p=Hn("i18n-t"),f=Hn("RouterLink");return re(),le("div",K4,[$("p",Z4,[h[0]||(h[0]=$("span",{class:"eyebrow-rule","aria-hidden":"true"},null,-1)),$("span",J4,ye(ve(e)("home.hero.eyebrow")),1)]),$("h1",{ref_key:"heading",ref:n},[(re(!0),le(rt,null,ft(u.$tm("home.hero.title"),(g,v)=>(re(),le("span",{key:v,class:"headline-line"},[it(p,{keypath:`home.hero.title[${v}]`,tag:"span",scope:"global"},{keyword:wt(()=>[$("em",j4,ye(ve(e)("home.hero.keyword")),1)]),_:1},8,["keypath"])]))),128)),(re(),le("svg",{class:"headline-arc",style:nn({left:r.value+"px"}),width:s.value,height:a.value+2,preserveAspectRatio:"none","aria-hidden":"true"},[$("path",{d:`M .75 ${a.value+1} Q ${s.value/2} ${1-a.value} ${Math.max(.75,s.value-.75)} ${a.value+1}`,pathLength:"1"},null,8,e3)],12,Q4))],512),$("p",t3,ye(ve(e)("home.hero.subtitle")),1),$("div",n3,[it(f,{class:"primary wholesale",to:"/?s=apply"},{default:wt(()=>[St(ye(ve(e)("home.applyAccount"))+" ",1),h[1]||(h[1]=$("span",{"aria-hidden":"true"},"→",-1))]),_:1}),it(f,{class:"browse",to:"/shop"},{default:wt(()=>[St(ye(ve(e)("home.hero.browse"))+" ",1),h[2]||(h[2]=$("span",{"aria-hidden":"true"},"→",-1))]),_:1})]),h[3]||(h[3]=$("div",{class:"stats-rule enter","aria-hidden":"true"},null,-1)),$("dl",i3,[(re(!0),le(rt,null,ft(ve(mr),(g,v)=>(re(),le("div",{key:g.label},[$("dt",null,ye(ve(e)(`home.hero.stats[${v}]`)),1),$("dd",null,ye(i.counts[v])+ye(g.suffix),1)]))),128))])])}}}),s3=["aria-label"],a3={class:"hero-inner"},o3=Dt({__name:"HeroSection",setup(i){const e=Ve(!1),t=Ve(mr.map(()=>0));function n(r,s){const a=s?1:zn((r-1200)/1200);mr.forEach((o,l)=>{const c=Math.round(o.value*a);t.value[l]!==c&&(t.value[l]=c)})}return(r,s)=>(re(),le("section",{id:"catalog",class:vn(["hero",{started:e.value}]),"aria-label":r.$t("home.hero.eyebrow")},[$("div",a3,[it(r3,{counts:t.value},null,8,["counts"])]),it(Y4,{onReady:s[0]||(s[0]=a=>e.value=!0),onProgress:n})],10,s3))}}),l3=["aria-label"],c3={class:"brand-list brand-copy","aria-hidden":"true"},u3=Dt({__name:"BrandMarquee",setup(i){const e=Ve(),t=Ve(),n=Ve();let r,s,a,o=!1,l=!1,c=!0;function u(){r&&(l&&!o&&!document.hidden&&!bn()?r.play():r.pause())}function h(){if(!(!e.value||!t.value)){if(r==null||r.cancel(),r=void 0,!bn()){const f=t.value.getBoundingClientRect().width;f>0&&(r=e.value.animate([{transform:"translateX(0)"},{transform:`translateX(-${f}px)`}],{duration:f/40*1e3,iterations:1/0,easing:"linear"}))}u()}}function p(f){o=f,u()}return Vn(async()=>{await document.fonts.ready,!(!c||!n.value||!t.value)&&(s=new IntersectionObserver(([f])=>{l=f.isIntersecting,u()}),s.observe(n.value),a=new ResizeObserver(h),a.observe(t.value),ti.addEventListener("change",h),document.addEventListener("visibilitychange",u),h())}),ii(()=>{c=!1,r==null||r.cancel(),s==null||s.disconnect(),a==null||a.disconnect(),ti.removeEventListener("change",h),document.removeEventListener("visibilitychange",u)}),(f,g)=>(re(),le("section",{id:"brands",class:"brand-strip","aria-label":f.$t("home.marquee"),onPointerenter:g[0]||(g[0]=v=>p(!0)),onPointerleave:g[1]||(g[1]=v=>p(!1))},[$("div",{ref_key:"belt",ref:n,class:"brand-belt"},[$("div",{ref_key:"track",ref:e,class:"brand-track"},[$("ul",{ref_key:"segment",ref:t,class:"brand-list"},[(re(!0),le(rt,null,ft(ve(xo),v=>(re(),le("li",{key:v},ye(v),1))),128))],512),$("ul",c3,[(re(!0),le(rt,null,ft(ve(xo),v=>(re(),le("li",{key:v},ye(v),1))),128))])],512)],512)],40,l3))}}),h3=Jt(u3,[["__scopeId","data-v-6013b9aa"]]),aa=new Set,pr=pi.map((i,e)=>{const t=D1.filter(o=>!aa.has(o.slug)&&o.hubs.includes(i)),n=t[0],r=t.find(o=>o.category!==n.category)??t[1];aa.add(n.slug),aa.add(r.slug);const{markets:s}=z2.find(o=>o.id===i),a={en:`${i==="seoul"?"Sourcing":"Serves"} ${s.en}`,zh:`${i==="seoul"?"货源":"服务"} ${s.zh}`};return{id:i,index:e,scope:a,products:[n,r],city:["Seoul","Dubai","Los Angeles"][e],zh:["首尔","迪拜","洛杉矶"][e],role:["HQ","Middle East","Americas"][e],roleZh:["总部","中东","美洲"][e]}}),Za=[pr[1],pr[0],pr[2]],d3=Za.flatMap(i=>i.products),f3={class:"warehouse-ink",width:"100%",height:"100%",fill:"none"},p3=["data-stem"],m3=["data-dot"],g3=["data-tag"],_3={class:"warehouse-tag"},v3={class:"market-line"},x3=Dt({__name:"WarehouseMap",props:{zh:{type:Boolean},still:{type:Boolean}},setup(i,{expose:e}){const t=Ve(),n="./warehouse-world.webp",r={},s={},a={};let o=[];Vn(()=>{const c=t.value;for(const u of pi)r[u]=c.querySelector(`[data-dot="${u}"]`),s[u]=c.querySelector(`[data-tag="${u}"]`),a[u]=c.querySelector(`[data-stem="${u}"]`);o=[...c.querySelectorAll(".warehouse-route")]});function l(c,u,h,p,f,g=!1){var E,P,w,T;if(!t.value||!u||!h)return;const v=t.value.style,m=yn((c-.52)/.1);if(v.opacity=String(m),!m)return;const d=f&&c<.62?f:Object.fromEntries(pi.map(L=>[L,ja(L,u,h,c)])),b=P1(u,h,c);g&&(v.setProperty("--flat-x",`${b.left}px`),v.setProperty("--flat-y",`${b.top}px`),v.setProperty("--flat-w",`${b.width}px`));const x=yn((c-.54)/.08);v.setProperty("--route-dash",String(1-x)),v.setProperty("--route-a",String(1-.65*yn((c-.62)/.18))),v.setProperty("--tag-a",String(1-yn((c-.63)/.12))),v.setProperty("--stem-dash",String(1-yn((c-.8)/.1)));for(const L of pi){const J=d[L],_=p[L];(E=r[L])==null||E.setAttribute("transform",`translate(${J.x} ${J.y})`),s[L]&&(s[L].style.transform=`translate(${J.x}px,${J.y}px)`),_?(P=a[L])==null||P.setAttribute("d",`M${J.x},${J.y} L${_.x},${_.y}`):(w=a[L])==null||w.removeAttribute("d")}for(const[L,J]of["dubai","la"].entries()){const _=d.seoul,y=d[J],z=(_.x+y.x)/2,I=(_.y+y.y)/2-Math.abs(_.x-y.x)*.29;(T=o[L])==null||T.setAttribute("d",`M${_.x},${_.y} Q${z},${I} ${y.x},${y.y}`)}}return e({draw:l,root:t}),(c,u)=>(re(),le("div",{ref_key:"root",ref:t,class:"warehouse-graphic","aria-hidden":"true"},[i.still?(re(),le("img",{key:0,class:"warehouse-flat",src:n,alt:"",loading:"lazy",width:"1440",height:"524"})):kn("",!0),(re(),le("svg",f3,[(re(),le(rt,null,ft(["dubai","la"],h=>$("path",{key:h,class:"warehouse-route",pathLength:"1"})),64)),(re(!0),le(rt,null,ft(ve(pi),h=>(re(),le("path",{key:h,"data-stem":h,class:"warehouse-stem",pathLength:"1"},null,8,p3))),128)),(re(!0),le(rt,null,ft(ve(pi),h=>(re(),le("g",{key:h,"data-dot":h},[...u[0]||(u[0]=[$("circle",{r:"4.5",stroke:"#2D58C0","stroke-width":"1.5"},null,-1),$("circle",{r:"2",fill:"#2D58C0"},null,-1)])],8,m3))),128))])),(re(!0),le(rt,null,ft(ve(pr),h=>(re(),le("div",{key:h.id,"data-tag":h.id,class:"warehouse-anchor"},[$("div",_3,[$("strong",null,ye(i.zh?h.zh+"仓 · "+h.roleZh:h.city),1),$("span",null,ye(i.zh?h.city+" · "+h.role:h.role),1),$("span",v3,ye(i.zh?h.scope.zh:h.scope.en),1)])],8,g3))),128))],512))}}),M3=Jt(x3,[["__scopeId","data-v-dbf6e65b"]]),y3={class:"sourcing-intro"},S3={class:"sourcing-copy"},E3={class:"small-label"},b3={id:"sourcing-title"},A3=["alt"],T3={class:"source-labels","aria-hidden":"true"},w3={class:"source-city"},R3={class:"source-city"},C3={class:"warehouse-copy"},P3={class:"small-label"},L3=["role","aria-label"],D3=["aria-label"],I3=["aria-pressed","onClick"],U3={class:"stock-groups"},N3=["data-stock","data-active"],F3={class:"stock-heading"},O3={class:"stock-cards"},B3=Dt({__name:"SourcingDive",setup(i){const{locale:e}=Tn(),t=Bn(()=>e.value.startsWith("zh")),n=matchMedia("(max-width:767px)"),r=Ve(n.matches),s=Ve(bn()),a=Ve(!1),o=Bn(()=>s.value||a.value),l=Ve(),c=Ve(),u=Ve(),h=Ve(),p=Ve(),f=Ve(),g=Ve("seoul"),v="./warehouse-source.webp";let m=[],d=null,b=0,x=0,E=0,P=0,w,T,L=0,J=!1,_;function y(C,k){var j,oe;if(E=C,_=k,!b||!x||!l.value||o.value)return;C<.62&&(P=0,g.value="seoul"),C>=.895&&(P=0);const q=(W,Y)=>yn((C-W)/(Y-W));l.value.style.setProperty("--hub-copy",String(q(.5,.58)*(1-q(.66,.7))));const Q={};if(C<.62){u.value.style.opacity="0",u.value.inert=!0,(j=f.value)==null||j.draw(C,b,x,Q,k);return}u.value.inert=!1;for(const W of m){const Y=!r.value||g.value===W.id;Y&&(Q[W.id]=W.end);const he=r.value&&P>0,ue=.62+(r.value?0:W.index*.03),De=he?1.3*yn((C-.62)/Math.max(.001,P-.62)):0,Pe=he?yn((De-1)/.175):q(ue+.2,ue+.235);W.head.style.opacity=String(Pe),W.head.inert=!Y||Pe<.95,W.el.inert=!Y||C<ue+.2;for(const[Ne,Xe]of W.cards.entries()){const Ke=he?De:(C-ue-Ne*.015)/.2;Xe.article.inert=Ke<1.2,Ke>=1.3?Mo(Xe.el):F2(Xe.el,Xe.rect,ja(W.id,b,x,C),Ke,x)}}u.value.style.opacity=C>=.62?"1":"0",h.value&&(h.value.style.opacity=String(q(.62,.68)),h.value.inert=C<.68),d&&(d.style.opacity=String(q(.88,.92)),d.inert=C<.92),(oe=f.value)==null||oe.draw(C,b,x,Q,k)}function z(C){const{progress:k,points:q}=C.detail;y(k,q)}function I(){J&&!L&&(L=requestAnimationFrame(()=>{L=0,G()}))}function G(){var Q;if(!c.value||!u.value||!p.value)return;[...u.value.querySelectorAll(".catalog-image")].forEach(Mo);const k=c.value.getBoundingClientRect();b=k.width,x=k.height,d=u.value.querySelector(".preview-all");const q=r.value?d.getBoundingClientRect().bottom-k.y+16:0;if(m=Za.map(j=>{const oe=u.value.querySelector(`[data-stock="${j.id}"]`),W=oe.getBoundingClientRect();return{id:j.id,index:j.index,el:oe,head:oe.querySelector(".stock-heading"),end:{x:W.x-k.x+W.width/2,y:r.value?q:W.bottom-k.y},cards:[...oe.querySelectorAll(".catalog-image")].map(Y=>{const he=Y.getBoundingClientRect();return{el:Y,article:Y.closest(".catalog-card"),rect:new DOMRect(he.x-k.x,he.y-k.y,he.width,he.height)}})}}),o.value){const j=p.value.getBoundingClientRect();(Q=f.value)==null||Q.draw(.62,j.width,j.height,{},void 0,!0),u.value.style.removeProperty("opacity"),u.value.inert=!1;for(const oe of m)oe.el.inert=!1,oe.head.inert=!1,oe.head.style.removeProperty("opacity"),oe.cards.forEach(W=>{W.article.inert=!1});d&&(d.inert=!1,d.style.removeProperty("opacity"))}else y(E,_)}function B(C){C!==g.value&&(P=E,g.value=C,y(E,_))}function F(){r.value=n.matches,s.value=bn(),Yr(I)}async function Z(){var C;N2(),await Yr(),(C=l.value)==null||C.scrollIntoView({block:"start",behavior:"instant"})}return ki([e,o],()=>Yr(I)),Vn(()=>{J=!0;const C=l.value;a.value=C.dataset.fallback==="true",C.addEventListener("sourcing-frame",z),n.addEventListener("change",F),ti.addEventListener("change",F),w=new ResizeObserver(I);for(const k of[c.value,p.value,u.value,...u.value.querySelectorAll(".stock-group,.catalog-card,.catalog-image")])w.observe(k);T=new MutationObserver(()=>{a.value=C.dataset.fallback==="true"}),T.observe(C,{attributes:!0,attributeFilter:["data-fallback"]}),document.fonts.addEventListener("loadingdone",I),document.fonts.ready.then(I),window.addEventListener("resize",I),G()}),ii(()=>{var C;J=!1,cancelAnimationFrame(L),w==null||w.disconnect(),T==null||T.disconnect(),(C=l.value)==null||C.removeEventListener("sourcing-frame",z),document.fonts.removeEventListener("loadingdone",I),window.removeEventListener("resize",I),n.removeEventListener("change",F),ti.removeEventListener("change",F)}),(C,k)=>{const q=Hn("RouterLink");return re(),le("section",{ref_key:"section",ref:l,id:"section-sourcing",class:vn(["sourcing",{"sourcing-static":o.value,"sourcing-still":s.value}]),"aria-labelledby":"sourcing-title"},[$("div",{ref_key:"stage",ref:c,class:"sourcing-stage"},[$("div",y3,[$("div",S3,[$("p",E3,ye(t.value?"货源 · 首尔 / 东京":"SOURCING · SEOUL / TOKYO"),1),$("h2",b3,[t.value?(re(),le(rt,{key:0},[k[0]||(k[0]=St("从",-1)),k[1]||(k[1]=$("em",null,"源头",-1)),k[2]||(k[2]=St("，",-1)),k[3]||(k[3]=$("br",null,null,-1)),k[4]||(k[4]=St("直接供货。",-1))],64)):(re(),le(rt,{key:1},[k[5]||(k[5]=St("Straight from",-1)),k[6]||(k[6]=$("br",null,null,-1)),k[7]||(k[7]=St("the ",-1)),k[8]||(k[8]=$("em",null,"source.",-1))],64))]),$("p",null,ye(t.value?"257 个韩国与日本品牌，由首尔团队直接对接。":"257 Korean and Japanese brands, sourced directly by our Seoul team."),1),s.value?(re(),le("button",{key:0,class:"play-motion text-link",type:"button",onClick:Z},ye(t.value?"播放动效 ▸":"Play motion ▸"),1)):kn("",!0)]),o.value?(re(),le("img",{key:0,class:"source-still",src:v,alt:t.value?"韩国与日本货源点阵特写":"Close-up of sourcing locations in Korea and Japan",width:"860",height:"560",loading:"lazy"},null,8,A3)):kn("",!0)]),$("div",T3,[$("div",w3,[$("strong",null,ye(t.value?"首尔":"Seoul"),1),$("span",null,ye(t.value?"总部与货源基地":"Headquarters & sourcing base"),1)]),$("div",R3,[$("strong",null,ye(t.value?"东京":"Tokyo"),1),$("span",null,ye(t.value?"日妆合作伙伴网络":"Japanese beauty partner network"),1)])]),$("div",C3,[$("p",P3,ye(t.value?"三地现货 · 首尔 / 迪拜 / 洛杉矶":"STOCKED IN 3 HUBS · SEOUL / DUBAI / LOS ANGELES"),1),$("h2",null,[t.value?(re(),le(rt,{key:0},[k[9]||(k[9]=St("三地现货，",-1)),k[10]||(k[10]=$("em",null,"就近",-1)),k[11]||(k[11]=St("发货。",-1))],64)):(re(),le(rt,{key:1},[k[12]||(k[12]=St("Ships from the hub ",-1)),k[13]||(k[13]=$("em",null,"nearest you.",-1))],64))])]),$("div",{ref_key:"mapBlock",ref:p,class:"map-block",role:o.value?"img":void 0,"aria-label":o.value?t.value?"三地仓库地图：首尔、迪拜、洛杉矶":"Warehouse map: Seoul, Dubai and Los Angeles":void 0},[it(M3,{ref_key:"graphic",ref:f,zh:t.value,still:o.value},null,8,["zh","still"])],8,L3),$("div",{ref_key:"panel",ref:u,class:"sourcing-preview"},[$("div",{ref_key:"tabs",ref:h,class:"stock-tabs","aria-label":t.value?"选择仓库":"Choose warehouse",role:"group"},[(re(!0),le(rt,null,ft(ve(pr),Q=>(re(),le("button",{key:Q.id,type:"button","aria-pressed":g.value===Q.id,onClick:j=>B(Q.id)},ye(t.value?Q.zh:Q.city),9,I3))),128))],8,D3),$("div",U3,[(re(!0),le(rt,null,ft(ve(Za),Q=>(re(),le("div",{key:Q.id,class:"stock-group","data-stock":Q.id,"data-active":Q.id===g.value},[$("div",F3,[$("div",null,[$("h3",null,ye(t.value?Q.zh+"仓":Q.city),1),$("p",null,ye(t.value?"现货 · "+Q.scope.zh:"In stock · "+Q.scope.en),1)]),it(q,{to:{name:"shop",query:{hub:Q.id,lang:C.$route.query.lang,glass:C.$route.query.glass}}},{default:wt(()=>[St(ye(t.value?"查看该仓商品":"View stock")+" →",1)]),_:1},8,["to"])]),$("div",O3,[(re(!0),le(rt,null,ft(Q.products,j=>(re(),ei(I1,{key:j.slug,product:j},null,8,["product"]))),128))])],8,N3))),128))]),it(q,{class:"preview-all text-link",to:{name:"shop",query:{lang:C.$route.query.lang,glass:C.$route.query.glass}}},{default:wt(()=>[St(ye(t.value?"浏览全部商品":"Browse all products")+" →",1)]),_:1},8,["to"])],512)],512)],2)}}}),z3=Jt(B3,[["__scopeId","data-v-311cc98e"]]),k3={id:"section-brands",class:"brand-stage entry-composed"},H3={class:"brand-band porcelain-grain"},G3={class:"container"},V3={class:"brand-index small-label"},W3={class:"brand-layout"},X3={class:"brand-number","aria-hidden":"true"},$3={class:"wheel-track"},q3={class:"brand-caption small-label"},Y3={class:"sr-only"},K3={class:"title-window"},Z3={class:"title-line"},J3={class:"title-window"},j3={class:"brand-intro"},Q3={class:"directory"},ed={class:"name"},td={class:"tag small-label"},nd=Dt({__name:"BrandsSection",setup(i){const{t:e,locale:t}=Tn(),n=String(mr[0].value).split("").map((r,s,a)=>Number(r)+(s===a.length-1?20:10));return(r,s)=>{const a=Hn("i18n-t"),o=Hn("RouterLink"),l=fs("reveal");return En((re(),le("section",k3,[$("div",H3,[$("div",G3,[$("p",V3,[s[0]||(s[0]=St("02 ",-1)),s[1]||(s[1]=$("i",{"aria-hidden":"true"},null,-1)),St(" "+ye(ve(e)("home.brands.label")),1)]),$("div",W3,[$("div",null,[$("p",X3,[(re(!0),le(rt,null,ft(ve(n),(c,u)=>(re(),le("span",{key:u,class:"wheel",style:nn({"--stop":`-${c}em`,"--start":`${u*80}ms`})},[$("span",$3,[(re(!0),le(rt,null,ft(c+1,h=>(re(),le("span",{key:h},ye((h-1)%10),1))),128))])],4))),128))]),$("p",q3,ye(ve(e)("home.brands.caption")),1)]),$("div",null,[$("h2",null,[$("span",Y3,ye(ve(mr)[0].value)+" ",1),$("span",K3,[$("span",Z3,ye(ve(e)("home.brands.unit")),1)]),$("span",J3,[it(a,{tag:"span",class:"title-line",keypath:"home.brands.headline",scope:"global"},{keyword:wt(()=>[$("em",null,ye(ve(e)("home.brands.keyword")),1)]),_:1})])]),$("p",j3,ye(ve(e)("home.brands.intro")),1),$("div",Q3,[(re(!0),le(rt,null,ft(ve(k2),(c,u)=>(re(),ei(o,{key:c.id,style:nn({"--row":Math.floor(u/2),"--mobile-row":u}),to:{path:"/shop",query:{brand:c.id}}},{default:wt(()=>[$("span",ed,ye(c.name),1),$("span",td,ye(ve(Sn)(c.categoryName,ve(t)))+" →",1)]),_:2},1032,["style","to"]))),128))])]),it(o,{class:"text-link",to:"/shop"},{default:wt(()=>[St(ye(ve(e)("home.brands.action"))+" ",1),s[2]||(s[2]=$("span",{"aria-hidden":"true"},"→",-1))]),_:1})])])])])),[[l,{card:!0}]])}}}),id=Jt(nd,[["__scopeId","data-v-02f8614b"]]),rd={id:"section-new",class:"new-section"},sd={class:"container"},ad={class:"rail-nav"},od=["aria-label","disabled"],ld=["aria-label","disabled"],cd=Dt({__name:"NewSection",setup(i){const e=D1.filter(u=>!d3.includes(u)),t=[...e.filter(u=>u.isNew),...e.filter(u=>!u.isNew)].slice(0,6),n=Ve(),r=Ve(!0),s=Ve(!1);let a,o=0;function l(){const u=n.value;u&&(r.value=u.scrollLeft<=1,s.value=u.scrollLeft>=o-1)}function c(u){const h=n.value;if(!h||h.children.length<2)return;const p=h.children[1].getBoundingClientRect().left-h.children[0].getBoundingClientRect().left;h.scrollBy({left:u*p,behavior:bn()?"instant":"smooth"})}return Vn(()=>{n.value&&(a=new ResizeObserver(()=>{o=n.value.scrollWidth-n.value.clientWidth,l()}),a.observe(n.value))}),ii(()=>a==null?void 0:a.disconnect()),(u,h)=>{const p=Hn("RouterLink");return re(),le("section",rd,[$("div",sd,[it(Qa,{index:"01",message:"home.arrivals"},{actions:wt(()=>[$("div",ad,[it(p,{to:{name:"shop",query:{sort:"new",lang:u.$route.query.lang,glass:u.$route.query.glass}}},{default:wt(()=>[St(ye(u.$t("home.arrivals.all"))+" →",1)]),_:1},8,["to"]),$("button",{type:"button","aria-controls":"arrivals-rail","aria-label":u.$t("home.arrivals.prev"),disabled:r.value,onClick:h[0]||(h[0]=f=>c(-1))},"←",8,od),$("button",{type:"button","aria-controls":"arrivals-rail","aria-label":u.$t("home.arrivals.next"),disabled:s.value,onClick:h[1]||(h[1]=f=>c(1))},"→",8,ld)])]),_:1}),$("div",{id:"arrivals-rail",ref_key:"rail",ref:n,class:"arrival-rail",onScrollPassive:l},[(re(!0),le(rt,null,ft(ve(t),f=>(re(),ei(I1,{key:f.slug,product:f,porcelain:""},null,8,["product"]))),128))],544)])])}}}),ud=Jt(cd,[["__scopeId","data-v-5ed1f651"]]),hd=["width","height"],dd=["d"],fd=Dt({__name:"DrawnArc",props:{rise:{default:.22}},setup(i){const e=i,t=Ve(),n=Ve(0);let r;return Vn(()=>{t.value&&(r=new ResizeObserver(([s])=>{n.value=s.contentRect.width}),r.observe(t.value))}),ii(()=>r==null?void 0:r.disconnect()),(s,a)=>(re(),le("span",{ref_key:"wrapping",ref:t,class:"drawn-arc","aria-hidden":"true"},[(re(),le("svg",{width:n.value,height:n.value*e.rise+2,preserveAspectRatio:"none"},[$("path",{d:`M .75 ${n.value*e.rise+1} Q ${n.value/2} ${1-n.value*e.rise} ${Math.max(.75,n.value-.75)} ${n.value*e.rise+1}`,pathLength:"1"},null,8,dd)],8,hd))],512))}}),S2=Jt(fd,[["__scopeId","data-v-3dab6ea6"]]),w1={"cat-skincare":{src:null,alt:{en:"Serum texture, soft blue light",zh:"柔和蓝光下的精华质地"}},"cat-makeup":{src:null,alt:{en:"Makeup swatch",zh:"彩妆试色"}},"cat-sun":{src:null,alt:{en:"Sunlight",zh:"日光"}},"cat-body":{src:null,alt:{en:"Body care",zh:"身体护理"}},"how-warehouse":{src:null,alt:{en:"Seoul warehouse shelves",zh:"首尔仓库中整齐排列的货架和纸箱"}},"how-packing":{src:null,alt:{en:"Hands packing cartons",zh:"双手将产品装箱并封箱"}},"how-cargo":{src:null,alt:{en:"Cargo at dusk",zh:"黄昏时分的货运"}}},pd=["id"],md=["src","alt"],gd={key:2,class:"photo-label"},_d=Dt({__name:"PhotoSlot",props:{id:{},ratio:{},height:{},tone:{default:"light"}},setup(i){const e=i,t=L1(),{t:n,locale:r}=Tn(),s=Bn(()=>({src:w1[e.id].src,alt:Sn(w1[e.id].alt,r.value)})),a=Bn(()=>t.query.slots==="1"||new URLSearchParams(location.search).get("slots")==="1");return(o,l)=>(re(),le("div",{id:i.id,class:vn(["photo-slot porcelain-grain",i.tone]),style:nn({aspectRatio:i.ratio,height:typeof i.height=="number"?`${i.height}px`:i.height})},[s.value.src?(re(),le("img",{key:0,class:"photo",src:s.value.src,alt:s.value.alt},null,8,md)):yo(o.$slots,"placeholder",{},void 0,!0,1),yo(o.$slots,"default",{},void 0),a.value?(re(),le("span",gd,ye(ve(n)("home.photo"))+" · "+ye(s.value.alt),1)):kn("",!0)],14,pd))}}),vd=Jt(_d,[["__scopeId","data-v-cff37557"]]),xd=["viewBox"],Md=["cx","cy","r"],yd={key:0,class:"ink-dot"},Sd=["cx","cy"],Ed=["cx","cy"],bd=Dt({__name:"OrderIllustration",props:{id:{}},setup(i){const e=i,t=Ve(),n=Ve(480),r=Ve(252);let s;Vn(()=>{s=new ResizeObserver(([o])=>{const l=matchMedia("(max-width:767px)").matches?.75:1;n.value=Math.round(o.contentRect.width/l),r.value=Math.round(o.contentRect.height/l)}),s.observe(t.value)}),ii(()=>s==null?void 0:s.disconnect());const a=Bn(()=>{const o=n.value,l=r.value,c={x:Math.round(o*.13),y:Math.round(l*.68)-20},u=Math.round(l*.42),h=v=>({x:Math.round(c.x+(o+4-c.x)*v),y:Math.round(c.y-u*v*(1.6-.6*v))}),p=[];function f(v,m,d="bright",b=1.4){p.push({x:Math.round(v),y:Math.round(m),tone:d,r:b})}function g(v,m,d,b,x="bright"){const E=Math.max(1,Math.round(Math.hypot(d-v,b-m)/4));for(let P=0;P<=E;P++)f(v+(d-v)*P/E,m+(b-m)*P/E,x,1.1)}if(e.id==="how-warehouse"){let v=63;const m=()=>(v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296),d=Math.round(o*.62/8)*8,b=Math.round((o-d)/2),x=Math.round(l*.92),E=72;for(let P=0;P<3;P++){const w=x-P*E,T=d>=256?4:3,L=d/T;for(let J=0;J<T;J++){const _=Math.max(5,Math.min(12,Math.floor((L-12)/8),5+Math.floor(m()*8))),y=4+Math.floor(m()*5),z=b+Math.round((L*(J+.5)-(_-1)*4)/4)*4,I=J===(P+1)%T,G=w-8;for(let B=0;B<_;B++)for(let F=0;F<y;F++)f(z+B*8,G-F*8,I?"bright":"dim");I&&P===1&&f(z+(_-1)*8,w-y*8,"accent",1.8)}g(b,w,b+d,w)}for(const P of[b,b+d])g(P,x-3*E,P,x+8)}else if(e.id==="how-packing"){const v=Math.round(o/2),m=Math.round(o*.22),d=Math.round(l*.43),b=d+120;for(const x of[-1,1]){const E=v+x*m;g(E,d,E,b),g(E,d,E+x*44,d-21)}g(v-m,d,v+m,d),g(v-m,b,v+m,b);for(let x=v-m+8;x<v+m;x+=8)for(let E=d+8;E<b;E+=8)f(x,E,"dim");g(v-m,d+60,v+m,d+60),f(v,d+60,"accent",1.8);for(let x=0;x<3;x++){const E=v+(x-1)*Math.max(48,Math.round(m*.58)),P=[78,30,60][x];for(let w=6;w<=P;w+=6){const T=x===0?w>=72?12:w>=54?6:w>=48?12:18:x===1?w>=24?24:18:8+10*w/P;for(let L=-Math.floor(T/6)*6;L<=T;L+=6)f(E+L,d-w)}x===2&&g(E-20,d-P-4,E+20,d-P-4)}}else{g(0,c.y+20,o,c.y+20,"dim");let v=c;for(let m=1;m<=o*2;m++){const d=h(m/(o*2));Math.hypot(d.x-v.x,d.y-v.y)>=4&&(f(d.x,d.y,"bright",1.1),v=d)}}return{dots:p,origin:c,park:h(.7),path:`M${c.x} ${c.y} Q${Math.round((c.x+o+4)/2)} ${Math.round(c.y-.8*u)} ${o+4} ${c.y-u}`}});return(o,l)=>(re(),le("svg",{ref_key:"svg",ref:t,class:"order-art",viewBox:`0 0 ${n.value} ${r.value}`,"aria-hidden":"true"},[(re(!0),le(rt,null,ft(a.value.dots,(c,u)=>(re(),le("circle",{key:u,cx:c.x,cy:c.y,r:c.r,class:vn(["ink-dot",c.tone]),style:nn({"--delay":`${Math.round(660*(.75*c.x/n.value+.25*(1-c.y/r.value)))}ms`})},null,14,Md))),128)),i.id==="how-cargo"?(re(),le("g",yd,[$("circle",{cx:a.value.origin.x,cy:a.value.origin.y,r:"5",fill:"none",stroke:"var(--blue-300)","stroke-width":"1"},null,8,Sd),$("circle",{cx:a.value.origin.x,cy:a.value.origin.y,r:"1.5",class:"bright"},null,8,Ed),$("g",{class:"shipment",style:nn({"--route":`path('${a.value.path}')`,"--park":`translate(${a.value.park.x}px,${a.value.park.y}px)`})},[...l[0]||(l[0]=[$("circle",{r:"1.8",class:"accent"},null,-1)])],4)])):kn("",!0)],8,xd))}}),Ad=Jt(bd,[["__scopeId","data-v-988fdfa4"]]),Td={id:"section-how",class:"editorial-section how-section"},wd={class:"container"},Rd={class:"how-steps entry-composed entry-cards"},Cd={class:"step-head"},Pd={class:"strip-heading"},Ld={class:"photo-strip entry-composed"},Dd={class:"scene-caption"},Id=Dt({__name:"HowSection",setup(i){const{t:e,locale:t}=Tn();return(n,r)=>{const s=Hn("RouterLink"),a=fs("reveal");return re(),le("section",Td,[$("div",wd,[it(Qa,{index:"03",message:"home.how",dark:""}),En((re(),le("ol",Rd,[(re(!0),le(rt,null,ft(ve(So),(o,l)=>(re(),le("li",{key:l,style:nn({"--start":`${l*60}ms`})},[$("div",Cd,[$("span",null,"0"+ye(l+1),1),l<ve(So).length-1?(re(),ei(S2,{key:0,style:nn({"--arc-delay":l*200+"ms"})},null,8,["style"])):kn("",!0)]),$("h3",null,ye(ve(Sn)(o.title,ve(t))),1),$("p",null,ye(ve(Sn)(o.description,ve(t))),1)],4))),128))])),[[a]]),it(s,{class:"primary how-apply",to:"/?s=apply"},{default:wt(()=>[St(ye(ve(e)("home.applyAccount")),1)]),_:1}),$("h3",Pd,ye(ve(Sn)(ve(H2),ve(t))),1)]),En((re(),le("div",Ld,[(re(!0),le(rt,null,ft(ve(G2),(o,l)=>(re(),ei(vd,{key:o.id,id:o.id,tone:"dark",height:"100%",style:nn({"--cell-delay":`${l*60}ms`})},{placeholder:wt(()=>[it(Ad,{id:o.id},null,8,["id"])]),default:wt(()=>[$("div",Dd,[$("span",null,"0"+ye(l+1),1),$("h4",null,ye(ve(Sn)(o.title,ve(t))),1),$("p",null,ye(ve(Sn)(o.description,ve(t))),1)])]),_:2},1032,["id","style"]))),128))])),[[a]])])}}}),Ud=Jt(Id,[["__scopeId","data-v-8a817d7d"]]),Nd={class:"pillar"},Fd={class:"eyebrow small-label",lang:"en"},Od={class:"description"},Bd={class:"markets small-label"},zd=Dt({__name:"AboutPillar",props:{pillar:{}},setup(i){const{locale:e}=Tn();return(t,n)=>(re(),le("article",Nd,[$("p",Fd,ye(i.pillar.label),1),$("h3",null,ye(ve(Sn)(i.pillar.title,ve(e))),1),$("p",Od,ye(ve(Sn)(i.pillar.description,ve(e))),1),$("p",Bd,ye(ve(Sn)(i.pillar.tags,ve(e))),1)]))}}),kd=Jt(zd,[["__scopeId","data-v-43dd14d9"]]),Hd={id:"section-hubs",class:"editorial-section"},Gd={class:"container"},Vd={class:"hub-columns entry-composed entry-cards"},Wd=Dt({__name:"HubsSection",setup(i){return(e,t)=>{const n=fs("reveal");return re(),le("section",Hd,[$("div",Gd,[it(Qa,{index:"04",message:"home.hubs"}),En((re(),le("div",Vd,[(re(!0),le(rt,null,ft(ve(V2),(r,s)=>(re(),ei(kd,{key:r.label,pillar:r,style:nn({"--start":`${s*60}ms`})},null,8,["pillar","style"]))),128))])),[[n]])])])}}}),Xd=Jt(Wd,[["__scopeId","data-v-5e4693c0"]]),$d=1e3,qd=77,Yd=[{id:"curl",delay:.18,points:[[0,80],[2,100],[8,115],[20,128],[32,130],[38,120],[36,108],[27,98],[26,88],[36,81],[48,83],[55,94],[64,96],[75,92],[82,99],[91,96],[103,86],[122,79],[130,77]]},{id:"midDrip",delay:.05,points:[[178,77],[183,80],[187,92],[187,122],[183,152],[183,184],[189,201],[200,205],[211,194],[216,177],[212,165],[201,152],[197,134],[199,106],[204,88],[210,80],[216,77]]},{id:"wave",delay:.25,points:[[440,77],[450,85],[462,96],[473,98],[487,92],[500,86],[511,89],[516,100],[517,110],[524,116],[533,112],[534,103],[540,92],[554,80],[558,77]]},{id:"longDrip",delay:0,xShift:-58,gloss:!0,points:[[645,77],[662,82],[669,100],[670,135],[668,175],[663,212],[651,238],[641,260],[640,284],[652,298],[671,303],[687,301],[699,290],[706,274],[700,254],[690,232],[684,200],[683,160],[685,122],[690,101],[700,91],[713,86],[730,80],[745,77]]},{id:"edgeSag",delay:.3,points:[[940,77],[946,82],[953,96],[962,106],[974,108],[986,112],[996,118],[1002,121]]}],E2={viewWidth:$d,baseline:qd,features:Yd},{baseline:ns,viewWidth:Kd}=E2,b2=672,Zd={curl:[18,6,40,21,22],midDrip:[11,3.6,70,75,199],wave:[18,6,40,23,525],longDrip:[6.5,2.3,95,135,b2],edgeSag:[20,7,30,44,975]},Jd=E2.features.map(i=>{const[e,t,n,r,s]=Zd[i.id];return{...i,k:e,c:t,g:n,stem:r,center:s,D:Math.max(...i.points.map(a=>a[1]))-ns}});function oa(i){return Jd.slice(0,i?2:5).map(e=>({f:e,L:0,v:0,tail:0,settled:!0}))}const vr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function R1(i,e,t){const n=vr((t-i)/(e-i));return n*n*(3-2*n)}function jd(i,e,t){let n=!1,r=!1;for(const s of i){const{D:a,delay:o,k:l,c,g:u}=s.f,h=a*vr((e-o)/(1-o))**1.1;if(!s.settled||s.L!==h){const p=h-s.L;s.v=vr(s.v+(l*p-c*s.v+(p>.5?u:0))*t,-80,1.1*a),s.L=Math.max(0,s.L+s.v*t),s.settled=Math.abs(s.v)<.5&&Math.abs(h-s.L)<.5,s.settled?(s.L=h,s.v=0,s.tail=h===a?1:0):(s.tail=0,n=!0)}else s.tail=Math.max(0,s.tail-t/.45);s.tail>0&&(r=!0)}return{moving:n,breathing:r}}const C1=i=>+i.toFixed(3),is=i=>`${C1(i[0])} ${C1(i[1])}`;function Qd(i){let e="";for(let t=0;t<i.length-1;t++){const n=i[t],r=i[t+1],s=i[t-1]??n,a=i[t+2]??r;e+=`C${is([n[0]+(r[0]-s[0])/6,n[1]+(r[1]-s[1])/6])} ${is([r[0]-(a[0]-n[0])/6,r[1]-(a[1]-n[1])/6])} ${is(r)}`}return e}function la(i,e,t,n=!1){let r=`M0 -${ns}L0 0`;for(const{f:s,L:a,v:o,tail:l,settled:c}of i){const u=s.id==="longDrip"?e:0,h=s.center+u,p=vr(o*.004,-.2,.3),f=a/s.D,g=.45+.55*R1(.25,1,f)+.025*Math.sin(1.5*t+h)*R1(.9,1,f)*(Math.abs(o)<3?c?l:1:0),v=s.D-s.stem,m=v?Math.min(g*(1+p),a/v):0,d=Math.max(0,a-v*m),b=1-.32*vr(o/70),x=s.points.map(([E,P])=>{const w=E+u,T=P-ns;if(n||c&&!l&&a===s.D||T<=0)return[w,T];if(T<=s.stem){const L=T/s.stem;return[Math.abs(w-h)<=40?h+(w-h)*(1-(1-b)*L):w,L*d]}return[h+(w-h)*g/Math.sqrt(1+p),d+(T-s.stem)*m]});r+=`L${is(x[0])}${Qd(x)}`}return`${r}L${Kd} 0V-${ns}Z`}const ef={class:"cream",viewBox:"0 0 1000 320","aria-hidden":"true",focusable:"false"},tf=["id"],nf=["href","transform"],rf=["id"],sf=["href","transform"],af=["href"],of={class:"apply-copy"},lf=["aria-hidden"],cf={class:"apply-index section-index small-label"},uf={class:"apply-keyword"},hf=["aria-hidden"],df={class:"apply-links container"},ff=Dt({__name:"ApplySection",setup(i){const{locale:e}=Tn(),t=Ve(),n=Ve(),r=Ve(),s=Ve(),a=Ve(""),o=Ve(""),l=O2(),c=`${l}-cream`,u=C=>`url(#${l}-${C})`,h=["base","ink"],p=Bn(()=>e.value.startsWith("zh"));let f=0,g=0,v=0,m=0,d=0,b=0,x=!1,E=0,P=0,w=0,T=!1,L=!1,J=oa(!1),_=!1,y;function z(C){var Q;E=0;const k=Math.min((C-(w||C))/1e3,1/30);w=C;const q=x?void 0:jd(J,b,k);(Q=s.value)==null||Q.setAttribute("d",la(J,d,C/1e3,x)),q!=null&&q.moving?G():q!=null&&q.breathing?P=window.setTimeout(()=>{P=0,G()},1e3/30):w=0}function I(){cancelAnimationFrame(E),clearTimeout(P),E=P=w=0}function G(){clearTimeout(P),P=0,E||(E=requestAnimationFrame(z))}function B(C=!1){var Q;if(!f||x)return;const k=scrollY;if(k+g<=v||k>=m){(T||C)&&(I(),T=!1,b=0,J=oa(L),(Q=s.value)==null||Q.setAttribute("d",la(J,d,0)));return}T=!0;const q=Math.min(1,(k+g-v)/(.75*g));(q>b||C)&&(b=Math.max(b,q),G())}function F(){B()}function Z(){var he,ue;if(!_||!t.value||!n.value||!r.value)return;const C=t.value.getBoundingClientRect();if(f=C.width,!f)return;g=innerHeight,v=C.top+scrollY,m=v+C.height;const k=f/1e3,q=De=>`matrix(${k} 0 0 ${k} 0 ${C.top-De.getBoundingClientRect().top})`;a.value=q(n.value),o.value=q(r.value);const Q=n.value.querySelectorAll(".base .apply-line"),j=Q[Q.length-1],oe=document.createTreeWalker(j,NodeFilter.SHOW_TEXT);let W,Y;for(;Y=oe.nextNode();)(he=Y.textContent)!=null&&he.trim()&&(W=Y);if(W){const De=document.createRange();De.setStart(W,W.length-1),De.setEnd(W,W.length);const Pe=De.getBoundingClientRect(),Ne=Pe.left+Pe.width*(p.value?.2:.62),Xe=Math.max(0,Math.min(1,(f-1280)/160));d=(Ne-C.left)/k-b2-(p.value?26:29)-Xe}(L!==f<768||x!==bn())&&(I(),L=f<768,x=bn(),J=oa(L),b=0),x?(ue=s.value)==null||ue.setAttribute("d",la(J,d,0,!0)):B(!0)}return ki(e,()=>Yr(Z)),Vn(()=>{_=!0,y=new ResizeObserver(Z);for(const C of[document.body,t.value,n.value,r.value])y.observe(C);window.addEventListener("resize",Z),window.addEventListener("scroll",F,{passive:!0}),ti.addEventListener("change",Z),document.fonts.addEventListener("loadingdone",Z),document.fonts.ready.then(Z),Z()}),ii(()=>{_=!1,y==null||y.disconnect(),window.removeEventListener("resize",Z),window.removeEventListener("scroll",F),ti.removeEventListener("change",Z),document.fonts.removeEventListener("loadingdone",Z),I()}),(C,k)=>{const q=Hn("i18n-t"),Q=Hn("RouterLink"),j=fs("reveal");return re(),le("section",{ref_key:"section",ref:t,id:"section-apply",class:vn(["apply-section porcelain-grain",{"zh-copy":p.value}])},[(re(),le("svg",ef,[$("defs",null,[$("path",{id:c,ref_key:"contour",ref:s},null,512),$("clipPath",{id:`${ve(l)}-heading`},[$("use",{href:`#${c}`,transform:a.value},null,8,nf)],8,tf),$("clipPath",{id:`${ve(l)}-intro`},[$("use",{href:`#${c}`,transform:o.value},null,8,sf)],8,rf)]),$("use",{href:`#${c}`,fill:"var(--porcelain)"},null,8,af)])),$("div",of,[En((re(),le("div",{ref_key:"heading",ref:n,class:"apply-row apply-heading entry-composed"},[(re(),le(rt,null,ft(h,oe=>$("div",{key:oe,class:vn(oe),"aria-hidden":oe==="ink"||void 0,style:nn(oe==="ink"?{clipPath:u("heading")}:void 0)},[$("p",cf,[k[0]||(k[0]=$("span",null,"05",-1)),k[1]||(k[1]=$("i",{"aria-hidden":"true"},null,-1)),$("span",null,ye(C.$t("home.apply.label")),1)]),(re(),ei(B2(oe==="base"?"h2":"div"),{class:"apply-title"},{default:wt(()=>[(re(!0),le(rt,null,ft(C.$tm("home.apply.title"),(W,Y)=>(re(),le("span",{key:Y,class:"title-window",style:nn({"--start":`${Number(Y)*100}ms`})},[it(q,{keypath:`home.apply.title[${Y}]`,tag:"span",scope:"global",class:"apply-line title-line"},{keyword:wt(()=>[$("span",uf,[$("em",null,ye(C.$t("home.apply.keyword")),1),it(S2,{rise:.08})])]),_:1},8,["keypath"])],4))),128))]),_:1}))],14,lf)),64))])),[[j]]),En((re(),le("div",{ref_key:"intro",ref:r,class:"apply-row intro-row entry-composed"},[(re(),le(rt,null,ft(h,oe=>$("div",{key:oe,class:vn(oe),"aria-hidden":oe==="ink"||void 0,style:nn(oe==="ink"?{clipPath:u("intro")}:void 0)},[it(q,{keypath:"home.apply.intro",tag:"p",scope:"global",class:"apply-intro section-intro"},{break:wt(()=>[...k[2]||(k[2]=[$("br",{class:"wide-break"},null,-1)])]),_:1})],14,hf)),64))])),[[j]])]),En((re(),le("div",df,[it(Q,{class:"primary wholesale",to:"/?s=apply"},{default:wt(()=>[St(ye(C.$t("home.applyAccount"))+" ",1),k[3]||(k[3]=$("span",{"aria-hidden":"true"},"→",-1))]),_:1}),it(Q,{class:"text-link",to:"/?s=apply"},{default:wt(()=>[St(ye(C.$t("home.apply.signIn"))+" ",1),k[4]||(k[4]=$("span",{"aria-hidden":"true"},"→",-1))]),_:1})])),[[j,{delay:70}]])],2)}}}),pf=Jt(ff,[["__scopeId","data-v-62e953fb"]]),mf={class:"hero-sourcing"},Mf=Dt({__name:"HomePage",setup(i){return(e,t)=>(re(),le(rt,null,[$("div",mf,[it(o3),it(z3)]),it(ud),it(h3),it(id),it(Ud),it(Xd),it(pf)],64))}});export{Mf as default};
