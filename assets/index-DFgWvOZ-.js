const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-4rS7c_7T.js","./index-BC95SX4m.js","./esm-IjKWPoKM.js","./esm-COXnw2-O.js","./esm-DMspp8K2.js","./esm-BYsERR2a.js","./esm-XF2QB6LH.js","./esm-HxZyMdQH.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mu="170",f_=0,Wd=1,p_=2,Km=1,m_=2,Li=3,us=0,_n=1,Hn=2,cs=0,wr=1,ki=2,Xd=3,qd=4,g_=5,As=100,__=101,v_=102,y_=103,x_=104,S_=200,M_=201,E_=202,b_=203,sh=204,rh=205,w_=206,T_=207,A_=208,C_=209,P_=210,R_=211,L_=212,I_=213,D_=214,oh=0,ah=1,lh=2,Lr=3,ch=4,hh=5,uh=6,dh=7,Zm=0,U_=1,F_=2,Oi=0,N_=1,B_=2,k_=3,O_=4,z_=5,G_=6,V_=7,Jm=300,Ir=301,Dr=302,fh=303,ph=304,fl=306,mh=1e3,Di=1001,gh=1002,An=1003,H_=1004,ra=1005,gn=1006,Hl=1007,Ui=1008,pi=1009,Qm=1010,t0=1011,ko=1012,Eu=1013,Vs=1014,ui=1015,Kr=1016,bu=1017,wu=1018,Ur=1020,e0=35902,n0=1021,i0=1022,Wn=1023,s0=1024,r0=1025,Tr=1026,Fr=1027,o0=1028,Tu=1029,a0=1030,Au=1031,Cu=1033,Ga=33776,Va=33777,Ha=33778,Wa=33779,_h=35840,vh=35841,yh=35842,xh=35843,Sh=36196,Mh=37492,Eh=37496,bh=37808,wh=37809,Th=37810,Ah=37811,Ch=37812,Ph=37813,Rh=37814,Lh=37815,Ih=37816,Dh=37817,Uh=37818,Fh=37819,Nh=37820,Bh=37821,Xa=36492,kh=36494,Oh=36495,l0=36283,zh=36284,Gh=36285,Vh=36286,W_=3200,X_=3201,q_=0,Y_=1,as="",hn="srgb",Zr="srgb-linear",pl="linear",se="srgb",Qs=7680,Yd=519,j_=512,$_=513,K_=514,c0=515,Z_=516,J_=517,Q_=518,t2=519,jd=35044,e2=35048,Fi="300 es",Ni=2e3,Za=2001;class Jr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $d=1234567;const Ro=Math.PI/180,Oo=180/Math.PI;function Qr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[e&255]+Ke[e>>8&255]+Ke[e>>16&255]+Ke[e>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function Pu(e,t){return(e%t+t)%t}function n2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function i2(e,t,n){return e!==t?(n-e)/(t-e):0}function Lo(e,t,n){return(1-n)*e+n*t}function s2(e,t,n,i){return Lo(e,t,1-Math.exp(-n*i))}function r2(e,t=1){return t-Math.abs(Pu(e,t*2)-t)}function o2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function a2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function l2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function c2(e,t){return e+Math.random()*(t-e)}function h2(e){return e*(.5-Math.random())}function u2(e){e!==void 0&&($d=e);let t=$d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d2(e){return e*Ro}function f2(e){return e*Oo}function p2(e){return(e&e-1)===0&&e!==0}function m2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function g2(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function _2(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*m,l*f,a*c);break;case"YXY":e.set(l*f,a*h,l*m,a*c);break;case"ZYZ":e.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function rn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Us={DEG2RAD:Ro,RAD2DEG:Oo,generateUUID:Qr,clamp:un,euclideanModulo:Pu,mapLinear:n2,inverseLerp:i2,lerp:Lo,damp:s2,pingpong:r2,smoothstep:o2,smootherstep:a2,randInt:l2,randFloat:c2,randFloatSpread:h2,seededRandom:u2,degToRad:d2,radToDeg:f2,isPowerOfTwo:p2,ceilPowerOfTwo:m2,floorPowerOfTwo:g2,setQuaternionFromProperEuler:_2,normalize:rn,denormalize:vr};class Gt{constructor(t=0,n=0){Gt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,n,i,s,r,o,a,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],w=s[1],y=s[4],v=s[7],P=s[2],M=s[5],E=s[8];return r[0]=o*_+a*w+l*P,r[3]=o*g+a*y+l*M,r[6]=o*p+a*v+l*E,r[1]=c*_+h*w+u*P,r[4]=c*g+h*y+u*M,r[7]=c*p+h*v+u*E,r[2]=d*_+f*w+m*P,r[5]=d*g+f*y+m*M,r[8]=d*p+f*v+m*E,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=n*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*n-s*l)*_,t[5]=(s*r-a*n)*_,t[6]=f*_,t[7]=(i*l-c*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Wl.makeScale(t,n)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,n){return this.premultiply(Wl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wl=new Bt;function h0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ja(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function v2(){const e=Ja("canvas");return e.style.display="block",e}const Kd={};function wo(e){e in Kd||(Kd[e]=!0,console.warn(e))}function y2(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function x2(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function S2(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===se&&(e.r=zi(e.r),e.g=zi(e.g),e.b=zi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===se&&(e.r=Ar(e.r),e.g=Ar(e.g),e.b=Ar(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===as?pl:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function zi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ar(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Zd=[.64,.33,.3,.6,.15,.06],Jd=[.2126,.7152,.0722],Qd=[.3127,.329],tf=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Zr]:{primaries:Zd,whitePoint:Qd,transfer:pl,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:Jd,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:Zd,whitePoint:Qd,transfer:se,toXYZ:tf,fromXYZ:ef,luminanceCoefficients:Jd,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});let tr;class M2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=Ja("canvas")),tr.width=t.width,tr.height=t.height;const i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=tr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ja("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(zi(n[i]/255)*255):n[i]=zi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let E2=0;class u0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xl(s[o].image)):r.push(Xl(s[o]))}else r=Xl(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function Xl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?M2.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let b2=0;class Ye extends Jr{constructor(t=Ye.DEFAULT_IMAGE,n=Ye.DEFAULT_MAPPING,i=Di,s=Di,r=gn,o=Ui,a=Wn,l=pi,c=Ye.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=Qr(),this.name="",this.source=new u0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mh:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case gh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mh:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case gh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Jm;Ye.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,n=0,i=0,s=1){Pe.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,v=(f+1)/2,P=(p+1)/2,M=(h+d)/4,E=(u+_)/4,A=(m+g)/4;return y>v&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=E/i):v>P?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=A/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=E/r,s=A/r),this.set(i,s,r,n),this}let w=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class w2 extends Jr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ye(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new u0(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends w2{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class d0 extends Ye{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class T2 extends Ye{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=m,t[n+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),M=Math.atan2(P,p*w);g=Math.sin(g*M)/P,a=Math.sin(a*M)/P}const v=a*w;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[n]=a*m+h*u+l*f-c*d,t[n+1]=l*m+h*d+c*u-a*f,t[n+2]=c*m+h*f+a*d-l*u,t[n+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,n=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(nf.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ql=new U,nf=new Xo;class qo{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Kn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Kn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Kn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),aa.subVectors(this.max,go),er.subVectors(t.a,go),nr.subVectors(t.b,go),ir.subVectors(t.c,go),$i.subVectors(nr,er),Ki.subVectors(ir,nr),vs.subVectors(er,ir);let n=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-vs.z,vs.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,vs.z,0,-vs.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-vs.y,vs.x,0];return!Yl(n,er,nr,ir,aa)||(n=[1,0,0,0,1,0,0,0,1],!Yl(n,er,nr,ir,aa))?!1:(la.crossVectors($i,Ki),n=[la.x,la.y,la.z],Yl(n,er,nr,ir,aa))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ei=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,oa=new qo,er=new U,nr=new U,ir=new U,$i=new U,Ki=new U,vs=new U,go=new U,aa=new U,la=new U,ys=new U;function Yl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ys.fromArray(e,r);const a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=n.dot(ys),h=i.dot(ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const A2=new qo,_o=new U,jl=new U;class ml{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):A2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const n=_o.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(_o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(jl)),this.expandByPoint(_o.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new U,$l=new U,ca=new U,Zi=new U,Kl=new U,ha=new U,Zl=new U;class gl{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=bi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,n),bi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){$l.copy(t).add(n).multiplyScalar(.5),ca.copy(n).sub(t).normalize(),Zi.copy(this.origin).sub($l);const r=t.distanceTo(n)*.5,o=-this.direction.dot(ca),a=Zi.dot(this.direction),l=-Zi.dot(ca),c=Zi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($l).addScaledVector(ca,d),f}intersectSphere(t,n){bi.subVectors(t.center,this.origin);const i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,n,i,s,r){Kl.subVectors(n,t),ha.subVectors(i,t),Zl.crossVectors(Kl,ha);let o=this.direction.dot(Zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);const l=a*this.direction.dot(ha.crossVectors(Zi,ha));if(l<0)return null;const c=a*this.direction.dot(Kl.cross(Zi));if(c<0||l+c>o)return null;const h=-a*Zi.dot(Zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+m*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=m+f*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d+_*a,n[4]=m*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-m,n[6]=_+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d-_*a,n[4]=-o*u,n[8]=m+f*a,n[1]=f+m*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=l*h,n[4]=m*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;n[0]=l*h,n[4]=_-d*u,n[8]=m*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+m,n[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=o*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C2,t,P2)}lookAt(t,n,i){const s=this.elements;return xn.subVectors(t,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ji.crossVectors(i,xn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ji.crossVectors(i,xn)),Ji.normalize(),ua.crossVectors(xn,Ji),s[0]=Ji.x,s[4]=ua.x,s[8]=xn.x,s[1]=Ji.y,s[5]=ua.y,s[9]=xn.y,s[2]=Ji.z,s[6]=ua.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],w=i[3],y=i[7],v=i[11],P=i[15],M=s[0],E=s[4],A=s[8],S=s[12],x=s[1],C=s[5],I=s[9],L=s[13],D=s[2],W=s[6],V=s[10],K=s[14],H=s[3],it=s[7],ct=s[11],mt=s[15];return r[0]=o*M+a*x+l*D+c*H,r[4]=o*E+a*C+l*W+c*it,r[8]=o*A+a*I+l*V+c*ct,r[12]=o*S+a*L+l*K+c*mt,r[1]=h*M+u*x+d*D+f*H,r[5]=h*E+u*C+d*W+f*it,r[9]=h*A+u*I+d*V+f*ct,r[13]=h*S+u*L+d*K+f*mt,r[2]=m*M+_*x+g*D+p*H,r[6]=m*E+_*C+g*W+p*it,r[10]=m*A+_*I+g*V+p*ct,r[14]=m*S+_*L+g*K+p*mt,r[3]=w*M+y*x+v*D+P*H,r[7]=w*E+y*C+v*W+P*it,r[11]=w*A+y*I+v*V+P*ct,r[15]=w*S+y*L+v*K+P*mt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+n*l*f-n*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+n*c*u-n*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-n*l*u+n*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],w=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,y=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,P=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,M=n*w+i*y+s*v+r*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/M;return t[0]=w*E,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*E,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,t[4]=y*E,t[5]=(h*g*r-m*d*r+m*s*f-n*g*f-h*s*p+n*d*p)*E,t[6]=(m*l*r-o*g*r-m*s*c+n*g*c+o*s*p-n*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-n*d*c-o*s*f+n*l*f)*E,t[8]=v*E,t[9]=(m*u*r-h*_*r-m*i*f+n*_*f+h*i*p-n*u*p)*E,t[10]=(o*_*r-m*a*r+m*i*c-n*_*c-o*i*p+n*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+n*u*c+o*i*f-n*a*f)*E,t[12]=P*E,t[13]=(h*_*s-m*u*s+m*i*d-n*_*d-h*i*g+n*u*g)*E,t[14]=(m*a*s-o*_*s-m*i*l+n*_*l+o*i*g-n*a*g)*E,t[15]=(o*u*s-h*a*s+h*i*l-n*u*l-o*i*d+n*a*d)*E,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,w=l*c,y=l*h,v=l*u,P=i.x,M=i.y,E=i.z;return s[0]=(1-(_+p))*P,s[1]=(f+v)*P,s[2]=(m-y)*P,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+p))*M,s[6]=(g+w)*M,s[7]=0,s[8]=(m+y)*E,s[9]=(g-w)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=sr.set(s[0],s[1],s[2]).length();const o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,n.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Ni){const l=this.elements,c=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let f,m;if(a===Ni)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Za)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Ni){const l=this.elements,c=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*c,f=(i+s)*h;let m,_;if(a===Ni)m=(o+r)*u,_=-2*u;else if(a===Za)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const sr=new U,Zn=new Me,C2=new U(0,0,0),P2=new U(1,1,1),Ji=new U,ua=new U,xn=new U,sf=new Me,rf=new Xo;class Gi{constructor(t=0,n=0,i=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let R2=0;const of=new U,rr=new Xo,wi=new Me,da=new U,vo=new U,L2=new U,I2=new Xo,af=new U(1,0,0),lf=new U(0,1,0),cf=new U(0,0,1),hf={type:"added"},D2={type:"removed"},or={type:"childadded",child:null},Jl={type:"childremoved",child:null};class dn extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R2++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new U,n=new Gi,i=new Xo,s=new U(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Bt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return rr.setFromAxisAngle(t,n),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,n){return rr.setFromAxisAngle(t,n),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(af,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,n){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(af,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?da.copy(t):da.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(vo,da,this.up):wi.lookAt(da,vo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(wi),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(D2),Jl.child=t,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,L2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,I2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}dn.DEFAULT_UP=new U(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new U,Ti=new U,Ql=new U,Ai=new U,ar=new U,lr=new U,uf=new U,tc=new U,ec=new U,nc=new U,ic=new Pe,sc=new Pe,rc=new Pe;class ti{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Jn.subVectors(t,n),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Jn.subVectors(s,n),Ti.subVectors(i,n),Ql.subVectors(t,n);const o=Jn.dot(Jn),a=Jn.dot(Ti),l=Jn.dot(Ql),c=Ti.dot(Ti),h=Ti.dot(Ql),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,n),sc.fromBufferAttribute(t,i),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,n,i,s){return Jn.subVectors(i,n),Ti.subVectors(t,n),Jn.cross(Ti).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return ti.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;ar.subVectors(s,i),lr.subVectors(r,i),tc.subVectors(t,i);const l=ar.dot(tc),c=lr.dot(tc);if(l<=0&&c<=0)return n.copy(i);ec.subVectors(t,s);const h=ar.dot(ec),u=lr.dot(ec);if(h>=0&&u<=h)return n.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(ar,o);nc.subVectors(t,r);const f=ar.dot(nc),m=lr.dot(nc);if(m>=0&&f<=m)return n.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(lr,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return uf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),n.copy(s).addScaledVector(uf,a);const p=1/(g+_+d);return o=_*p,a=d*p,n.copy(i).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function oc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class $t{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=jt.workingColorSpace){return this.r=t,this.g=n,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=jt.workingColorSpace){if(t=Pu(t,1),n=un(n,0,1),i=un(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,n=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=hn){const i=f0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return jt.fromWorkingColorSpace(Ze.copy(this),t),Math.round(un(Ze.r*255,0,255))*65536+Math.round(un(Ze.g*255,0,255))*256+Math.round(un(Ze.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=jt.workingColorSpace){jt.fromWorkingColorSpace(Ze.copy(this),n);const i=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ze.copy(this),n),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=hn){jt.fromWorkingColorSpace(Ze.copy(this),t);const n=Ze.r,i=Ze.g,s=Ze.b;return t!==hn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+n,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Qi),t.getHSL(fa);const i=Lo(Qi.h,fa.h,n),s=Lo(Qi.s,fa.s,n),r=Lo(Qi.l,fa.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new $t;$t.NAMES=f0;let U2=0;class Yo extends Jr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=Qr(),this.name="",this.blending=wr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sh&&(i.blendSrc=this.blendSrc),this.blendDst!==rh&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Io extends Yo{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Zm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new U,pa=new Gt;class fe{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pa.fromBufferAttribute(this,n),pa.applyMatrix3(t),this.setXY(n,pa.x,pa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix3(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyMatrix4(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.applyNormalMatrix(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Le.fromBufferAttribute(this,n),Le.transformDirection(t),this.setXYZ(n,Le.x,Le.y,Le.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=vr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=vr(n,this.array)),n}setX(t,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=vr(n,this.array)),n}setY(t,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=vr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=vr(n,this.array)),n}setW(t,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=rn(n,this.array),i=rn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=rn(n,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=rn(n,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jd&&(t.usage=this.usage),t}}class p0 extends fe{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class m0 extends fe{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ge extends fe{constructor(t,n,i){super(new Float32Array(t),n,i)}}let F2=0;const Bn=new Me,ac=new dn,cr=new U,Sn=new qo,yo=new qo,He=new U;class Be extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?m0:p0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,n,i){return Bn.makeTranslation(t,n,i),this.applyMatrix4(Bn),this}scale(t,n,i){return Bn.makeScale(t,n,i),this.applyMatrix4(Bn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=n.count;i<s;i++){const r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ml);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(Sn.min,yo.min),Sn.expandByPoint(He),He.addVectors(Sn.max,yo.max),Sn.expandByPoint(He)):(Sn.expandByPoint(yo.min),Sn.expandByPoint(yo.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),He.add(cr)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new U,l[A]=new U;const c=new U,h=new U,u=new U,d=new Gt,f=new Gt,m=new Gt,_=new U,g=new U;function p(A,S,x){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(_),a[S].add(_),a[x].add(_),l[A].add(g),l[S].add(g),l[x].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,S=w.length;A<S;++A){const x=w[A],C=x.start,I=x.count;for(let L=C,D=C+I;L<D;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new U,v=new U,P=new U,M=new U;function E(A){P.fromBufferAttribute(s,A),M.copy(P);const S=a[A];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(M,S);const C=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,S=w.length;A<S;++A){const x=w[A],C=x.start,I=x.count;for(let L=C,D=C+I;L<D;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)He.fromBufferAttribute(t,n),He.normalize(),t.setXYZ(n,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Be,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const df=new Me,xs=new gl,ma=new ml,ff=new U,ga=new U,_a=new U,va=new U,lc=new U,ya=new U,pf=new U,xa=new U;class qe extends dn{constructor(t=new Be,n=new Io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(lc.fromBufferAttribute(u,t),o?ya.addScaledVector(lc,h):ya.addScaledVector(lc.sub(n),h))}n.add(ya)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(ma.containsPoint(xs.origin)===!1&&(xs.intersectSphere(ma,ff)===null||xs.origin.distanceToSquared(ff)>(t.far-t.near)**2))&&(df.copy(r).invert(),xs.copy(t.ray).applyMatrix4(df),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,xs)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,P=y;v<P;v+=3){const M=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);s=Sa(this,p,t,i,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Sa(this,o,t,i,c,h,u,w,y,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,P=y;v<P;v+=3){const M=v,E=v+1,A=v+2;s=Sa(this,p,t,i,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=g,y=g+1,v=g+2;s=Sa(this,o,t,i,c,h,u,w,y,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function N2(e,t,n,i,s,r,o,a){let l;if(t.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===us,a),l===null)return null;xa.copy(a),xa.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(xa);return c<n.near||c>n.far?null:{distance:c,point:xa.clone(),object:e}}function Sa(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,ga),e.getVertexPosition(l,_a),e.getVertexPosition(c,va);const h=N2(e,t,n,i,ga,_a,va,pf);if(h){const u=new U;ti.getBarycoord(pf,ga,_a,va,u),s&&(h.uv=ti.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};ti.getNormal(ga,_a,va,d.normal),h.face=d,h.barycoord=u}return h}class jo extends Be{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,n,t,o,r,0),m("z","y","x",1,-1,i,n,-t,o,r,1),m("x","z","y",1,1,t,i,n,s,o,2),m("x","z","y",1,-1,t,i,-n,s,o,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function m(_,g,p,w,y,v,P,M,E,A,S){const x=v/E,C=P/A,I=v/2,L=P/2,D=M/2,W=E+1,V=A+1;let K=0,H=0;const it=new U;for(let ct=0;ct<V;ct++){const mt=ct*C-L;for(let kt=0;kt<W;kt++){const Qt=kt*x-I;it[_]=Qt*w,it[g]=mt*y,it[p]=D,c.push(it.x,it.y,it.z),it[_]=0,it[g]=0,it[p]=M>0?1:-1,h.push(it.x,it.y,it.z),u.push(kt/E),u.push(1-ct/A),K+=1}}for(let ct=0;ct<A;ct++)for(let mt=0;mt<E;mt++){const kt=d+mt+W*ct,Qt=d+mt+W*(ct+1),q=d+(mt+1)+W*(ct+1),J=d+(mt+1)+W*ct;l.push(kt,Qt,J),l.push(Qt,q,J),H+=6}a.addGroup(f,H,S),f+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Nr(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function on(e){const t={};for(let n=0;n<e.length;n++){const i=Nr(e[n]);for(const s in i)t[s]=i[s]}return t}function B2(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function g0(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const k2={clone:Nr,merge:on};var O2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends Yo{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O2,this.fragmentShader=z2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nr(t.uniforms),this.uniformsGroups=B2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class _0 extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Ni}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new U,mf=new Gt,gf=new Gt;class Tn extends _0{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,n){return this.getViewBounds(t,mf,gf),n.subVectors(gf,mf)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const hr=-90,ur=1;class G2 extends dn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(hr,ur,t,n);s.layers=this.layers,this.add(s);const r=new Tn(hr,ur,t,n);r.layers=this.layers,this.add(r);const o=new Tn(hr,ur,t,n);o.layers=this.layers,this.add(o);const a=new Tn(hr,ur,t,n);a.layers=this.layers,this.add(a);const l=new Tn(hr,ur,t,n);l.layers=this.layers,this.add(l);const c=new Tn(hr,ur,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class v0 extends Ye{constructor(t,n,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:Ir,super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class V2 extends ds{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new v0(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:gn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jo(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:cs});r.uniforms.tEquirect.value=n;const o=new qe(s,r),a=n.minFilter;return n.minFilter===Ui&&(n.minFilter=gn),new G2(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}const cc=new U,H2=new U,W2=new Bt;class rs{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=cc.subVectors(i,n).cross(H2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(cc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||W2.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ss=new ml,Ma=new U;class y0{constructor(t=new rs,n=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ni){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],w=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-f,v-p).normalize(),i[1].setComponents(l+r,d+c,g+f,v+p).normalize(),i[2].setComponents(l+o,d+h,g+m,v+w).normalize(),i[3].setComponents(l-o,d-h,g-m,v-w).normalize(),i[4].setComponents(l-a,d-u,g-_,v-y).normalize(),n===Ni)i[5].setComponents(l+a,d+u,g+_,v+y).normalize();else if(n===Za)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function x0(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function X2(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Hs extends Be{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=n/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const w=p*d-o;for(let y=0;y<c;y++){const v=y*u-r;m.push(v,-w,0),_.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const y=w+c*p,v=w+c*(p+1),P=w+1+c*(p+1),M=w+1+c*p;f.push(y,v,M),f.push(v,P,M)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}var q2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y2=`#ifdef USE_ALPHAHASH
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
#endif`,j2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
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
#endif`,Q2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_v=`vec3 transformedNormal = objectNormal;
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
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,Wv=`struct PhysicalMaterial {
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
}`,Xv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,My=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,by=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ry=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Oy=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,vx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,xx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,bx=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:q2,alphahash_pars_fragment:Y2,alphamap_fragment:j2,alphamap_pars_fragment:$2,alphatest_fragment:K2,alphatest_pars_fragment:Z2,aomap_fragment:J2,aomap_pars_fragment:Q2,batching_pars_vertex:tv,batching_vertex:ev,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:hv,color_fragment:uv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,cube_uv_reflection_fragment:gv,defaultnormal_vertex:_v,displacementmap_pars_vertex:vv,displacementmap_vertex:yv,emissivemap_fragment:xv,emissivemap_pars_fragment:Sv,colorspace_fragment:Mv,colorspace_pars_fragment:Ev,envmap_fragment:bv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:kv,envmap_vertex:Cv,fog_vertex:Pv,fog_pars_vertex:Rv,fog_fragment:Lv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Uv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Bv,lights_toon_fragment:Ov,lights_toon_pars_fragment:zv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Wv,lights_fragment_begin:Xv,lights_fragment_maps:qv,lights_fragment_end:Yv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:Zv,map_fragment:Jv,map_pars_fragment:Qv,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:vy,opaque_fragment:yy,packing:xy,premultiplied_alpha_fragment:Sy,project_vertex:My,dithering_fragment:Ey,dithering_pars_fragment:by,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Cy,shadowmap_vertex:Py,shadowmask_pars_fragment:Ry,skinbase_vertex:Ly,skinning_pars_vertex:Iy,skinning_vertex:Dy,skinnormal_vertex:Uy,specularmap_fragment:Fy,specularmap_pars_fragment:Ny,tonemapping_fragment:By,tonemapping_pars_fragment:ky,transmission_fragment:Oy,transmission_pars_fragment:zy,uv_pars_fragment:Gy,uv_pars_vertex:Vy,uv_vertex:Hy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:Yy,backgroundCube_frag:jy,cube_vert:$y,cube_frag:Ky,depth_vert:Zy,depth_frag:Jy,distanceRGBA_vert:Qy,distanceRGBA_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:_x,meshtoon_frag:vx,points_vert:yx,points_frag:xx,shadow_vert:Sx,shadow_frag:Mx,sprite_vert:Ex,sprite_frag:bx},nt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},hi={basic:{uniforms:on([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:on([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:on([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:on([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:on([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new $t(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:on([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:on([nt.points,nt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:on([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:on([nt.common,nt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:on([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:on([nt.sprite,nt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:on([nt.common,nt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:on([nt.lights,nt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};hi.physical={uniforms:on([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Ea={r:0,b:0,g:0},Ms=new Gi,wx=new Me;function Tx(e,t,n,i,s,r,o){const a=new $t(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?n:t).get(y)),y}function _(w){let y=!1;const v=m(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(w,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===fl)?(h===void 0&&(h=new qe(new jo(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Nr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Ms)),h.material.toneMapped=jt.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new qe(new Hs(2,2),new Re({name:"BackgroundMaterial",uniforms:Nr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(Ea,g0(e)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:g}}function Ax(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(x,C,I,L,D){let W=!1;const V=u(L,I,C);r!==V&&(r=V,c(r.object)),W=f(x,L,I,D),W&&m(x,L,I,D),D!==null&&t.update(D,e.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(x,C,I,L),D!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return e.createVertexArray()}function c(x){return e.bindVertexArray(x)}function h(x){return e.deleteVertexArray(x)}function u(x,C,I){const L=I.wireframe===!0;let D=i[x.id];D===void 0&&(D={},i[x.id]=D);let W=D[C.id];W===void 0&&(W={},D[C.id]=W);let V=W[L];return V===void 0&&(V=d(l()),W[L]=V),V}function d(x){const C=[],I=[],L=[];for(let D=0;D<n;D++)C[D]=0,I[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,C,I,L){const D=r.attributes,W=C.attributes;let V=0;const K=I.getAttributes();for(const H in K)if(K[H].location>=0){const ct=D[H];let mt=W[H];if(mt===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor)),ct===void 0||ct.attribute!==mt||mt&&ct.data!==mt.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function m(x,C,I,L){const D={},W=C.attributes;let V=0;const K=I.getAttributes();for(const H in K)if(K[H].location>=0){let ct=W[H];ct===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const mt={};mt.attribute=ct,ct&&ct.data&&(mt.data=ct.data),D[H]=mt,V++}r.attributes=D,r.attributesNum=V,r.index=L}function _(){const x=r.newAttributes;for(let C=0,I=x.length;C<I;C++)x[C]=0}function g(x){p(x,0)}function p(x,C){const I=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;I[x]=1,L[x]===0&&(e.enableVertexAttribArray(x),L[x]=1),D[x]!==C&&(e.vertexAttribDivisor(x,C),D[x]=C)}function w(){const x=r.newAttributes,C=r.enabledAttributes;for(let I=0,L=C.length;I<L;I++)C[I]!==x[I]&&(e.disableVertexAttribArray(I),C[I]=0)}function y(x,C,I,L,D,W,V){V===!0?e.vertexAttribIPointer(x,C,I,D,W):e.vertexAttribPointer(x,C,I,L,D,W)}function v(x,C,I,L){_();const D=L.attributes,W=I.getAttributes(),V=C.defaultAttributeValues;for(const K in W){const H=W[K];if(H.location>=0){let it=D[K];if(it===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(it=x.instanceColor)),it!==void 0){const ct=it.normalized,mt=it.itemSize,kt=t.get(it);if(kt===void 0)continue;const Qt=kt.buffer,q=kt.type,J=kt.bytesPerElement,pt=q===e.INT||q===e.UNSIGNED_INT||it.gpuType===Eu;if(it.isInterleavedBufferAttribute){const et=it.data,St=et.stride,Pt=it.offset;if(et.isInstancedInterleavedBuffer){for(let Ut=0;Ut<H.locationSize;Ut++)p(H.location+Ut,et.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ut=0;Ut<H.locationSize;Ut++)g(H.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,Qt);for(let Ut=0;Ut<H.locationSize;Ut++)y(H.location+Ut,mt/H.locationSize,q,ct,St*J,(Pt+mt/H.locationSize*Ut)*J,pt)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)p(H.location+et,it.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<H.locationSize;et++)g(H.location+et);e.bindBuffer(e.ARRAY_BUFFER,Qt);for(let et=0;et<H.locationSize;et++)y(H.location+et,mt/H.locationSize,q,ct,mt*J,mt/H.locationSize*et*J,pt)}}else if(V!==void 0){const ct=V[K];if(ct!==void 0)switch(ct.length){case 2:e.vertexAttrib2fv(H.location,ct);break;case 3:e.vertexAttrib3fv(H.location,ct);break;case 4:e.vertexAttrib4fv(H.location,ct);break;default:e.vertexAttrib1fv(H.location,ct)}}}}w()}function P(){A();for(const x in i){const C=i[x];for(const I in C){const L=C[I];for(const D in L)h(L[D].object),delete L[D];delete C[I]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const I in C){const L=C[I];for(const D in L)h(L[D].object),delete L[D];delete C[I]}delete i[x.id]}function E(x){for(const C in i){const I=i[C];if(I[x.id]===void 0)continue;const L=I[x.id];for(const D in L)h(L[D].object),delete L[D];delete I[x.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function Cx(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Px(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Wn&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==pi&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ui&&!A)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,M=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:P,maxSamples:M}}function Rx(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new rs,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=e.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const w=r?0:i,y=w*4;let v=p.clippingState||null;l.value=v,v=h(m,d,y,f);for(let P=0;P!==y;++P)v[P]=n[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Lx(e){let t=new WeakMap;function n(o,a){return a===fh?o.mapping=Ir:a===ph&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===fh||a===ph)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new V2(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class S0 extends _0{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Mr=4,_f=[.125,.215,.35,.446,.526,.582],Cs=20,hc=new S0,vf=new $t;let uc=null,dc=0,fc=0,pc=!1;const ws=(1+Math.sqrt(5))/2,dr=1/ws,yf=[new U(-ws,dr,0),new U(ws,dr,0),new U(-dr,0,ws),new U(dr,0,ws),new U(0,ws,-dr),new U(0,ws,dr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class xf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ir||t.mapping===Dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Kr,format:Wn,colorSpace:Zr,depthBuffer:!1},s=Sf(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(r)),this._blurMaterial=Dx(r,t,n)}return s}_compileMaterial(t){const n=new qe(this._lodPlanes[0],t);this._renderer.compile(n,hc)}_sceneToCubeUV(t,n,i,s){const a=new Tn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vf),h.toneMapping=Oi,h.autoClear=!1;const f=new Io({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new qe(new jo,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(vf),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;ba(s,w*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Ir||t.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ba(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,hc)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yf[(s-r-1)%yf.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);const p=[];let w=0;for(let E=0;E<Cs;++E){const A=E/_,S=Math.exp(-A*A/2);p.push(S),E===0?w+=S:E<g&&(w+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-i;const v=this._sizeLods[s],P=3*v*(s>y-Mr?s-y+Mr:0),M=4*(this._cubeSize-v);ba(n,P,M,3*v,2*v),l.setRenderTarget(n),l.render(u,hc)}}function Ix(e){const t=[],n=[],i=[];let s=e;const r=e-Mr+1+_f.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>e-Mr?l=_f[o-e+Mr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,w=new Float32Array(_*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let M=0;M<f;M++){const E=M%3*2/3-1,A=M>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];w.set(S,_*m*M),y.set(d,g*m*M);const x=[M,M,M,M,M,M];v.set(x,p*m*M)}const P=new Be;P.setAttribute("position",new fe(w,_)),P.setAttribute("uv",new fe(y,g)),P.setAttribute("faceIndex",new fe(v,p)),t.push(P),s>Mr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Sf(e,t,n){const i=new ds(e,t,n);return i.texture.mapping=fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ba(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Dx(e,t,n){const i=new Float32Array(Cs),s=new U(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Mf(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Ef(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function Ux(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===fh||l===ph,h=l===Ir||l===Dr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new xf(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(n===null&&(n=new xf(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Fx(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&wo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Nx(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],e.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],e.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let y=0,v=w.length;y<v;y+=3){const P=w[y+0],M=w[y+1],E=w[y+2];d.push(P,M,M,E,E,P)}}else if(m!==void 0){const w=m.array;_=m.version;for(let y=0,v=w.length/3-1;y<v;y+=3){const P=y+0,M=y+1,E=y+2;d.push(P,M,M,E,E,P)}}else return;const g=new(h0(d)?m0:p0)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Bx(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,r,d*o),n.update(f,i,1)}function c(d,f,m){m!==0&&(e.drawElementsInstanced(i,f,r,d*o,m),n.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*_[w];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kx(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ox(e,t,n){const i=new WeakMap,s=new Pe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,P=1;v>t.maxTextureSize&&(P=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const M=new Float32Array(v*P*4*u),E=new d0(M,v,P,u);E.type=ui,E.needsUpdate=!0;const A=y*4;for(let x=0;x<u;x++){const C=g[x],I=p[x],L=w[x],D=v*P*4*x;for(let W=0;W<C.count;W++){const V=W*A;f===!0&&(s.fromBufferAttribute(C,W),M[D+V+0]=s.x,M[D+V+1]=s.y,M[D+V+2]=s.z,M[D+V+3]=0),m===!0&&(s.fromBufferAttribute(I,W),M[D+V+4]=s.x,M[D+V+5]=s.y,M[D+V+6]=s.z,M[D+V+7]=0),_===!0&&(s.fromBufferAttribute(L,W),M[D+V+8]=s.x,M[D+V+9]=s.y,M[D+V+10]=s.z,M[D+V+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Gt(v,P)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function zx(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}class M0 extends Ye{constructor(t,n,i,s,r,o,a,l,c,h=Tr){if(h!==Tr&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Tr&&(i=Vs),i===void 0&&h===Fr&&(i=Ur),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const E0=new Ye,bf=new M0(1,1),b0=new d0,w0=new T2,T0=new v0,wf=[],Tf=[],Af=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function to(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ge(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function _l(e,t){let n=Tf[t];n===void 0&&(n=new Int32Array(t),Tf[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Gx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ze(n,t))return;e.uniform2fv(this.addr,t),Ge(n,t)}}function Hx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ze(n,t))return;e.uniform3fv(this.addr,t),Ge(n,t)}}function Wx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ze(n,t))return;e.uniform4fv(this.addr,t),Ge(n,t)}}function Xx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ge(n,t)}else{if(ze(n,i))return;Pf.set(i),e.uniformMatrix2fv(this.addr,!1,Pf),Ge(n,i)}}function qx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ge(n,t)}else{if(ze(n,i))return;Cf.set(i),e.uniformMatrix3fv(this.addr,!1,Cf),Ge(n,i)}}function Yx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ge(n,t)}else{if(ze(n,i))return;Af.set(i),e.uniformMatrix4fv(this.addr,!1,Af),Ge(n,i)}}function jx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $x(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ze(n,t))return;e.uniform2iv(this.addr,t),Ge(n,t)}}function Kx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ze(n,t))return;e.uniform3iv(this.addr,t),Ge(n,t)}}function Zx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ze(n,t))return;e.uniform4iv(this.addr,t),Ge(n,t)}}function Jx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ze(n,t))return;e.uniform2uiv(this.addr,t),Ge(n,t)}}function t3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ze(n,t))return;e.uniform3uiv(this.addr,t),Ge(n,t)}}function e3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ze(n,t))return;e.uniform4uiv(this.addr,t),Ge(n,t)}}function n3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(bf.compareFunction=c0,r=bf):r=E0,n.setTexture2D(t||r,s)}function i3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||w0,s)}function s3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||T0,s)}function r3(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||b0,s)}function o3(e){switch(e){case 5126:return Gx;case 35664:return Vx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return jx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return Qx;case 36295:return t3;case 36296:return e3;case 35678:case 36198:case 36298:case 36306:case 35682:return n3;case 35679:case 36299:case 36307:return i3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return r3}}function a3(e,t){e.uniform1fv(this.addr,t)}function l3(e,t){const n=to(t,this.size,2);e.uniform2fv(this.addr,n)}function c3(e,t){const n=to(t,this.size,3);e.uniform3fv(this.addr,n)}function h3(e,t){const n=to(t,this.size,4);e.uniform4fv(this.addr,n)}function u3(e,t){const n=to(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d3(e,t){const n=to(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f3(e,t){const n=to(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p3(e,t){e.uniform1iv(this.addr,t)}function m3(e,t){e.uniform2iv(this.addr,t)}function g3(e,t){e.uniform3iv(this.addr,t)}function _3(e,t){e.uniform4iv(this.addr,t)}function v3(e,t){e.uniform1uiv(this.addr,t)}function y3(e,t){e.uniform2uiv(this.addr,t)}function x3(e,t){e.uniform3uiv(this.addr,t)}function S3(e,t){e.uniform4uiv(this.addr,t)}function M3(e,t,n){const i=this.cache,s=t.length,r=_l(n,s);ze(i,r)||(e.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||E0,r[o])}function E3(e,t,n){const i=this.cache,s=t.length,r=_l(n,s);ze(i,r)||(e.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||w0,r[o])}function b3(e,t,n){const i=this.cache,s=t.length,r=_l(n,s);ze(i,r)||(e.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||T0,r[o])}function w3(e,t,n){const i=this.cache,s=t.length,r=_l(n,s);ze(i,r)||(e.uniform1iv(this.addr,r),Ge(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||b0,r[o])}function T3(e){switch(e){case 5126:return a3;case 35664:return l3;case 35665:return c3;case 35666:return h3;case 35674:return u3;case 35675:return d3;case 35676:return f3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return g3;case 35669:case 35673:return _3;case 5125:return v3;case 36294:return y3;case 36295:return x3;case 36296:return S3;case 35678:case 36198:case 36298:case 36306:case 35682:return M3;case 35679:case 36299:case 36307:return E3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return w3}}class A3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=o3(n.type)}}class C3{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=T3(n.type)}}class P3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const mc=/(\w+)(\])?(\[|\.)?/g;function Rf(e,t){e.seq.push(t),e.map[t.id]=t}function R3(e,t,n){const i=e.name,s=i.length;for(mc.lastIndex=0;;){const r=mc.exec(i),o=mc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rf(n,c===void 0?new A3(a,e,t):new C3(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new P3(a),Rf(n,u)),n=u}}}class qa{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);R3(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Lf(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const L3=37297;let I3=0;function D3(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const If=new Bt;function U3(e){jt._getMatrix(If,jt.workingColorSpace,e);const t=`mat3( ${If.elements.map(n=>n.toFixed(4))} )`;switch(jt.getTransfer(e)){case pl:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Df(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+D3(e.getShaderSource(t),o)}else return s}function F3(e,t){const n=U3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function N3(e,t){let n;switch(t){case N_:n="Linear";break;case B_:n="Reinhard";break;case k_:n="Cineon";break;case O_:n="ACESFilmic";break;case G_:n="AgX";break;case V_:n="Neutral";break;case z_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wa=new U;function B3(){jt.getLuminanceCoefficients(wa);const e=wa.x.toFixed(4),t=wa.y.toFixed(4),n=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function O3(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function z3(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function To(e){return e!==""}function Uf(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ff(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(e){return e.replace(G3,H3)}const V3=new Map;function H3(e,t){let n=zt[t];if(n===void 0){const i=V3.get(t);if(i!==void 0)n=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hh(n)}const W3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(e){return e.replace(W3,X3)}function X3(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q3(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Km?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===m_?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Y3(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ir:case Dr:t="ENVMAP_TYPE_CUBE";break;case fl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j3(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Dr:t="ENVMAP_MODE_REFRACTION";break}return t}function $3(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Zm:t="ENVMAP_BLENDING_MULTIPLY";break;case U_:t="ENVMAP_BLENDING_MIX";break;case F_:t="ENVMAP_BLENDING_ADD";break}return t}function K3(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Z3(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=q3(n),c=Y3(n),h=j3(n),u=$3(n),d=K3(n),f=k3(n),m=O3(r),_=s.createProgram();let g,p,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(To).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(To).join(`
`),p.length>0&&(p+=`
`)):(g=[Bf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[Bf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Oi?"#define TONE_MAPPING":"",n.toneMapping!==Oi?zt.tonemapping_pars_fragment:"",n.toneMapping!==Oi?N3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,F3("linearToOutputTexel",n.outputColorSpace),B3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(To).join(`
`)),o=Hh(o),o=Uf(o,n),o=Ff(o,n),a=Hh(a),a=Uf(a,n),a=Ff(a,n),o=Nf(o),a=Nf(a),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===Fi?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=w+g+o,v=w+p+a,P=Lf(s,s.VERTEX_SHADER,y),M=Lf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,M),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(e.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(P).trim(),D=s.getShaderInfoLog(M).trim();let W=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,P,M);else{const K=Df(s,P,"vertex"),H=Df(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+K+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||D==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:L,prefix:g},fragmentShader:{log:D,prefix:p}})}s.deleteShader(P),s.deleteShader(M),A=new qa(s,_),S=z3(s,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let x=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,L3)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=I3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=M,this}let J3=0;class Q3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new tS(t),n.set(t,i)),i}}class tS{constructor(t){this.id=J3++,this.code=t,this.usedTimes=0}}function eS(e,t,n,i,s,r,o){const a=new Ru,l=new Q3,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,x,C,I,L){const D=I.fog,W=L.geometry,V=S.isMeshStandardMaterial?I.environment:null,K=(S.isMeshStandardMaterial?n:t).get(S.envMap||V),H=K&&K.mapping===fl?K.image.height:null,it=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=ct!==void 0?ct.length:0;let kt=0;W.morphAttributes.position!==void 0&&(kt=1),W.morphAttributes.normal!==void 0&&(kt=2),W.morphAttributes.color!==void 0&&(kt=3);let Qt,q,J,pt;if(it){const ie=hi[it];Qt=ie.vertexShader,q=ie.fragmentShader}else Qt=S.vertexShader,q=S.fragmentShader,l.update(S),J=l.getVertexShaderID(S),pt=l.getFragmentShaderID(S);const et=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,ve=!!S.map,qt=!!S.matcap,Ae=!!K,k=!!S.aoMap,Fn=!!S.lightMap,Vt=!!S.bumpMap,Ht=!!S.normalMap,Rt=!!S.displacementMap,ce=!!S.emissiveMap,Ct=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,j=S.dispersion>0,Z=S.iridescence>0,Y=S.sheen>0,Et=S.transmission>0,rt=b&&!!S.anisotropyMap,ht=O&&!!S.clearcoatMap,Yt=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,dt=Z&&!!S.iridescenceMap,Lt=Z&&!!S.iridescenceThicknessMap,It=Y&&!!S.sheenColorMap,ft=Y&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Ot=!!S.specularColorMap,ae=!!S.specularIntensityMap,F=Et&&!!S.transmissionMap,st=Et&&!!S.thicknessMap,X=!!S.gradientMap,$=!!S.alphaMap,lt=S.alphaTest>0,ot=!!S.alphaHash,Ft=!!S.extensions;let be=Oi;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(be=e.toneMapping);const $e={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:q,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?e.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zr,alphaToCoverage:!!S.alphaToCoverage,map:ve,matcap:qt,envMap:Ae,envMapMode:Ae&&K.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:Fn,bumpMap:Vt,normalMap:Ht,displacementMap:d&&Rt,emissiveMap:ce,normalMapObjectSpace:Ht&&S.normalMapType===Y_,normalMapTangentSpace:Ht&&S.normalMapType===q_,metalnessMap:Ct,roughnessMap:R,anisotropy:b,anisotropyMap:rt,clearcoat:O,clearcoatMap:ht,clearcoatNormalMap:Yt,clearcoatRoughnessMap:Q,dispersion:j,iridescence:Z,iridescenceMap:dt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:Wt,specularColorMap:Ot,specularIntensityMap:ae,transmission:Et,transmissionMap:F,thicknessMap:st,gradientMap:X,opaque:S.transparent===!1&&S.blending===wr&&S.alphaToCoverage===!1,alphaMap:$,alphaTest:lt,alphaHash:ot,combine:S.combine,mapUv:ve&&_(S.map.channel),aoMapUv:k&&_(S.aoMap.channel),lightMapUv:Fn&&_(S.lightMap.channel),bumpMapUv:Vt&&_(S.bumpMap.channel),normalMapUv:Ht&&_(S.normalMap.channel),displacementMapUv:Rt&&_(S.displacementMap.channel),emissiveMapUv:ce&&_(S.emissiveMap.channel),metalnessMapUv:Ct&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:rt&&_(S.anisotropyMap.channel),clearcoatMapUv:ht&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ft&&_(S.sheenRoughnessMap.channel),specularMapUv:Wt&&_(S.specularMap.channel),specularColorMapUv:Ot&&_(S.specularColorMap.channel),specularIntensityMapUv:ae&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:st&&_(S.thicknessMap.channel),alphaMapUv:$&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ht||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(ve||$),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:kt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:be,decodeVideoTexture:ve&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Hn,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)x.push(C),x.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(w(x,S),y(x,S),x.push(e.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function w(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const x=m[S.type];let C;if(x){const I=hi[x];C=k2.clone(I.uniforms)}else C=S.uniforms;return C}function P(S,x){let C;for(let I=0,L=h.length;I<L;I++){const D=h[I];if(D.cacheKey===x){C=D,++C.usedTimes;break}}return C===void 0&&(C=new Z3(e,x,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:A}}function nS(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function iS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function kf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Of(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(u,d){n.length>1&&n.sort(u||iS),i.length>1&&i.sort(d||kf),s.length>1&&s.sort(d||kf)}function h(){for(let u=t,d=e.length;u<d;u++){const f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sS(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new Of,e.set(i,[o])):s>=r.length?(o=new Of,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function rS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new $t};break;case"SpotLight":n={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function oS(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let aS=0;function lS(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function cS(e){const t=new rS,n=oS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new Me,o=new Me;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,w=0,y=0,v=0,P=0,M=0,E=0;c.sort(lS);for(let S=0,x=c.length;S<x;S++){const C=c[S],I=C.color,L=C.intensity,D=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*L,u+=I.g*L,d+=I.b*L;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],L);E++}else if(C.isDirectionalLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,H=n.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=C.shadow.matrix,w++}i.directional[f]=V,f++}else if(C.isSpotLight){const V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(I).multiplyScalar(L),V.distance=D,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;const K=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[_]=K.matrix,C.castShadow){const H=n.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=W,v++}_++}else if(C.isRectAreaLight){const V=t.get(C);V.color.copy(I).multiplyScalar(L),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const K=C.shadow,H=n.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=V,m++}else if(C.isHemisphereLight){const V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(L),V.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[p]=V,p++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=nt.LTC_FLOAT_1,i.rectAreaLTC2=nt.LTC_FLOAT_2):(i.rectAreaLTC1=nt.LTC_HALF_1,i.rectAreaLTC2=nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==P||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+P-M,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=P,A.numLightProbes=E,i.version=aS++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const y=c[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function zf(e){const t=new cS(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hS(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new zf(e),t.set(s,[a])):r>=o.length?(a=new zf(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class uS extends Yo{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=W_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dS extends Yo{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pS=`uniform sampler2D shadow_pass;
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
}`;function mS(e,t,n){let i=new y0;const s=new Gt,r=new Gt,o=new Pe,a=new uS({depthPacking:X_}),l=new dS,c={},h=n.maxTextureSize,u={[us]:_n,[_n]:us,[Hn]:Hn},d=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:fS,fragmentShader:pS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Be;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Km;let p=this.type;this.render=function(M,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const S=e.getRenderTarget(),x=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),I=e.state;I.setBlending(cs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=p!==Li&&this.type===Li,D=p===Li&&this.type!==Li;for(let W=0,V=M.length;W<V;W++){const K=M[W],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const it=H.getFrameExtents();if(s.multiply(it),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,H.mapSize.y=r.y)),H.map===null||L===!0||D===!0){const mt=this.type!==Li?{minFilter:An,magFilter:An}:{};H.map!==null&&H.map.dispose(),H.map=new ds(s.x,s.y,mt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const ct=H.getViewportCount();for(let mt=0;mt<ct;mt++){const kt=H.getViewport(mt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),I.viewport(o),H.updateMatrices(K,mt),i=H.getFrustum(),v(E,A,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Li&&w(H,A),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(S,x,C)};function w(M,E){const A=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ds(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(E,null,A,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(E,null,A,f,_,null)}function y(M,E,A,S){let x=null;const C=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?l:a,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=x.uuid,L=E.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let W=D[L];W===void 0&&(W=x.clone(),D[L]=W,E.addEventListener("dispose",P)),x=W}if(x.visible=E.visible,x.wireframe=E.wireframe,S===Li?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:u[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=e.properties.get(x);I.light=A}return x}function v(M,E,A,S,x){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===Li)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const L=t.update(M),D=M.material;if(Array.isArray(D)){const W=L.groups;for(let V=0,K=W.length;V<K;V++){const H=W[V],it=D[H.materialIndex];if(it&&it.visible){const ct=y(M,it,S,x);M.onBeforeShadow(e,M,E,A,L,ct,H),e.renderBufferDirect(A,null,L,ct,M,H),M.onAfterShadow(e,M,E,A,L,ct,H)}}}else if(D.visible){const W=y(M,D,S,x);M.onBeforeShadow(e,M,E,A,L,W,null),e.renderBufferDirect(A,null,L,W,M,null),M.onAfterShadow(e,M,E,A,L,W,null)}}const I=M.children;for(let L=0,D=I.length;L<D;L++)v(I[L],E,A,S,x)}function P(M){M.target.removeEventListener("dispose",P);for(const A in c){const S=c[A],x=M.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const gS={[oh]:ah,[lh]:uh,[ch]:dh,[Lr]:hh,[ah]:oh,[uh]:lh,[dh]:ch,[hh]:Lr};function _S(e,t){function n(){let F=!1;const st=new Pe;let X=null;const $=new Pe(0,0,0,0);return{setMask:function(lt){X!==lt&&!F&&(e.colorMask(lt,lt,lt,lt),X=lt)},setLocked:function(lt){F=lt},setClear:function(lt,ot,Ft,be,$e){$e===!0&&(lt*=be,ot*=be,Ft*=be),st.set(lt,ot,Ft,be),$.equals(st)===!1&&(e.clearColor(lt,ot,Ft,be),$.copy(st))},reset:function(){F=!1,X=null,$.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,X=null,$=null,lt=null;return{setReversed:function(ot){if(st!==ot){const Ft=t.get("EXT_clip_control");st?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const be=lt;lt=null,this.setClear(be)}st=ot},getReversed:function(){return st},setTest:function(ot){ot?et(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(ot){X!==ot&&!F&&(e.depthMask(ot),X=ot)},setFunc:function(ot){if(st&&(ot=gS[ot]),$!==ot){switch(ot){case oh:e.depthFunc(e.NEVER);break;case ah:e.depthFunc(e.ALWAYS);break;case lh:e.depthFunc(e.LESS);break;case Lr:e.depthFunc(e.LEQUAL);break;case ch:e.depthFunc(e.EQUAL);break;case hh:e.depthFunc(e.GEQUAL);break;case uh:e.depthFunc(e.GREATER);break;case dh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=ot}},setLocked:function(ot){F=ot},setClear:function(ot){lt!==ot&&(st&&(ot=1-ot),e.clearDepth(ot),lt=ot)},reset:function(){F=!1,X=null,$=null,lt=null,st=!1}}}function s(){let F=!1,st=null,X=null,$=null,lt=null,ot=null,Ft=null,be=null,$e=null;return{setTest:function(ie){F||(ie?et(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(ie){st!==ie&&!F&&(e.stencilMask(ie),st=ie)},setFunc:function(ie,jn,Si){(X!==ie||$!==jn||lt!==Si)&&(e.stencilFunc(ie,jn,Si),X=ie,$=jn,lt=Si)},setOp:function(ie,jn,Si){(ot!==ie||Ft!==jn||be!==Si)&&(e.stencilOp(ie,jn,Si),ot=ie,Ft=jn,be=Si)},setLocked:function(ie){F=ie},setClear:function(ie){$e!==ie&&(e.clearStencil(ie),$e=ie)},reset:function(){F=!1,st=null,X=null,$=null,lt=null,ot=null,Ft=null,be=null,$e=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,y=null,v=null,P=null,M=null,E=new $t(0,0,0),A=0,S=!1,x=null,C=null,I=null,L=null,D=null;const W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,K=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=K>=2);let it=null,ct={};const mt=e.getParameter(e.SCISSOR_BOX),kt=e.getParameter(e.VIEWPORT),Qt=new Pe().fromArray(mt),q=new Pe().fromArray(kt);function J(F,st,X,$){const lt=new Uint8Array(4),ot=e.createTexture();e.bindTexture(F,ot),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ft=0;Ft<X;Ft++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(st+Ft,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return ot}const pt={};pt[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),pt[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pt[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(e.DEPTH_TEST),o.setFunc(Lr),Vt(!1),Ht(Wd),et(e.CULL_FACE),k(cs);function et(F){h[F]!==!0&&(e.enable(F),h[F]=!0)}function St(F){h[F]!==!1&&(e.disable(F),h[F]=!1)}function Pt(F,st){return u[F]!==st?(e.bindFramebuffer(F,st),u[F]=st,F===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=st),F===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Ut(F,st){let X=f,$=!1;if(F){X=d.get(st),X===void 0&&(X=[],d.set(st,X));const lt=F.textures;if(X.length!==lt.length||X[0]!==e.COLOR_ATTACHMENT0){for(let ot=0,Ft=lt.length;ot<Ft;ot++)X[ot]=e.COLOR_ATTACHMENT0+ot;X.length=lt.length,$=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,$=!0);$&&e.drawBuffers(X)}function ve(F){return m!==F?(e.useProgram(F),m=F,!0):!1}const qt={[As]:e.FUNC_ADD,[__]:e.FUNC_SUBTRACT,[v_]:e.FUNC_REVERSE_SUBTRACT};qt[y_]=e.MIN,qt[x_]=e.MAX;const Ae={[S_]:e.ZERO,[M_]:e.ONE,[E_]:e.SRC_COLOR,[sh]:e.SRC_ALPHA,[P_]:e.SRC_ALPHA_SATURATE,[A_]:e.DST_COLOR,[w_]:e.DST_ALPHA,[b_]:e.ONE_MINUS_SRC_COLOR,[rh]:e.ONE_MINUS_SRC_ALPHA,[C_]:e.ONE_MINUS_DST_COLOR,[T_]:e.ONE_MINUS_DST_ALPHA,[R_]:e.CONSTANT_COLOR,[L_]:e.ONE_MINUS_CONSTANT_COLOR,[I_]:e.CONSTANT_ALPHA,[D_]:e.ONE_MINUS_CONSTANT_ALPHA};function k(F,st,X,$,lt,ot,Ft,be,$e,ie){if(F===cs){_===!0&&(St(e.BLEND),_=!1);return}if(_===!1&&(et(e.BLEND),_=!0),F!==g_){if(F!==g||ie!==S){if((p!==As||v!==As)&&(e.blendEquation(e.FUNC_ADD),p=As,v=As),ie)switch(F){case wr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ki:e.blendFunc(e.ONE,e.ONE);break;case Xd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case qd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case wr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ki:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Xd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case qd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,y=null,P=null,M=null,E.set(0,0,0),A=0,g=F,S=ie}return}lt=lt||st,ot=ot||X,Ft=Ft||$,(st!==p||lt!==v)&&(e.blendEquationSeparate(qt[st],qt[lt]),p=st,v=lt),(X!==w||$!==y||ot!==P||Ft!==M)&&(e.blendFuncSeparate(Ae[X],Ae[$],Ae[ot],Ae[Ft]),w=X,y=$,P=ot,M=Ft),(be.equals(E)===!1||$e!==A)&&(e.blendColor(be.r,be.g,be.b,$e),E.copy(be),A=$e),g=F,S=!1}function Fn(F,st){F.side===Hn?St(e.CULL_FACE):et(e.CULL_FACE);let X=F.side===_n;st&&(X=!X),Vt(X),F.blending===wr&&F.transparent===!1?k(cs):k(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const $=F.stencilWrite;a.setTest($),$&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(F){x!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),x=F)}function Ht(F){F!==f_?(et(e.CULL_FACE),F!==C&&(F===Wd?e.cullFace(e.BACK):F===p_?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),C=F}function Rt(F){F!==I&&(V&&e.lineWidth(F),I=F)}function ce(F,st,X){F?(et(e.POLYGON_OFFSET_FILL),(L!==st||D!==X)&&(e.polygonOffset(st,X),L=st,D=X)):St(e.POLYGON_OFFSET_FILL)}function Ct(F){F?et(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function R(F){F===void 0&&(F=e.TEXTURE0+W-1),it!==F&&(e.activeTexture(F),it=F)}function b(F,st,X){X===void 0&&(it===null?X=e.TEXTURE0+W-1:X=it);let $=ct[X];$===void 0&&($={type:void 0,texture:void 0},ct[X]=$),($.type!==F||$.texture!==st)&&(it!==X&&(e.activeTexture(X),it=X),e.bindTexture(F,st||pt[F]),$.type=F,$.texture=st)}function O(){const F=ct[it];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{e.compressedTexImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{e.compressedTexImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{e.texSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{e.texSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{e.texStorage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{e.texStorage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{e.texImage2D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{e.texImage3D.apply(e,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(F){Qt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function ft(F){q.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function Wt(F,st){let X=c.get(st);X===void 0&&(X=new WeakMap,c.set(st,X));let $=X.get(F);$===void 0&&($=e.getUniformBlockIndex(st,F.name),X.set(F,$))}function Ot(F,st){const $=c.get(st).get(F);l.get(st)!==$&&(e.uniformBlockBinding(st,$,F.__bindingPointIndex),l.set(st,$))}function ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},it=null,ct={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,y=null,v=null,P=null,M=null,E=new $t(0,0,0),A=0,S=!1,x=null,C=null,I=null,L=null,D=null,Qt.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:St,bindFramebuffer:Pt,drawBuffers:Ut,useProgram:ve,setBlending:k,setMaterial:Fn,setFlipSided:Vt,setCullFace:Ht,setLineWidth:Rt,setPolygonOffset:ce,setScissorTest:Ct,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:Z,texImage2D:dt,texImage3D:Lt,updateUBOMapping:Wt,uniformBlockBinding:Ot,texStorage2D:Yt,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:Et,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:It,viewport:ft,reset:ae}}function Gf(e,t,n,i){const s=vS(i);switch(n){case n0:return e*t;case s0:return e*t;case r0:return e*t*2;case o0:return e*t/s.components*s.byteLength;case Tu:return e*t/s.components*s.byteLength;case a0:return e*t*2/s.components*s.byteLength;case Au:return e*t*2/s.components*s.byteLength;case i0:return e*t*3/s.components*s.byteLength;case Wn:return e*t*4/s.components*s.byteLength;case Cu:return e*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Wa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vh:case xh:return Math.max(e,16)*Math.max(t,8)/4;case _h:case yh:return Math.max(e,8)*Math.max(t,8)/2;case Sh:case Mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Eh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Xa:case kh:case Oh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case l0:case zh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Gh:case Vh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function vS(e){switch(e){case pi:case Qm:return{byteLength:1,components:1};case ko:case t0:case Kr:return{byteLength:2,components:1};case bu:case wu:return{byteLength:2,components:4};case Vs:case Eu:case ui:return{byteLength:4,components:1};case e0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function yS(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):Ja("canvas")}function _(R,b,O){let j=1;const Z=Ct(R);if((Z.width>O||Z.height>O)&&(j=O/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(j*Z.width),Et=Math.floor(j*Z.height);u===void 0&&(u=m(Y,Et));const rt=b?m(Y,Et):u;return rt.width=Y,rt.height=Et,rt.getContext("2d").drawImage(R,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+Et+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){e.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(R,b,O,j,Z=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=b;if(b===e.RED&&(O===e.FLOAT&&(Y=e.R32F),O===e.HALF_FLOAT&&(Y=e.R16F),O===e.UNSIGNED_BYTE&&(Y=e.R8)),b===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.R8UI),O===e.UNSIGNED_SHORT&&(Y=e.R16UI),O===e.UNSIGNED_INT&&(Y=e.R32UI),O===e.BYTE&&(Y=e.R8I),O===e.SHORT&&(Y=e.R16I),O===e.INT&&(Y=e.R32I)),b===e.RG&&(O===e.FLOAT&&(Y=e.RG32F),O===e.HALF_FLOAT&&(Y=e.RG16F),O===e.UNSIGNED_BYTE&&(Y=e.RG8)),b===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RG8UI),O===e.UNSIGNED_SHORT&&(Y=e.RG16UI),O===e.UNSIGNED_INT&&(Y=e.RG32UI),O===e.BYTE&&(Y=e.RG8I),O===e.SHORT&&(Y=e.RG16I),O===e.INT&&(Y=e.RG32I)),b===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),O===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),O===e.UNSIGNED_INT&&(Y=e.RGB32UI),O===e.BYTE&&(Y=e.RGB8I),O===e.SHORT&&(Y=e.RGB16I),O===e.INT&&(Y=e.RGB32I)),b===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),O===e.UNSIGNED_INT&&(Y=e.RGBA32UI),O===e.BYTE&&(Y=e.RGBA8I),O===e.SHORT&&(Y=e.RGBA16I),O===e.INT&&(Y=e.RGBA32I)),b===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),b===e.RGBA){const Et=Z?pl:jt.getTransfer(j);O===e.FLOAT&&(Y=e.RGBA32F),O===e.HALF_FLOAT&&(Y=e.RGBA16F),O===e.UNSIGNED_BYTE&&(Y=Et===se?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,b){let O;return R?b===null||b===Vs||b===Ur?O=e.DEPTH24_STENCIL8:b===ui?O=e.DEPTH32F_STENCIL8:b===ko&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vs||b===Ur?O=e.DEPTH_COMPONENT24:b===ui?O=e.DEPTH_COMPONENT32F:b===ko&&(O=e.DEPTH_COMPONENT16),O}function P(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==An&&R.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function M(R){const b=R.target;b.removeEventListener("dispose",M),A(b),b.isVideoTexture&&h.delete(b)}function E(R){const b=R.target;b.removeEventListener("dispose",E),x(b)}function A(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,j=d.get(O);if(j){const Z=j[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(R),Object.keys(j).length===0&&d.delete(O)}i.remove(R)}function S(R){const b=i.get(R);e.deleteTexture(b.__webglTexture);const O=R.source,j=d.get(O);delete j[b.__cacheKey],o.memory.textures--}function x(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let Z=0;Z<b.__webglFramebuffer[j].length;Z++)e.deleteFramebuffer(b.__webglFramebuffer[j][Z]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let j=0,Z=O.length;j<Z;j++){const Y=i.get(O[j]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[j])}i.remove(R)}let C=0;function I(){C=0}function L(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function D(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function W(R,b){const O=i.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,R,b);return}}n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+b)}function V(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,b);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+b)}function K(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,b);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+b)}function H(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){J(O,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+b)}const it={[mh]:e.REPEAT,[Di]:e.CLAMP_TO_EDGE,[gh]:e.MIRRORED_REPEAT},ct={[An]:e.NEAREST,[H_]:e.NEAREST_MIPMAP_NEAREST,[ra]:e.NEAREST_MIPMAP_LINEAR,[gn]:e.LINEAR,[Hl]:e.LINEAR_MIPMAP_NEAREST,[Ui]:e.LINEAR_MIPMAP_LINEAR},mt={[j_]:e.NEVER,[t2]:e.ALWAYS,[$_]:e.LESS,[c0]:e.LEQUAL,[K_]:e.EQUAL,[Q_]:e.GEQUAL,[Z_]:e.GREATER,[J_]:e.NOTEQUAL};function kt(R,b){if(b.type===ui&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===Hl||b.magFilter===ra||b.magFilter===Ui||b.minFilter===gn||b.minFilter===Hl||b.minFilter===ra||b.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,it[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,it[b.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,it[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ct[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===An||b.minFilter!==ra&&b.minFilter!==Ui||b.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",M));const j=b.source;let Z=d.get(j);Z===void 0&&(Z={},d.set(j,Z));const Y=D(b);if(Y!==R.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[Y].usedTimes++;const Et=Z[R.__cacheKey];Et!==void 0&&(Z[R.__cacheKey].usedTimes--,Et.usedTimes===0&&S(b)),R.__cacheKey=Y,R.__webglTexture=Z[Y].texture}return O}function q(R,b,O){let j=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=e.TEXTURE_3D);const Z=Qt(R,b),Y=b.source;n.bindTexture(j,R.__webglTexture,e.TEXTURE0+O);const Et=i.get(Y);if(Y.version!==Et.__version||Z===!0){n.activeTexture(e.TEXTURE0+O);const rt=jt.getPrimaries(jt.workingColorSpace),ht=b.colorSpace===as?null:jt.getPrimaries(b.colorSpace),Yt=b.colorSpace===as||rt===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Q=_(b.image,!1,s.maxTextureSize);Q=ce(b,Q);const dt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type);let It=y(b.internalFormat,dt,Lt,b.colorSpace,b.isVideoTexture);kt(j,b);let ft;const Wt=b.mipmaps,Ot=b.isVideoTexture!==!0,ae=Et.__version===void 0||Z===!0,F=Y.dataReady,st=P(b,Q);if(b.isDepthTexture)It=v(b.format===Fr,b.type),ae&&(Ot?n.texStorage2D(e.TEXTURE_2D,1,It,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,It,Q.width,Q.height,0,dt,Lt,null));else if(b.isDataTexture)if(Wt.length>0){Ot&&ae&&n.texStorage2D(e.TEXTURE_2D,st,It,Wt[0].width,Wt[0].height);for(let X=0,$=Wt.length;X<$;X++)ft=Wt[X],Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,Lt,ft.data):n.texImage2D(e.TEXTURE_2D,X,It,ft.width,ft.height,0,dt,Lt,ft.data);b.generateMipmaps=!1}else Ot?(ae&&n.texStorage2D(e.TEXTURE_2D,st,It,Q.width,Q.height),F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Q.width,Q.height,dt,Lt,Q.data)):n.texImage2D(e.TEXTURE_2D,0,It,Q.width,Q.height,0,dt,Lt,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&ae&&n.texStorage3D(e.TEXTURE_2D_ARRAY,st,It,Wt[0].width,Wt[0].height,Q.depth);for(let X=0,$=Wt.length;X<$;X++)if(ft=Wt[X],b.format!==Wn)if(dt!==null)if(Ot){if(F)if(b.layerUpdates.size>0){const lt=Gf(ft.width,ft.height,b.format,b.type);for(const ot of b.layerUpdates){const Ft=ft.data.subarray(ot*lt/ft.data.BYTES_PER_ELEMENT,(ot+1)*lt/ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,ot,ft.width,ft.height,1,dt,Ft)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,Q.depth,dt,ft.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,X,It,ft.width,ft.height,Q.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?F&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,Q.depth,dt,Lt,ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,X,It,ft.width,ft.height,Q.depth,0,dt,Lt,ft.data)}else{Ot&&ae&&n.texStorage2D(e.TEXTURE_2D,st,It,Wt[0].width,Wt[0].height);for(let X=0,$=Wt.length;X<$;X++)ft=Wt[X],b.format!==Wn?dt!==null?Ot?F&&n.compressedTexSubImage2D(e.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,ft.data):n.compressedTexImage2D(e.TEXTURE_2D,X,It,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,Lt,ft.data):n.texImage2D(e.TEXTURE_2D,X,It,ft.width,ft.height,0,dt,Lt,ft.data)}else if(b.isDataArrayTexture)if(Ot){if(ae&&n.texStorage3D(e.TEXTURE_2D_ARRAY,st,It,Q.width,Q.height,Q.depth),F)if(b.layerUpdates.size>0){const X=Gf(Q.width,Q.height,b.format,b.type);for(const $ of b.layerUpdates){const lt=Q.data.subarray($*X/Q.data.BYTES_PER_ELEMENT,($+1)*X/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,dt,Lt,lt)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Lt,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,It,Q.width,Q.height,Q.depth,0,dt,Lt,Q.data);else if(b.isData3DTexture)Ot?(ae&&n.texStorage3D(e.TEXTURE_3D,st,It,Q.width,Q.height,Q.depth),F&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Lt,Q.data)):n.texImage3D(e.TEXTURE_3D,0,It,Q.width,Q.height,Q.depth,0,dt,Lt,Q.data);else if(b.isFramebufferTexture){if(ae)if(Ot)n.texStorage2D(e.TEXTURE_2D,st,It,Q.width,Q.height);else{let X=Q.width,$=Q.height;for(let lt=0;lt<st;lt++)n.texImage2D(e.TEXTURE_2D,lt,It,X,$,0,dt,Lt,null),X>>=1,$>>=1}}else if(Wt.length>0){if(Ot&&ae){const X=Ct(Wt[0]);n.texStorage2D(e.TEXTURE_2D,st,It,X.width,X.height)}for(let X=0,$=Wt.length;X<$;X++)ft=Wt[X],Ot?F&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,dt,Lt,ft):n.texImage2D(e.TEXTURE_2D,X,It,dt,Lt,ft);b.generateMipmaps=!1}else if(Ot){if(ae){const X=Ct(Q);n.texStorage2D(e.TEXTURE_2D,st,It,X.width,X.height)}F&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,Lt,Q)}else n.texImage2D(e.TEXTURE_2D,0,It,dt,Lt,Q);g(b)&&p(j),Et.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function J(R,b,O){if(b.image.length!==6)return;const j=Qt(R,b),Z=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+O);const Y=i.get(Z);if(Z.version!==Y.__version||j===!0){n.activeTexture(e.TEXTURE0+O);const Et=jt.getPrimaries(jt.workingColorSpace),rt=b.colorSpace===as?null:jt.getPrimaries(b.colorSpace),ht=b.colorSpace===as||Et===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!Yt&&!Q?dt[$]=_(b.image[$],!0,s.maxCubemapSize):dt[$]=Q?b.image[$].image:b.image[$],dt[$]=ce(b,dt[$]);const Lt=dt[0],It=r.convert(b.format,b.colorSpace),ft=r.convert(b.type),Wt=y(b.internalFormat,It,ft,b.colorSpace),Ot=b.isVideoTexture!==!0,ae=Y.__version===void 0||j===!0,F=Z.dataReady;let st=P(b,Lt);kt(e.TEXTURE_CUBE_MAP,b);let X;if(Yt){Ot&&ae&&n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Wt,Lt.width,Lt.height);for(let $=0;$<6;$++){X=dt[$].mipmaps;for(let lt=0;lt<X.length;lt++){const ot=X[lt];b.format!==Wn?It!==null?Ot?F&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ot.width,ot.height,It,ot.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Wt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,0,0,ot.width,ot.height,It,ft,ot.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt,Wt,ot.width,ot.height,0,It,ft,ot.data)}}}else{if(X=b.mipmaps,Ot&&ae){X.length>0&&st++;const $=Ct(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Wt,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,It,ft,dt[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Wt,dt[$].width,dt[$].height,0,It,ft,dt[$].data);for(let lt=0;lt<X.length;lt++){const Ft=X[lt].image[$].image;Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,Ft.width,Ft.height,It,ft,Ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Wt,Ft.width,Ft.height,0,It,ft,Ft.data)}}else{Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,It,ft,dt[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Wt,It,ft,dt[$]);for(let lt=0;lt<X.length;lt++){const ot=X[lt];Ot?F&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,0,0,It,ft,ot.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,lt+1,Wt,It,ft,ot.image[$])}}}g(b)&&p(e.TEXTURE_CUBE_MAP),Y.__version=Z.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function pt(R,b,O,j,Z,Y){const Et=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),ht=y(O.internalFormat,Et,rt,O.colorSpace),Yt=i.get(b),Q=i.get(O);if(Q.__renderTarget=b,!Yt.__hasExternalTextures){const dt=Math.max(1,b.width>>Y),Lt=Math.max(1,b.height>>Y);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?n.texImage3D(Z,Y,ht,dt,Lt,b.depth,0,Et,rt,null):n.texImage2D(Z,Y,ht,dt,Lt,0,Et,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),Ht(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Z,Q.__webglTexture,0,Vt(b)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Z,Q.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function et(R,b,O){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){const j=b.depthTexture,Z=j&&j.isDepthTexture?j.type:null,Y=v(b.stencilBuffer,Z),Et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=Vt(b);Ht(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt,Y,b.width,b.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,Y,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Y,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Et,e.RENDERBUFFER,R)}else{const j=b.textures;for(let Z=0;Z<j.length;Z++){const Y=j[Z],Et=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),ht=y(Y.internalFormat,Et,rt,Y.colorSpace),Yt=Vt(b);O&&Ht(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Yt,ht,b.width,b.height):Ht(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Yt,ht,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ht,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function St(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const Z=j.__webglTexture,Y=Vt(b);if(b.depthTexture.format===Tr)Ht(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Z,0);else if(b.depthTexture.format===Fr)Ht(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Pt(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");St(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=e.createRenderbuffer(),et(b.__webglDepthbuffer[j],R,!1);else{const Z=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,Y)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),et(b.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,Z)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(R,b,O){const j=i.get(R);b!==void 0&&pt(j.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Pt(R)}function ve(R){const b=R.texture,O=i.get(R),j=i.get(b);R.addEventListener("dispose",E);const Z=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Et=Z.length>1;if(Et||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=b.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let ht=0;ht<b.mipmaps.length;ht++)O.__webglFramebuffer[rt][ht]=e.createFramebuffer()}else O.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)O.__webglFramebuffer[rt]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Et)for(let rt=0,ht=Z.length;rt<ht;rt++){const Yt=i.get(Z[rt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&Ht(R)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const ht=Z[rt];O.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);const Yt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),dt=y(ht.internalFormat,Yt,Q,ht.colorSpace,R.isXRRenderTarget===!0),Lt=Vt(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,dt,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),et(O.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),kt(e.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)pt(O.__webglFramebuffer[rt][ht],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else pt(O.__webglFramebuffer[rt],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(b)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Et){for(let rt=0,ht=Z.length;rt<ht;rt++){const Yt=Z[rt],Q=i.get(Yt);n.bindTexture(e.TEXTURE_2D,Q.__webglTexture),kt(e.TEXTURE_2D,Yt),pt(O.__webglFramebuffer,R,Yt,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,0),g(Yt)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,j.__webglTexture),kt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)pt(O.__webglFramebuffer[ht],R,b,e.COLOR_ATTACHMENT0,rt,ht);else pt(O.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,rt,0);g(b)&&p(rt),n.unbindTexture()}R.depthBuffer&&Pt(R)}function qt(R){const b=R.textures;for(let O=0,j=b.length;O<j;O++){const Z=b[O];if(g(Z)){const Y=w(R),Et=i.get(Z).__webglTexture;n.bindTexture(Y,Et),p(Y),n.unbindTexture()}}}const Ae=[],k=[];function Fn(R){if(R.samples>0){if(Ht(R)===!1){const b=R.textures,O=R.width,j=R.height;let Z=e.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Et=i.get(R),rt=b.length>1;if(rt)for(let ht=0;ht<b.length;ht++)n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Et.__webglColorRenderbuffer[ht]);const Yt=i.get(b[ht]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Yt,0)}e.blitFramebuffer(0,0,O,j,0,0,O,j,Z,e.NEAREST),l===!0&&(Ae.length=0,k.length=0,Ae.push(e.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ae.push(Y),k.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,k)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<b.length;ht++){n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,Et.__webglColorRenderbuffer[ht]);const Yt=i.get(b[ht]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.TEXTURE_2D,Yt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(s.maxSamples,R.samples)}function Ht(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ce(R,b){const O=R.colorSpace,j=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Zr&&O!==as&&(jt.getTransfer(O)===se?(j!==Wn||Z!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Ut,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Fn,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Ht}function xS(e,t){function n(i,s=as){let r;const o=jt.getTransfer(s);if(i===pi)return e.UNSIGNED_BYTE;if(i===bu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===e0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Qm)return e.BYTE;if(i===t0)return e.SHORT;if(i===ko)return e.UNSIGNED_SHORT;if(i===Eu)return e.INT;if(i===Vs)return e.UNSIGNED_INT;if(i===ui)return e.FLOAT;if(i===Kr)return e.HALF_FLOAT;if(i===n0)return e.ALPHA;if(i===i0)return e.RGB;if(i===Wn)return e.RGBA;if(i===s0)return e.LUMINANCE;if(i===r0)return e.LUMINANCE_ALPHA;if(i===Tr)return e.DEPTH_COMPONENT;if(i===Fr)return e.DEPTH_STENCIL;if(i===o0)return e.RED;if(i===Tu)return e.RED_INTEGER;if(i===a0)return e.RG;if(i===Au)return e.RG_INTEGER;if(i===Cu)return e.RGBA_INTEGER;if(i===Ga||i===Va||i===Ha||i===Wa)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_h||i===vh||i===yh||i===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sh||i===Mh||i===Eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sh||i===Mh)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Eh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bh||i===wh||i===Th||i===Ah||i===Ch||i===Ph||i===Rh||i===Lh||i===Ih||i===Dh||i===Uh||i===Fh||i===Nh||i===Bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ph)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===kh||i===Oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===l0||i===zh||i===Gh||i===Vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class SS extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Bi extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MS={type:"move"};class gc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=n.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(MS)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const ES=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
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

}`;class wS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Re({vertexShader:ES,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qe(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TS extends Jr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new wS,g=n.getContextAttributes();let p=null,w=null;const y=[],v=[],P=new Gt;let M=null;const E=new Tn;E.viewport=new Pe;const A=new Tn;A.viewport=new Pe;const S=[E,A],x=new SS;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=y[q];return J===void 0&&(J=new gc,y[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=y[q];return J===void 0&&(J=new gc,y[q]=J),J.getGripSpace()},this.getHand=function(q){let J=y[q];return J===void 0&&(J=new gc,y[q]=J),J.getHandSpace()};function L(q){const J=v.indexOf(q.inputSource);if(J===-1)return;const pt=y[J];pt!==void 0&&(pt.update(q.inputSource,q.frame,c||o),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let q=0;q<y.length;q++){const J=v[q];J!==null&&(v[q]=null,y[q].disconnect(J))}C=null,I=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ds(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,pt=null,et=null;g.depth&&(et=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=g.stencil?Fr:Tr,pt=g.stencil?Ur:Vs);const St={colorFormat:n.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ds(d.textureWidth,d.textureHeight,{format:Wn,type:pi,depthTexture:new M0(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(q){for(let J=0;J<q.removed.length;J++){const pt=q.removed[J],et=v.indexOf(pt);et>=0&&(v[et]=null,y[et].disconnect(pt))}for(let J=0;J<q.added.length;J++){const pt=q.added[J];let et=v.indexOf(pt);if(et===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=v.length){v.push(pt),et=Pt;break}else if(v[Pt]===null){v[Pt]=pt,et=Pt;break}if(et===-1)break}const St=y[et];St&&St.connect(pt)}}const V=new U,K=new U;function H(q,J,pt){V.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(pt.matrixWorld);const et=V.distanceTo(K),St=J.projectionMatrix.elements,Pt=pt.projectionMatrix.elements,Ut=St[14]/(St[10]-1),ve=St[14]/(St[10]+1),qt=(St[9]+1)/St[5],Ae=(St[9]-1)/St[5],k=(St[8]-1)/St[0],Fn=(Pt[8]+1)/Pt[0],Vt=Ut*k,Ht=Ut*Fn,Rt=et/(-k+Fn),ce=Rt*-k;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ce),q.translateZ(Rt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),St[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ct=Ut+Rt,R=ve+Rt,b=Vt-ce,O=Ht+(et-ce),j=qt*ve/R*Ct,Z=Ae*ve/R*Ct;q.projectionMatrix.makePerspective(b,O,j,Z,Ct,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let J=q.near,pt=q.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),x.near=A.near=E.near=J,x.far=A.far=E.far=pt,(C!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,I=x.far),E.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,x.layers.mask=E.layers.mask|A.layers.mask;const et=q.parent,St=x.cameras;it(x,et);for(let Pt=0;Pt<St.length;Pt++)it(St[Pt],et);St.length===2?H(x,E,A):x.projectionMatrix.copy(E.projectionMatrix),ct(q,x,et)};function ct(q,J,pt){pt===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Oo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let mt=null;function kt(q,J){if(h=J.getViewerPose(c||o),m=J,h!==null){const pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let et=!1;pt.length!==x.cameras.length&&(x.cameras.length=0,et=!0);for(let Pt=0;Pt<pt.length;Pt++){const Ut=pt[Pt];let ve=null;if(f!==null)ve=f.getViewport(Ut);else{const Ae=u.getViewSubImage(d,Ut);ve=Ae.viewport,Pt===0&&(t.setRenderTargetTextures(w,Ae.colorTexture,d.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(w))}let qt=S[Pt];qt===void 0&&(qt=new Tn,qt.layers.enable(Pt),qt.viewport=new Pe,S[Pt]=qt),qt.matrix.fromArray(Ut.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Ut.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ve.x,ve.y,ve.width,ve.height),Pt===0&&(x.matrix.copy(qt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),et===!0&&x.cameras.push(qt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){const Pt=u.getDepthInformation(pt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let pt=0;pt<y.length;pt++){const et=v[pt],St=y[pt];et!==null&&St!==void 0&&St.update(et,J,c||o)}mt&&mt(q,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),m=null}const Qt=new x0;Qt.setAnimationLoop(kt),this.setAnimationLoop=function(q){mt=q},this.dispose=function(){}}}const Es=new Gi,AS=new Me;function CS(e,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,g0(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),y=w.envMap,v=w.envMapRotation;y&&(g.envMap.value=y,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(AS.makeRotationFromEuler(Es)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=y*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PS(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){const v=y.program;i.uniformBlockBinding(w,v)}function c(w,y){let v=s[w.id];v===void 0&&(m(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",g));const P=y.program;i.updateUBOMapping(w,P);const M=t.render.frame;r[w.id]!==M&&(d(w),r[w.id]=M)}function h(w){const y=u();w.__bindingPointIndex=y;const v=e.createBuffer(),P=w.__size,M=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,P,M),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,y,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const y=s[w.id],v=w.uniforms,P=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let M=0,E=v.length;M<E;M++){const A=Array.isArray(v[M])?v[M]:[v[M]];for(let S=0,x=A.length;S<x;S++){const C=A[S];if(f(C,M,S,P)===!0){const I=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let D=0;for(let W=0;W<L.length;W++){const V=L[W],K=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,I+D,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(w,y,v,P){const M=w.value,E=y+"_"+v;if(P[E]===void 0)return typeof M=="number"||typeof M=="boolean"?P[E]=M:P[E]=M.clone(),!0;{const A=P[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return P[E]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(w){const y=w.uniforms;let v=0;const P=16;for(let E=0,A=y.length;E<A;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,C=S.length;x<C;x++){const I=S[x],L=Array.isArray(I.value)?I.value:[I.value];for(let D=0,W=L.length;D<W;D++){const V=L[D],K=_(V),H=v%P,it=H%K.boundary,ct=H+it;v+=it,ct!==0&&P-ct<K.storage&&(v+=P-ct),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=K.storage}}}const M=v%P;return M>0&&(v+=P-M),w.__size=v,w.__cache={},this}function _(w){const y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function g(w){const y=w.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const w in s)e.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class RS{constructor(t={}){const{canvas:n=v2(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const w=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Oi,this.toneMappingExposure=1;const v=this;let P=!1,M=0,E=0,A=null,S=-1,x=null;const C=new Pe,I=new Pe;let L=null;const D=new $t(0);let W=0,V=n.width,K=n.height,H=1,it=null,ct=null;const mt=new Pe(0,0,V,K),kt=new Pe(0,0,V,K);let Qt=!1;const q=new y0;let J=!1,pt=!1;const et=new Me,St=new Me,Pt=new U,Ut=new Pe,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Ae(){return A===null?H:1}let k=i;function Fn(T,N){return n.getContext(T,N)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Mu}`),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",lt,!1),n.addEventListener("webglcontextcreationerror",ot,!1),k===null){const N="webgl2";if(k=Fn(N,T),k===null)throw Fn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Vt,Ht,Rt,ce,Ct,R,b,O,j,Z,Y,Et,rt,ht,Yt,Q,dt,Lt,It,ft,Wt,Ot,ae,F;function st(){Vt=new Fx(k),Vt.init(),Ot=new xS(k,Vt),Ht=new Px(k,Vt,t,Ot),Rt=new _S(k,Vt),Ht.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ce=new kx(k),Ct=new nS,R=new yS(k,Vt,Rt,Ct,Ht,Ot,ce),b=new Lx(v),O=new Ux(v),j=new X2(k),ae=new Ax(k,j),Z=new Nx(k,j,ce,ae),Y=new zx(k,Z,j,ce),It=new Ox(k,Ht,R),Q=new Rx(Ct),Et=new eS(v,b,O,Vt,Ht,ae,Q),rt=new CS(v,Ct),ht=new sS,Yt=new hS(Vt),Lt=new Tx(v,b,O,Rt,Y,f,l),dt=new mS(v,Y,Ht),F=new PS(k,ce,Ht,Rt),ft=new Cx(k,Vt,ce),Wt=new Bx(k,Vt,ce),ce.programs=Et.programs,v.capabilities=Ht,v.extensions=Vt,v.properties=Ct,v.renderLists=ht,v.shadowMap=dt,v.state=Rt,v.info=ce}st();const X=new TS(v,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,K,!1))},this.getSize=function(T){return T.set(V,K)},this.setSize=function(T,N,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,K=N,n.width=Math.floor(T*H),n.height=Math.floor(N*H),z===!0&&(n.style.width=T+"px",n.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(V*H,K*H).floor()},this.setDrawingBufferSize=function(T,N,z){V=T,K=N,H=z,n.width=Math.floor(T*z),n.height=Math.floor(N*z),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,N,z,G){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,N,z,G),Rt.viewport(C.copy(mt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(kt)},this.setScissor=function(T,N,z,G){T.isVector4?kt.set(T.x,T.y,T.z,T.w):kt.set(T,N,z,G),Rt.scissor(I.copy(kt).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){Rt.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(T=!0,N=!0,z=!0){let G=0;if(T){let B=!1;if(A!==null){const tt=A.texture.format;B=tt===Cu||tt===Au||tt===Tu}if(B){const tt=A.texture.type,at=tt===pi||tt===Vs||tt===ko||tt===Ur||tt===bu||tt===wu,gt=Lt.getClearColor(),_t=Lt.getClearAlpha(),Dt=gt.r,Nt=gt.g,vt=gt.b;at?(m[0]=Dt,m[1]=Nt,m[2]=vt,m[3]=_t,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=Dt,_[1]=Nt,_[2]=vt,_[3]=_t,k.clearBufferiv(k.COLOR,0,_))}else G|=k.COLOR_BUFFER_BIT}N&&(G|=k.DEPTH_BUFFER_BIT),z&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",lt,!1),n.removeEventListener("webglcontextcreationerror",ot,!1),ht.dispose(),Yt.dispose(),Ct.dispose(),b.dispose(),O.dispose(),Y.dispose(),ae.dispose(),F.dispose(),Et.dispose(),X.dispose(),X.removeEventListener("sessionstart",Nd),X.removeEventListener("sessionend",Bd),_s.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=ce.autoReset,N=dt.enabled,z=dt.autoUpdate,G=dt.needsUpdate,B=dt.type;st(),ce.autoReset=T,dt.enabled=N,dt.autoUpdate=z,dt.needsUpdate=G,dt.type=B}function ot(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const N=T.target;N.removeEventListener("dispose",Ft),be(N)}function be(T){$e(T),Ct.remove(T)}function $e(T){const N=Ct.get(T).programs;N!==void 0&&(N.forEach(function(z){Et.releaseProgram(z)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,z,G,B,tt){N===null&&(N=ve);const at=B.isMesh&&B.matrixWorld.determinant()<0,gt=h_(T,N,z,G,B);Rt.setMaterial(G,at);let _t=z.index,Dt=1;if(G.wireframe===!0){if(_t=Z.getWireframeAttribute(z),_t===void 0)return;Dt=2}const Nt=z.drawRange,vt=z.attributes.position;let Zt=Nt.start*Dt,le=(Nt.start+Nt.count)*Dt;tt!==null&&(Zt=Math.max(Zt,tt.start*Dt),le=Math.min(le,(tt.start+tt.count)*Dt)),_t!==null?(Zt=Math.max(Zt,0),le=Math.min(le,_t.count)):vt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,vt.count));const he=le-Zt;if(he<0||he===1/0)return;ae.setup(B,G,gt,z,_t);let fn,ee=ft;if(_t!==null&&(fn=j.get(_t),ee=Wt,ee.setIndex(fn)),B.isMesh)G.wireframe===!0?(Rt.setLineWidth(G.wireframeLinewidth*Ae()),ee.setMode(k.LINES)):ee.setMode(k.TRIANGLES);else if(B.isLine){let bt=G.linewidth;bt===void 0&&(bt=1),Rt.setLineWidth(bt*Ae()),B.isLineSegments?ee.setMode(k.LINES):B.isLineLoop?ee.setMode(k.LINE_LOOP):ee.setMode(k.LINE_STRIP)}else B.isPoints?ee.setMode(k.POINTS):B.isSprite&&ee.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ee.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ee.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const bt=B._multiDrawStarts,Mi=B._multiDrawCounts,ne=B._multiDrawCount,$n=_t?j.get(_t).bytesPerElement:1,Js=Ct.get(G).currentProgram.getUniforms();for(let yn=0;yn<ne;yn++)Js.setValue(k,"_gl_DrawID",yn),ee.render(bt[yn]/$n,Mi[yn])}else if(B.isInstancedMesh)ee.renderInstances(Zt,he,B.count);else if(z.isInstancedBufferGeometry){const bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Mi=Math.min(z.instanceCount,bt);ee.renderInstances(Zt,he,Mi)}else ee.render(Zt,he)};function ie(T,N,z){T.transparent===!0&&T.side===Hn&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,sa(T,N,z),T.side=us,T.needsUpdate=!0,sa(T,N,z),T.side=Hn):sa(T,N,z)}this.compile=function(T,N,z=null){z===null&&(z=T),p=Yt.get(z),p.init(N),y.push(p),z.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==z&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const tt=B.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){const gt=tt[at];ie(gt,z,B),G.add(gt)}else ie(tt,z,B),G.add(tt)}),y.pop(),p=null,G},this.compileAsync=function(T,N,z=null){const G=this.compile(T,N,z);return new Promise(B=>{function tt(){if(G.forEach(function(at){Ct.get(at).currentProgram.isReady()&&G.delete(at)}),G.size===0){B(T);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let jn=null;function Si(T){jn&&jn(T)}function Nd(){_s.stop()}function Bd(){_s.start()}const _s=new x0;_s.setAnimationLoop(Si),typeof self<"u"&&_s.setContext(self),this.setAnimationLoop=function(T){jn=T,X.setAnimationLoop(T),T===null?_s.stop():_s.start()},X.addEventListener("sessionstart",Nd),X.addEventListener("sessionend",Bd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,N,A),p=Yt.get(T,y.length),p.init(N),y.push(p),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(St),pt=this.localClippingEnabled,J=Q.init(this.clippingPlanes,pt),g=ht.get(T,w.length),g.init(),w.push(g),X.enabled===!0&&X.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&Vl(tt,N,-1/0,v.sortObjects)}Vl(T,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(it,ct),qt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,qt&&Lt.addToRenderList(g,T),this.info.render.frame++,J===!0&&Q.beginShadows();const z=p.state.shadowsArray;dt.render(z,T,N),J===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,B=g.transmissive;if(p.setupLights(),N.isArrayCamera){const tt=N.cameras;if(B.length>0)for(let at=0,gt=tt.length;at<gt;at++){const _t=tt[at];Od(G,B,T,_t)}qt&&Lt.render(T);for(let at=0,gt=tt.length;at<gt;at++){const _t=tt[at];kd(g,T,_t,_t.viewport)}}else B.length>0&&Od(G,B,T,N),qt&&Lt.render(T),kd(g,T,N);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,N),ae.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&Q.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Vl(T,N,z,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){G&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);const at=Y.update(T),gt=T.material;gt.visible&&g.push(T,at,gt,z,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const at=Y.update(T),gt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Ut.copy(at.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(gt)){const _t=at.groups;for(let Dt=0,Nt=_t.length;Dt<Nt;Dt++){const vt=_t[Dt],Zt=gt[vt.materialIndex];Zt&&Zt.visible&&g.push(T,at,Zt,z,Ut.z,vt)}}else gt.visible&&g.push(T,at,gt,z,Ut.z,null)}}const tt=T.children;for(let at=0,gt=tt.length;at<gt;at++)Vl(tt[at],N,z,G)}function kd(T,N,z,G){const B=T.opaque,tt=T.transmissive,at=T.transparent;p.setupLightsView(z),J===!0&&Q.setGlobalState(v.clippingPlanes,z),G&&Rt.viewport(C.copy(G)),B.length>0&&ia(B,N,z),tt.length>0&&ia(tt,N,z),at.length>0&&ia(at,N,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Od(T,N,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ds(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Kr:pi,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],at=G.viewport||C;tt.setSize(at.z,at.w);const gt=v.getRenderTarget();v.setRenderTarget(tt),v.getClearColor(D),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Lt.render(z);const _t=v.toneMapping;v.toneMapping=Oi;const Dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),J===!0&&Q.setGlobalState(v.clippingPlanes,G),ia(T,z,G),R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let vt=0,Zt=N.length;vt<Zt;vt++){const le=N[vt],he=le.object,fn=le.geometry,ee=le.material,bt=le.group;if(ee.side===Hn&&he.layers.test(G.layers)){const Mi=ee.side;ee.side=_n,ee.needsUpdate=!0,zd(he,z,G,fn,ee,bt),ee.side=Mi,ee.needsUpdate=!0,Nt=!0}}Nt===!0&&(R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt))}v.setRenderTarget(gt),v.setClearColor(D,W),Dt!==void 0&&(G.viewport=Dt),v.toneMapping=_t}function ia(T,N,z){const G=N.isScene===!0?N.overrideMaterial:null;for(let B=0,tt=T.length;B<tt;B++){const at=T[B],gt=at.object,_t=at.geometry,Dt=G===null?at.material:G,Nt=at.group;gt.layers.test(z.layers)&&zd(gt,N,z,_t,Dt,Nt)}}function zd(T,N,z,G,B,tt){T.onBeforeRender(v,N,z,G,B,tt),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(v,N,z,G,T,tt),B.transparent===!0&&B.side===Hn&&B.forceSinglePass===!1?(B.side=_n,B.needsUpdate=!0,v.renderBufferDirect(z,N,G,B,T,tt),B.side=us,B.needsUpdate=!0,v.renderBufferDirect(z,N,G,B,T,tt),B.side=Hn):v.renderBufferDirect(z,N,G,B,T,tt),T.onAfterRender(v,N,z,G,B,tt)}function sa(T,N,z){N.isScene!==!0&&(N=ve);const G=Ct.get(T),B=p.state.lights,tt=p.state.shadowsArray,at=B.state.version,gt=Et.getParameters(T,B.state,tt,N,z),_t=Et.getProgramCacheKey(gt);let Dt=G.programs;G.environment=T.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(T.isMeshStandardMaterial?O:b).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Ft),Dt=new Map,G.programs=Dt);let Nt=Dt.get(_t);if(Nt!==void 0){if(G.currentProgram===Nt&&G.lightsStateVersion===at)return Vd(T,gt),Nt}else gt.uniforms=Et.getUniforms(T),T.onBeforeCompile(gt,v),Nt=Et.acquireProgram(gt,_t),Dt.set(_t,Nt),G.uniforms=gt.uniforms;const vt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(vt.clippingPlanes=Q.uniform),Vd(T,gt),G.needsLights=d_(T),G.lightsStateVersion=at,G.needsLights&&(vt.ambientLightColor.value=B.state.ambient,vt.lightProbe.value=B.state.probe,vt.directionalLights.value=B.state.directional,vt.directionalLightShadows.value=B.state.directionalShadow,vt.spotLights.value=B.state.spot,vt.spotLightShadows.value=B.state.spotShadow,vt.rectAreaLights.value=B.state.rectArea,vt.ltc_1.value=B.state.rectAreaLTC1,vt.ltc_2.value=B.state.rectAreaLTC2,vt.pointLights.value=B.state.point,vt.pointLightShadows.value=B.state.pointShadow,vt.hemisphereLights.value=B.state.hemi,vt.directionalShadowMap.value=B.state.directionalShadowMap,vt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,vt.spotShadowMap.value=B.state.spotShadowMap,vt.spotLightMatrix.value=B.state.spotLightMatrix,vt.spotLightMap.value=B.state.spotLightMap,vt.pointShadowMap.value=B.state.pointShadowMap,vt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Nt,G.uniformsList=null,Nt}function Gd(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Vd(T,N){const z=Ct.get(T);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function h_(T,N,z,G,B){N.isScene!==!0&&(N=ve),R.resetTextureUnits();const tt=N.fog,at=G.isMeshStandardMaterial?N.environment:null,gt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zr,_t=(G.isMeshStandardMaterial?O:b).get(G.envMap||at),Dt=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Nt=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),vt=!!z.morphAttributes.position,Zt=!!z.morphAttributes.normal,le=!!z.morphAttributes.color;let he=Oi;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=v.toneMapping);const fn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=fn!==void 0?fn.length:0,bt=Ct.get(G),Mi=p.state.lights;if(J===!0&&(pt===!0||T!==x)){const Nn=T===x&&G.id===S;Q.setState(G,T,Nn)}let ne=!1;G.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Mi.state.version||bt.outputColorSpace!==gt||B.isBatchedMesh&&bt.batching===!1||!B.isBatchedMesh&&bt.batching===!0||B.isBatchedMesh&&bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&bt.instancing===!1||!B.isInstancedMesh&&bt.instancing===!0||B.isSkinnedMesh&&bt.skinning===!1||!B.isSkinnedMesh&&bt.skinning===!0||B.isInstancedMesh&&bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&bt.instancingMorph===!1&&B.morphTexture!==null||bt.envMap!==_t||G.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Dt||bt.vertexTangents!==Nt||bt.morphTargets!==vt||bt.morphNormals!==Zt||bt.morphColors!==le||bt.toneMapping!==he||bt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,bt.__version=G.version);let $n=bt.currentProgram;ne===!0&&($n=sa(G,N,B));let Js=!1,yn=!1,po=!1;const ue=$n.getUniforms(),ri=bt.uniforms;if(Rt.useProgram($n.program)&&(Js=!0,yn=!0,po=!0),G.id!==S&&(S=G.id,yn=!0),Js||x!==T){Rt.buffers.depth.getReversed()?(et.copy(T.projectionMatrix),x2(et),S2(et),ue.setValue(k,"projectionMatrix",et)):ue.setValue(k,"projectionMatrix",T.projectionMatrix),ue.setValue(k,"viewMatrix",T.matrixWorldInverse);const Yi=ue.map.cameraPosition;Yi!==void 0&&Yi.setValue(k,Pt.setFromMatrixPosition(T.matrixWorld)),Ht.logarithmicDepthBuffer&&ue.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,yn=!0,po=!0)}if(B.isSkinnedMesh){ue.setOptional(k,B,"bindMatrix"),ue.setOptional(k,B,"bindMatrixInverse");const Nn=B.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),ue.setValue(k,"boneTexture",Nn.boneTexture,R))}B.isBatchedMesh&&(ue.setOptional(k,B,"batchingTexture"),ue.setValue(k,"batchingTexture",B._matricesTexture,R),ue.setOptional(k,B,"batchingIdTexture"),ue.setValue(k,"batchingIdTexture",B._indirectTexture,R),ue.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&ue.setValue(k,"batchingColorTexture",B._colorsTexture,R));const mo=z.morphAttributes;if((mo.position!==void 0||mo.normal!==void 0||mo.color!==void 0)&&It.update(B,z,$n),(yn||bt.receiveShadow!==B.receiveShadow)&&(bt.receiveShadow=B.receiveShadow,ue.setValue(k,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ri.envMap.value=_t,ri.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(ri.envMapIntensity.value=N.environmentIntensity),yn&&(ue.setValue(k,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&u_(ri,po),tt&&G.fog===!0&&rt.refreshFogUniforms(ri,tt),rt.refreshMaterialUniforms(ri,G,H,K,p.state.transmissionRenderTarget[T.id]),qa.upload(k,Gd(bt),ri,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qa.upload(k,Gd(bt),ri,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(k,"center",B.center),ue.setValue(k,"modelViewMatrix",B.modelViewMatrix),ue.setValue(k,"normalMatrix",B.normalMatrix),ue.setValue(k,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Nn=G.uniformsGroups;for(let Yi=0,ji=Nn.length;Yi<ji;Yi++){const Hd=Nn[Yi];F.update(Hd,$n),F.bind(Hd,$n)}}return $n}function u_(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function d_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,N,z){Ct.get(T.texture).__webglTexture=N,Ct.get(T.depthTexture).__webglTexture=z;const G=Ct.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){const z=Ct.get(T);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,z=0){A=T,M=N,E=z;let G=!0,B=null,tt=!1,at=!1;if(T){const _t=Ct.get(T);if(_t.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(k.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(_t.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const vt=T.depthTexture;if(_t.__boundDepthTexture!==vt){if(vt!==null&&Ct.has(vt)&&(T.width!==vt.image.width||T.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(at=!0);const Nt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?B=Nt[N][z]:B=Nt[N],tt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[z]:B=Nt,C.copy(T.viewport),I.copy(T.scissor),L=T.scissorTest}else C.copy(mt).multiplyScalar(H).floor(),I.copy(kt).multiplyScalar(H).floor(),L=Qt;if(Rt.bindFramebuffer(k.FRAMEBUFFER,B)&&G&&Rt.drawBuffers(T,B),Rt.viewport(C),Rt.scissor(I),Rt.setScissorTest(L),tt){const _t=Ct.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,z)}else if(at){const _t=Ct.get(T.texture),Dt=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,_t.__webglTexture,z||0,Dt)}S=-1},this.readRenderTargetPixels=function(T,N,z,G,B,tt,at){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){Rt.bindFramebuffer(k.FRAMEBUFFER,gt);try{const _t=T.texture,Dt=_t.format,Nt=_t.type;if(!Ht.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&z>=0&&z<=T.height-B&&k.readPixels(N,z,G,B,Ot.convert(Dt),Ot.convert(Nt),tt)}finally{const _t=A!==null?Ct.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(T,N,z,G,B,tt,at){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){const _t=T.texture,Dt=_t.format,Nt=_t.type;if(!Ht.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-G&&z>=0&&z<=T.height-B){Rt.bindFramebuffer(k.FRAMEBUFFER,gt);const vt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,vt),k.bufferData(k.PIXEL_PACK_BUFFER,tt.byteLength,k.STREAM_READ),k.readPixels(N,z,G,B,Ot.convert(Dt),Ot.convert(Nt),0);const Zt=A!==null?Ct.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Zt);const le=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await y2(k,le,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,vt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,tt),k.deleteBuffer(vt),k.deleteSync(le),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,z=0){T.isTexture!==!0&&(wo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);const G=Math.pow(2,-z),B=Math.floor(T.image.width*G),tt=Math.floor(T.image.height*G),at=N!==null?N.x:0,gt=N!==null?N.y:0;R.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,z,0,0,at,gt,B,tt),Rt.unbindTexture()},this.copyTextureToTexture=function(T,N,z=null,G=null,B=0){T.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],N=arguments[2],B=arguments[3]||0,z=null);let tt,at,gt,_t,Dt,Nt,vt,Zt,le;const he=T.isCompressedTexture?T.mipmaps[B]:T.image;z!==null?(tt=z.max.x-z.min.x,at=z.max.y-z.min.y,gt=z.isBox3?z.max.z-z.min.z:1,_t=z.min.x,Dt=z.min.y,Nt=z.isBox3?z.min.z:0):(tt=he.width,at=he.height,gt=he.depth||1,_t=0,Dt=0,Nt=0),G!==null?(vt=G.x,Zt=G.y,le=G.z):(vt=0,Zt=0,le=0);const fn=Ot.convert(N.format),ee=Ot.convert(N.type);let bt;N.isData3DTexture?(R.setTexture3D(N,0),bt=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(R.setTexture2DArray(N,0),bt=k.TEXTURE_2D_ARRAY):(R.setTexture2D(N,0),bt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);const Mi=k.getParameter(k.UNPACK_ROW_LENGTH),ne=k.getParameter(k.UNPACK_IMAGE_HEIGHT),$n=k.getParameter(k.UNPACK_SKIP_PIXELS),Js=k.getParameter(k.UNPACK_SKIP_ROWS),yn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,he.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,_t),k.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Nt);const po=T.isDataArrayTexture||T.isData3DTexture,ue=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ri=Ct.get(T),mo=Ct.get(N),Nn=Ct.get(ri.__renderTarget),Yi=Ct.get(mo.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yi.__webglFramebuffer);for(let ji=0;ji<gt;ji++)po&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,B,Nt+ji),T.isDepthTexture?(ue&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,B,le+ji),k.blitFramebuffer(_t,Dt,tt,at,vt,Zt,tt,at,k.DEPTH_BUFFER_BIT,k.NEAREST)):ue?k.copyTexSubImage3D(bt,B,vt,Zt,le+ji,_t,Dt,tt,at):k.copyTexSubImage2D(bt,B,vt,Zt,le+ji,_t,Dt,tt,at);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ue?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(bt,B,vt,Zt,le,tt,at,gt,fn,ee,he.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(bt,B,vt,Zt,le,tt,at,gt,fn,he.data):k.texSubImage3D(bt,B,vt,Zt,le,tt,at,gt,fn,ee,he):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,B,vt,Zt,tt,at,fn,ee,he.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,B,vt,Zt,he.width,he.height,fn,he.data):k.texSubImage2D(k.TEXTURE_2D,B,vt,Zt,tt,at,fn,ee,he);k.pixelStorei(k.UNPACK_ROW_LENGTH,Mi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ne),k.pixelStorei(k.UNPACK_SKIP_PIXELS,$n),k.pixelStorei(k.UNPACK_SKIP_ROWS,Js),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yn),B===0&&N.generateMipmaps&&k.generateMipmap(bt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,z=null,G=null,B=0){return T.isTexture!==!0&&(wo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,T=arguments[2],N=arguments[3],B=arguments[4]||0),wo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,z,G,B)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){M=0,E=0,A=null,Rt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),n.unpackColorSpace=jt._getUnpackColorSpace()}}class Ya extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class LS extends Ye{constructor(t=null,n=1,i=1,s,r,o,a,l,c=An,h=An,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class IS extends Yo{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vf=new Me,Wh=new gl,Ta=new ml,Aa=new U;class Rs extends dn{constructor(t=new Be,n=new IS){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Vf.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(Vf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);Aa.fromBufferAttribute(u,g),Hf(Aa,g,l,s,t,n,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Aa.fromBufferAttribute(u,m),Hf(Aa,m,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hf(e,t,n,i,s,r,o){const a=Wh.distanceSqToPoint(e);if(a<n){const l=new U;Wh.closestPointToPoint(e,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class DS extends Ye{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qa extends Be{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],l=[],c=new U,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const f=i+u/n*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Iu extends Be{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;w(),o===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function w(){const v=new U,P=new U;let M=0;const E=(n-t)/i;for(let A=0;A<=r;A++){const S=[],x=A/r,C=x*(n-t)+t;for(let I=0;I<=s;I++){const L=I/s,D=L*l+a,W=Math.sin(D),V=Math.cos(D);P.x=C*W,P.y=-x*i+g,P.z=C*V,u.push(P.x,P.y,P.z),v.set(W,E,V).normalize(),d.push(v.x,v.y,v.z),f.push(L,1-x),S.push(m++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const x=_[S][A],C=_[S+1][A],I=_[S+1][A+1],L=_[S][A+1];(t>0||S!==0)&&(h.push(x,C,L),M+=3),(n>0||S!==r-1)&&(h.push(C,I,L),M+=3)}c.addGroup(p,M,0),p+=M}function y(v){const P=m,M=new Gt,E=new U;let A=0;const S=v===!0?t:n,x=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*x,0),d.push(0,x,0),f.push(.5,.5),m++;const C=m;for(let I=0;I<=s;I++){const D=I/s*l+a,W=Math.cos(D),V=Math.sin(D);E.x=S*V,E.y=g*x,E.z=S*W,u.push(E.x,E.y,E.z),d.push(0,x,0),M.x=W*.5+.5,M.y=V*.5*x+.5,f.push(M.x,M.y),m++}for(let I=0;I<s;I++){const L=P+I,D=C+I;v===!0?h.push(D,D+1,L):h.push(D+1,D,L),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Wf=new Me;class A0{constructor(t,n,i=0,s=1/0){this.ray=new gl(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Ru,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,n=!0,i=[]){return Xh(t,this,i,n),i.sort(Xf),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xh(t[s],this,i,n);return i.sort(Xf),i}}function Xf(e,t){return e.distance-t.distance}function Xh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)Xh(r[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mu);const US="modulepreload",FS=function(e,t){return new URL(e,t).href},qf={},Vi=function(t,n,i){let s=Promise.resolve();if(n&&n.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(n.map(h=>{if(h=FS(h,i),h in qf)return;qf[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===h&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":US,u||(m.as="script"),m.crossOrigin="",m.href=h,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((_,g)=>{m.addEventListener("load",_),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Fe=globalThis.Capacitor;var Ym,jm;const Du=((Ym=Fe==null?void 0:Fe.getPlatform)==null?void 0:Ym.call(Fe))||((jm=Fe==null?void 0:Fe.isNativePlatform)!=null&&jm.call(Fe)?"native":"web");var $m;const tn=!!(($m=Fe==null?void 0:Fe.isNativePlatform)!=null&&$m.call(Fe)||Fe!=null&&Fe.platform&&Fe.platform!=="web"),ms=async(e,t,n)=>{try{const i=await e();return await t(i)}catch{return typeof n=="function"?n():n}};async function NS(){var t;const e=(t=globalThis.navigator)==null?void 0:t.mediaDevices;if(e!=null&&e.getUserMedia&&!tn)return!0;if(tn&&Du==="android"){const n=await ms(()=>Vi(()=>import("./esm-4rS7c_7T.js"),__vite__mapDeps([0,1]),import.meta.url),async({Camera:i})=>i.requestPermissions({permissions:["camera"]}),null);if(n&&n.camera==="denied")return!1}return!0}async function qh({url:e,title:t="星河粒子圣诞树",text:n=""}){var i;if(tn&&await ms(()=>Vi(()=>import("./esm-IjKWPoKM.js"),__vite__mapDeps([2,1]),import.meta.url),({Share:r})=>r.share({title:t,text:n,url:e,dialogTitle:"分享圣诞树"}),null))return!0;if((i=globalThis.navigator)!=null&&i.share)try{return await navigator.share({title:t,text:n,url:e}),!0}catch(s){if((s==null?void 0:s.name)==="AbortError")return!1}return!1}const BS=e=>new Promise((t,n)=>{const i=new FileReader;i.onload=()=>t(String(i.result).split(",")[1]||""),i.onerror=()=>n(new Error("读取图片失败")),i.readAsDataURL(e)});async function C0(e,t=`christmas-tree-${Date.now()}.jpg`){return tn?ms(()=>Vi(()=>import("./esm-COXnw2-O.js"),__vite__mapDeps([3,1]),import.meta.url),async({Filesystem:n,Directory:i})=>{const s=await BS(e),r=await n.writeFile({path:t,data:s,directory:i.Documents,recursive:!0});try{const{Share:o}=await Vi(async()=>{const{Share:a}=await import("./esm-IjKWPoKM.js");return{Share:a}},__vite__mapDeps([2,1]),import.meta.url);await o.share({files:[r.uri],dialogTitle:"保存到相册"})}catch{}return!0},!1):!1}async function Yf(e=!0){return tn?ms(()=>Vi(()=>import("./esm-DMspp8K2.js"),__vite__mapDeps([4,1]),import.meta.url),async({ScreenOrientation:t})=>(e?await t.lock({orientation:"landscape"}):await t.unlock(),!0),!1):!1}async function kS(){tn&&await ms(()=>Vi(()=>import("./esm-BYsERR2a.js"),__vite__mapDeps([5,1]),import.meta.url),async({StatusBar:e,Style:t})=>{var n,i,s;await((n=e.setStyle)==null?void 0:n.call(e,{style:t.Dark})),await((i=e.setOverlaysWebView)==null?void 0:i.call(e,{overlay:!0})),await((s=e.setBackgroundColor)==null?void 0:s.call(e,{color:"#040306"}))})}async function jf(){tn&&await ms(()=>Vi(()=>import("./esm-XF2QB6LH.js"),__vite__mapDeps([6,1]),import.meta.url),({SplashScreen:e})=>e.hide({fadeOutDuration:320}))}const OS=new Set;async function zS(){if(!tn||Du!=="android")return;const{App:e}=await ms(()=>Vi(()=>import("./esm-HxZyMdQH.js"),__vite__mapDeps([7,1]),import.meta.url),t=>t,null);e!=null&&e.addListener&&e.addListener("backButton",async()=>{for(const i of OS)if(i()===!0)return;const t=document.querySelector("#photo-modal:not(.hidden) #btn-photo-close, #blessing-modal:not(.hidden) #btn-blessing-close, #tree-share-dialog[open] #tree-share-close, #greeting-contribute:not(.hidden) .cam-close, #greeting-wall:not(.hidden) .cam-close");if(t){t.click();return}const n=document.querySelector("#btn-toolbar-show:not(.hidden)");if(n){n.click();return}try{await e.minimizeApp()}catch{}})}async function GS(){var i;if(!tn)return;const{App:e}=await ms(()=>Vi(()=>import("./esm-HxZyMdQH.js"),__vite__mapDeps([7,1]),import.meta.url),s=>s,null);if(!(e!=null&&e.addListener))return;const t=s=>{if(s)try{const o=new URL(s).searchParams.get("s");if(!o)return;location.replace(`${location.pathname}?s=${encodeURIComponent(o)}`)}catch{}};e.addListener("appUrlOpen",s=>t(s==null?void 0:s.url));const n=await((i=e.getLaunchUrl)==null?void 0:i.call(e));t(n==null?void 0:n.url)}function VS(){const e=n=>{var i;((i=n.touches)==null?void 0:i.length)>1&&n.preventDefault()};document.addEventListener("gesturestart",n=>n.preventDefault(),{passive:!1}),document.addEventListener("gesturechange",n=>n.preventDefault(),{passive:!1}),document.addEventListener("touchmove",e,{passive:!1});let t=0;document.addEventListener("touchend",n=>{const i=Date.now();i-t<=300&&n.preventDefault(),t=i},{passive:!1})}async function HS(){document.documentElement.classList.add(tn?`native-${Du}`:"is-web"),VS(),kS(),tn&&(document.documentElement.style.setProperty("--safe-top-pad","0px"),zS(),GS());const e=()=>{jf(),window.removeEventListener("pointerdown",e),window.removeEventListener("touchstart",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("touchstart",e,{passive:!0}),setTimeout(jf,2600),document.addEventListener("visibilitychange",()=>{document.hidden||window.dispatchEvent(new Event("resize"))})}const Fs={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},WS=["classicEmerald","pinkGold","auroraIce","violetNebula"],Ca={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},ln=Math.PI*2,zo=9.5,Ns=.88,XS=4.85,Uu=3.72,yr=512,_c=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],tl=(e,t,n)=>Math.max(t,Math.min(n,e)),Mn=e=>{const t=tl(e,0,1);return t*t*(3-2*t)};function qS(){const e=new Float32Array(yr*_c.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");_c.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<yr;o++){const a=t.getPointAtLength(r*o/(yr-1)),l=(s*yr+o)*4;e[l]=a.x*.01,e[l+1]=-a.y*.01}});const n=new LS(e,yr,_c.length,Wn,ui);return n.needsUpdate=!0,n}class vc{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(ln*s)}pick(t,n){if(!n)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=n[s],i<=0)return t[s];return t[t.length-1]}}function Qn(e,t=0){const n=Math.max(0,1-e),i=Uu*Math.pow(n,.9),s=ln*XS*e+.35+t,r=Ns+(zo-Ns)*e;return[i,s,r]}function ja(e){const t=Math.max(0,1-e),n=.32+.095*Math.pow(Math.sin(e*ln*2.4+.6),2);return Math.min(n*Math.sqrt(t),.72*(zo-Ns)/.9*t)}const Ls=1600,fr=(()=>{const e=new Float64Array(Ls+1),[t,n,i]=Qn(0);let s=[t*Math.cos(n),i,t*Math.sin(n)],r=0;for(let o=1;o<=Ls;o++){const[a,l,c]=Qn(o/Ls),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),e[o]=r,s=h}return e})();function Pa(e,t=0,n=1){let i=Math.max(0,Math.floor(t*Ls)),s=Math.min(Ls,Math.ceil(n*Ls));const r=e.between(fr[i],fr[s]);for(;i+1<s;){const a=i+s>>1;fr[a]<r?i=a:s=a}const o=Math.max(1e-9,fr[s]-fr[i]);return tl((i+(r-fr[i])/o)/Ls,t,n)}const YS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${yr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,jS=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,Ao=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],P0=5.1,el=2.15,Yh=.83,R0=224,$f=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${P0}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${el} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${R0}.0);
}
`,Kf=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${Ao.map(([e,t])=>`vec2(${e.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Yh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Yh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${el};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,$S=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Ns}, ${zo});
  float radius = ${Uu} * (1.0 - (treeY - ${Ns}) / (${zo} - ${Ns}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,KS=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class ZS{constructor(t){this.particleCount=0,this.group=new Bi,this.geometry=new Be,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new U(u[0],u[1],u[2]))},u_skyAtmo:{value:new U(...t.skyGlow)},u_starCore:{value:new U(...t.starCore)},u_pulseOrigin:{value:new U(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0}},this.material=new Re({glslVersion:Fi,uniforms:this.uniforms,vertexShader:YS,fragmentShader:jS,transparent:!0,depthWrite:!1,depthTest:!1,blending:ki}),this.points=new Rs(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Be,this.starGeometry.setAttribute("position",new ge([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new U(...t.starBody)},u_starCore:{value:new U(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new Re({glslVersion:Fi,uniforms:this.starUniforms,vertexShader:$f,fragmentShader:Kf,transparent:!0,depthWrite:!1,depthTest:!1,blending:ki}),this.starPoints=new Rs(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new U,this.starDepthPoints=new Rs(this.starGeometry,new Re({glslVersion:Fi,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:$f,fragmentShader:Kf,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const n=new vc(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=n.between(-13.5,13.5),s[u*3+1]=n.between(-2,21.5),s[u*3+2]=n.between(-7,10.5),r[u]=n.between(.76,1.4),o[u]=n.between(0,ln),a[u]=n.between(.52,.98),l[u]=(n.rand()<.5?-1:1)*n.between(.16,.4);this.bigSnowGeometry=new Be,this.bigSnowGeometry.setAttribute("position",new fe(s,3)),this.bigSnowGeometry.setAttribute("aSize",new fe(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new fe(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new fe(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new fe(l,1));const c=t.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new U(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new Re({glslVersion:Fi,uniforms:this.bigSnowUniforms,vertexShader:$S,fragmentShader:KS,transparent:!0,depthWrite:!1,depthTest:!1,blending:ki}),this.bigSnowPoints=new Rs(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,n=1.14){const i=new vc(2026),s=new vc(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=y=>Math.max(1,Math.round(y*t)),f=(y,v,P,M,E)=>{if(M===4||M===5||M===12)return[y,v,P];const A=Math.atan2(P,y)+E.normal(0,.65)+v*.22,S=M===0||M===13||M===14?E.between(6.5,19.5):E.between(3.2,13.8),x=E.between(-.68,.78),C=4.6+Math.sin(x)*S*.68+E.normal(0,.45),I=Math.cos(x)*S;return[I*Math.cos(A),C,I*Math.sin(A)]},m=(y,v,P,M,E,A,S,x,C=0,I=i)=>{r.push(y,v,P);const[L,D,W]=f(y,v,P,x,I);o.push(L,D,W),a.push(M,E,A),l.push(S),c.push(I.between(0,ln)),h.push(x),u.push(C)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],g=_.map(y=>Math.pow(y,.8)),p=g.reduce((y,v)=>y+v,0),w=()=>{let y=i.rand()*p;for(let v=0;v<_.length;v++)if(y-=g[v],y<=0)return v;return _.length-1};for(let y=0;y<d(65e3);y++){const v=_[w()],P=i.between(0,ln);let M=v+.075*Math.sin(3*P+v*.8)+.04*Math.sin(7*P-v)+i.normal(0,.1+v*.016);const E=Mn((M-10.5)/6.5);M+=.1*Math.pow(Math.max(0,M-10),2);const A=i.pick([0,1,2],[.46,.34,.2]),S=i.between(.45,.95)*(1-E);m(M*Math.cos(P),i.normal(.02,.04),M*Math.sin(P),A,S,.25,i.between(.045,.095),0)}for(let y=0;y<d(48e3);y++){let v=Math.sqrt(i.between(4,275.56000000000006));const P=i.between(0,ln),M=Mn((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const E=i.pick([0,1,3],[.44,.32,.24]),A=i.between(.25,.72)*(1-M);m(v*Math.cos(P),i.normal(.01,.05),v*Math.sin(P),E,A,.18,i.between(.044,.096),0)}for(let y=0;y<d(24e3);y++){const v=i.int(4);let P=i.between(2.5,16);const M=v*Math.PI/2+P*.33+i.normal(0,.1),E=i.between(.28,.8)*(1-Mn((P-10.5)/6.5));P+=.1*Math.pow(Math.max(0,P-10),2);const A=v===1?1:0;m(P*Math.cos(M),i.normal(.04,.035),P*Math.sin(M),A,E,.2,i.between(.05,.102),0)}for(let y=0;y<d(4200);y++){let v=Math.sqrt(i.between(6.25,256));const P=i.between(0,ln),M=1-Mn((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const E=i.pick([4,0,1],[.45,.29,.26]);m(v*Math.cos(P),i.between(.03,.12),v*Math.sin(P),E,1.15*M,.2,i.between(.094,.21),7)}for(let y=0;y<d(800);y++){const v=Math.abs(i.normal(.2,.11)),P=i.between(0,ln);m(v*Math.cos(P),i.normal(.4,.18),v*Math.sin(P),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);for(let y=0;y<d(5e4);y++){const v=Pa(i),[P,M,E]=Qn(v),A=ja(v),x=i.between(-1,1)*A,C=-.9*Uu/(zo-Ns)*Math.pow(Math.max(.001,1-v),-.1),I=P+x*-.38+i.normal(0,.032*Math.sqrt(1-v)+.002),L=M+i.normal(0,.024),D=E+x*(1-C*.04)+i.normal(0,.025*Math.sqrt(1-v)+.002),W=i.pick([1,0,2],[.56,.28,.16]),V=i.between(.48,.96)*(.45+.55*Mn(v/.14));m(I*Math.cos(L),D,I*Math.sin(L),W,V,.25,i.between(.045,.095),1)}for(let y=0;y<d(18e3);y++){const v=Pa(i),[P,M,E]=Qn(v),A=ja(v),S=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),x=P-S*A*.38+i.normal(0,.022*Math.sqrt(1-v)+.001),C=E+S*A+i.normal(0,.017*Math.sqrt(1-v)+.001),I=i.between(.85,1.15)*(.4+.6*Mn(v/.12));m(x*Math.cos(M),C,x*Math.sin(M),2,I,.3,i.between(.048,.092),2)}for(let y=0;y<d(2e4);y++){const v=Pa(i,0,.94),[P,M,E]=Qn(v),A=Math.pow(i.rand(),.6),S=(.28+.42*(1-v))*A,x=P+S*.2+i.normal(0,.12*Math.sqrt(1-v)),C=M+i.normal(0,.023),I=E-S+i.normal(0,.1*Math.sqrt(1-v)),L=i.pick([1,3,0],[.45,.4,.15]);m(x*Math.cos(C),I,x*Math.sin(C),L,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let y=0;y<d(2e3);y++){const v=Pa(i,.81,1),[P,M,E]=Qn(v,Math.PI),A=ja(v),S=E+i.between(-.5,.5)*A,x=P+i.normal(0,.014*Math.sqrt(1-v)),C=.85*Mn((v-.81)/.075);m(x*Math.cos(M),S,x*Math.sin(M),0,C,.25,i.between(.048,.087),2)}for(let y=0;y<d(25e3);y++){const v=Math.pow(i.rand(),1.25)*.96,[P,,M]=Qn(v),E=i.between(0,ln),A=P*Math.sqrt(i.between(.035,1)),S=i.pick([1,3,0],[.46,.38,.16]);m(A*Math.cos(E),M,A*Math.sin(E),S,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let y=0;y<d(650);y++){const v=Math.pow(i.rand(),1.45)*.93,[P,,M]=Qn(v),E=i.between(0,ln),A=P*Math.sqrt(i.between(.04,.96)),S=i.pick([2,4,1,0],[.33,.31,.28,.08]),x=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);m(A*Math.cos(E),M,A*Math.sin(E),S,1.15,.2,x,11,i.between(.15,.8))}for(let y=0;y<d(160);y++){const v=Math.pow(i.rand(),1.25)*.92,[P,,M]=Qn(v),E=P*i.between(.45,1.03),A=i.between(0,ln),S=i.pick([2,4,0]);m(E*Math.cos(A),M,E*Math.sin(A),S,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let y=0;y<d(140);y++){const v=i.between(3.5,15),P=i.between(0,ln),M=i.pick([4,0,1],[.45,.3,.25]);m(v*Math.cos(P),i.between(.05,.18),v*Math.sin(P),M,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let y=0;y<d(14e3);y++){const v=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),v,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let y=0;y<d(3200);y++){const v=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),v,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let y=0;y<d(65);y++){const v=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),v,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let y=0;y<d(1e4);y++){let v=Math.sqrt(s.between(14.44,272.25));const P=s.between(0,ln),M=s.between(.65,1.15)*(1-Mn((v-10.5)/6.5));v+=.1*Math.pow(Math.max(0,v-10),2);const E=s.pick([4,2,1],[.44,.3,.26]);m(v*Math.cos(P),s.between(.025,.1),v*Math.sin(P),E,M,.2,s.between(.105,.22),13,0,s)}for(let y=0;y<d(4800);y++){const v=Math.sqrt(s.between(49,484)),P=s.between(0,ln),M=-Math.log(Math.max(1e-7,s.rand()))+.08,E=(1-Mn((v-10)/13))*Math.exp(-M*.13),A=s.pick([0,2,1],[.45,.3,.25]);m(v*Math.cos(P),M,v*Math.sin(P),A,E*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=tl(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=n,this.geometry.setAttribute("position",new ge(r,3)),this.geometry.setAttribute("aScatterPos",new ge(o,3)),this.geometry.setAttribute("aColorSpec",new ge(a,3)),this.geometry.setAttribute("aSize",new ge(l,1)),this.geometry.setAttribute("aPhase",new ge(c,1)),this.geometry.setAttribute("aKind",new ge(h,1)),this.geometry.setAttribute("aSpeed",new ge(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=qS())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,n,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=n,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-Mn(o/.58)*(1-Mn(s))*(1-a),this.bigSnowUniforms.u_time.value=n,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,n,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(n),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,n,i,s,r,o){const a=this.starUniforms,l=Mn((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=Us.lerp(c.y,P0,Mn(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=tl(1.62*el*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(R0,o)),f=el/(d*Yh),m=(n-c.x)*s*f,_=(i-c.y)*r*f;if(Math.abs(m)>1||Math.abs(_)>1)return 1/0;let g=!1;for(let p=0;p<Ao.length;p++){const[w,y]=Ao[p],[v,P]=Ao[(p+1)%Ao.length];y>_!=P>_&&m<w+(v-w)*(_-y)/(P-y)&&(g=!g)}return g?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const JS=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,QS=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class tM{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...t.ribbonColor)}},this.material=new Re({glslVersion:Fi,uniforms:this.uniforms,vertexShader:JS,fragmentShader:QS,transparent:!0,depthWrite:!1,depthTest:!1,side:Hn,blending:ki}),this.mesh=new qe(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const n=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=n.length/3,c=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,f,m]=Qn(u,c),_=ja(u)*(a===0?1.05:.72),g=Math.cos(f),p=Math.sin(f);for(const w of[-1,1]){const y=d-w*_*.36,v=m+w*_;n.push(y*g,v,y*p),i.push(w),s.push(u)}}for(let h=0;h<899;h++){const u=l+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Be;return o.setAttribute("position",new ge(n,3)),o.setAttribute("aEdge",new ge(i,1)),o.setAttribute("aProgress",new ge(s,1)),o.setIndex(r),o}update(t,n,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ci=600,eM=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,nM=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class iM{constructor(){this.positions=new Float32Array(Ci*3),this.velocities=new Float32Array(Ci*3),this.colors=new Float32Array(Ci*3),this.sizes=new Float32Array(Ci),this.ages=new Float32Array(Ci),this.maxAges=new Float32Array(Ci),this.lives=new Float32Array(Ci),this.cursor=0,this.geometry=new Be,this.geometry.setAttribute("position",new fe(this.positions,3)),this.geometry.setAttribute("aColor",new fe(this.colors,3)),this.geometry.setAttribute("aSize",new fe(this.sizes,1)),this.geometry.setAttribute("aLife",new fe(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new Re({glslVersion:Fi,uniforms:this.uniforms,vertexShader:eM,fragmentShader:nM,transparent:!0,depthWrite:!1,depthTest:!1,blending:ki}),this.points=new Rs(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,n){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Ci;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=n[s%n.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,n){this.uniforms.u_pixelScale.value=n;let i=!1;for(let s=0;s<Ci;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const sM=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,rM=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class oM{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Be,this.posAttr=new fe(this.positions,3),this.posAttr.setUsage(e2),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new fe(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new Re({glslVersion:Fi,uniforms:this.uniforms,vertexShader:sM,fragmentShader:rM,transparent:!0,depthWrite:!1,depthTest:!1,side:Hn,blending:ki}),this.mesh=new qe(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const n=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(n).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,n,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(n)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(n.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ts=(e,t,n)=>Math.max(t,Math.min(n,e)),Ra=(e,t,n)=>{const i=Ts((n-e)/(t-e),0,1);return i*i*(3-2*i)},aM=2.399963229728653,xo=Math.PI*2,pr=1.2;class lM{constructor(t){this.renderer=t,this.group=new Bi,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new $t("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new dn,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new A0,this._pointer=new Gt,this._localRay=new gl,this._inverse=new Me,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Qa(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const n=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<n.count;i++)n.setX(i,1-n.getX(i));this.sharedFrameGeom=new Qa(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Iu(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const n=new $t("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(n)}_createLuminousRingTexture(){var f,m,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,xo),a.arc(256,256,r-1,0,xo),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new DS(o);return d.colorSpace=hn,d.generateMipmaps=!0,d.minFilter=Ui,d.magFilter=gn,d.anisotropy=Math.min(8,((_=(m=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:m.getMaxAnisotropy)==null?void 0:_.call(m))||4),d}addPhoto({id:t,dataUrl:n}){var g,p,w;if(this.items.some(y=>y.id===t))return;const i=new Bi;i.scale.setScalar(.001),i.visible=!1;const s=new Ye;s.colorSpace=hn,s.generateMipmaps=!0,s.minFilter=Ui,s.magFilter=gn,s.anisotropy=Math.min(8,((w=(p=(g=this.renderer)==null?void 0:g.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:w.call(p))||4);const r=new Image;/^https?:\/\//i.test(n)&&(r.crossOrigin="anonymous"),r.onload=()=>{const y=Math.min(r.width,r.height),v=(r.width-y)*.5,P=(r.height-y)*.5,M=Math.min(768,Math.max(256,y)),E=document.createElement("canvas");E.width=M,E.height=M;const A=E.getContext("2d",{colorSpace:"srgb"})||E.getContext("2d");A?(A.drawImage(r,v,P,y,y,0,0,M,M),s.image=E):s.image=r,s.needsUpdate=!0},r.src=n;const o=new Io({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new qe(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Bi,c=new Io({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new qe(this.sharedRimGeom,c),u=new qe(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new $t("#ffffff").lerp(this.themeAccent,.15),f=new Io({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:Hn}),m=new qe(this.sharedFrameGeom,f);l.add(h,m,u,a),i.add(l),this.group.add(i);const _=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:n,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:m,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new Gt,baseScreenPos:new Gt,screenRadius:0,depth:0,phase:_*Math.PI*2,isFocused:!1,flipTime:pr,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const n=this.items.findIndex(s=>s.id===t);if(n===-1)return;const[i]=this.items.splice(n,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let n=0;n<t;n++){const i=this.items[n],s=t===1?.44:.16+n/(t-1)*.62,[r,,o]=Qn(s),a=r*1.15+.18,l=n*aM+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=n/t*Math.PI*2+.4,h=6.8+n%3*1.5,u=2.2+n*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,n=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-n,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const n=this.items.find(i=>i.id===t);return n?n.isFocused?pr-n.flipTime:pr:0}pickAtScreenPoint(t,n,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(n,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,m=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(m<=t.near||m>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const g=-_.origin.z/_.direction.z;if(g<=0)continue;_.at(g,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const w=d.cardGroup.scale.x,y=g*w;p<=this.photoRadius&&y<c?(l=d.id,c=y):r&&p>this.photoRadius&&p<=this.photoRadius+r*m/(a*w)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,n,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const m=r[f],_=m.screenPos.x-d.screenPos.x,g=m.screenPos.y-d.screenPos.y,p=d.screenRadius+m.screenRadius+.026,w=Math.hypot(_,g);if(w>=p)continue;const y=(p-w)*.5,v=w>1e-6?_/w*y:y,P=w>1e-6?g/w*y:0;d.screenPos.x=Ts(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=Ts(d.screenPos.y-P,-1+d.screenRadius,1-d.screenRadius),m.screenPos.x=Ts(m.screenPos.x+v,-o+m.screenRadius,o-m.screenRadius),m.screenPos.y=Ts(m.screenPos.y+P,-1+m.screenRadius,1-m.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*n;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,n,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=Ra(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Ra(0,1,o),u=Ra(.18,.72,o),d=n*.065,f=Math.cos(d),m=Math.sin(d),_=n*.025,g=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const w=i.fov*Math.PI/180,y=Math.tan(w*.5);let v=0;this._sortList.length=0;const P=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*Ts(Math.sqrt(14/this.items.length),.76,1);for(const M of this.items){const E=M.treeBase.x*f-M.treeBase.z*m,A=M.treeBase.x*m+M.treeBase.z*f,S=n*.65+M.phase,x=M.scatterBase.x*g-M.scatterBase.z*p+Math.cos(S*.73)*.18,C=M.scatterBase.x*p+M.scatterBase.z*g,I=M.scatterBase.y+Math.sin(S)*.2;M.targetPos.set(E+(x-E)*h,M.treeBase.y+(I-M.treeBase.y)*h,A+(C-A)*h)}u>.01&&this._spaceCards(i,h,P,y);for(const M of this.items){const E=s==="FOCUS"&&M.id===r,A=s==="SCATTER"&&M.id===l,S=E?1:P,x=E?1:(s==="FOCUS"?.16:1)*u*c,C=this._targetPos.copy(M.targetPos);if(E){const V=M.cardW*.5/(.59*y*Math.max(.55,i.aspect)),K=M.cardH*.5/(.51*y),H=Ts(Math.max(V,K),1.65,5.8);C.copy(i.position).addScaledVector(this._camDir,H),M.isFocused||(M.flipTime=0,M.flipStart=M.coin.rotation.y%xo)}if(M.isFocused=E,M.flipTime<pr){M.flipTime=Math.min(pr,M.flipTime+t);const V=M.flipTime/pr,K=(2+Math.ceil(M.flipStart/xo))*xo;M.coin.rotation.y=Us.lerp(M.flipStart,K,Ra(0,1,V)),M.coin.rotation.z=.12*Math.sin(Math.PI*V)}this._lookDummy.position.copy(C),this._lookDummy.lookAt(i.position),E||this._lookDummy.rotateZ(.037*Math.sin(n*.65+M.phase));const I=1-Math.exp(-t*(E?6.2:5.5));M.cardGroup.position.lerp(C,I),M.cardGroup.quaternion.slerp(this._lookDummy.quaternion,I);const L=M.cardGroup.scale.x,D=L+(S-L)*I;M.cardGroup.scale.setScalar(D),M.currentOpacity+=(x-M.currentOpacity)*(1-Math.exp(-t*8)),x===0&&M.currentOpacity<.004&&(M.currentOpacity=0);const W=M.currentOpacity>.004;M.cardGroup.visible=W,W&&(M.photoMat.opacity=M.currentOpacity,M.metal.opacity=M.currentOpacity,M.frameMat.opacity+=(M.currentOpacity*(A?1:.88)-M.frameMat.opacity)*(1-Math.exp(-t*12)),M.sortDepth=E?-1:-this._projVec.copy(M.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(M),v=Math.max(v,M.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((M,E)=>E.sortDepth-M.sortDepth);for(let M=0;M<this._sortList.length;M++){const E=this._sortList[M],A=M*4;E.rim.renderOrder=A,E.frameMesh.renderOrder=A+1,E.back.renderOrder=A+2,E.photoMesh.renderOrder=A+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Fu=8,L0=36,cM=2*Fu*Math.tan(Us.degToRad(L0/2)),jh=4.55,Cr=.64,hM=1,I0=1.2,$h=228,La=6,uM=[.5,.5,.9,.82],dM={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},fM={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},pM=[.5,.5,.92,.9],mM={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},gM={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},_M=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function vM(e,t,n,i,s=1,r=!1){const c=e/t<I0?r?mM:dM:r?gM:fM,h=r?pM:uM,[u,d,f,m]=s===1?h:c[s][i],_=Math.min(e*f,t*m*n);return{x:e*u,y:t*d,width:_,height:_/n}}function yM(e,t,n){const i=[],s=[],r=[];for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=e[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/n,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(e[l]/255,e[l+1]/255,e[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/n,width:t,height:n}}async function xM(e){const t=new Image;/^https?:\/\//i.test(e)&&(t.crossOrigin="anonymous"),t.src=e,await t.decode();const n=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(n,i),Math.sqrt(38e3/(n*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=yM(a,r.width,r.height);return l.aspect=n/i,l.source=t,l}const SM=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Cr}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${jh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Fu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Cr}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,MM=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Cr}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Cr}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Cr} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${$h}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,EM=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Zf=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,bM=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class wM{constructor(){this.shot=null,this.stage=new Bi,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Gt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Gt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new $t}};const t=i=>new Re({uniforms:this.uniforms,vertexShader:i,fragmentShader:EM,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new Rs(new Be,t(SM)),this.sparks=new Rs(new Be,t(MM)),this.sparks.material.blending=ki;const n=new Float32Array($h*La*3);for(let i=0;i<$h;i++)for(let s=0;s<La;s++){const r=(i*La+s)*3;n[r]=i,n[r+1]=s/La}this.sparks.geometry.setAttribute("position",new fe(n,3)),this.backdrop=new qe(new Hs(1,1),new Re({uniforms:{u_age:this.uniforms.u_age},vertexShader:Zf,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${jh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new qe(new Hs(1,1),new Re({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Zf,fragmentShader:bM,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var n;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Be;const t=this.detail.material.uniforms.u_image;(n=t.value)==null||n.dispose(),t.value=null,this.detail.visible=!1}start(t,n){if(this.uniforms.u_motion.value=n?0:1,this.photo.geometry.setAttribute("position",new fe(t.positions,3)),this.photo.geometry.setAttribute("aColor",new fe(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new fe(t.opacity,1)),t.source){const i=new Ye(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,n,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=jh)return this.clear(),!1;const h=vM(n,i,c.aspect,r,o,a),u=n>0?Math.max(-.75,Math.min(.75,(h.x/n-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=Cr&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=cM/i,f=n/i<I0,m=f?n/2:n/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-n*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,n-h.x,m)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Us.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Us.smoothstep(c.age,1.52,2.02)*(1-Us.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class TM{constructor(t=()=>{},n=xM,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=n,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Ya,this.scene.visible=!1,this.camera=new Tn(L0,1,.1,30),this.camera.position.z=Fu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,n=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(..._M[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new wM;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:n,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:n}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of n)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const n=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<n&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,n,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!n)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(m=>!m.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?hM:0,o.shown++)}let h=!1;for(const[f,m]of o.slots.entries())m.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Kh="landscape-rotated";function Br(){const e=globalThis.document;return(e==null?void 0:e.fullscreenElement)||(e==null?void 0:e.webkitFullscreenElement)||null}function Zh(){const e=globalThis.document,t=e==null?void 0:e.documentElement;return!t||e.fullscreenEnabled===!1&&e.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function D0(){if(Br())return!0;if(!Zh())return!1;const e=globalThis.document.documentElement;try{return await(typeof e.requestFullscreen=="function"?e.requestFullscreen():e.webkitRequestFullscreen()),!0}catch{return!1}}async function U0(){if(!Br())return!0;const e=globalThis.document;try{const t=e.exitFullscreen||e.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(e),!0)}catch{return!1}}function AM(e,t,n,i=()=>{}){if(!n)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,w=o==="intro",y=u.contains(Kh)!==p;u.toggle(Kh,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),e.hidden=!a||l&&!w||!r&&(!o||!s.matches),e.classList.toggle("landscape-toggle-intro",w),t.hidden=!r&&!s.matches,e.textContent=t.textContent=r?"退出横屏":"横屏",y&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(h),o=null),d(),i())},m=()=>{a&&(l=!l,d(),l&&i())},_=()=>{var p,w,y;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)D0().then(v=>{var P,M,E,A,S;if(!(!v||!r)){c=!0;try{(S=(A=(E=(M=(P=globalThis.screen)==null?void 0:P.orientation)==null?void 0:M.lock)==null?void 0:E.call(M,"landscape"))==null?void 0:A.catch)==null||S.call(A,()=>{})}catch{}}}),tn&&Yf(!0);else{try{(y=(w=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:w.unlock)==null||y.call(w)}catch{}tn&&Yf(!1),(c||Br())&&(c=!1,U0())}},g=()=>{Br()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g)),e.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:m}}function Jh(){return document.body.classList.contains(Kh)}function Jf(e,t,n){const i=e.getBoundingClientRect();return Jh()?[n-i.top,i.right-t]:[t-i.left,n-i.top]}const sn=(e,t,n)=>Math.max(t,Math.min(n,e)),Qf=3.46,yc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,CM=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,PM=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,RM=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class LM{constructor(t,n={}){this.canvas=t,this.onStatus=n.onStatus||(()=>{}),this.onError=n.onError||(()=>{}),this.onSpark=n.onSpark||(()=>{}),this.onCanvasTap=n.onCanvasTap||(()=>{}),this.onIntroStart=n.onIntroStart||(()=>{}),this.onFirstFrame=n.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=n.onIntroReveal||(()=>{}),this.onIntroComplete=n.onIntroComplete||(()=>{}),this.onFocusChange=n.onFocusChange||(()=>{}),this.onReticleUpdate=n.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=n.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=n.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=n.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=Fs[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new U(...s)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Gt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(0,9.93,0),this._raycaster=new A0,this._ndc=new Gt,this._hitPlane=new rs,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new RS({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Oi,this.renderer.outputColorSpace=hn,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Ya,this.photoScene=new Ya,this.camera=new Tn(47,1,.1,180),this.treeParticles=new ZS(this.targetTheme),this.ribbonMesh=new tM(this.targetTheme),this.sparkBurst=new iM,this.shootingStars=[1.5,4,6.5].map(t=>new oM(t)),this.photoWall=new lM(this.renderer),this.photoFireworks=new TM((t,n,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,n)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Ya,this.postCamera=new S0(-1,1,1,-1,0,1),this.extractMat=new Re({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:yc,fragmentShader:CM,depthTest:!1,depthWrite:!1}),this.blurMat=new Re({uniforms:{u_tex:{value:null},u_step:{value:new Gt(.002,0)}},vertexShader:yc,fragmentShader:PM,depthTest:!1,depthWrite:!1}),this.compositeMat=new Re({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:yc,fragmentShader:RM,depthTest:!1,depthWrite:!1}),this.quadMesh=new qe(new Hs(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,n,i){return new ds(t,n,{type:i?Kr:pi,minFilter:gn,magFilter:gn,wrapS:Di,wrapT:Di,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,n){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,n,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const n=Ca[t]||Ca.medium;this.quality=n.id;const i=this.mobile?n.scaleMobile:n.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,n.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){Fs[t]&&(this.themeId=t,this.targetTheme=Fs[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,n){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){n&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Qf;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,n){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Us.smoothstep(i,3,Qf):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,sn(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,n,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,n,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,n,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,n,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,n){return this.resolvePhotoAtNDC(t,n,10)}focusPhoto(t,n=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=n,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,n=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:n),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,n,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const n=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=n==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,n){this._setPointerNDC(t,n),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,n){const[i,s]=Jf(this.canvas,t,n);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,n){this._ndc.set(sn(t,-.95,.95),sn(n,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=sn(this._hitPoint.x,-8,8),this._hitPoint.y=sn(this._hitPoint.y,.3,10.6),this._hitPoint.z=sn(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,n){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const c=14+8*sn((l-8)/48,0,1),h=(1-Math.exp(-n*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-n*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=sn(c*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=sn(h*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=sn(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=33.5-t.zoomFactor*17.5,r=1-Math.exp(-n*4.5);this.targetDistance=sn(this.targetDistance+(s-this.targetDistance)*r,12,36)}}captureTreePosterFrame(){const t=this.yaw,n=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=n,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,n){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&n){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=n.rect,c=Jh(),[h,u]=Jf(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(n.fontSize)*o);r.save(),r.font=`italic ${f}px ${n.fontFamily}`,r.fillStyle=n.color,r.shadowColor=n.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const m=n.centered?s.width/2:h*o;r.textAlign=n.centered?"center":"left",r.fillText(t,m,(u+d*.8)*a),r.restore()}s.toBlob(async o=>{if(!o)return;const a=`Christmas-Tree-${this.themeId}.png`;if(tn&&await C0(o,a))return;const l=URL.createObjectURL(o),c=document.createElement("a");c.href=l,c.download=a,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(l),1500)},"image/png")}_lerpTheme(t){const n=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,n);this.lerpState.starBody.lerp(s.set(...i.starBody),n),this.lerpState.starCore.lerp(s.set(...i.starCore),n),this.lerpState.skyBase.lerp(s.set(...i.skyBase),n),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),n),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),n),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),n),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const n=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?sn((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*n*s,o+l*i,l*n*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const n=!!t;this.gesturePerformanceMode!==n&&(this.gesturePerformanceMode=n,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=Ca[this.quality]||Ca.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(n*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const n=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!n),this.ribbonMesh.mesh.visible=!n,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!n&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const n=[...this.dragging.values()];this.lastPinchDist=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const n=this.dragging.get(t.pointerId),i=t.clientX-n[0],s=t.clientY-n[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Jh();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=sn(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=sn(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const n=this.pointerDownMeta;if(this.dragging.size===1&&n&&!n.moved&&performance.now()-n.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=sn(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=n=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((n-this.lastTs)/1e3,.08):.016;if(this.lastTs=n,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const h=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*h}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,l),this.sparkBurst.update(i,l);for(const h of this.shootingStars)h.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const c=n-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=n,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,n,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(n=this.bloomA)==null||n.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var kr=typeof self<"u"?self:{};function F0(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=kr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function bs(){throw Error("Invalid UTF8")}function tp(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let Ia,xc;const IM=typeof TextDecoder<"u";let DM;const UM=typeof TextEncoder<"u";function N0(e){if(UM)e=(DM||(DM=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function B0(e){kr.setTimeout((()=>{throw e}),0)}var Qh,FM=F0(610401301,!1),ep=F0(748402147,!0);function np(){var e=kr.navigator;return e&&(e=e.userAgent)?e:""}const ip=kr.navigator;function vl(e){return vl[" "](e),e}Qh=ip&&ip.userAgentData||null,vl[" "]=function(){};const k0={};let Co=null;function NM(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=Co[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}O0();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function O0(){if(!Co){Co={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));k0[n]=i;for(let s=0;s<i.length;s++){const r=i[s];Co[r]===void 0&&(Co[r]=s)}}}}var BM=typeof Uint8Array<"u",z0=!(!(FM&&Qh&&Qh.brands.length>0)&&(np().indexOf("Trident")!=-1||np().indexOf("MSIE")!=-1))&&typeof btoa=="function";const sp=/[-_.]/g,kM={"-":"+",_:"/",".":"="};function OM(e){return kM[e]||""}function G0(e){if(!z0)return NM(e);e=sp.test(e)?e.replace(sp,OM):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Nu(e){return BM&&e!=null&&e instanceof Uint8Array}var Or={};function Ws(){return zM||(zM=new fi(null,Or))}function Bu(e){V0(Or);var t=e.g;return(t=t==null||Nu(t)?t:typeof t=="string"?G0(t):null)==null?t:e.g=t}var fi=class{h(){return new Uint8Array(Bu(this)||0)}constructor(e,t){if(V0(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let zM,GM;function V0(e){if(e!==Or)throw Error("illegal external caller")}function H0(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function tu(e){return H0(e=Error(e),"warning"),e}function zr(e,t){if(e!=null){var n=GM??(GM={}),i=n[e]||0;i>=t||(n[e]=i+1,H0(e=Error(),"incident"),B0(e))}}function eo(){return typeof BigInt=="function"}var no=typeof Symbol=="function"&&typeof Symbol()=="symbol";function gi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var VM=gi("jas",void 0,!0),rp=gi(void 0,"0di"),So=gi(void 0,"1oa"),Cn=gi(void 0,Symbol()),HM=gi(void 0,"0ub"),WM=gi(void 0,"0ubs"),eu=gi(void 0,"0ubsb"),XM=gi(void 0,"0actk"),Gr=gi("m_m","Pa",!0),op=gi();const W0={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},X0=Object.defineProperties,yt=no?VM:"Ga";var Ys;const ap=[];function $o(e,t){no||yt in e||X0(e,W0),e[yt]|=t}function Ve(e,t){no||yt in e||X0(e,W0),e[yt]=t}function Ko(e){return $o(e,34),e}function Go(e){return $o(e,8192),e}Ve(ap,7),Ys=Object.freeze(ap);var Vr={};function Rn(e,t){return t===void 0?e.h!==Xs&&!!(2&(0|e.v[yt])):!!(2&t)&&e.h!==Xs}const Xs={};function ku(e,t){if(e!=null){if(typeof e=="string")e=e?new fi(e,Or):Ws();else if(e.constructor!==fi)if(Nu(e))e=e.length?new fi(new Uint8Array(e),Or):Ws();else{if(!t)throw Error();e=void 0}}return e}class lp{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var qM=Object.freeze({});function q0(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var Y0={};function io(e){return 128&e?Y0:void 0}function yl(e){return e.Na=!0,e}var YM=yl((e=>typeof e=="number")),cp=yl((e=>typeof e=="string")),jM=yl((e=>typeof e=="boolean")),xl=typeof kr.BigInt=="function"&&typeof kr.BigInt(0)=="bigint";function Pn(e){var t=e;if(cp(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(YM(t)&&!Number.isSafeInteger(t))throw Error(String(t));return xl?BigInt(e):e=jM(e)?e?"1":"0":cp(e)?e.trim()||"0":String(e)}var nu=yl((e=>xl?e>=KM&&e<=JM:e[0]==="-"?hp(e,$M):hp(e,ZM)));const $M=Number.MIN_SAFE_INTEGER.toString(),KM=xl?BigInt(Number.MIN_SAFE_INTEGER):void 0,ZM=Number.MAX_SAFE_INTEGER.toString(),JM=xl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function hp(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const QM=typeof Uint8Array.prototype.slice=="function";let tE,ye=0,Ie=0;function up(e){const t=e>>>0;ye=t,Ie=(e-t)/4294967296>>>0}function Hr(e){if(e<0){up(-e);const[t,n]=Gu(ye,Ie);ye=t>>>0,Ie=n>>>0}else up(e)}function Ou(e){const t=tE||(tE=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),Ie=0,ye=t.getUint32(0,!0)}function j0(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Vo(e,t)}function eE(e,t){return Pn(eo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Vo(e,t))}function $0(e,t){return eo()?Pn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Pn(zu(e,t))}function Vo(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else eo()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+dp(n)+dp(e));return n}function dp(e){return e=String(e),"0000000".slice(e.length)+e}function zu(e,t){if(2147483648&t)if(eo())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Gu(e,t);e="-"+Vo(n,i)}else e=Vo(e,t);return e}function Sl(e){if(e.length<16)Hr(Number(e));else if(eo())e=BigInt(e),ye=Number(e&BigInt(4294967295))>>>0,Ie=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");Ie=ye=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));Ie*=1e6,ye=1e6*ye+r,ye>=4294967296&&(Ie+=Math.trunc(ye/4294967296),Ie>>>=0,ye>>>=0)}if(t){const[i,s]=Gu(ye,Ie);ye=i,Ie=s}}}function Gu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function ei(e){return Array.prototype.slice.call(e)}const Zo=typeof BigInt=="function"?BigInt.asIntN:void 0,nE=typeof BigInt=="function"?BigInt.asUintN:void 0,qs=Number.isSafeInteger,Ml=Number.isFinite,Wr=Math.trunc,iE=Pn(0);function Po(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function di(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Ho(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function K0(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const sE=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Jo(e){switch(typeof e){case"bigint":return!0;case"number":return Ml(e);case"string":return sE.test(e);default:return!1}}function so(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ml(e)?0|e:void 0}function Z0(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ml(e)?e>>>0:void 0}function J0(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Sl(e),zu(ye,Ie))}function Vu(e){if(e=Wr(e),!qs(e)){Hr(e);var t=ye,n=Ie;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=j0(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function Q0(e){var t=Wr(Number(e));return qs(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),J0(e))}function tg(e){var t=Wr(Number(e));return qs(t)?Pn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),eo()?Pn(Zo(64,BigInt(e))):Pn(J0(e)))}function eg(e){return qs(e)?e=Pn(Vu(e)):(e=Wr(e),qs(e)?e=String(e):(Hr(e),e=zu(ye,Ie)),e=Pn(e)),e}function nl(e){const t=typeof e;return e==null?e:t==="bigint"?Pn(Zo(64,e)):Jo(e)?t==="string"?tg(e):eg(e):void 0}function ng(e){if(typeof e!="string")throw Error();return e}function Qo(e){if(e!=null&&typeof e!="string")throw Error();return e}function je(e){return e==null||typeof e=="string"?e:void 0}function Hu(e,t,n,i){return e!=null&&e[Gr]===Vr?e:Array.isArray(e)?((i=(n=0|e[yt])|32&i|2&i)!==n&&Ve(e,i),new t(e)):(n?2&i?((e=t[rp])||(Ko((e=new t).v),e=t[rp]=e),t=e):t=new t:t=void 0,t)}function rE(e,t,n){if(t)t:{if(!Jo(t=e))throw tu("int64");switch(typeof t){case"string":t=tg(t);break t;case"bigint":t=Pn(Zo(64,t));break t;default:t=eg(t)}}else t=nl(e);return(e=t)==null?n?iE:void 0:e}const oE={};let aE=(function(){try{return vl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Sc{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const lE=aE?(Object.setPrototypeOf(Sc.prototype,Map.prototype),Object.defineProperties(Sc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Sc):class extends Map{constructor(){super()}};function fp(e){return e}function Mc(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Hi=class extends lE{constructor(e,t,n=fp,i=fp){super(),this.J=0|e[yt],this.K=t,this.S=n,this.fa=this.K?cE:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Go(Array.from(super.entries(),e))}clear(){Mc(this),super.clear()}delete(e){return Mc(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new lp(e,hE,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new lp(e,Hi.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Mc(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function cE(e,t,n,i,s,r){return e=Hu(e,i,n,r),s&&(e=Xu(e)),e}function hE(e){return[e,this.get(e)]}let uE;function pp(){return uE||(uE=new Hi(Ko([]),void 0,void 0,void 0,oE))}function El(e){return Cn?e[Cn]:void 0}function il(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Hi.prototype.toJSON=void 0;var iu=class{};const dE={Ka:!0};function fE(e,t){t<100||zr(WM,1)}function bl(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=Cn;!s&&no&&o&&(r=e[o])&&il(r,fE),o=[];var a=e.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=e[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=r){const m=d-u;(t??(t={}))[m]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=n(a,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<r?o[m]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&Cn&&(e=El(e))&&e instanceof iu&&(o[Cn]=(function(f){const m=new iu;return il(f,((_,g,p)=>{m[g]=ei(p)})),m.da=f.da,m})(e)),o}function pE(e){return e[0]=Wo(e[0]),e[1]=Wo(e[1]),e}function Wo(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return nu(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[yt];return e.length===0&&1&t?void 0:bl(e,t,Wo)}if(e!=null&&e[Gr]===Vr)return ig(e);if(e instanceof fi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(z0){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),O0(),n=k0[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Hi?e=e.size!==0?e.V(pE):void 0:void 0}return e}let mE,gE;function ig(e){return bl(e=e.v,0|e[yt],Wo)}function Bs(e,t){return sg(e,t[0],t[1])}function sg(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[yt],ep&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(ep)throw Error("carr");zr(XM,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Ve(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Ve(e,64|s|i),e}function _E(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[yt];return e.length===0&&1&n?void 0:mp(e,n,t)}if(e!=null&&e[Gr]===Vr)return gp(e);if(e instanceof Hi){if(2&(t=e.J))return e;if(!e.size)return;if(n=Ko(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Gr]===Vr?gp(s):Array.isArray(s)?mp(s,0|s[yt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof fi?e:void 0}function mp(e,t,n){return 2&t||(!n||4096&t||16&t?e=ro(e,t,!1,n&&!(16&t)):($o(e,34),4&t&&Object.freeze(e))),e}function Wu(e,t,n){return e=new e.constructor(t),n&&(e.h=Xs),e.m=Xs,e}function gp(e){const t=e.v,n=0|t[yt];return Rn(e,n)?e:qu(e,t,n)?Wu(e,t):ro(t,n)}function ro(e,t,n,i){return i??(i=!!(34&t)),e=bl(e,t,_E,i),i=32,n&&(i|=2),Ve(e,t=16769217&t|i),e}function Xu(e){const t=e.v,n=0|t[yt];return Rn(e,n)?qu(e,t,n)?Wu(e,t,!0):new e.constructor(ro(t,n,!1)):e}function oo(e){if(e.h!==Xs)return!1;var t=e.v;return $o(t=ro(t,0|t[yt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function ao(e){if(!oo(e)&&Rn(e,0|e.v[yt]))throw Error()}function js(e,t){t===void 0&&(t=0|e[yt]),32&t&&!(4096&t)&&Ve(e,4096|t)}function qu(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Ve(t,2|n),e.h=Xs,!0)}const rg=Pn(0),es={};function xe(e,t,n,i,s){if((t=Wi(e.v,t,n,s))!==null||i&&e.m!==Xs)return t}function Wi(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function re(e,t,n,i){ao(e),ke(e=e.v,0|e[yt],t,n,i)}function ke(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[yt]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Is(){return qM===void 0?2:4}function Ds(e,t,n,i,s){let r=e.v,o=0|r[yt];i=Rn(e,o)?1:i,s=!!s||i===3,i===2&&oo(e)&&(r=e.v,o=0|r[yt]);let a=(e=Yu(r,t))===Ys?7:0|e[yt],l=ju(a,o);var c=!(4&l);if(c){4&l&&(e=ei(e),a=0,l=Os(l,o),o=ke(r,o,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Ve(e,l),2&l&&Object.freeze(e)),og(e,l,r,o,t,i,c,s)}function og(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?ks(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Ve(e,t),Object.freeze(e)):(r===2&&ks(t)&&(e=ei(e),l=0,t=Os(t,i),i=ke(n,i,s,e)),ks(t)||(a||(t|=16),t!==l&&Ve(e,t))),2&t||!(4096&t||16&t)||js(n,i),e}function Yu(e,t,n){return e=Wi(e,t,n),Array.isArray(e)?e:Ys}function ju(e,t){return 2&t&&(e|=2),1|e}function ks(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function ag(e){return ku(e,!0)}function lg(e){e=ei(e);for(let t=0;t<e.length;t++){const n=e[t]=ei(e[t]);Array.isArray(n[1])&&(n[1]=Ko(n[1]))}return Go(e)}function os(e,t,n,i){ao(e),ke(e=e.v,0|e[yt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function lo(e,t,n){if(2&t)throw Error();const i=io(t);let s=Yu(e,n,i),r=s===Ys?7:0|s[yt],o=ju(r,t);return(2&o||ks(o)||16&o)&&(o===r||ks(o)||Ve(s,o),s=ei(s),r=0,o=Os(o,t),ke(e,t,n,s,i)),o&=-13,o!==r&&Ve(s,o),s}function Ec(e,t){var n=Qg;return Ku($u(e=e.v),e,void 0,n)===t?t:-1}function $u(e){if(no)return e[So]??(e[So]=new Map);if(So in e)return e[So];const t=new Map;return Object.defineProperty(e,So,{value:t}),t}function cg(e,t,n,i,s){const r=$u(e),o=Ku(r,e,t,n,s);return o!==i&&(o&&(t=ke(e,t,o,void 0,s)),r.set(n,i)),t}function Ku(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Wi(t,a,s)!=null&&(r!==0&&(n=ke(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Zu(e,t,n){let i=0|e[yt];const s=io(i),r=Wi(e,n,s);let o;if(r!=null&&r[Gr]===Vr){if(!Rn(r))return oo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[yt];2&a&&(o=ro(o,a))}return o=Bs(o,t),o!==r&&ke(e,i,n,o,s),o}function hg(e,t,n,i,s){let r=!1;if((i=Wi(e,i,s,(o=>{const a=Hu(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Rn(i)&&js(e,t),i}function Jt(e,t,n,i){let s=e.v,r=0|s[yt];if((t=hg(s,r,t,n,i))==null)return t;if(r=0|s[yt],!Rn(e,r)){const o=Xu(t);o!==t&&(oo(e)&&(s=e.v,r=0|s[yt]),r=ke(s,r,n,t=o,i),js(s,r))}return t}function ug(e,t,n,i,s,r,o,a){var l=Rn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&oo(e)&&(n=0|(t=e.v)[yt]);var c=(e=Yu(t,s))===Ys?7:0|e[yt],h=ju(c,n);if(a=!(4&h)){var u=e,d=n;const f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){const w=Hu(u[g],i,!1,d);if(w instanceof i){if(!f){const y=Rn(w);m&&(m=!y),_&&(_=y)}u[p++]=w}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(Ve(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(ks(h)&&(e=ei(e),h=Os(h,n),n=ke(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Xu(u))&&(i[c]=h);l|=8,Ve(e,h=l=i.length?4096|l:-4097&l)}return og(e,h,t,n,s,r,a,o)}function Xi(e,t,n){const i=e.v;return ug(e,i,0|i[yt],t,n,Is(),!1,!0)}function dg(e){return e==null&&(e=void 0),e}function At(e,t,n,i,s){return re(e,n,i=dg(i),s),i&&!Rn(i)&&js(e.v),e}function Do(e,t,n,i){t:{var s=i=dg(i);ao(e);const r=e.v;let o=0|r[yt];if(s==null){const a=$u(r);if(Ku(a,r,o,n)!==t)break t;a.set(n,0)}else o=cg(r,o,n,t);ke(r,o,t,s)}i&&!Rn(i)&&js(e.v)}function Os(e,t){return-273&(2&t?2|e:-3&e)}function Ju(e,t,n,i){var s=i;ao(e),e=ug(e,i=e.v,0|i[yt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Ys?7:0|e[yt],(s=Rn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Ve(e,n),s||js(i)}function Xn(e,t,n){return so(xe(e,t,void 0,n))}function Ce(e,t){return xe(e,t,void 0,void 0,di)??0}function qi(e,t,n){if(n!=null){if(typeof n!="number"||!Ml(n))throw tu("int32");n|=0}re(e,t,n)}function Tt(e,t,n){re(e,t,Po(n))}function Ln(e,t,n){os(e,t,Qo(n),"")}function sl(e,t,n){{ao(e);const o=e.v;let a=0|o[yt];if(n==null)ke(o,a,t);else{var i=e=n===Ys?7:0|n[yt],s=ks(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=ei(n),i=0,e=Os(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],c=ng(l);Object.is(l,c)||(r&&(n=ei(n),i=0,e=Os(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=ei(n),e=Os(e,a)),Ve(n,e)),ke(o,a,t,n)}}}function wl(e,t,n){ao(e),Ds(e,t,je,2,!0).push(ng(n))}var mr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function Qu(e,t){if(typeof e=="string")return new mr(G0(e),t);if(Array.isArray(e))return new mr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new mr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new mr(e,!1);if(e.constructor===fi)return t=Bu(e)||new Uint8Array(0),new mr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new mr(e,!1);throw Error()}function td(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(zs(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function ed(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return zs(e,n),!!(127&t)}throw Error()}function fs(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return zs(e,n),s}function mi(e){return fs(e)>>>0}function rl(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],zs(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function vE(e){return fs(e)}function zs(e,t){if(e.g=t,t>e.l)throw Error()}function fg(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function pg(e,t){if(t==0)return Ws();var n=fg(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):QM?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Ws():new fi(n,Or)}var _p=[];function mg(e,t,n,i){if(ol.length){const s=ol.pop();return s.o(i),s.g.init(e,t,n,i),s}return new yE(e,t,n,i)}function gg(e){e.g.clear(),e.l=-1,e.h=-1,ol.length<100&&ol.push(e)}function _g(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=mi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function $a(e){switch(e.h){case 0:e.h!=0?$a(e):ed(e.g);break;case 1:zs(e=e.g,e.g+8);break;case 2:if(e.h!=2)$a(e);else{var t=mi(e.g);zs(e=e.g,e.g+t)}break;case 5:zs(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!_g(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}$a(e)}break;default:throw Error()}}function ta(e,t,n){const i=e.g.l;var s=mi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function nd(e){var t=mi(e.g),n=fg(e=e.g,t);if(e=e.h,IM){var i,s=e;(i=xc)||(i=xc=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Ia===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ia=!0}catch{Ia=!1}}throw!Ia&&(xc=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?bs():(a=e[r++],o<194||(192&a)!=128?(r--,bs()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?bs():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,bs()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?bs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,bs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):bs(),n.length>=8192&&(l=tp(l,n),n.length=0)}r=tp(l,n)}return r}function vg(e){const t=mi(e.g);return pg(e.g,t)}function Tl(e,t,n){var i=mi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var yE=class{constructor(e,t,n,i){if(_p.length){const s=_p.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Qu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},ol=[];function vp(e){return e?/^\d+$/.test(e)?(Sl(e),new su(ye,Ie)):null:xE||(xE=new su(0,0))}var su=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let xE;function yp(e){return e?/^-?\d+$/.test(e)?(Sl(e),new ru(ye,Ie)):null:SE||(SE=new ru(0,0))}var ru=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let SE;function Pr(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function co(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Al(e,t){if(t>=0)co(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function id(e){var t=ye;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Xr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function qn(e,t,n){co(e.g,8*t+n)}function sd(e,t){return qn(e,t,2),t=e.g.end(),Xr(e,t),t.push(e.h),t}function rd(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function Cl(e,t,n){qn(e,t,2),co(e.g,n.length),Xr(e,e.g.end()),Xr(e,n)}function al(e,t,n,i){n!=null&&(t=sd(e,t),i(n,e),rd(e,t))}function _i(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var od=_i(),yg=_i(),ad=_i(),ld=_i(),cd=_i(),xg=_i(),ME=_i(),Pl=_i(),Sg=_i(),Mg=_i();function vi(e,t,n){var i=e.v;Cn&&Cn in i&&(i=i[Cn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var xt=class{constructor(e,t){this.v=sg(e,t,void 0,2048)}toJSON(){return ig(this)}j(){var s;var e=ib,t=this.v,n=e.g,i=Cn;if(no&&i&&((s=t[i])==null?void 0:s[n])!=null&&zr(HM,3),t=e.g,op&&Cn&&op===void 0&&(i=(n=this.v)[Cn])&&(i=i.da))try{i(n,t,dE)}catch(r){B0(r)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[yt];return qu(this,e,t)?Wu(this,e,!0):new this.constructor(ro(e,t,!1))}};xt.prototype[Gr]=Vr,xt.prototype.toString=function(){return this.v.toString()};var ho=class{constructor(e,t,n){this.g=e,this.h=t,e=od,this.l=!!e&&n===e||!1}};function Rl(e,t){return new ho(e,t,od)}function Eg(e,t,n,i,s){al(e,n,Ag(t,i),s)}const EE=Rl((function(e,t,n,i,s){return e.h===2&&(ta(e,Zu(t,i,n),s),!0)}),Eg),bE=Rl((function(e,t,n,i,s){return e.h===2&&(ta(e,Zu(t,i,n),s),!0)}),Eg);var Ll=Symbol(),Il=Symbol(),ou=Symbol(),xp=Symbol(),Sp=Symbol();let bg,wg;function $s(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return mE||(mE=[0,void 0,!0]);case"number":return u>0?void 0:u===0?gE||(gE=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,bg??(bg=r),wg??(wg=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof ho?u=r:(u=EE,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?n(s,l,u,c,d):t(s,l,u,d)}}return i[e]=s}function Tg(e){return Array.isArray(e)?e[0]instanceof ho?e:[bE,e]:[e,void 0]}function Ag(e,t){return e instanceof xt?e.v:Array.isArray(e)?Bs(e,t):void 0}function hd(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function ud(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,c,h)=>r(l,c,h,a||(a=$s(Il,hd,ud,i).T),o||(o=dd(i)),s)}function dd(e){let t=e[ou];if(t!=null)return t;const n=$s(Il,hd,ud,e);return t=n.ma?(i,s)=>bg(i,s,n):(i,s)=>{for(;_g(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=TE(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,$a(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=pg(a.g,l);o=void 0,a=i,l&&((o=a[Cn]??(a[Cn]=new iu))[r]??(o[r]=[])).push(l)}}return(i=El(i))&&(i.da=n.qa[Sp]),!0},e[ou]=t,e[Sp]=wE.bind(e),t}function wE(e,t,n,i){var s=this[Il];const r=this[ou],o=Bs(void 0,s.T),a=El(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=mg(f);try{l=!0,r(o,h)}finally{gg(h)}}else i==null||i(e,u,d)},t==null)il(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|e[yt];if(2&h&&2048&h&&!(n!=null&&n.Ka))throw Error();const u=io(h),d=(f,m)=>{if(Wi(e,f,u)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}m!=null&&(h=ke(e,h,f,m,u)),delete a[f]};t==null?q0(o,0|o[yt],((f,m)=>{d(f,m)})):d(t,Wi(o,t,u))}}}}function TE(e){const t=(e=Tg(e))[0].g;if(e=e[1]){const n=dd(e),i=$s(Il,hd,ud,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function Dl(e,t,n){e[t]=n.h}function Ul(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||(r=$s(Ll,Dl,Ul,i).T),s||(s=Cg(i)))}function Cg(e){let t=e[xp];if(!t){const n=$s(Ll,Dl,Ul,e);t=(i,s)=>Pg(i,s,n),e[xp]=t}return t}function Pg(e,t,n){q0(e,0|e[yt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=Tg(l))[0].h;if(l=l[1]){const h=Cg(l),u=$s(Ll,Dl,Ul,l).T;l=o.ma?wg(u,h):(d,f,m)=>c(d,f,m,u,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||zr(eu,3)}})),(e=El(e))&&il(e,((i,s,r)=>{for(Xr(t,t.g.end()),i=0;i<r.length;i++)Xr(t,Bu(r[i])||new Uint8Array(0))}))}const AE=Pn(0);function uo(e,t){if(Array.isArray(t)){var n=0|t[yt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Ve(t,e),2&e&&Object.freeze(t),t}}function en(e,t,n){return new ho(e,t,n)}function fo(e,t,n){return new ho(e,t,n)}function nn(e,t,n){ke(e,0|e[yt],t,n,io(0|e[yt]))}var CE=Rl((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=ei(e=ta(e,Bs([void 0,void 0],i),s)),s=io(i=0|t[yt]),2&i)throw Error();let r=Wi(t,n,s);if(r instanceof Hi)(2&r.J)!=0?(r=r.V(),r.push(e),ke(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[yt];8192&o||Ve(r,o|=8192),2&o&&(r=lg(r),ke(t,i,n,r,s)),r.push(e)}else ke(t,i,n,Go([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Hi)t.forEach(((r,o)=>{al(e,n,Bs([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&al(e,n,Bs(o,i),s)}Go(t)}}));function Rg(e,t,n){(t=di(t))!=null&&(qn(e,n,5),e=e.g,Ou(t),id(e))}function Lg(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Zo(64,i));if(Jo(i)){if(s==="string")return Q0(i);if(s==="number")return Vu(i)}})(t),t!=null&&(typeof t=="string"&&yp(t),t!=null))switch(qn(e,n,0),typeof t){case"number":e=e.g,Hr(t),Pr(e,ye,Ie);break;case"bigint":n=BigInt.asUintN(64,t),n=new ru(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Pr(e.g,n.h,n.g);break;default:n=yp(t),Pr(e.g,n.h,n.g)}}function Ig(e,t,n){(t=so(t))!=null&&t!=null&&(qn(e,n,0),Al(e.g,t))}function Dg(e,t,n){(t=K0(t))!=null&&(qn(e,n,0),e.g.g.push(t?1:0))}function Ug(e,t,n){(t=je(t))!=null&&Cl(e,n,N0(t))}function Fg(e,t,n,i,s){al(e,n,Ag(t,i),s)}function Ng(e,t,n){(t=t==null||typeof t=="string"||t instanceof fi?t:void 0)!=null&&Cl(e,n,Qu(t,!0).buffer)}function Bg(e,t,n){(t=Z0(t))!=null&&t!=null&&(qn(e,n,0),co(e.g,t))}function kg(e,t,n){return(e.h===5||e.h===2)&&(t=lo(t,0|t[yt],n),e.h==2?Tl(e,rl,t):t.push(rl(e.g)),!0)}var De=en((function(e,t,n){return e.h===5&&(nn(t,n,rl(e.g)),!0)}),Rg,Pl),PE=fo(kg,(function(e,t,n){if((t=uo(di,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(qn(i,s,5),i=i.g,Ou(r),id(i))}}),Pl),fd=fo(kg,(function(e,t,n){if((t=uo(di,t))!=null&&t.length){qn(e,n,2),co(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Ou(t[i]),id(n)}}),Pl),RE=en((function(e,t,n){return e.h===5&&(nn(t,n,(e=rl(e.g))===0?void 0:e),!0)}),Rg,Pl),ps=en((function(e,t,n){return e.h!==0?e=!1:(nn(t,n,td(e.g,$0)),e=!0),e}),Lg,xg),bc=en((function(e,t,n){return e.h!==0?t=!1:(nn(t,n,(e=td(e.g,$0))===AE?void 0:e),t=!0),t}),Lg,xg),LE=en((function(e,t,n){return e.h!==0?e=!1:(nn(t,n,td(e.g,eE)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(nE(64,i));if(Jo(i)){if(s==="string")return s=Wr(Number(i)),qs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Sl(i),i=Vo(ye,Ie))),i;if(s==="number")return(i=Wr(i))>=0&&qs(i)||(Hr(i),i=j0(ye,Ie)),i}})(t),t!=null&&(typeof t=="string"&&vp(t),t!=null))switch(qn(e,n,0),typeof t){case"number":e=e.g,Hr(t),Pr(e,ye,Ie);break;case"bigint":n=BigInt.asUintN(64,t),n=new su(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Pr(e.g,n.h,n.g);break;default:n=vp(t),Pr(e.g,n.h,n.g)}}),ME),Ne=en((function(e,t,n){return e.h===0&&(nn(t,n,fs(e.g)),!0)}),Ig,ld),ea=fo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,0|t[yt],n),e.h==2?Tl(e,fs,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=uo(so,t))!=null&&t.length){n=sd(e,n);for(let i=0;i<t.length;i++)Al(e.g,t[i]);rd(e,n)}}),ld),Er=en((function(e,t,n){return e.h===0&&(nn(t,n,(e=fs(e.g))===0?void 0:e),!0)}),Ig,ld),Se=en((function(e,t,n){return e.h===0&&(nn(t,n,ed(e.g)),!0)}),Dg,yg),Gs=en((function(e,t,n){return e.h===0&&(nn(t,n,(e=ed(e.g))===!1?void 0:e),!0)}),Dg,yg),Je=fo((function(e,t,n){return e.h===2&&(e=nd(e),lo(t,0|t[yt],n).push(e),!0)}),(function(e,t,n){if((t=uo(je,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&Cl(i,s,N0(r))}}),ad),ls=en((function(e,t,n){return e.h===2&&(nn(t,n,(e=nd(e))===""?void 0:e),!0)}),Ug,ad),oe=en((function(e,t,n){return e.h===2&&(nn(t,n,nd(e)),!0)}),Ug,ad),Xe=(function(e,t,n=od){return new ho(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Bs(void 0,i),lo(t,0|t[yt],n).push(i),ta(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Fg(e,t[r],n,i,s);1&(e=0|t[yt])||Ve(t,1|e)}})),me=Rl((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[yt];return cg(t,o,r,n,io(o)),ta(e,t=Zu(t,i,n),s),!0}),Fg),Og=en((function(e,t,n){return e.h===2&&(nn(t,n,vg(e)),!0)}),Ng,Sg),IE=fo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,0|t[yt],n),e.h==2?Tl(e,mi,t):t.push(mi(e.g)),!0)}),(function(e,t,n){if((t=uo(Z0,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(qn(i,s,0),co(i.g,r))}}),cd),DE=en((function(e,t,n){return e.h===0&&(nn(t,n,(e=mi(e.g))===0?void 0:e),!0)}),Bg,cd),Qe=en((function(e,t,n){return e.h===0&&(nn(t,n,fs(e.g)),!0)}),(function(e,t,n){(t=so(t))!=null&&(t=parseInt(t,10),qn(e,n,0),Al(e.g,t))}),Mg);class UE{constructor(t,n){var i=Dn;this.g=t,this.h=n,this.m=Jt,this.j=At,this.defaultValue=void 0,this.l=i.Oa!=null?Y0:void 0}register(){vl(this)}}function yi(e,t){return new UE(e,t)}function gs(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=mg(n,void 0,void 0,r);try{const o=new e,a=o.v;dd(t)(a,n);var s=o}finally{gg(n)}}return s}}function Fl(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Pg(this.v,t,$s(Ll,Dl,Ul,e)),Xr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Mp=class extends xt{constructor(e){super(e)}},Ep=[0,ls,en((function(e,t,n){return e.h===2&&(nn(t,n,(e=vg(e))===Ws()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof xt){const i=t.Ra;return void(i?(t=i(t),t!=null&&Cl(e,n,Qu(t,!0).buffer)):zr(eu,3))}if(Array.isArray(t))return void zr(eu,3)}Ng(e,t,n)}),Sg)];let wc,bp=globalThis.trustedTypes;function wp(e){var t;return wc===void 0&&(wc=(function(){let n=null;if(!bp)return n;try{const i=s=>s;n=bp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=wc)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Da(e,...t){if(t.length===0)return wp(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return wp(n)}var zg=[0,Ne,Qe,Se,-1,ea,Qe,-1,Se],FE=class extends xt{constructor(e){super(e)}},Gg=[0,Se,oe,Se,Qe,-1,fo((function(e,t,n){return(e.h===0||e.h===2)&&(t=lo(t,0|t[yt],n),e.h==2?Tl(e,vE,t):t.push(fs(e.g)),!0)}),(function(e,t,n){if((t=uo(so,t))!=null&&t.length){n=sd(e,n);for(let i=0;i<t.length;i++)Al(e.g,t[i]);rd(e,n)}}),Mg),oe,-1,[0,Se,-1],Qe,Se,-1],Vg=[0,3,Se,-1,2,[0,[2],Ne,me,[0,en((function(e,t,n){return e.h===0&&(nn(t,n,mi(e.g)),!0)}),Bg,cd)]],[0,Qe,Se,Qe,Se,Qe,Se,oe,-1],[0,[3,4],oe,-1,me,[0,Ne],me,[0,Qe]],[0]],Hg=[0,oe,-2],Tp=class extends xt{constructor(e){super(e)}},Wg=[0],Xg=[0,Ne,Se,1,Se,-4],Dn=class extends xt{constructor(e){super(e,2)}},Oe={};Oe[336783863]=[0,oe,Se,-1,Ne,[0,[1,2,3,4,5,6,7,8,9],me,Wg,me,Gg,me,Hg,me,Xg,me,zg,me,[0,oe,-2],me,[0,oe,Qe],me,Vg,me,[0,Qe,-1,Se]],[0,oe],Se,[0,[1,3],[2,4],me,[0,ea],-1,me,[0,Je],-1,Xe,[0,oe,-1]],oe];var Ap=[0,bc,-1,Gs,-3,bc,ea,ls,Er,bc,-1,Gs,Er,Gs,-2,ls];function _e(e,t){wl(e,3,t)}function Xt(e,t){wl(e,4,t)}var vn=class extends xt{constructor(e){super(e,500)}o(e){return At(this,0,7,e)}},Uo=[-1,{}],Cp=[0,oe,1,Uo],Pp=[0,oe,Je,Uo];function Yn(e,t){Ju(e,1,vn,t)}function Ee(e,t){wl(e,10,t)}function te(e,t){wl(e,15,t)}var Un=class extends xt{constructor(e){super(e,500)}o(e){return At(this,0,1001,e)}},qg=[-500,Xe,[-500,ls,-1,Je,-3,[-2,Oe,Se],Xe,Ep,Er,-1,Cp,Pp,Xe,[0,ls,Gs],ls,Ap,Er,Je,987,Je],4,Xe,[-500,oe,-1,[-1,{}],998,oe],Xe,[-500,oe,Je,-1,[-2,{},Se],997,Je,-1],Er,Xe,[-500,oe,Je,Uo,998,Je],Je,Er,Cp,Pp,Xe,[0,ls,-1,Uo],Je,-2,Ap,ls,-1,Gs,[0,Gs,DE],978,Uo,Xe,Ep];Un.prototype.g=Fl(qg);var NE=gs(Un,qg),BE=class extends xt{constructor(e){super(e)}},Yg=class extends xt{constructor(e){super(e)}g(){return Xi(this,BE,1)}},jg=[0,Xe,[0,Ne,De,oe,-1]],Nl=gs(Yg,jg),kE=class extends xt{constructor(e){super(e)}},OE=class extends xt{constructor(e){super(e)}},Tc=class extends xt{constructor(e){super(e)}l(){return Jt(this,kE,2)}g(){return Xi(this,OE,5)}},$g=gs(class extends xt{constructor(e){super(e)}},[0,Je,ea,fd,[0,Qe,[0,Ne,-3],[0,De,-3],[0,Ne,-1,[0,Xe,[0,Ne,-2]]],Xe,[0,De,-1,oe,De]],oe,-1,ps,Xe,[0,Ne,De],Je,ps]),Kg=class extends xt{constructor(e){super(e)}},Rr=gs(class extends xt{constructor(e){super(e)}},[0,Xe,[0,De,-4]]),Zg=class extends xt{constructor(e){super(e)}},na=gs(class extends xt{constructor(e){super(e)}},[0,Xe,[0,De,-4]]),zE=class extends xt{constructor(e){super(e)}},GE=[0,Ne,-1,fd,Qe],Jg=class extends xt{constructor(e){super(e)}};Jg.prototype.g=Fl([0,De,-4,ps]);var VE=class extends xt{constructor(e){super(e)}},HE=gs(class extends xt{constructor(e){super(e)}},[0,Xe,[0,1,Ne,oe,jg],ps]),Rp=class extends xt{constructor(e){super(e)}},WE=class extends xt{constructor(e){super(e)}na(){const e=xe(this,1,void 0,void 0,ag);return e??Ws()}},XE=class extends xt{constructor(e){super(e)}},Qg=[1,2],qE=gs(class extends xt{constructor(e){super(e)}},[0,Xe,[0,Qg,me,[0,fd],me,[0,Og],Ne,oe],ps]),pd=class extends xt{constructor(e){super(e)}},t1=[0,oe,Ne,De,Je,-1],Lp=class extends xt{constructor(e){super(e)}},YE=[0,Se,-1],Ip=class extends xt{constructor(e){super(e)}},Ka=[1,2,3,4,5,6],ll=class extends xt{constructor(e){super(e)}g(){return xe(this,1,void 0,void 0,ag)!=null}l(){return je(xe(this,2))!=null}},Te=class extends xt{constructor(e){super(e)}g(){return K0(xe(this,2))??!1}},e1=[0,Og,oe,[0,Ne,ps,-1],[0,LE,ps]],Ue=[0,e1,Se,[0,Ka,me,Xg,me,Gg,me,zg,me,Wg,me,Hg,me,Vg],Qe],Bl=class extends xt{constructor(e){super(e)}},md=[0,Ue,De,-1,Ne],jE=yi(502141897,Bl);Oe[502141897]=md;var $E=gs(class extends xt{constructor(e){super(e)}},[0,[0,Qe,-1,PE,IE],GE]),n1=class extends xt{constructor(e){super(e)}},i1=class extends xt{constructor(e){super(e)}},au=[0,Ue,De,[0,Ue],Se],KE=yi(508968150,i1);Oe[508968150]=[0,Ue,md,au,De,[0,[0,e1]]],Oe[508968149]=au;var gr=class extends xt{constructor(e){super(e)}l(){return Jt(this,pd,2)}g(){re(this,2)}},s1=[0,Ue,t1];Oe[478825465]=s1;var ZE=class extends xt{constructor(e){super(e)}},r1=class extends xt{constructor(e){super(e)}},gd=class extends xt{constructor(e){super(e)}},_d=class extends xt{constructor(e){super(e)}},o1=class extends xt{constructor(e){super(e)}},Dp=[0,Ue,[0,Ue],s1,-1],a1=[0,Ue,De,Ne],vd=[0,Ue,De],l1=[0,Ue,a1,vd,De],JE=yi(479097054,o1);Oe[479097054]=[0,Ue,l1,Dp],Oe[463370452]=Dp,Oe[464864288]=a1;var QE=yi(462713202,_d);Oe[462713202]=l1,Oe[474472470]=vd;var tb=class extends xt{constructor(e){super(e)}},c1=class extends xt{constructor(e){super(e)}},h1=class extends xt{constructor(e){super(e)}},u1=class extends xt{constructor(e){super(e)}},yd=[0,Ue,De,-1,Ne],lu=[0,Ue,De,Se];u1.prototype.g=Fl([0,Ue,vd,[0,Ue],md,au,yd,lu]);var d1=class extends xt{constructor(e){super(e)}},eb=yi(456383383,d1);Oe[456383383]=[0,Ue,t1];var f1=class extends xt{constructor(e){super(e)}},nb=yi(476348187,f1);Oe[476348187]=[0,Ue,YE];var p1=class extends xt{constructor(e){super(e)}},Up=class extends xt{constructor(e){super(e)}},m1=[0,Qe,-1],ib=yi(458105876,class extends xt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[yt];return e=Rn(this,n),t=(function(i,s,r,o){var a=Up;!o&&oo(i)&&(r=0|(s=i.v)[yt]);var l=Wi(s,2);if(i=!1,l==null){if(o)return pp();l=[]}else if(l.constructor===Hi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[yt])):l=[];if(o){if(!l.length)return pp();i||(i=!0,Ko(l))}else i&&(i=!1,Go(l),l=lg(l));return!i&&32&r&&$o(l,32),r=ke(s,r,2,o=new Hi(l,a,rE,void 0)),i||js(s,r),o})(this,t,n,e),!e&&Up&&(t.ra=!0),t}});Oe[458105876]=[0,m1,CE,[!0,ps,[0,oe,-1,Je]],[0,ea,Se,Qe]];var xd=class extends xt{constructor(e){super(e)}},g1=yi(458105758,xd);Oe[458105758]=[0,Ue,oe,m1];var Ac=class extends xt{constructor(e){super(e)}},Fp=[0,RE,-1,Gs],sb=class extends xt{constructor(e){super(e)}},_1=class extends xt{constructor(e){super(e)}},cu=[1,2];_1.prototype.g=Fl([0,cu,me,Fp,me,[0,Xe,Fp]]);var v1=class extends xt{constructor(e){super(e)}},rb=yi(443442058,v1);Oe[443442058]=[0,Ue,oe,Ne,De,Je,-1,Se,De],Oe[514774813]=yd;var y1=class extends xt{constructor(e){super(e)}},ob=yi(516587230,y1);function hu(e,t){return t=t?t.clone():new pd,e.displayNamesLocale!==void 0?re(t,1,Qo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&re(t,1),e.maxResults!==void 0?qi(t,2,e.maxResults):"maxResults"in e&&re(t,2),e.scoreThreshold!==void 0?Tt(t,3,e.scoreThreshold):"scoreThreshold"in e&&re(t,3),e.categoryAllowlist!==void 0?sl(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&re(t,4),e.categoryDenylist!==void 0?sl(t,5,e.categoryDenylist):"categoryDenylist"in e&&re(t,5),t}function x1(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Sd(e,t=-1,n=""){return{categories:e.map((i=>({index:Xn(i,1)??0??-1,score:Ce(i,2)??0,categoryName:je(xe(i,3))??""??"",displayName:je(xe(i,4))??""??""}))),headIndex:t,headName:n}}function ab(e){const t={classifications:Xi(e,VE,1).map((n=>{var i;return Sd(((i=Jt(n,Yg,4))==null?void 0:i.g())??[],Xn(n,2)??0,je(xe(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(nu(n)?n=Number(n):(n=Zo(64,n),n=nu(n)?Number(n):String(n)),n):Jo(n)?typeof n=="number"?Vu(n):Q0(n):void 0})(xe(e,2,void 0,void 0,nl))!=null&&(t.timestampMs=x1(xe(e,2,void 0,void 0,nl)??rg)),t}function S1(e){var o,a;var t=Ds(e,3,di,Is()),n=Ds(e,2,so,Is()),i=Ds(e,1,je,Is()),s=Ds(e,9,je,Is());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:n[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=Jt(e,Tc,4))==null?void 0:o.l())&&(r.boundingBox={originX:Xn(t,1,es)??0,originY:Xn(t,2,es)??0,width:Xn(t,3,es)??0,height:Xn(t,4,es)??0,angle:0}),(a=Jt(e,Tc,4))==null?void 0:a.g().length)for(const l of Jt(e,Tc,4).g())r.keypoints.push({x:xe(l,1,void 0,es,di)??0,y:xe(l,2,void 0,es,di)??0,score:xe(l,4,void 0,es,di)??0,label:je(xe(l,3,void 0,es))??""});return r}function kl(e){const t=[];for(const n of Xi(e,Zg,1))t.push({x:Ce(n,1)??0,y:Ce(n,2)??0,z:Ce(n,3)??0,visibility:Ce(n,4)??0});return t}function Fo(e){const t=[];for(const n of Xi(e,Kg,1))t.push({x:Ce(n,1)??0,y:Ce(n,2)??0,z:Ce(n,3)??0,visibility:Ce(n,4)??0});return t}function Np(e){return Array.from(e,(t=>t>127?t-256:t))}function Bp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Ua;Oe[516587230]=[0,Ue,yd,lu,De],Oe[518928384]=lu;const lb=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function M1(e){if(e)return!0;if(Ua===void 0)try{await WebAssembly.instantiate(lb),Ua=!0}catch{Ua=!1}return Ua}async function Fa(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await M1(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var xr=class{};function E1(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function kp(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function b1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Mt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Op(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=b1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function zp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function oi(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function ns(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}xr.forVisionTasks=function(e,t=!1){return Fa("vision",e??Da``,t)},xr.forTextTasks=function(e,t=!1){return Fa("text",e??Da``,t)},xr.forGenAiTasks=function(e,t=!1){return Fa("genai",e??Da``,t)},xr.forAudioTasks=function(e,t=!1){return Fa("audio",e??Da``,t)},xr.isSimdSupported=function(e=!1){return M1(e)};async function cb(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await kp(r),!self.ModuleFactory||o&&(await kp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Cc(e,t){const n=Jt(e.baseOptions,ll,1)||new ll;typeof t=="string"?(re(n,2,Qo(t)),re(n,1)):t instanceof Uint8Array&&(re(n,1,ku(t,!1)),re(n,2)),At(e.baseOptions,0,1,n)}function Gp(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function ut(e,t){e.C=Math.max(e.C,t)}function Ol(e,t){e.B=new vn,Ln(e.B,2,"PassThroughCalculator"),_e(e.B,"free_memory"),Xt(e.B,"free_memory_unused_out"),Ee(t,"free_memory"),Yn(t,e.B)}function qr(e,t){_e(e.B,t),Xt(e.B,t+"_unused_out")}function zl(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var uu=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,s,r,o,a;if(t){const l=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=Jt(this.baseOptions,ll,1))!=null&&s.g()||(r=Jt(this.baseOptions,ll,1))!=null&&r.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=Jt(c.baseOptions,Ip,3);if(!u){var d=u=new Ip,f=new Tp;Do(d,4,Ka,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new FE,Do(h,2,Ka,d)):(h=u,d=new Tp,Do(h,4,Ka,d))),At(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Cc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Cc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{Cc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=NE(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Gp(this)}finishProcessing(){this.g.finishProcessing(),Gp(this)}close(){this.B=void 0,this.g.closeGraph()}};function hs(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}uu.prototype.close=uu.prototype.close;class hb{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Vp(e,t,n){const i=e.g;if(n=hs(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Hp(e,t){const n=e.g,i=hs(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=hs(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=hs(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new hb(n,i,s,r)}function Md(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function ub(e,t,n,i){return Md(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Hp(e,!0)),n=e.u):(e.A||(e.A=Hp(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function w1(e,t,n){return Md(e,t),e=hs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function T1(e,t,n){Md(e,t),e.B||(e.B=hs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function db(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var A1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=hs(e.createProgram(),"Failed to create WebGL program"),this.X=Vp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Vp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Ii(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function du(e){var t=Ii(e,1);if(!t){if(t=Ii(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Yr(e);var n=Ed(e);if(T1(n,i,C1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function C1(e){let t=Ii(e,2);if(!t){const n=Yr(e);t=R1(e);const i=du(e),s=P1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),fu(e)}return t}function Yr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=hs(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function P1(e){if(e=Yr(e),!Na)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Na=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Na=e.R16F}return Na}function Ed(e){return e.l||(e.l=new A1),e.l}function R1(e){const t=Yr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ii(e,2);return n||(n=w1(Ed(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function fu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Na,We=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Wp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Ii(this,0)}ka(){return!!Ii(this,1)}R(){return!!Ii(this,2)}ja(){return(t=Ii(e=this,0))||(t=du(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return du(this)}N(){return C1(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Yr(this),s=Ed(this);i.activeTexture(i.TEXTURE1),n=w1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=P1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),T1(s,i,n),ub(s,i,!1,(()=>{R1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),fu(this)})),db(s),fu(this)}}e.push(n)}return new We(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Yr(this).deleteTexture(Ii(this,2)),Wp=-1}};We.prototype.close=We.prototype.close,We.prototype.clone=We.prototype.clone,We.prototype.getAsWebGLTexture=We.prototype.N,We.prototype.getAsFloat32Array=We.prototype.ia,We.prototype.getAsUint8Array=We.prototype.ja,We.prototype.hasWebGLTexture=We.prototype.R,We.prototype.hasFloat32Array=We.prototype.ka,We.prototype.hasUint8Array=We.prototype.Fa;var Wp=250;function ni(...e){return e.map((([t,n])=>({start:t,end:n})))}const fb=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Xp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:E1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Mt(this,i||"input_audio",(r=>{Mt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){oi(this,"__graph_config__",(t=>{e(t)})),Mt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Mt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Mt(this,t,(i=>{const[s,r]=Op(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Mt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Mt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Mt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Mt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Mt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Mt(this,t,(i=>{Mt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Mt(this,t,(i=>{zp(this,Object.keys(e),(s=>{zp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Mt(this,n,(s=>{Mt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Mt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Mt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Mt(this,t,(n=>{Mt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Mt(this,n,(i=>{Mt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Mt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){oi(this,e,t),Mt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){ns(this,e,t),Mt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){oi(this,e,t),Mt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){ns(this,e,t),Mt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),oi(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Mt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Xp{get ga(){return this.i}pa(e,t,n){Mt(this,t,(i=>{const[s,r]=Op(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){oi(this,e,t),Mt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){ns(this,e,t),Mt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Xp,ii=class extends fb{};async function Kt(e,t,n){return(async function(i,s,r,o){return cb(i,s,r,o)})(e,n.canvas??(E1()?void 0:document.createElement("canvas")),t,n)}function L1(e,t,n,i){if(e.U){const r=new Jg;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Tt(r,1,(s.left+s.right)/2),Tt(r,2,(s.top+s.bottom)/2),Tt(r,4,s.right-s.left),Tt(r,3,s.bottom-s.top)}else Tt(r,1,.5),Tt(r,2,.5),Tt(r,4,1),Tt(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Tt(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=b1(t);n=Ce(r,3)*a/o,s=Ce(r,4)*o/a,Tt(r,4,n),Tt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function si(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");L1(e,t,n,e.C+1)}function xi(e,t,n,i){var s;if(!((s=e.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");L1(e,t,n,i)}function jr(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new We([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var In=class extends uu{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new A1}l(e,t=!0){if("runningMode"in e&&re(this.baseOptions,2,Ho(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};In.prototype.close=In.prototype.close;var kn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},At(e=this.h=new Bl,0,1,t=new Te),Tt(this.h,2,.5),Tt(this.h,3,.3)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Tt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Tt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},xi(this,e,n,t),this.j}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect_in"),te(e,"detections");const t=new Dn;vi(t,jE,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect_in"),Xt(n,"DETECTIONS:detections"),n.o(t),Yn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=$g(r),this.j.detections.push(S1(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};kn.prototype.detectForVideo=kn.prototype.G,kn.prototype.detect=kn.prototype.F,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=async function(e,t){return Kt(kn,e,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(e,t){return Kt(kn,e,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(e,t){return Kt(kn,e,t)};var bd=ni([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),wd=ni([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Td=ni([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),I1=ni([474,475],[475,476],[476,477],[477,474]),Ad=ni([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Cd=ni([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),D1=ni([469,470],[470,471],[471,472],[472,469]),Pd=ni([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),U1=[...bd,...wd,...Td,...Ad,...Cd,...Pd],F1=ni([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function qp(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var we=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,At(e=this.h=new i1,0,1,t=new Te),this.A=new n1,At(this.h,0,3,this.A),this.u=new Bl,At(this.h,0,2,this.u),qi(this.u,4,1),Tt(this.u,2,.5),Tt(this.A,2,.5),Tt(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numFaces"in e&&qi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Tt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Tt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Tt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return qp(this),si(this,e,t),this.j}G(e,t,n){return qp(this),xi(this,e,n,t),this.j}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect"),te(e,"face_landmarks");const t=new Dn;vi(t,KE,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Yn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=na(r),this.j.faceLandmarks.push(kl(i));ut(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{ut(this,i)})),this.outputFaceBlendshapes&&(te(e,"blendshapes"),Xt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Nl(r),this.j.faceBlendshapes.push(Sd(i.g()??[]));ut(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{ut(this,i)}))),this.outputFacialTransformationMatrixes&&(te(e,"face_geometry"),Xt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=Jt(i=$E(r),zE,2))&&this.j.facialTransformationMatrixes.push({rows:Xn(i,1)??0??0,columns:Xn(i,2)??0??0,data:Ds(i,3,di,Is()).slice()??[]});ut(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};we.prototype.detectForVideo=we.prototype.G,we.prototype.detect=we.prototype.F,we.prototype.setOptions=we.prototype.o,we.createFromModelPath=function(e,t){return Kt(we,e,{baseOptions:{modelAssetPath:t}})},we.createFromModelBuffer=function(e,t){return Kt(we,e,{baseOptions:{modelAssetBuffer:t}})},we.createFromOptions=function(e,t){return Kt(we,e,t)},we.FACE_LANDMARKS_LIPS=bd,we.FACE_LANDMARKS_LEFT_EYE=wd,we.FACE_LANDMARKS_LEFT_EYEBROW=Td,we.FACE_LANDMARKS_LEFT_IRIS=I1,we.FACE_LANDMARKS_RIGHT_EYE=Ad,we.FACE_LANDMARKS_RIGHT_EYEBROW=Cd,we.FACE_LANDMARKS_RIGHT_IRIS=D1,we.FACE_LANDMARKS_FACE_OVAL=Pd,we.FACE_LANDMARKS_CONTOURS=U1,we.FACE_LANDMARKS_TESSELATION=F1;var Rd=ni([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Yp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function jp(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function $p(e,t=!0){const n=[];for(const s of e){var i=Nl(s);e=[];for(const r of i.g())i=t&&Xn(r,1)!=null?Xn(r,1)??0:-1,e.push({score:Ce(r,2)??0,index:i,categoryName:je(xe(r,3))??""??"",displayName:je(xe(r,4))??""??""});n.push(e)}return n}var En=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.j=new o1,0,1,t=new Te),this.u=new _d,At(this.j,0,2,this.u),this.D=new gd,At(this.u,0,3,this.D),this.A=new r1,At(this.u,0,2,this.A),this.h=new ZE,At(this.j,0,3,this.h),Tt(this.A,2,.5),Tt(this.u,4,.5),Tt(this.D,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){var s,r,o,a;if(qi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Tt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Tt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Tt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new gr,n=t,i=hu(e.cannedGesturesClassifierOptions,(s=Jt(this.h,gr,3))==null?void 0:s.l());At(n,0,2,i),At(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((r=Jt(this.h,gr,3))==null||r.g());return e.customGesturesClassifierOptions?(At(n=t=new gr,0,2,i=hu(e.customGesturesClassifierOptions,(o=Jt(this.h,gr,4))==null?void 0:o.l())),At(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=Jt(this.h,gr,4))==null||a.g()),this.l(e)}Ha(e,t){return Yp(this),si(this,e,t),jp(this)}Ia(e,t,n){return Yp(this),xi(this,e,n,t),jp(this)}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect"),te(e,"hand_gestures"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new Dn;vi(t,JE,this.j);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"HAND_GESTURES:hand_gestures"),Xt(n,"LANDMARKS:hand_landmarks"),Xt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Xt(n,"HANDEDNESS:handedness"),n.o(t),Yn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=na(r);const o=[];for(const a of Xi(i,Zg,1))o.push({x:Ce(a,1)??0,y:Ce(a,2)??0,z:Ce(a,3)??0,visibility:Ce(a,4)??0});this.landmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Rr(r);const o=[];for(const a of Xi(i,Kg,1))o.push({x:Ce(a,1)??0,y:Ce(a,2)??0,z:Ce(a,3)??0,visibility:Ce(a,4)??0});this.worldLandmarks.push(o)}ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...$p(i,!1)),ut(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...$p(i)),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Kp(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}En.prototype.recognizeForVideo=En.prototype.Ia,En.prototype.recognize=En.prototype.Ha,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(e,t){return Kt(En,e,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(e,t){return Kt(En,e,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(e,t){return Kt(En,e,t)},En.HAND_CONNECTIONS=Rd;var an=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.h=new _d,0,1,t=new Te),this.u=new gd,At(this.h,0,3,this.u),this.j=new r1,At(this.h,0,2,this.j),qi(this.j,3,1),Tt(this.j,2,.5),Tt(this.u,2,.5),Tt(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numHands"in e&&qi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Tt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Tt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Tt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],si(this,e,t),Kp(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],xi(this,e,n,t),Kp(this)}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect"),te(e,"hand_landmarks"),te(e,"world_hand_landmarks"),te(e,"handedness");const t=new Dn;vi(t,QE,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"LANDMARKS:hand_landmarks"),Xt(n,"WORLD_LANDMARKS:world_hand_landmarks"),Xt(n,"HANDEDNESS:handedness"),n.o(t),Yn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=na(r),this.landmarks.push(kl(i));ut(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Rr(r),this.worldLandmarks.push(Fo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{ut(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=Nl(l);const c=[];for(const h of i.g())c.push({score:Ce(h,2)??0,index:Xn(h,1)??0??-1,categoryName:je(xe(h,3))??""??"",displayName:je(xe(h,4))??""??""});a.push(c)}o.call(r,...a),ut(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};an.prototype.detectForVideo=an.prototype.G,an.prototype.detect=an.prototype.F,an.prototype.setOptions=an.prototype.o,an.createFromModelPath=function(e,t){return Kt(an,e,{baseOptions:{modelAssetPath:t}})},an.createFromModelBuffer=function(e,t){return Kt(an,e,{baseOptions:{modelAssetBuffer:t}})},an.createFromOptions=function(e,t){return Kt(an,e,t)},an.HAND_CONNECTIONS=Rd;var N1=ni([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Zp(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Jp(e){try{if(!e.D)return e.h;e.D(e.h)}finally{zl(e)}}function Ba(e,t){e=na(e),t.push(kl(e))}var pe=class extends In{constructor(e,t){super(new ii(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,At(e=this.j=new u1,0,1,t=new Te),this.I=new gd,At(this.j,0,2,this.I),this.W=new tb,At(this.j,0,3,this.W),this.u=new Bl,At(this.j,0,4,this.u),this.O=new n1,At(this.j,0,5,this.O),this.A=new c1,At(this.j,0,6,this.A),this.M=new h1,At(this.j,0,7,this.M),Tt(this.u,2,.5),Tt(this.u,3,.3),Tt(this.O,2,.5),Tt(this.A,2,.5),Tt(this.A,3,.3),Tt(this.M,2,.5),Tt(this.I,2,.5)}get baseOptions(){return Jt(this.j,Te,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Tt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Tt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Tt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Tt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Tt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Tt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Tt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Zp(this),si(this,e,i),Jp(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Zp(this),xi(this,e,s,t),Jp(this)}m(){var e=new Un;Ee(e,"input_frames_image"),te(e,"pose_landmarks"),te(e,"pose_world_landmarks"),te(e,"face_landmarks"),te(e,"left_hand_landmarks"),te(e,"left_hand_world_landmarks"),te(e,"right_hand_landmarks"),te(e,"right_hand_world_landmarks");const t=new Dn,n=new Mp;Ln(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))re(s,2,bl(r,0,Wo));else{if(!(typeof r=="string"||r instanceof fi||Nu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");os(s,2,ku(r,!1),Ws())}})(n,this.j.g());const i=new vn;Ln(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Ju(i,8,Mp,n),_e(i,"IMAGE:input_frames_image"),Xt(i,"POSE_LANDMARKS:pose_landmarks"),Xt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Xt(i,"FACE_LANDMARKS:face_landmarks"),Xt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Xt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Xt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Xt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Yn(e,i),Ol(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ba(s,this.h.poseLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Rr(s),o.push(Fo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{ut(this,s)})),this.outputPoseSegmentationMasks&&(Xt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),qr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[jr(this,s,!0,!this.D)],ut(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],ut(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ba(s,this.h.faceLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{ut(this,s)})),this.outputFaceBlendshapes&&(te(e,"extra_blendshapes"),Xt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Nl(s),o.push(Sd(s.g()??[]))),ut(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{ut(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ba(s,this.h.leftHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Rr(s),o.push(Fo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ba(s,this.h.rightHandLandmarks),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{ut(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Rr(s),o.push(Fo(s)),ut(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{ut(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};pe.prototype.detectForVideo=pe.prototype.G,pe.prototype.detect=pe.prototype.F,pe.prototype.setOptions=pe.prototype.o,pe.createFromModelPath=function(e,t){return Kt(pe,e,{baseOptions:{modelAssetPath:t}})},pe.createFromModelBuffer=function(e,t){return Kt(pe,e,{baseOptions:{modelAssetBuffer:t}})},pe.createFromOptions=function(e,t){return Kt(pe,e,t)},pe.HAND_CONNECTIONS=Rd,pe.POSE_CONNECTIONS=N1,pe.FACE_LANDMARKS_LIPS=bd,pe.FACE_LANDMARKS_LEFT_EYE=wd,pe.FACE_LANDMARKS_LEFT_EYEBROW=Td,pe.FACE_LANDMARKS_LEFT_IRIS=I1,pe.FACE_LANDMARKS_RIGHT_EYE=Ad,pe.FACE_LANDMARKS_RIGHT_EYEBROW=Cd,pe.FACE_LANDMARKS_RIGHT_IRIS=D1,pe.FACE_LANDMARKS_FACE_OVAL=Pd,pe.FACE_LANDMARKS_CONTOURS=U1,pe.FACE_LANDMARKS_TESSELATION=F1;var On=class extends In{constructor(e,t){super(new ii(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},At(e=this.h=new d1,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return At(this.h,0,2,hu(e,Jt(this.h,pd,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},si(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},xi(this,e,n,t),this.j}m(){var e=new Un;Ee(e,"input_image"),Ee(e,"norm_rect"),te(e,"classifications");const t=new Dn;vi(t,eb,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),_e(n,"IMAGE:input_image"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"CLASSIFICATIONS:classifications"),n.o(t),Yn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=ab(HE(i)),ut(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.prototype.classifyForVideo=On.prototype.ta,On.prototype.classify=On.prototype.sa,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(e,t){return Kt(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return Kt(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return Kt(On,e,t)};var bn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),this.h=new f1,this.embeddings={embeddings:[]},At(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){var t=this.h,n=Jt(this.h,Lp,2);return n=n?n.clone():new Lp,e.l2Normalize!==void 0?re(n,1,Ho(e.l2Normalize)):"l2Normalize"in e&&re(n,1),e.quantize!==void 0?re(n,2,Ho(e.quantize)):"quantize"in e&&re(n,2),At(t,0,2,n),this.l(e)}za(e,t){return si(this,e,t),this.embeddings}Aa(e,t,n){return xi(this,e,n,t),this.embeddings}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect"),te(e,"embeddings_out");const t=new Dn;vi(t,nb,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Yn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=qE(i),this.embeddings=(function(r){return{embeddings:Xi(r,XE,1).map((o=>{var c,h;const a={headIndex:Xn(o,3)??0??-1,headName:je(xe(o,4))??""??""};var l=o.v;return hg(l,0|l[yt],Rp,Ec(o,1))!==void 0?(o=Ds(o=Jt(o,Rp,Ec(o,1),void 0),1,di,Is()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=Jt(o,WE,Ec(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:x1(xe(r,2,void 0,void 0,nl)??rg)}})(i),ut(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Bp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Bp(Np(e.quantizedEmbedding),Np(t.quantizedEmbedding))}return e},bn.prototype.embedForVideo=bn.prototype.Aa,bn.prototype.embed=bn.prototype.za,bn.prototype.setOptions=bn.prototype.o,bn.createFromModelPath=function(e,t){return Kt(bn,e,{baseOptions:{modelAssetPath:t}})},bn.createFromModelBuffer=function(e,t){return Kt(bn,e,{baseOptions:{modelAssetBuffer:t}})},bn.createFromOptions=function(e,t){return Kt(bn,e,t)};var pu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function pb(e){var n,i;const t=(function(s){return Xi(s,vn,1)})(e.ca()).filter((s=>(je(xe(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=Jt(t[0],Dn,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{e.u[Number(r)]=je(xe(s,1))??""}))}function Qp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function tm(e){try{const t=new pu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{zl(e)}}pu.prototype.close=pu.prototype.close;var pn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new xd,this.A=new p1,At(this.h,0,3,this.A),At(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?re(this.h,2,Qo(e.displayNamesLocale)):"displayNamesLocale"in e&&re(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){pb(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Qp(this),si(this,e,i),tm(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Qp(this),xi(this,e,s,t),tm(this)}Da(){return this.u}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect");const t=new Dn;vi(t,g1,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),n.o(t),Yn(e,n),Ol(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),Xt(n,"CONFIDENCE_MASKS:confidence_masks"),qr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>jr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),Xt(n,"CATEGORY_MASK:category_mask"),qr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=jr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),te(e,"quality_scores"),Xt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};pn.prototype.getLabels=pn.prototype.Da,pn.prototype.segmentForVideo=pn.prototype.La,pn.prototype.segment=pn.prototype.segment,pn.prototype.setOptions=pn.prototype.o,pn.createFromModelPath=function(e,t){return Kt(pn,e,{baseOptions:{modelAssetPath:t}})},pn.createFromModelBuffer=function(e,t){return Kt(pn,e,{baseOptions:{modelAssetBuffer:t}})},pn.createFromOptions=function(e,t){return Kt(pn,e,t)};var mu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};mu.prototype.close=mu.prototype.close;var ai=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new xd,this.u=new p1,At(this.h,0,3,this.u),At(e=this.h,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new _1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Ac;os(r,3,Ho(!0),!1),os(r,1,Po(t.keypoint.x),0),os(r,2,Po(t.keypoint.y),0),Do(i,1,cu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new sb;for(r of t.scribble)os(t=new Ac,3,Ho(!0),!1),os(t,1,Po(r.x),0),os(t,2,Po(r.y),0),Ju(a,1,Ac,t);Do(i,2,cu,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),si(this,e,s);t:{try{const a=new mu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{zl(this)}o=void 0}return o}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"roi_in"),Ee(e,"norm_rect_in");const t=new Dn;vi(t,g1,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),_e(n,"IMAGE:image_in"),_e(n,"ROI:roi_in"),_e(n,"NORM_RECT:norm_rect_in"),n.o(t),Yn(e,n),Ol(this,e),this.outputConfidenceMasks&&(te(e,"confidence_masks"),Xt(n,"CONFIDENCE_MASKS:confidence_masks"),qr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>jr(this,r,!0,!this.j))),ut(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],ut(this,i)}))),this.outputCategoryMask&&(te(e,"category_mask"),Xt(n,"CATEGORY_MASK:category_mask"),qr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=jr(this,i,!1,!this.j),ut(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,ut(this,i)}))),te(e,"quality_scores"),Xt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,ut(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ai.prototype.segment=ai.prototype.segment,ai.prototype.setOptions=ai.prototype.o,ai.createFromModelPath=function(e,t){return Kt(ai,e,{baseOptions:{modelAssetPath:t}})},ai.createFromModelBuffer=function(e,t){return Kt(ai,e,{baseOptions:{modelAssetBuffer:t}})},ai.createFromOptions=function(e,t){return Kt(ai,e,t)};var zn=class extends In{constructor(e,t){super(new ii(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},At(e=this.h=new v1,0,1,t=new Te)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?re(this.h,2,Qo(e.displayNamesLocale)):"displayNamesLocale"in e&&re(this.h,2),e.maxResults!==void 0?qi(this.h,3,e.maxResults):"maxResults"in e&&re(this.h,3),e.scoreThreshold!==void 0?Tt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&re(this.h,4),e.categoryAllowlist!==void 0?sl(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&re(this.h,5),e.categoryDenylist!==void 0?sl(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&re(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},xi(this,e,n,t),this.j}m(){var e=new Un;Ee(e,"input_frame_gpu"),Ee(e,"norm_rect"),te(e,"detections");const t=new Dn;vi(t,rb,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),_e(n,"IMAGE:input_frame_gpu"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"DETECTIONS:detections"),n.o(t),Yn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=$g(r),this.j.detections.push(S1(i));ut(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{ut(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zn.prototype.detectForVideo=zn.prototype.G,zn.prototype.detect=zn.prototype.F,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=async function(e,t){return Kt(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return Kt(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return Kt(zn,e,t)};var gu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function em(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function nm(e){try{const t=new gu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{zl(e)}}gu.prototype.close=gu.prototype.close;var wn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,At(e=this.h=new y1,0,1,t=new Te),this.A=new h1,At(this.h,0,3,this.A),this.j=new c1,At(this.h,0,2,this.j),qi(this.j,4,1),Tt(this.j,2,.5),Tt(this.A,2,.5),Tt(this.h,4,.5)}get baseOptions(){return Jt(this.h,Te,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numPoses"in e&&qi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Tt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Tt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Tt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,em(this),si(this,e,i),nm(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,em(this),xi(this,e,s,t),nm(this)}m(){var e=new Un;Ee(e,"image_in"),Ee(e,"norm_rect"),te(e,"normalized_landmarks"),te(e,"world_landmarks"),te(e,"segmentation_masks");const t=new Dn;vi(t,ob,this.h);const n=new vn;Ln(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),_e(n,"IMAGE:image_in"),_e(n,"NORM_RECT:norm_rect"),Xt(n,"NORM_LANDMARKS:normalized_landmarks"),Xt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Yn(e,n),Ol(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=na(r),this.landmarks.push(kl(i));ut(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],ut(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Rr(r),this.worldLandmarks.push(Fo(i));ut(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],ut(this,i)})),this.outputSegmentationMasks&&(Xt(n,"SEGMENTATION_MASK:segmentation_masks"),qr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>jr(this,r,!0,!this.u))),ut(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],ut(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wn.prototype.detectForVideo=wn.prototype.G,wn.prototype.detect=wn.prototype.F,wn.prototype.setOptions=wn.prototype.o,wn.createFromModelPath=function(e,t){return Kt(wn,e,{baseOptions:{modelAssetPath:t}})},wn.createFromModelBuffer=function(e,t){return Kt(wn,e,{baseOptions:{modelAssetBuffer:t}})},wn.createFromOptions=function(e,t){return Kt(wn,e,t)},wn.POSE_CONNECTIONS=N1;const mb="galaxy-tree-mediapipe-",B1="galaxy-tree-mediapipe-v0.10.35",im="./mediapipe/wasm",gb="./mediapipe/hand_landmarker.task",Pc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Rc={loader:5e4,wasm:1e6,model:1e6};async function _b(e){if(!(!(e!=null&&e.keys)||!(e!=null&&e.delete)))try{const t=await e.keys();await Promise.all(t.filter(n=>n.startsWith(mb)&&n!==B1).map(n=>e.delete(n)))}catch{}}async function vb(e,t){if(!(e!=null&&e.open))return null;t.cleaned||(t.cleaned=!0,await _b(e));try{return await e.open(B1)}catch{return null}}async function yb(e,{expectedBytes:t=0,onChunk:n}={}){var h,u,d;const i=Number((u=(h=e==null?void 0:e.headers)==null?void 0:h.get)==null?void 0:u.call(h,"content-length"))||0,s=Math.max(i,t||0);if(!((d=e==null?void 0:e.body)!=null&&d.getReader)){const f=new Uint8Array(await e.arrayBuffer()),m=Math.max(s,f.byteLength);return n==null||n(f.byteLength,m),f}const r=e.body.getReader(),o=[];let a=0;for(;;){const{done:f,value:m}=await r.read();if(f)break;if(m!=null&&m.byteLength){o.push(m),a+=m.byteLength;const _=Math.max(s,a);n==null||n(Math.min(a,_),_)}}const l=new Uint8Array(a);let c=0;for(const f of o)l.set(f,c),c+=f.byteLength;return l}async function xb(e,{fetchFn:t,timeoutMs:n=25e3,expectedBytes:i=0,minBytes:s=1,onChunk:r}){var l,c,h,u,d,f;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const o=new AbortController,a=setTimeout(()=>o.abort(new Error("Request timeout")),n);try{const m=await t(e,{signal:o.signal}),_=(((c=(l=m==null?void 0:m.headers)==null?void 0:l.get)==null?void 0:c.call(l,"content-type"))||"").toLowerCase();if(!(m!=null&&m.ok)||_.includes("text/html"))throw(f=(u=(h=m==null?void 0:m.body)==null?void 0:h.cancel)==null?void 0:(d=u.call(h)).catch)==null||f.call(d,()=>{}),new Error(`无效资源响应 (${(m==null?void 0:m.status)||0}): ${e}`);const g=await yb(m,{expectedBytes:i,onChunk:r});if(g.byteLength<s)throw new Error(`模型文件大小异常 (${g.byteLength})`);return g}finally{clearTimeout(a)}}function Sb({fetchFn:e=(i=>(i=globalThis.fetch)==null?void 0:i.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:n=25e3}={}){const s=new Map,r=new Map,o={cleaned:!1};async function a({cacheKey:c,url:h,expectedBytes:u=0,minBytes:d=1,contentType:f="application/octet-stream",onProgress:m}){if(s.has(c)){const p=s.get(c);return m==null||m(p.byteLength,p.byteLength),p}if(r.has(c)){const p=r.get(c);return m&&(p.listeners.add(m),p.loaded>0&&m(p.loaded,p.total)),p.promise}const _={loaded:0,total:u||d,listeners:new Set(m?[m]:[]),promise:null},g=(p,w)=>{_.loaded=p,_.total=w;for(const y of _.listeners)y(p,w)};_.promise=(async()=>{const p=`./mediapipe-cache/${c}`,w=await vb(t,o);if(w)try{const v=await w.match(p);if(v){const P=new Uint8Array(await v.arrayBuffer());if(P.byteLength>=d)return s.set(c,P),g(P.byteLength,P.byteLength),P}}catch{}const y=await xb(h,{fetchFn:e,timeoutMs:n,expectedBytes:u,minBytes:d,onChunk:g});if(s.set(c,y),w&&typeof Response<"u")try{await w.put(p,new Response(y,{headers:{"Content-Type":f,"Content-Length":String(y.byteLength)}}))}catch{}return g(y.byteLength,y.byteLength),y})(),r.set(c,_);try{return await _.promise}finally{r.delete(c),_.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:Pc[c]||322044},{loaded:0,total:Pc[h]||11153617},{loaded:0,total:Pc["hand_landmarker.task"]}];let f=0,m=-1;const _=()=>{if(!u)return;const P=d.reduce((A,S)=>A+S.loaded,0),M=Math.max(1,d.reduce((A,S)=>A+S.total,0));let E=Math.floor(P/M*100);E=f<d.length?Math.min(99,Math.max(0,E)):100,E!==m&&(m=E,u(E))},g=(P,M)=>M.then(E=>(d[P].loaded=E.byteLength,d[P].total=E.byteLength,f++,_(),E)),p=P=>(M,E)=>{d[P].loaded=M,d[P].total=Math.max(d[P].total,E),_()},[w,y,v]=await Promise.all([g(0,a({cacheKey:c,url:`${im}/${c}`,expectedBytes:d[0].total,minBytes:Rc.loader,contentType:"application/javascript",onProgress:p(0)})),g(1,a({cacheKey:h,url:`${im}/${h}`,expectedBytes:d[1].total,minBytes:Rc.wasm,contentType:"application/wasm",onProgress:p(1)})),g(2,a({cacheKey:"hand_landmarker.task",url:gb,expectedBytes:d[2].total,minBytes:Rc.model,contentType:"application/octet-stream",onProgress:p(2)}))]);return{loaderBytes:w,wasmBytes:y,modelBytes:v}}return{loadAsset:a,loadBundle:l}}const sm=Sb(),ka=[3,2,1],Mb=140,Eb=2200,bb=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class wb{constructor(t={}){var n;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((n=this.previewCanvas)==null?void 0:n.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");if(!await NS())throw new Error("未获得摄像头权限，请在系统设置中允许本应用使用相机");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(i=>{this.onStateChange({active:!1,loading:!0,progress:i,message:i>=100?"初始化手势引擎…":`加载模型 ${i}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(n){this.stop(),this.loading=!1;const i=this._friendlyError(n);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await xr.forVisionTasks(""),n=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:n,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var n;if(this.preloadScheduled||this.handLandmarker||(n=navigator.connection)!=null&&n.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await sm.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:n,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await sm.loadBundle({loaderFile:n,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await an.createFromOptions(c,h("GPU"))}catch{return await an.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const n=(t==null?void 0:t.name)||"";return n==="NotAllowedError"||n==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":n==="NotFoundError"||n==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":n==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,n){t===this.lastLabelText&&n===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=n,this.onGestureLabel(t,n))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),n=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,a*2.2));const c=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(c,t),this.previewVisible&&this._drawSkeleton(c)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||n)&&this.onFrame(this.handState,i)}_processLandmarks(t,n){var A,S;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let c=0,h=0;for(const[x,C]of l.entries()){const I=Math.hypot(t[C].x-o.x,t[C].y-o.y);c+=I;const L=t[C-2],D=Math.hypot(L.x-o.x,L.y-o.y);I-D>a*.2&&(h|=1<<x)}const u=c/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,m=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,n),_=(t[4].x+t[8].x)*.5,g=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-_-.1)/.8)),w=Math.max(0,Math.min(1,(g-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=w),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const y=(A=this.video)!=null&&A.videoWidth&&((S=this.video)!=null&&S.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,v=Math.hypot((t[9].x-o.x)*y,t[9].y-o.y),P=Math.hypot((t[5].x-t[17].x)*y,t[5].y-t[17].y),M=Math.max(v,P*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=M:Math.abs(M-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(M-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let E="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const x=!this.isPinching;this.isPinching=!0;const C=this.handState.ndcX,I=this.handState.ndcY;this.hasPhotos()?(E="捏合 · 聚焦照片",x&&this.onPinchGrab(C,I)):(E="捏合 · 撒落星光",n-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=n,this.onPinchSpark(C,I))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?n-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=n:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:m||f===3?(E=m||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(E="张掌 · 星云散开",this._debounceMode("SCATTER",n)):u<1.18?(E="握拳 · 聚合成树",this._debounceMode("TREE",n)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(E,!0)}_trackFireworksGesture(t,n){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(n>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=n;else if(t!==i.pose&&n-i.since>=Mb&&(i.pose=t,t===ka[i.step]?i.step++:i.step=t===ka[0]?1:0,i.deadline=n+Eb,i.step===ka.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${ka[i.step]}`:""}_debounceMode(t,n){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=n;return}n-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=n+900)}_drawSkeleton(t){const n=this.previewCanvas,i=this.previewCtx;if(!(!n||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,n.width,n.height),this.hadSkeleton=!1);return}i.clearRect(0,0,n.width,n.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of bb){const o=(1-t[s].x)*n.width,a=t[s].y*n.height,l=(1-t[r].x)*n.width,c=t[r].y*n.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*n.width,o=t[s].y*n.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,n;this.stop(),(n=(t=this.handLandmarker)==null?void 0:t.close)==null||n.call(t),this.handLandmarker=null}}const Tb="GalaxyTreePhotosDB",Gn="photos",Ab=1;function cl(e,{maxSide:t=1024,quality:n=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const f=u.toDataURL("image/jpeg",n),m=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-m;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(e)})}const rm="galaxy_tree_photos_fallback",Cb=3.5*1024*1024;class Pb{constructor(t=globalThis.localStorage){this.storage=t,this.db=null,this.memory=[],this.persistent=null,this.lastError=""}async init(){if(!("indexedDB"in window)){this.persistent=!1,this.lastError="浏览器不支持 IndexedDB";return}try{this.db=await new Promise((t,n)=>{const i=indexedDB.open(Tb,Ab);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(Gn)||r.createObjectStore(Gn,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}_readFallback(){var t,n;try{const i=JSON.parse(((n=(t=this.storage)==null?void 0:t.getItem)==null?void 0:n.call(t,rm))||"null");return Array.isArray(i)?i:[]}catch{return[]}}_writeFallback(t){try{return this.storage.setItem(rm,JSON.stringify(t)),!0}catch{return!1}}async getAll(){if(!this.db){const t=this._readFallback();return t.length?t:[...this.memory]}return new Promise(t=>{try{const i=this.db.transaction(Gn,"readonly").objectStore(Gn).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}})}async add(t){if(this.memory.push(t),!this.db){const n=this._readFallback().filter(r=>r.id!==t.id);if(n.push(t),JSON.stringify(n).length>Cb)return this.lastError="本地存储空间不足",!1;const s=this._writeFallback(n);return s||(this.lastError="本地存储写入被拒绝"),this.persistent=s?"fallback":!1,s}return new Promise(n=>{let i=!1;const s=(r,o="")=>{i||(i=!0,r||(this.persistent=!1,this.lastError=o||"数据库写入失败"),n(r))};try{const r=this.db.transaction(Gn,"readwrite");r.objectStore(Gn).put(t),r.oncomplete=()=>s(!0),r.onerror=()=>{var o;return s(!1,(o=r.error)==null?void 0:o.message)},r.onabort=()=>s(!1,"写入被中断")}catch(r){s(!1,r==null?void 0:r.message)}})}async has(t){return this.db?new Promise(n=>{try{const s=this.db.transaction(Gn,"readonly").objectStore(Gn).get(t);s.onsuccess=()=>n(!!s.result),s.onerror=()=>n(!1)}catch{n(!1)}}):this._readFallback().some(n=>n.id===t)}async remove(t){if(this.memory=this.memory.filter(n=>n.id!==t),!this.db){this._writeFallback(this._readFallback().filter(n=>n.id!==t));return}return new Promise(n=>{try{const i=this.db.transaction(Gn,"readwrite");i.objectStore(Gn).delete(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async clear(){if(this.memory=[],!this.db){this._writeFallback([]);return}return new Promise(t=>{try{const n=this.db.transaction(Gn,"readwrite");n.objectStore(Gn).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}}const Rb="https://zpqbbawremufcxxszgde.supabase.co",Lb="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",cn=25,k1="galaxy_tree_share_identity",Ld=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,O1=/^[a-f0-9]{64}$/,z1=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),om=()=>z1(crypto.getRandomValues(new Uint8Array(32))),am=async e=>z1(new Uint8Array(await crypto.subtle.digest("SHA-256",e)));function G1(e,t){try{return JSON.parse(e.getItem(t))}catch{return null}}function lm(e,t,n){try{e.setItem(t,JSON.stringify(n))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function V1(e=localStorage){const t=G1(e,k1);return Ld.test(t==null?void 0:t.browserId)&&O1.test(t==null?void 0:t.browserKey)?t:null}async function hl(e){const t=new AbortController,n=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(Rb+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:Lb},body:JSON.stringify({protocolVersion:1,...e}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(n)}}const Ib="https://qianshuiyuo.github.io/galaxy-christmas-tree/";function Id(e,t=location.href){const n=/^https?:/i.test(t)?t:Ib,i=new URL(n);return i.search="",i.hash="",e&&i.searchParams.set("s",e),i.href}async function Db(e,{request:t=hl}={}){if(!Ld.test(e))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:n}=await t({action:"read",shareId:e});if(!Array.isArray(n==null?void 0:n.photos)||n.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return n}async function Ub(e,{maxSide:t=200,quality:n=.55,maxBytes:i=12*1024}={}){const s=await(await fetch(e)).blob(),{dataUrl:r}=await cl(s,{maxSide:t,quality:n,maxBytes:i});return r}async function Fb(e){const t=await(await fetch(e)).blob(),{dataUrl:n}=await cl(t,{maxSide:900,quality:.7,maxBytes:300*1024});return n}async function Nb({greeting:e,blessing:t,themeId:n,photos:i=[]},{storage:s=localStorage,compress:r=Fb,request:o=hl,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>cn)throw new Error(`最多选择 ${cn} 张照片`);const l={greeting:e,blessing:t,themeId:n,photos:[],files:[]},c=new Map;for(const[_,g]of i.entries()){a("正在整理照片 "+(_+1)+" / "+i.length+"…");const p=await r(g),w=Uint8Array.from(atob(p.split(",")[1]),P=>P.charCodeAt(0)),y=await am(w);let v=c.get(y);if(!v){const P={fileId:"photo-"+(c.size+1),bytes:w.length,sha256:y};v={file:P,dataUrl:p},c.set(y,v),l.files.push(P)}l.photos.push({fileId:v.file.fileId})}let h=V1(s);h||(h={browserId:crypto.randomUUID(),browserKey:om()},lm(s,k1,h));const u=await am(new TextEncoder().encode(JSON.stringify(l))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=G1(s,d);(!Ld.test(f==null?void 0:f.shareId)||!O1.test(f==null?void 0:f.managementKey))&&(f={shareId:crypto.randomUUID(),managementKey:om()},lm(s,d,f));const m={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:_}=await o({action:"begin",...m,manifest:l}),g=new Set(_);for(const{file:w,dataUrl:y}of c.values())g.has(w.fileId)||(a("正在上传照片 "+(g.size+1)+" / "+c.size+"…"),await o({action:"upload",...m,fileId:w.fileId,dataUrl:y}),g.add(w.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...m});return s.removeItem(d),p}catch(_){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(_.message)&&s.removeItem(d),_}}const _u=1,No=6,br=16,Ps=240,cm=120*1024,H1=1800,Bb="data:image/jpeg;base64,",Dd=new TextEncoder,W1=new TextDecoder;function ul(e){let t="";for(let i=0;i<e.length;i+=32768)t+=String.fromCharCode.apply(null,e.subarray(i,i+32768));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function X1(e){const t=String(e).replace(/-/g,"+").replace(/_/g,"/"),n=t+"=".repeat((4-t.length%4)%4),i=atob(n),s=new Uint8Array(i.length);for(let r=0;r<i.length;r+=1)s[r]=i.charCodeAt(r);return s}async function q1(e){if(typeof CompressionStream!="function")return null;try{const t=new Blob([e]).stream().pipeThrough(new CompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}async function Y1(e){if(typeof DecompressionStream!="function")return null;try{const t=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(t).arrayBuffer())}catch{return null}}const mn=(e,t)=>String(e??"").replace(/\s+/g," ").trim().slice(0,t);function Gl(e){return typeof e=="string"&&e.startsWith(Bb)&&e.length<120*1024}async function kb({shareId:e="",name:t="",message:n="",photos:i=[]}){const s=(Array.isArray(i)?i:[]).filter(Gl).slice(0,No),r=s.slice(),o=c=>JSON.stringify([_u,String(e||"").slice(0,64),mn(t,br),mn(n,Ps),c,Date.now()]);let a=null,l=r.length;for(let c=0;c<=s.length;c+=1){const h=o(r),u=Dd.encode(h),d=await q1(u);if(a=d?`z${ul(d)}`:`r${ul(u)}`,a.length<=cm||!r.length)break;r.pop(),l=r.length}return{code:a,acceptedPhotos:l,droppedPhotos:s.length-l,tooLong:a.length>cm,qrFriendly:a.length<=H1}}async function Ob(e){if(typeof e!="string"||e.length<8)return null;const t=e[0];if(t!=="z"&&t!=="r")return null;try{const n=X1(e.slice(1)),i=t==="z"?await Y1(n):n;if(!i)return null;const s=JSON.parse(W1.decode(i));if(!Array.isArray(s)||s[0]!==_u)return null;const[,r,o,a,l,c]=s,h=Array.isArray(l)?l.filter(Gl).slice(0,No):[];return!a&&!h.length?null:{version:_u,shareId:typeof r=="string"?r:"",name:mn(o,br),message:mn(a,Ps),photos:h,createdAt:Number(c)||Date.now(),code:e}}catch{return null}}function j1(e){try{const t=new URL(e);for(const i of["reply","c"]){const s=t.searchParams.get(i);if(s)return s}const n=t.hash.replace(/^#/,"");if(n){const i=new URLSearchParams(n);for(const s of["reply","c","gift"]){const r=i.get(s);if(r)return r}if(/^[zr][A-Za-z0-9_-]{16,}$/.test(n))return n}}catch{}return null}const dl=1800;function zb(e,t=(n=>(n=globalThis.location)==null?void 0:n.href)()||""){try{const i=new URL(t);return i.search="",i.hash="",e.length<=dl?i.searchParams.set("reply",e):i.hash=`reply=${e}`,i.href}catch{return`${t}${e.length<=dl?`?reply=${e}`:`#reply=${e}`}`}}async function Gb(e){var i;const t=`${e.createdAt}|${e.name}|${e.message}|${e.photos.length}|${(e.photos[0]||"").slice(-32)}`;if((i=globalThis.crypto)!=null&&i.subtle){const s=await crypto.subtle.digest("SHA-256",Dd.encode(t));return Array.from(new Uint8Array(s).slice(0,8),r=>r.toString(16).padStart(2,"0")).join("")}let n=0;for(let s=0;s<t.length;s+=1)n=n*31+t.charCodeAt(s)|0;return Math.abs(n).toString(16)}const $1=2,K1=6,Vb=160*1024;async function Z1({greeting:e="",blessing:t=null,themeId:n="",photos:i=[]}){const s=(Array.isArray(i)?i:[]).filter(Gl).slice(0,K1),r=s.slice(),o=()=>JSON.stringify([$1,mn(e,40),t&&typeof t=="object"?{to:mn(t.to,40),lines:(Array.isArray(t.lines)?t.lines:[]).map(l=>mn(l,60)).filter(Boolean).slice(0,8),sender:mn(t.sender,16),fireworkText:mn(t.fireworkText,24)}:null,String(n||"").slice(0,24),r,Date.now()]);let a=null;for(;;){const l=Dd.encode(o()),c=await q1(l);if(a=c?`z${ul(c)}`:`r${ul(l)}`,a.length<=Vb||!r.length)break;r.shift()}return{code:a,acceptedPhotos:r.length,droppedPhotos:s.length-r.length,qrFriendly:a.length<=H1}}async function J1(e){if(typeof e!="string"||e.length<8)return null;const t=e[0];if(t!=="z"&&t!=="r")return null;try{const n=X1(e.slice(1)),i=t==="z"?await Y1(n):n;if(!i)return null;const s=JSON.parse(W1.decode(i));if(!Array.isArray(s)||s[0]!==$1)return null;const[,r,o,a,l]=s,c=Array.isArray(l)?l.filter(Gl).slice(0,K1):[];return{greeting:mn(r,40)||"Merry Christmas",blessing:o&&typeof o=="object"?{to:mn(o.to,40),lines:(Array.isArray(o.lines)?o.lines:[]).map(h=>mn(h,60)).filter(Boolean).slice(0,8),sender:mn(o.sender,16),fireworkText:mn(o.fireworkText,24)}:null,themeId:String(a||""),photos:c.map((h,u)=>({id:`local-${u}`,url:h}))}}catch{return null}}function hm(e){try{const t=new URL(e),n=t.searchParams.get("tree");if(n)return n;const i=t.hash.replace(/^#/,"");return i&&new URLSearchParams(i).get("tree")||null}catch{return null}}function Q1(e,t=(n=>(n=globalThis.location)==null?void 0:n.href)()||""){try{const i=new URL(t);return i.search="",i.hash="",e.length<=dl?i.searchParams.set("tree",e):i.hash=`tree=${e}`,i.href}catch{return`${t}${e.length<=dl?`?tree=${e}`:`#tree=${e}`}`}}function Hb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var _r={},Lc,um;function Wb(){return um||(um=1,Lc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Lc}var Ic={},is={},dm;function Ks(){if(dm)return is;dm=1;let e;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return is.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},is.getSymbolTotalCodewords=function(i){return t[i]},is.getBCHDigit=function(n){let i=0;for(;n!==0;)i++,n>>>=1;return i},is.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');e=i},is.isKanjiModeEnabled=function(){return typeof e<"u"},is.toSJIS=function(i){return e(i)},is}var Dc={},fm;function Ud(){return fm||(fm=1,(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},e.from=function(i,s){if(e.isValid(i))return i;try{return t(i)}catch{return s}}})(Dc)),Dc}var Uc,pm;function Xb(){if(pm)return Uc;pm=1;function e(){this.buffer=[],this.length=0}return e.prototype={get:function(t){const n=Math.floor(t/8);return(this.buffer[n]>>>7-t%8&1)===1},put:function(t,n){for(let i=0;i<n;i++)this.putBit((t>>>n-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),t&&(this.buffer[n]|=128>>>this.length%8),this.length++}},Uc=e,Uc}var Fc,mm;function qb(){if(mm)return Fc;mm=1;function e(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return e.prototype.set=function(t,n,i,s){const r=t*this.size+n;this.data[r]=i,s&&(this.reservedBit[r]=!0)},e.prototype.get=function(t,n){return this.data[t*this.size+n]},e.prototype.xor=function(t,n,i){this.data[t*this.size+n]^=i},e.prototype.isReserved=function(t,n){return this.reservedBit[t*this.size+n]},Fc=e,Fc}var Nc={},gm;function Yb(){return gm||(gm=1,(function(e){const t=Ks().getSymbolSize;e.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},e.getPositions=function(i){const s=[],r=e.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(Nc)),Nc}var Bc={},_m;function jb(){if(_m)return Bc;_m=1;const e=Ks().getSymbolSize,t=7;return Bc.getPositions=function(i){const s=e(i);return[[0,0],[s-t,0],[0,s-t]]},Bc}var kc={},vm;function $b(){return vm||(vm=1,(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},e.from=function(s){return e.isValid(s)?parseInt(s,10):void 0},e.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let u=0;u<r;u++){a=l=0,c=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(d,u),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},e.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},e.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},e.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function n(i,s,r){switch(i){case e.Patterns.PATTERN000:return(s+r)%2===0;case e.Patterns.PATTERN001:return s%2===0;case e.Patterns.PATTERN010:return r%3===0;case e.Patterns.PATTERN011:return(s+r)%3===0;case e.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case e.Patterns.PATTERN101:return s*r%2+s*r%3===0;case e.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case e.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}e.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,n(s,l,a))},e.getBestMask=function(s,r){const o=Object.keys(e.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),e.applyMask(c,s);const h=e.getPenaltyN1(s)+e.getPenaltyN2(s)+e.getPenaltyN3(s)+e.getPenaltyN4(s);e.applyMask(c,s),h<l&&(l=h,a=c)}return a}})(kc)),kc}var Oa={},ym;function t_(){if(ym)return Oa;ym=1;const e=Ud(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],n=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Oa.getBlocksCount=function(s,r){switch(r){case e.L:return t[(s-1)*4+0];case e.M:return t[(s-1)*4+1];case e.Q:return t[(s-1)*4+2];case e.H:return t[(s-1)*4+3];default:return}},Oa.getTotalCodewordsCount=function(s,r){switch(r){case e.L:return n[(s-1)*4+0];case e.M:return n[(s-1)*4+1];case e.Q:return n[(s-1)*4+2];case e.H:return n[(s-1)*4+3];default:return}},Oa}var Oc={},Mo={},xm;function Kb(){if(xm)return Mo;xm=1;const e=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)e[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)e[s]=e[s-255]})(),Mo.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},Mo.exp=function(i){return e[i]},Mo.mul=function(i,s){return i===0||s===0?0:e[t[i]+t[s]]},Mo}var Sm;function Zb(){return Sm||(Sm=1,(function(e){const t=Kb();e.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},e.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},e.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=e.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Oc)),Oc}var zc,Mm;function Jb(){if(Mm)return zc;Mm=1;const e=Zb();function t(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=e.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=e.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},zc=t,zc}var Gc={},Vc={},Hc={},Em;function e_(){return Em||(Em=1,Hc.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Hc}var li={},bm;function n_(){if(bm)return li;bm=1;const e="[0-9]+",t="[A-Z $%*+\\-./:]+";let n="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";n=n.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+n+`)(?:.|[\r
]))+`;li.KANJI=new RegExp(n,"g"),li.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),li.BYTE=new RegExp(i,"g"),li.NUMERIC=new RegExp(e,"g"),li.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+n+"$"),r=new RegExp("^"+e+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return li.testKanji=function(l){return s.test(l)},li.testNumeric=function(l){return r.test(l)},li.testAlphanumeric=function(l){return o.test(l)},li}var wm;function Zs(){return wm||(wm=1,(function(e){const t=e_(),n=n_();e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},e.getBestModeForData=function(r){return n.testNumeric(r)?e.NUMERIC:n.testAlphanumeric(r)?e.ALPHANUMERIC:n.testKanji(r)?e.KANJI:e.BYTE},e.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},e.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+s)}}e.from=function(r,o){if(e.isValid(r))return r;try{return i(r)}catch{return o}}})(Vc)),Vc}var Tm;function Qb(){return Tm||(Tm=1,(function(e){const t=Ks(),n=t_(),i=Ud(),s=Zs(),r=e_(),o=7973,a=t.getBCHDigit(o);function l(d,f,m){for(let _=1;_<=40;_++)if(f<=e.getCapacity(_,m,d))return _}function c(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let m=0;return d.forEach(function(_){const g=c(_.mode,f);m+=g+_.getBitsLength()}),m}function u(d,f){for(let m=1;m<=40;m++)if(h(d,m)<=e.getCapacity(m,f,s.MIXED))return m}e.from=function(f,m){return r.isValid(f)?parseInt(f,10):m},e.getCapacity=function(f,m,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const g=t.getSymbolTotalCodewords(f),p=n.getTotalCodewordsCount(f,m),w=(g-p)*8;if(_===s.MIXED)return w;const y=w-c(_,f);switch(_){case s.NUMERIC:return Math.floor(y/10*3);case s.ALPHANUMERIC:return Math.floor(y/11*2);case s.KANJI:return Math.floor(y/13);case s.BYTE:default:return Math.floor(y/8)}},e.getBestVersionForData=function(f,m){let _;const g=i.from(m,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,g);if(f.length===0)return 1;_=f[0]}else _=f;return l(_.mode,_.getLength(),g)},e.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;t.getBCHDigit(m)-a>=0;)m^=o<<t.getBCHDigit(m)-a;return f<<12|m}})(Gc)),Gc}var Wc={},Am;function tw(){if(Am)return Wc;Am=1;const e=Ks(),t=1335,n=21522,i=e.getBCHDigit(t);return Wc.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;e.getBCHDigit(l)-i>=0;)l^=t<<e.getBCHDigit(l)-i;return(a<<10|l)^n},Wc}var Xc={},qc,Cm;function ew(){if(Cm)return qc;Cm=1;const e=Zs();function t(n){this.mode=e.NUMERIC,this.data=n.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},qc=t,qc}var Yc,Pm;function nw(){if(Pm)return Yc;Pm=1;const e=Zs(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function n(i){this.mode=e.ALPHANUMERIC,this.data=i}return n.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},Yc=n,Yc}var jc,Rm;function iw(){if(Rm)return jc;Rm=1;const e=Zs();function t(n){this.mode=e.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){for(let i=0,s=this.data.length;i<s;i++)n.put(this.data[i],8)},jc=t,jc}var $c,Lm;function sw(){if(Lm)return $c;Lm=1;const e=Zs(),t=Ks();function n(i){this.mode=e.KANJI,this.data=i}return n.getBitsLength=function(s){return s*13},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},$c=n,$c}var Kc={exports:{}},Im;function rw(){return Im||(Im=1,(function(e){var t={single_source_shortest_paths:function(n,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,u,d,f,m,_,g;!a.empty();){l=a.pop(),c=l.value,u=l.cost,d=n[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],m=u+f,_=o[h],g=typeof o[h]>"u",(g||_>m)&&(o[h]=m,a.push(h,m),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(n,i){for(var s=[],r=i;r;)s.push(r),n[r],r=n[r];return s.reverse(),s},find_path:function(n,i,s){var r=t.single_source_shortest_paths(n,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(n){var i=t.PriorityQueue,s={},r;n=n||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=n.sorter||i.default_sorter,s},default_sorter:function(n,i){return n.cost-i.cost},push:function(n,i){var s={value:n,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(Kc)),Kc.exports}var Dm;function ow(){return Dm||(Dm=1,(function(e){const t=Zs(),n=ew(),i=nw(),s=iw(),r=sw(),o=n_(),a=Ks(),l=rw();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,w,y){const v=[];let P;for(;(P=p.exec(y))!==null;)v.push({data:P[0],index:P.index,mode:w,length:P[0].length});return v}function u(p){const w=h(o.NUMERIC,t.NUMERIC,p),y=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,P;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),P=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),P=[]),w.concat(y,v,P).sort(function(E,A){return E.index-A.index}).map(function(E){return{data:E.data,mode:E.mode,length:E.length}})}function d(p,w){switch(w){case t.NUMERIC:return n.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(w,y){const v=w.length-1>=0?w[w.length-1]:null;return v&&v.mode===y.mode?(w[w.length-1].data+=y.data,w):(w.push(y),w)},[])}function m(p){const w=[];for(let y=0;y<p.length;y++){const v=p[y];switch(v.mode){case t.NUMERIC:w.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:w.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:w.push([v,{data:v.data,mode:t.BYTE,length:c(v.data)}]);break;case t.BYTE:w.push([{data:v.data,mode:t.BYTE,length:c(v.data)}])}}return w}function _(p,w){const y={},v={start:{}};let P=["start"];for(let M=0;M<p.length;M++){const E=p[M],A=[];for(let S=0;S<E.length;S++){const x=E[S],C=""+M+S;A.push(C),y[C]={node:x,lastCount:0},v[C]={};for(let I=0;I<P.length;I++){const L=P[I];y[L]&&y[L].node.mode===x.mode?(v[L][C]=d(y[L].lastCount+x.length,x.mode)-d(y[L].lastCount,x.mode),y[L].lastCount+=x.length):(y[L]&&(y[L].lastCount=x.length),v[L][C]=d(x.length,x.mode)+4+t.getCharCountIndicator(x.mode,w))}}P=A}for(let M=0;M<P.length;M++)v[P[M]].end=0;return{map:v,table:y}}function g(p,w){let y;const v=t.getBestModeForData(p);if(y=t.from(w,v),y!==t.BYTE&&y.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(y)+`.
 Suggested mode is: `+t.toString(v));switch(y===t.KANJI&&!a.isKanjiModeEnabled()&&(y=t.BYTE),y){case t.NUMERIC:return new n(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}e.fromArray=function(w){return w.reduce(function(y,v){return typeof v=="string"?y.push(g(v,null)):v.data&&y.push(g(v.data,v.mode)),y},[])},e.fromString=function(w,y){const v=u(w,a.isKanjiModeEnabled()),P=m(v),M=_(P,y),E=l.find_path(M.map,"start","end"),A=[];for(let S=1;S<E.length-1;S++)A.push(M.table[E[S]].node);return e.fromArray(f(A))},e.rawSplit=function(w){return e.fromArray(u(w,a.isKanjiModeEnabled()))}})(Xc)),Xc}var Um;function aw(){if(Um)return Ic;Um=1;const e=Ks(),t=Ud(),n=Xb(),i=qb(),s=Yb(),r=jb(),o=$b(),a=t_(),l=Jb(),c=Qb(),h=tw(),u=Zs(),d=ow();function f(M,E){const A=M.size,S=r.getPositions(E);for(let x=0;x<S.length;x++){const C=S[x][0],I=S[x][1];for(let L=-1;L<=7;L++)if(!(C+L<=-1||A<=C+L))for(let D=-1;D<=7;D++)I+D<=-1||A<=I+D||(L>=0&&L<=6&&(D===0||D===6)||D>=0&&D<=6&&(L===0||L===6)||L>=2&&L<=4&&D>=2&&D<=4?M.set(C+L,I+D,!0,!0):M.set(C+L,I+D,!1,!0))}}function m(M){const E=M.size;for(let A=8;A<E-8;A++){const S=A%2===0;M.set(A,6,S,!0),M.set(6,A,S,!0)}}function _(M,E){const A=s.getPositions(E);for(let S=0;S<A.length;S++){const x=A[S][0],C=A[S][1];for(let I=-2;I<=2;I++)for(let L=-2;L<=2;L++)I===-2||I===2||L===-2||L===2||I===0&&L===0?M.set(x+I,C+L,!0,!0):M.set(x+I,C+L,!1,!0)}}function g(M,E){const A=M.size,S=c.getEncodedBits(E);let x,C,I;for(let L=0;L<18;L++)x=Math.floor(L/3),C=L%3+A-8-3,I=(S>>L&1)===1,M.set(x,C,I,!0),M.set(C,x,I,!0)}function p(M,E,A){const S=M.size,x=h.getEncodedBits(E,A);let C,I;for(C=0;C<15;C++)I=(x>>C&1)===1,C<6?M.set(C,8,I,!0):C<8?M.set(C+1,8,I,!0):M.set(S-15+C,8,I,!0),C<8?M.set(8,S-C-1,I,!0):C<9?M.set(8,15-C-1+1,I,!0):M.set(8,15-C-1,I,!0);M.set(S-8,8,1,!0)}function w(M,E){const A=M.size;let S=-1,x=A-1,C=7,I=0;for(let L=A-1;L>0;L-=2)for(L===6&&L--;;){for(let D=0;D<2;D++)if(!M.isReserved(x,L-D)){let W=!1;I<E.length&&(W=(E[I]>>>C&1)===1),M.set(x,L-D,W),C--,C===-1&&(I++,C=7)}if(x+=S,x<0||A<=x){x-=S,S=-S;break}}}function y(M,E,A){const S=new n;A.forEach(function(D){S.put(D.mode.bit,4),S.put(D.getLength(),u.getCharCountIndicator(D.mode,M)),D.write(S)});const x=e.getSymbolTotalCodewords(M),C=a.getTotalCodewordsCount(M,E),I=(x-C)*8;for(S.getLengthInBits()+4<=I&&S.put(0,4);S.getLengthInBits()%8!==0;)S.putBit(0);const L=(I-S.getLengthInBits())/8;for(let D=0;D<L;D++)S.put(D%2?17:236,8);return v(S,M,E)}function v(M,E,A){const S=e.getSymbolTotalCodewords(E),x=a.getTotalCodewordsCount(E,A),C=S-x,I=a.getBlocksCount(E,A),L=S%I,D=I-L,W=Math.floor(S/I),V=Math.floor(C/I),K=V+1,H=W-V,it=new l(H);let ct=0;const mt=new Array(I),kt=new Array(I);let Qt=0;const q=new Uint8Array(M.buffer);for(let Pt=0;Pt<I;Pt++){const Ut=Pt<D?V:K;mt[Pt]=q.slice(ct,ct+Ut),kt[Pt]=it.encode(mt[Pt]),ct+=Ut,Qt=Math.max(Qt,Ut)}const J=new Uint8Array(S);let pt=0,et,St;for(et=0;et<Qt;et++)for(St=0;St<I;St++)et<mt[St].length&&(J[pt++]=mt[St][et]);for(et=0;et<H;et++)for(St=0;St<I;St++)J[pt++]=kt[St][et];return J}function P(M,E,A,S){let x;if(Array.isArray(M))x=d.fromArray(M);else if(typeof M=="string"){let W=E;if(!W){const V=d.rawSplit(M);W=c.getBestVersionForData(V,A)}x=d.fromString(M,W||40)}else throw new Error("Invalid data");const C=c.getBestVersionForData(x,A);if(!C)throw new Error("The amount of data is too big to be stored in a QR Code");if(!E)E=C;else if(E<C)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+C+`.
`);const I=y(E,A,x),L=e.getSymbolSize(E),D=new i(L);return f(D,E),m(D),_(D,E),p(D,A,0),E>=7&&g(D,E),w(D,I),isNaN(S)&&(S=o.getBestMask(D,p.bind(null,D,A))),o.applyMask(S,D),p(D,A,S),{modules:D,version:E,errorCorrectionLevel:A,maskPattern:S,segments:x}}return Ic.create=function(E,A){if(typeof E>"u"||E==="")throw new Error("No input text");let S=t.M,x,C;return typeof A<"u"&&(S=t.from(A.errorCorrectionLevel,t.M),x=c.from(A.version),C=o.from(A.maskPattern),A.toSJISFunc&&e.setToSJISFunction(A.toSJISFunc)),P(E,x,S,C)},Ic}var Zc={},Jc={},Fm;function i_(){return Fm||(Fm=1,(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let i=n.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+n);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}e.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},e.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},e.getImageWidth=function(i,s){const r=e.getScale(i,s);return Math.floor((i+s.margin*2)*r)},e.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=e.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let f=0;f<c;f++){let m=(d*c+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<c-h&&f<c-h){const g=Math.floor((d-h)/l),p=Math.floor((f-h)/l);_=u[a[g*o+p]?1:0]}i[m++]=_.r,i[m++]=_.g,i[m++]=_.b,i[m]=_.a}}})(Jc)),Jc}var Nm;function lw(){return Nm||(Nm=1,(function(e){const t=i_();function n(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),n(u,c,h),u.putImageData(d,0,0),c},e.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=e.render(r,o,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})(Zc)),Zc}var Qc={},Bm;function cw(){if(Bm)return Qc;Bm=1;const e=i_();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function n(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!c&&(c=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=c?n("M",d+o,.5+f+o):n("m",l,0),l=0,c=!1),d+1<r&&s[u+1]||(a+=n("h",h),h=0)):l++}return a}return Qc.render=function(r,o,a){const l=e.getOptions(o),c=r.modules.size,h=r.modules.data,u=c+l.margin*2,d=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',m='viewBox="0 0 '+u+" "+u+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+m+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,g),g},Qc}var km;function hw(){if(km)return _r;km=1;const e=Wb(),t=aw(),n=lw(),i=cw();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!e())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=a,a=o,o=l=void 0):u===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=l=void 0):u===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,m){try{const _=t.create(a,l);f(r(_,o,l))}catch(_){m(_)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return _r.create=t.create,_r.toCanvas=s.bind(null,n.render),_r.toDataURL=s.bind(null,n.renderToDataURL),_r.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),_r}var uw=hw();const s_=Hb(uw);function Eo(e,t,n,i,s,r){const o=Math.min(r,i/2,s/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+i,n,t+i,n+s,o),e.arcTo(t+i,n+s,t,n+s,o),e.arcTo(t,n+s,t,n,o),e.arcTo(t,n,t+i,n,o),e.closePath()}function dw(e,t=1,n=1){const i=Math.min(255,Math.round(((e==null?void 0:e[0])??.03)*255*t)),s=Math.min(255,Math.round(((e==null?void 0:e[1])??.02)*255*t)),r=Math.min(255,Math.round(((e==null?void 0:e[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${n})`}async function fw({treeCanvas:e,greeting:t="Merry Christmas",blessing:n={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var S;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(S=document.fonts)!=null&&S.ready&&await Promise.race([document.fonts.ready,new Promise(x=>setTimeout(x,2e3))]).catch(()=>{});const a=Fs[s]||Fs.classicEmerald,l=a.accent||"#f9dda0",c=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Merry Christmas",d=1080,f=1440,m=document.createElement("canvas");m.width=d,m.height=f;const _=m.getContext("2d",{colorSpace:"srgb"})||m.getContext("2d");if(!_)throw new Error("无法创建海报画布");const g=_.createLinearGradient(0,0,0,f);g.addColorStop(0,"#080510"),g.addColorStop(.5,dw(a.skyGlow,2.2,1)),g.addColorStop(1,"#05030a"),_.fillStyle=g,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let x=0;x<64;x++){const C=(Math.sin((x+1)*91.37)*43758.5453%1+1)%1,I=(Math.sin((x+1)*37.19)*29183.123%1+1)%1;_.fillStyle=x%3===0?l:"#fff6ee",_.globalAlpha=.16+x%5*.09,_.beginPath(),_.arc(C*d,I*f,1+x%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=l,_.globalAlpha=.42,_.lineWidth=2,Eo(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,Eo(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const w=68,y=68,v=d-136,P=960;if(_.save(),Eo(_,w,y,v,P,28),_.clip(),_.fillStyle="#07050c",_.fillRect(w,y,v,P),e&&e.width&&e.height){const x=Math.max(v/e.width,P/e.height),C=e.width*x,I=e.height*x;_.drawImage(e,w+(v-C)/2,y+(P-I)/2,C,I)}const M=_.createLinearGradient(0,y,0,y+250);M.addColorStop(0,"rgba(6, 4, 12, 0.78)"),M.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=M,_.fillRect(w,y,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,Eo(_,w,y,v,P,28),_.stroke(),_.textAlign="center",_.fillStyle=l,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY CHRISTMAS TREE  ✦",d/2,y+44),_.save(),_.shadowColor=l,_.shadowBlur=22,_.fillStyle=c,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,y+112,v-96),_.restore();const E=String((n==null?void 0:n.to)||"").trim();E&&(_.save(),_.shadowColor=l,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(E,d/2,y+172,v-120),_.restore());const A=document.createElement("canvas");return await s_.toCanvas(A,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",Eo(_,68,1072,284,284,20),_.fill(),_.drawImage(A,88,1092,244,244),_.textAlign="left",_.fillStyle=l,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,d-456),m}const vu="galaxy_tree_sharer_name";function de(e,t,n){const i=document.createElement(e);return t&&(i.textContent=t),n&&(i.className=n),i}function Pi(e,t,n="tool-btn"){const i=de("button",e,n);return i.type="button",i.addEventListener("click",t),i}function Om(){try{return localStorage.getItem(vu)||""}catch{return""}}function pw(e){try{e?localStorage.setItem(vu,e):localStorage.removeItem(vu)}catch{}}function r_(e=globalThis.window,t=globalThis.navigator){var i,s;const n=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(n)?!0:!!((s=(i=e==null?void 0:e.matchMedia)==null?void 0:i.call(e,"(pointer: coarse)"))!=null&&s.matches)}function mw(e,t,n){return e!=null&&e.toBlob?new Promise(i=>{e.toBlob(s=>i(s||null),t,n)}):Promise.resolve(null)}function o_(e,t=globalThis.navigator){if(!e||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[e]})}catch{return!1}}async function gw({blob:e,file:t,filename:n,mobile:i=r_(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(tn&&t&&await C0(t,n))return{outcome:"saved",message:"海报已保存，可在系统相册或文件里查看。"};if(i){if(o_(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!e)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(e),l=r.createElement("a");return l.href=a,l.download=n,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class _w{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",n=>{this.closeButton.disabled&&n.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享圣诞树");const t=this.getTree(),n=de("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=de("label","","blessing-field");i.append(de("span","分享者署名（选填，将印在海报上）"));const s=de("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=Om(),i.append(s);const r=de("div","","photo-grid tree-share-selection"),o=t.photos.map((h,u)=>{const d=de("label","","photo-thumb-card"),f=de("input");f.type="checkbox",f.setAttribute("aria-label","选择第 "+(u+1)+" 张照片"),f.checked=u<cn;const m=de("img");return m.src=h,m.alt="",m.loading="lazy",d.append(m,f),r.append(d),f}),a=de("div","","photo-modal-actions"),l=Pi("上传并生成分享海报",async()=>{var d;const h=t.photos.filter((f,m)=>o[m].checked),u=s.value.trim();pw(u),l.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(f=>{f.disabled=!0});try{const f=(d=t.captureTree)==null?void 0:d.call(t),m=await Nb({...t,photos:h},{onProgress:_=>{this.status.textContent=_}});await this.showLink(m,{greeting:t.greeting,blessing:t.blessing,sharerName:u,themeId:t.themeId,photoCount:h.length,treeCanvas:f})}catch(f){this.status.textContent="云端分享暂时不可用，正在改用离线礼包…";try{const m=[];for(const p of h)try{m.push(await Ub(p))}catch{}const{code:_,acceptedPhotos:g}=await Z1({greeting:t.greeting,blessing:t.blessing,themeId:t.themeId,photos:m});this.showLocalLink(_,g,h.length)}catch(m){this.status.textContent=f.message||m.message}}finally{this.closeButton.disabled=s.disabled=!1,o.forEach(f=>{f.disabled=!1}),l.disabled=!1}},"tool-btn active"),c=()=>{const h=o.filter(u=>u.checked).length;t.photos.length?h?this.status.textContent="已选 "+h+" 张 · 每份最多 "+cn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",l.textContent=h>0?"上传并生成分享海报":"生成分享海报",l.disabled=h>cn};r.addEventListener("change",c),a.append(l),t.photos.length?this.content.append(n,i,r,a):this.content.append(n,i,a),c()}showLocalLink(t,n,i){this.open("离线礼包分享");const s=Q1(t),r=de("p",n<i?`照片较多，已保留前 ${n} 张。这条链接不依赖服务器，长期有效；链接偏长，请用「复制 / 分享」发送，不要手动改字。`:"这条链接自带你选的祝福和照片，不依赖服务器，长期有效。链接偏长，请用「复制 / 分享」发送。","photo-modal-tip"),o=de("input","","blessing-input tree-share-link");o.readOnly=!0,o.value=s,o.setAttribute("aria-label","离线礼包链接"),o.addEventListener("focus",()=>o.select());const a=de("div","","photo-modal-actions");a.append(Pi("复制链接",async()=>{try{await navigator.clipboard.writeText(s),this.status.textContent="链接已复制，发给好友就能打开"}catch{o.focus(),o.select(),this.status.textContent="请长按选中链接后复制"}},"tool-btn active"),Pi("直接分享",async()=>{await qh({url:s,title:"我的圣诞树",text:"打开这棵星河圣诞树"})||(o.focus(),o.select(),this.status.textContent="当前环境不支持系统分享，请复制上面的链接")})),this.content.append(r,o,a),J1(t).then(l=>{if(!l)return;const c=de("p",`包含 ${l.photos.length} 张照片 · 主题 ${l.themeId||"默认"}`,"photo-modal-tip");this.content.append(c)})}async showLink(t,n={}){var l;this.open("圣诞树分享海报");const i=Id(t),s=de("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=de("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=de("div","","photo-modal-actions"),a=de("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(Pi("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),Pi("分享给好友",async()=>{var h;await qh({url:i,title:"送你的星河圣诞树",text:"打开这棵星河圣诞树，看看我写给你的祝福"})||(r.focus(),(h=r.select)==null||h.call(r),this.status.textContent="当前环境不支持系统分享，请复制上面的链接")}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await fw({treeCanvas:n.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:n.greeting??c.greeting,blessing:n.blessing??c.blessing,sharerName:n.sharerName??Om(),themeId:n.themeId??c.themeId,photoCount:n.photoCount??c.photos.length,shareUrl:i}),u=r_(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,m=u?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",_=de("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河圣诞树分享海报";const g=await mw(h,d,f),p=g&&typeof File<"u"?new File([g],m,{type:d}):null,w=u&&o_(p),v=Pi(u?w?"保存到相册":"长按海报存相册":"保存海报",async()=>{var M;const P=await gw({blob:g,file:p,filename:m,mobile:u});this.status.textContent=P.message,P.outcome==="long-press"&&((M=_.scrollIntoView)==null||M.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=w?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=w?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=V1();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const n=await hl({action:"list",...t}),i=de("div","","tree-share-history"),s=de("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await hl({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of n.shares){const a=de("section","","tree-share-history-row"),l=de("div","","photo-modal-actions"),c=o.kind==="published";a.append(de("strong",o.greeting),de("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(Pi("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(Pi(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}n.cleanupPending&&s.append(Pi("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=n.shares.length?"":"此浏览器没有可管理的分享。"}catch(n){this.status.textContent=n.message}finally{this.closeButton.disabled=!1}}}const zm="galaxy_tree_contribute_draft",wt=(e,t,n)=>{const i=document.createElement(e);return t&&(i.textContent=t),n&&(i.className=n),i},ci=(e,t,n="tool-btn")=>{const i=wt("button",e,n);return i.type="button",i.addEventListener("click",t),i},vw=e=>{try{return new Date(e).toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}};class yw{constructor({shared:t=!1,shareId:n=null,photoStore:i=null,photoWall:s=null,wall:r,normalizePhoto:o,toast:a=()=>{},refreshPhotos:l=()=>{},baseUrl:c=(d=>(d=globalThis.location)==null?void 0:d.href)()||"",treePackage:h=!1,getTree:u=null}={}){this.shared=t,this.shareId=n,this.photoStore=i,this.photoWall=s,this.wall=r,this.normalizePhoto=o,this.toast=a,this.refreshPhotos=l,this.baseUrl=c,this.treePackage=h,this.getTree=u,this.mode="reply",this.draft={name:"",message:"",photos:[]},this.contributeModal=null,this.wallModal=null,this.incomingCard=null,this.pendingCode=j1(c)}openContribute(t="reply"){var i;this.mode=t==="decorate"&&this.treePackage?"decorate":"reply";const n=this._ensureContribute();this._syncMode(),n.classList.remove("hidden"),(i=n.querySelector("#contribute-name"))==null||i.focus()}openDecorate(){this.openContribute("decorate")}closeContribute(){var t;(t=this.contributeModal)==null||t.classList.add("hidden")}_syncMode(){if(!this.contributeModal)return;const t=this.contributeModal.querySelector("#greeting-contribute-title"),n=this.contributeModal.querySelector("#contribute-note"),i=this.contributeModal.querySelector("#contribute-generate"),s=this.mode==="decorate";t&&(t.textContent=s?"再给这棵树加点装饰":"给这棵树贴张照片、写句话"),n&&(n.textContent=s?"这些照片只打包进链接发给 TA，不会存进你本机的相册；想留在自己树上，请用「照片 → 上传照片」。":"照片和文字会打包进一条链接（或二维码），你发给 TA，TA 打开就能收下。全程不上传到任何服务器。"),i&&(i.textContent=s?"生成装饰后的树":"生成回帖")}_loadDraft(){try{const t=JSON.parse(localStorage.getItem(zm)||"null");t&&typeof t=="object"&&(this.draft={name:String(t.name||"").slice(0,br),message:String(t.message||"").slice(0,Ps),photos:Array.isArray(t.photos)?t.photos.slice(0,No):[]})}catch{}return this.draft}_saveDraft(){try{localStorage.setItem(zm,JSON.stringify(this.draft))}catch{}}_ensureContribute(){if(this.contributeModal)return this.contributeModal;const t=wt("div","","photo-modal greeting-modal hidden");t.id="greeting-contribute",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true");const n=wt("div","","photo-modal-card"),i=wt("div","","photo-modal-header"),s=wt("strong","给这棵树贴张照片、写句话");s.id="greeting-contribute-title";const r=wt("button","×","cam-close");r.type="button",r.setAttribute("aria-label","关闭"),r.addEventListener("click",()=>this.closeContribute()),i.append(s,r);const o=wt("p","照片和文字会打包进一条链接（或二维码），你发给 TA，TA 打开就能收下。全程不上传到任何服务器。","photo-modal-tip");o.id="contribute-note";const a=wt("label","","blessing-field");a.append(wt("span","你的署名"));const l=wt("input","","blessing-input");l.id="contribute-name",l.type="text",l.maxLength=br,l.placeholder="例如：小雪",a.append(l);const c=wt("label","","blessing-field");c.append(wt("span",`写一句祝福（最多 ${Ps} 字）`));const h=wt("textarea","","blessing-textarea");h.id="contribute-message",h.rows=3,h.maxLength=Ps,h.placeholder="Merry Christmas！愿你今年的每个愿望都被接住。",c.append(h);const u=wt("div","","photo-modal-actions"),d=ci(`选择照片（最多 ${No} 张）`,()=>m.click(),"tool-btn active"),f=ci("清空照片",()=>{this.draft.photos=[],this._saveDraft(),I()}),m=wt("input");m.type="file",m.accept="image/*",m.multiple=!0,m.className="hidden",m.addEventListener("change",async()=>{const L=Array.from(m.files||[]);m.value="";for(const D of L){if(this.draft.photos.length>=No)break;try{const{dataUrl:W}=await this.normalizePhoto(D,{maxSide:200,quality:.55,maxBytes:12288});this.draft.photos.push(W)}catch{}}this._saveDraft(),I()}),u.append(d,f,m);const _=wt("div","","photo-grid greeting-photo-grid"),g=wt("p","","photo-modal-tip hidden");g.id="contribute-status",g.setAttribute("role","status");const p=wt("div","","greeting-result hidden"),w=wt("p","把这条链接发给 TA，TA 打开就能收下你的照片和祝福：","photo-modal-tip greeting-result-note"),y=wt("input","","blessing-input tree-share-link");y.readOnly=!0,y.setAttribute("aria-label","回帖链接"),y.addEventListener("focus",()=>y.select());const v=wt("div","","photo-modal-actions"),P=ci("复制链接",async()=>{try{await navigator.clipboard.writeText(y.value),g.textContent="链接已复制，去发给 TA 吧",g.classList.remove("hidden")}catch{y.focus(),y.select(),g.textContent="请长按选中链接后复制",g.classList.remove("hidden")}},"tool-btn active"),M=ci("直接分享",async()=>{await qh({url:y.value,title:"给你的圣诞树留了句话",text:"打开这条链接，收下我贴的照片和祝福"})||(y.focus(),y.select(),g.textContent="当前环境不支持直接分享，请复制上面的链接",g.classList.remove("hidden"))}),E=wt("div","","greeting-qr hidden"),A=wt("canvas");A.width=220,A.height=220;const S=wt("p","让 TA 扫这个码","photo-modal-tip");E.append(A,S),v.append(P,M),p.append(w,y,v,E);const x=wt("div","","photo-modal-actions"),C=ci("生成回帖",async()=>{C.disabled=!0,C.textContent="正在打包…";try{await this._generate(g,p,y,E,A,S)}finally{C.disabled=!1,C.textContent="重新生成"}},"tool-btn active");C.id="contribute-generate",x.append(C),n.append(i,o,a,c,u,_,g,x,p),t.append(n),document.body.append(t),l.addEventListener("input",()=>{this.draft.name=l.value.slice(0,br),this._saveDraft()}),h.addEventListener("input",()=>{this.draft.message=h.value.slice(0,Ps),this._saveDraft()});const I=()=>{if(_.innerHTML="",!this.draft.photos.length){_.append(wt("div","还没有照片，点「选择照片」加几张吧","photo-empty"));return}this.draft.photos.forEach((L,D)=>{const W=wt("div","","photo-thumb-card"),V=wt("img");V.src=L,V.alt="要送给 TA 的照片";const K=wt("button","×","photo-thumb-del");K.type="button",K.title="移除这张",K.addEventListener("click",H=>{H.stopPropagation(),this.draft.photos.splice(D,1),this._saveDraft(),I()}),W.append(V,K),_.append(W)})};return this._loadDraft(),l.value=this.draft.name,h.value=this.draft.message,I(),this.contributeModal=t,this.contributeRender=I,t}async _generate(t,n,i,s,r,o){var g,p,w,y,v;const a=((g=this.contributeModal.querySelector("#contribute-name"))==null?void 0:g.value)||"",l=((p=this.contributeModal.querySelector("#contribute-message"))==null?void 0:p.value)||"";if(this.draft.name=a.slice(0,br),this.draft.message=l.slice(0,Ps),this._saveDraft(),!this.draft.message.trim()&&!this.draft.photos.length){t.textContent="写一句话，或者贴一张照片，TA 才知道你来了",t.classList.remove("hidden");return}const c=this.mode==="decorate";let h,u=0,d=!1,f=this.draft.photos.length;if(c){const P=((w=this.getTree)==null?void 0:w.call(this))||{greeting:"",blessing:null,themeId:"",photos:[]},M=[...P.photos||[],...this.draft.photos],E=P.blessing?{...P.blessing,lines:[...P.blessing.lines||[]]}:{to:"",lines:[],sender:"",fireworkText:""};if(this.draft.message){const S=this.draft.name?`${this.draft.name}：${this.draft.message}`:this.draft.message;E.lines=[...E.lines,S].slice(-8),!E.sender&&this.draft.name&&(E.sender=this.draft.name)}const A=await Z1({greeting:P.greeting,blessing:E,themeId:P.themeId,photos:M});h=A.code,u=A.droppedPhotos,d=A.qrFriendly,f=M.length-u}else{const P=await kb({shareId:this.shareId||"",name:this.draft.name,message:this.draft.message,photos:this.draft.photos});h=P.code,u=P.droppedPhotos,d=P.qrFriendly,f=this.draft.photos.length-u}const m=c?Q1(h,this.baseUrl):zb(h,this.baseUrl);i.value=m,n.classList.remove("hidden"),t.classList.remove("hidden");const _=n.querySelector(".greeting-result-note");if(_&&(_.textContent=c?"把这棵装饰好的树发给 TA，TA 打开就能看到你们一起挂上去的照片：":"把这条链接发给 TA，TA 打开就能收下你的照片和祝福："),u>0?t.textContent=`照片有 ${u} 张放不下，已保留 ${f} 张（越新的越优先）`:t.textContent=c?"已生成装饰后的整棵树":"回帖已生成",this.photoWall&&this.draft.photos.length&&(this.draft.photos.forEach((P,M)=>{try{this.photoWall.addPhoto({id:`draft-${M}-${P.length}`,dataUrl:P})}catch{}}),(y=this.refreshPhotos)==null||y.call(this)),d){s.classList.remove("hidden");try{await s_.toCanvas(r,m,{width:220,margin:1,color:{dark:"#f8d47b",light:"#0b0712"}}),o.textContent=c?"让 TA 扫这个码看装饰后的树":"让 TA 扫这个码"}catch{s.classList.add("hidden")}}else s.classList.add("hidden"),o.textContent="";(v=n.scrollIntoView)==null||v.call(n,{behavior:"smooth",block:"nearest"})}_ensureIncomingCard(){if(this.incomingCard)return this.incomingCard;const t=wt("div","","greeting-incoming hidden");return t.setAttribute("role","status"),this.incomingCard=t,document.body.append(t),t}async offerIncoming(t=this.pendingCode){var a;if(!t)return!1;const n=await Ob(t);if(!n)return this.toast("这条祝福链接不完整，可能被聊天软件截断了"),!1;const i=await Gb(n);if((a=this.wall)!=null&&a.has(i))return this.toast("这条祝福已经收下过了"),!1;const s=this._ensureIncomingCard();s.innerHTML="";const r=wt("strong",`${n.name||"神秘朋友"} 送来了${n.photos.length?` ${n.photos.length} 张照片`:""}${n.photos.length&&n.message?"和":""}${n.message?"一段祝福":""}`);if(s.append(r),n.message&&s.append(wt("p",`「${n.message}」`,"greeting-incoming-text")),n.photos.length){const l=wt("div","","greeting-incoming-photos");for(const c of n.photos){const h=wt("img");h.src=c,h.alt="送来的照片",l.append(h)}s.append(l)}const o=wt("div","","greeting-incoming-actions");return o.append(ci("收下",async()=>{await this.accept(n,i),s.classList.add("hidden")},"tool-btn active")),o.append(ci("先不要",()=>s.classList.add("hidden"))),s.append(o),s.classList.remove("hidden"),!0}async offerTree(t,{onAccepted:n=null}={}){var o,a,l;if(!t)return!1;const i=this._ensureIncomingCard();i.innerHTML="",i.append(wt("strong",`这也是圣诞树 · ${((o=t.photos)==null?void 0:o.length)||0} 张照片`)),i.append(wt("p",t.greeting||"Merry Christmas","greeting-incoming-text"));const s=(((a=t.blessing)==null?void 0:a.lines)||[]).slice(-2).filter(Boolean);if(s.length&&i.append(wt("p",s.join(" / "),"greeting-incoming-text")),(l=t.photos)!=null&&l.length){const c=wt("div","","greeting-incoming-photos");for(const h of t.photos.slice(0,6)){const u=wt("img");u.src=h.url||h.dataUrl,u.alt="树上的照片",c.append(u)}i.append(c)}const r=wt("div","","greeting-incoming-actions");return r.append(ci("收下这棵树",async()=>{const c=await this.acceptTree(t);i.classList.add("hidden"),c&&(this.toast(`已收下这棵树 · ${c.photos} 张照片存到本机`,3200),n&&n(c))},"tool-btn active")),r.append(ci("先看看",()=>i.classList.add("hidden"))),i.append(r),i.classList.remove("hidden"),!0}async acceptTree(t){var i,s,r;if(!t)return!1;await((s=(i=this.photoStore)==null?void 0:i.init)==null?void 0:s.call(i));let n=0;for(const[o,a]of(t.photos||[]).entries())try{if(await((r=this.photoStore)==null?void 0:r.add({id:`tree-${Date.now()}-${o}`,dataUrl:a}))===!1)continue;n+=1}catch{}try{t.greeting&&localStorage.setItem("galaxy_tree_greeting",t.greeting),t.blessing&&localStorage.setItem("galaxy_tree_blessing",JSON.stringify(t.blessing)),t.themeId&&localStorage.setItem("galaxy_tree_theme",t.themeId)}catch{this.toast("本地存储写入失败，可能空间已满")}return this._clearReplyFromUrl(),{photos:n}}async accept(t,n){var o,a,l;const i=[];let s=0;for(const c of t.photos){const h={id:`gift-${n}-${s}`,dataUrl:c};s+=1;try{await((o=this.photoStore)==null?void 0:o.add(h))===!1&&this.toast("照片没能存到本机，刷新后会消失",3600),(a=this.photoWall)==null||a.addPhoto(h),i.push(c)}catch{}}let r=!0;try{r=this.wall.add({id:n,from:t.name||"神秘朋友",message:t.message,photos:i,at:t.createdAt}).added}catch(c){return this.toast(c.message||"本地存储写入失败"),!1}return(l=this.refreshPhotos)==null||l.call(this),this._emitCount(),this.toast(r?"已收下这份祝福，照片挂到树上了 · 想让朋友也看到，可以再分享一次":"这份祝福已经收下过了",4200),this._clearReplyFromUrl(),r}_clearReplyFromUrl(){var t;try{const n=new URL(location.href);n.hash="",n.searchParams.delete("reply"),n.searchParams.delete("c"),n.searchParams.delete("tree"),n.searchParams.delete("gift"),(t=globalThis.history)==null||t.replaceState(null,"",n.href)}catch{}this.pendingCode=null}openWall(){const t=this._ensureWall();this._renderWall(t),t.classList.remove("hidden")}_ensureWall(){if(this.wallModal)return this.wallModal;const t=wt("div","","photo-modal greeting-modal hidden");t.id="greeting-wall",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true");const n=wt("div","","photo-modal-card"),i=wt("div","","photo-modal-header");i.append(wt("strong","收到的祝福"));const s=wt("button","×","cam-close");s.type="button",s.setAttribute("aria-label","关闭"),s.addEventListener("click",()=>t.classList.add("hidden")),i.append(s);const r=wt("div","","greeting-wall-list");return r.id="greeting-wall-list",n.append(i,r),t.append(n),document.body.append(t),this.wallModal=t,t}_renderWall(t){var s;const n=t.querySelector("#greeting-wall-list");n.innerHTML="";const i=this.wall.list();if(!i.length){n.append(wt("div","还没有人留言。把「分享圣诞树」的链接或二维码发出去，好友就能贴照片、写祝福。","photo-empty"));return}for(const r of i){const o=wt("div","","greeting-wall-row"),a=wt("div","","greeting-wall-head");if(a.append(wt("strong",r.from||"神秘朋友"),wt("span",vw(r.at),"greeting-wall-time")),o.append(a),r.message&&o.append(wt("p",r.message,"greeting-wall-text")),(s=r.photos)!=null&&s.length){const c=wt("div","","greeting-incoming-photos");r.photos.forEach(h=>{const u=wt("img");u.src=h,u.alt="好友照片",c.append(u)}),o.append(c)}const l=ci("删除",()=>{this.wall.remove(r.id),this._renderWall(t),this._emitCount()},"tool-btn greeting-wall-del");o.append(l),n.append(o)}}_emitCount(){var t;(t=this.onCountChange)==null||t.call(this,this.wall.count())}setBadge(t){this.badge=t;const n=i=>{t&&(t.textContent=String(i),t.classList.toggle("hidden",i===0))};this.onCountChange=n,n(this.wall.count())}}const Gm="galaxy_tree_greetings",xw=40,Sw=60;class Mw{constructor(t=globalThis.localStorage){this.storage=t}list(){var t;try{const n=(t=this.storage)==null?void 0:t.getItem(Gm),i=n?JSON.parse(n):[];return Array.isArray(i)?i.filter(s=>s&&typeof s.id=="string"):[]}catch{return[]}}count(){return this.list().length}has(t){return this.list().some(n=>n.id===t)}add(t){if(!(t!=null&&t.id))throw new Error("祝福缺少标识，无法保存");const n=this.list();if(n.some(r=>r.id===t.id))return{added:!1,list:n};n.unshift({id:t.id,from:String(t.from||"神秘朋友").slice(0,16),message:String(t.message||"").slice(0,240),photos:Array.isArray(t.photos)?t.photos.slice(0,6):[],at:Number(t.at)||Date.now()});const i=n.slice(0,xw);let s=0;for(let r=i.length-1;r>=0;r-=1)s+=i[r].photos.length,s>Sw&&(i[r].photos=[]);return this._save(i),{added:!0,list:i}}remove(t){const n=this.list().filter(i=>i.id!==t);return this._save(n),n}clear(){return this._save([]),[]}_save(t){var n;try{(n=this.storage)==null||n.setItem(Gm,JSON.stringify(t))}catch{throw new Error("浏览器本地存储已满，请先删掉几条旧祝福再收下")}}}const Fd=1.7,yu=4,Ew=2.36,Vm="#ffd082",bw="#fff7e2",$r=e=>Math.max(0,Math.min(1,e)),ww=e=>1-(1-$r(e))**3,Hm=(e,t)=>Array.from((e||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function bo(e){const t=document.createElement("canvas");t.width=t.height=48;const n=t.getContext("2d"),i=n.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,bw),i.addColorStop(.23,e),i.addColorStop(.43,e+"38"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,48,48),t}function Bo(e,t,n,i,s){e.drawImage(t,n-s,i-s,s*2,s*2)}const xu=e=>"400 "+e+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function Tw(e,t,n,i){if(i(e)<=t*1.18)return[e];const s=Array.from(e);let r=[e],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?n*1.35:0);u<o&&(o=u,r=[l,c])}return r}function Aw(e,t,n,i,s){const r=i*1.18,o=r*n.length;e.width=Math.ceil(s+16),e.height=Math.ceil(o+i*.36+16),t.font=xu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",n.forEach((h,u)=>{const d=e.height/2+(u-(n.length-1)/2)*r;t.fillText(h,e.width/2,d),t.strokeText(h,e.width/2,d)});const a=t.getImageData(0,0,e.width,e.height).data,l=[],c=Math.max(1,Math.sqrt(e.width*e.height/36e3));for(let h=0;h<e.height;h+=c)for(let u=0;u<e.width;u+=c)a[(Math.floor(h)*e.width+Math.floor(u))*4+3]>120&&l.push([u-e.width/2+(Math.random()-.5)*c,h-e.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function Cw(e,t,n,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=y=>r.measureText(y).width,a=Math.min(n*(n>=820?.076:.125),i*.132,118),l=n*.86;r.font=xu(a);const c=[e,t].filter(Boolean).map(y=>Tw(y,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((y,v)=>y+v.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=xu(d);const f=c.map(y=>Math.max(...y.map(o))),m=c.map((y,v)=>Aw(s,r,y,d,f[v])),_=m.length>1?d*.3:0,g=u*d*1.18+_;let w=i*.49-g/2;for(const y of m)y.y=w+y.height/2,w+=y.height+_;return m}function ss(e,t,n,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),m=Math.random(),_=u?.27+m*.44:.75+m*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Fd-.8),size:u?2.5+m*2.5:4+m*3.5,seed:m,core:u}});return{x:e,y:t,start:n,color:i,sprite:s,scale:r,sparks:l}}function Pw(e,t){const n=["left","left","right","left","right","right","right","left","right","left"];return n.slice(0,t?8:n.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=e[(s*3+Math.floor(s/4))%e.length],f=(t?.72:.86)+.31*o;return ss(l,c,h,u,d,f,t?42:62)})}const Rw=(e,t,n)=>Math.min(t*.46,n*.34,325)*e.scale,Wm=(e,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*e;function Lw(e,t,n,i,s,r,o){const a=ww(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;e.strokeStyle=r,e.lineWidth=1.35,e.globalAlpha=.8*a,e.beginPath(),e.moveTo(n-11*(1-a),c),e.lineTo(n-14*(1-a),c+20*a),e.stroke();for(let h=4;h>=0;h--)e.globalAlpha=(1-h*.18)*a,Bo(e,o,n-11*(1-a),c+h*5,7-h*.8)}function Xm(e,t,n,i,s,r=Rw(t,i,s)){const o=n-t.start;if(o<-.56||o>=Fd)return;const a=t.x*i,l=t.y*s;if(e.strokeStyle=t.color,e.lineWidth=1.35,o<0){Lw(e,o,a,l,s,t.color,t.sprite);return}const c=Wm(r,o),h=Wm(r,o-.11),u=o*o*44,d=1-$r(o/.21);d>0&&(e.globalAlpha=d*.9,Bo(e,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const m=a+f.vx*c,_=l+f.vy*c+u,g=$r((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));e.globalAlpha=g*.53,e.beginPath(),e.moveTo(a+f.vx*h,l+f.vy*h+u-o*9),e.lineTo(m,_),e.stroke(),e.globalAlpha=g,Bo(e,t.sprite,m,_,f.size),f.core&&f.seed>.65&&o>.27&&(e.globalAlpha=g*.7,Bo(e,t.sprite,m+f.vx*8,_+9+o*10,2.8))}}function Iw(e,t,n,i,s,r,o,a){const l=r?0:$r((i-yu+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;e.fillStyle=o.textColor;for(const d of t)for(const[f,m,_]of d.points){const g=_*Math.PI*2,p=n/2+f*h+Math.cos(g)*l*38,w=u+(d.y+m-u)*h+(16+Math.sin(g)*31)*l,y=.9+_*.8,v=r?.94:.72+.27*Math.cos(i*5+_*31);e.globalAlpha=Math.min(1,s*v*(1+.26*c)),e.fillRect(p-y*.5,w-y*.5,y,y),_>.93&&Bo(e,a,p,w,3.8+c*2)}}function qm(e,t,n,i){const s=t-e.start;if(s<-.56||s>=Fd)return;const r=Math.max(-.75,Math.min(.75,(e.x-.5)*1.5));e.launched||(e.launched=!0,i("launch",{pan:r,big:n})),s>=0&&!e.bursted&&(e.bursted=!0,i("burst",{pan:r,big:n}))}class Dw{constructor(t,n,i=()=>{}){this.canvas=t,this.getTheme=n,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,n,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){n();return}const r=Hm(t.sender,16),o=Hm(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=bo("#ffb54b"),c=bo("#ff826f"),h=bo("#a2bbff"),u=bo("#e9a9ff"),d=a?[]:i?Pw([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ss(.17,.25,.54,"#ffc877",l,1.03),ss(.8,.21,.72,"#b9caff",h,.94),ss(.31,.4,.94,"#ffad92",c,.85),ss(.71,.43,1.14,Vm,l,1.06),ss(.105,.51,1.47,"#b9caff",h,.69),ss(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:ss(.5,.49,i?d.at(-1).start+.95:Ew,Vm,l,1,304),m=f?f.start+.3:0;let _=0,g=0,p,w,y,v,P=0,M=!1;const E=A=>{if(w!==void 0&&(P+=Math.min(.12,(A-w)/1e3)),w=A,P>=m+yu){this.cancel(),n();return}const S=this.canvas.clientWidth||window.innerWidth,x=this.canvas.clientHeight||window.innerHeight;if(S!==_||x!==g){_=S,g=x;const L=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(S*L),this.canvas.height=Math.round(x*L),s.setTransform(L,0,0,L,0,0),p=Cw(r,o,S,x)}const C=this.getTheme();C!==y&&(y=C,v=bo(y.accent),f&&(f.color=y.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,_,g);const I=P-m;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const D of d)qm(D,P,!1,this.onSound),Xm(s,D,P,_,g);const L=Math.min(_*.47,g*.59,460);qm(f,P,!0,this.onSound),Xm(s,f,P,_,g,L)}if(I>=0){M||(M=!0,this.onSound("chime"));const D=(a?1:.48+.52*$r(I/.22))*$r((yu-I)/1.05);Iw(s,p,_,I,D,a,y,v)}this.frame=requestAnimationFrame(E)};this.frame=requestAnimationFrame(E)}}const th="galaxy_tree_greeting",eh="galaxy_tree_blessing",za="Merry Christmas",Ri={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"]};class Uw{constructor({experience:t,handController:n,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o,shareId:a=null,incomingReplyCode:l=null,treePackage:c=!1}){var h,u;if(this.experience=t,this.handController=n,this.photoStore=i,this.sound=r,this.shared=!!s,this.treePackage=!!c,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new Dw(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(d,f)=>{var m;return(m=this.sound)==null?void 0:m.playFireworkEvent(d,f)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),!s)try{const d=localStorage.getItem("galaxy_tree_theme");d&&this.experience.setTheme(d)}catch{}if(this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(th))||za,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(u=(h=this.sound)==null?void 0:h.setOnChange)==null||u.call(h,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const d=document.getElementById("make-own-tree");d.href=Id(),d.classList.remove("hidden");for(const f of s.photos)this.experience.photoWall.addPhoto({id:f.id,dataUrl:f.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new _w(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(d=>d.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this._initGreetingFlow({shareId:a,incomingReplyCode:l,sharedTree:s}),this.setToolbarHidden(!0)}_initGreetingFlow({shareId:t,incomingReplyCode:n,sharedTree:i}){this.greetingWall=new Mw,this.greetingFlow=new yw({shared:this.shared,shareId:t,treePackage:this.treePackage,getTree:()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(a=>a.dataUrl)}),photoStore:this.photoStore,photoWall:this.experience.photoWall,wall:this.greetingWall,normalizePhoto:cl,toast:(a,l)=>{var c;return(c=this._showToast)==null?void 0:c.call(this,a,l)},refreshPhotos:()=>this.refreshPhotoUI(),baseUrl:location.href});const s=document.getElementById("btn-contribute"),r=document.getElementById("btn-greetings"),o=document.getElementById("greeting-badge");if(this.shared){const a=document.getElementById("btn-contribute-float"),l=this.treePackage;if(l){const h=a==null?void 0:a.lastElementChild;h&&(h.textContent="再加点装饰"),s&&(s.textContent="再加点装饰",s.classList.remove("hidden"))}else s==null||s.classList.remove("hidden");a==null||a.classList.remove("hidden");const c=()=>{this.setToolbarHidden(!1),l?this.greetingFlow.openDecorate():this.greetingFlow.openContribute()};s==null||s.addEventListener("click",c),a==null||a.addEventListener("click",c),l&&i&&this.greetingFlow.offerTree(i,{onAccepted:()=>window.setTimeout(()=>location.reload(),900)}).catch(()=>{})}else r==null||r.classList.remove("hidden"),r==null||r.addEventListener("click",()=>this.greetingFlow.openWall()),this.greetingFlow.setBadge(o);n&&this.greetingFlow.offerIncoming(n).catch(()=>{})}_loadBlessing(){try{const t=localStorage.getItem(eh);if(t){const n=JSON.parse(t),i=typeof(n==null?void 0:n.to)=="string"?n.to:Ri.to,s=Array.isArray(n==null?void 0:n.lines)?n.lines.filter(r=>typeof r=="string"):Ri.lines;if(i||s.length)return{to:i,lines:s,sender:typeof n.sender=="string"?n.sender:"",fireworkText:typeof n.fireworkText=="string"?n.fireworkText:""}}}catch{}return{to:Ri.to,lines:[...Ri.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:n,lines:i,sender:s,fireworkText:r}=this.blessing,o=n.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==za||o&&o!==Ri.to||a&&a!==Ri.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const n=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(n))}_preloadBlessingFonts(t=this.blessing){var r;const n=this._getBlessingChars(t),i=n.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(n.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,n=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},n);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var n;!!this.openingPlaying!==t&&(this.openingPlaying=t,(n=this.onOpeningPlaybackChange)==null||n.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,n=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||n.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of WS){const n=Fs[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=n.swatch,i.title=n.name,i.setAttribute("aria-label",`切换${n.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t);try{localStorage.setItem("galaxy_tree_theme",t)}catch{}this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · G 抓照片 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(t,n=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},n))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",n=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(n,4500)}applyThemeUI(t){const n=Fs[t];if(!n)return;const i=document.documentElement.style;i.setProperty("--accent",n.accent),i.setProperty("--accent-soft",n.accentSoft),i.setProperty("--greeting-color",n.textColor),i.setProperty("--greeting-shadow",n.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",n=this.experience.mode==="FOCUS",i=t||n;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:n,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",l=n!==void 0?` · ${n} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,n){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),n&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const n of t)this.experience.photoWall.addPhoto(n);this.refreshPhotoUI()}async exportTree(){const t={app:"galaxy-christmas-tree",version:1,exportedAt:Date.now(),greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(s=>({id:s.id,dataUrl:s.dataUrl}))},n=new Blob([JSON.stringify(t)],{type:"application/json"}),i=`galaxy-tree-backup-${new Date().toISOString().slice(0,10)}.json`;try{const s=URL.createObjectURL(n),r=document.createElement("a");r.href=s,r.download=i,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3),this._setPhotoModalStatus(`已导出 ${t.photos.length} 张照片的备份：${i}`)}catch{this._setPhotoModalStatus("导出失败，请换用 Chrome / Safari 打开后再试")}}async importTree(t){var n,i,s,r,o,a;try{const l=await t.text(),c=JSON.parse(l);if((c==null?void 0:c.app)!=="galaxy-christmas-tree"||!Array.isArray(c.photos)){this._setPhotoModalStatus("这不是本应用的备份文件");return}await((i=(n=this.photoStore)==null?void 0:n.init)==null?void 0:i.call(n));let h=0;for(const u of c.photos){if(this.experience.photoWall.items.length>=cn)break;if(!(u!=null&&u.dataUrl)||this.experience.photoWall.items.some(f=>f.id===u.id))continue;const d={id:u.id||`import-${Date.now()}-${h}`,dataUrl:u.dataUrl};await((s=this.photoStore)==null?void 0:s.add(d)),this.experience.photoWall.addPhoto(d),h+=1}if(c.greeting){this.savedGreeting=c.greeting,this.greetingEl.textContent=c.greeting;try{localStorage.setItem(th,c.greeting)}catch{}}if((o=(r=c.blessing)==null?void 0:r.lines)!=null&&o.length){this.blessing=c.blessing;try{localStorage.setItem(eh,JSON.stringify(c.blessing))}catch{}}c.themeId&&(this.experience.setTheme(c.themeId),this.applyThemeUI(c.themeId)),this.refreshPhotoUI(),this._setPhotoModalStatus(`已恢复 ${h} 张照片${c.greeting?"与祝福语":""}`),(a=this._showToast)==null||a.call(this,`备份已恢复 · ${h} 张照片`,3200)}catch(l){this._setPhotoModalStatus(`恢复失败：${l.message}`)}}_storageHint(){const t=this.photoStore;return t?t.persistent==="fallback"?"照片保存在浏览器本地缓存（备用模式）":t.persistent===!1?`⚠️ 本机存储不可用：${t.lastError||"浏览器限制"} · 照片退出后会丢失`:"":""}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,n=t.length;if(this.photoBadge.textContent=String(n),this.photoBadge.classList.toggle("hidden",n===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${n} / ${cn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=n>=cn),n>=cn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${cn} 张照片，如需更换请先删除已有照片。`):n<cn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!n){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),this.shared||a.appendChild(c),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(this._storageHint()),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var n,i;this.camCollapsed=!!t,(n=this.camHud)==null||n.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:n,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||n||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(n&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,n){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!n),n||this.updateReticle({visible:!1})}updateReticle({visible:t,x:n=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(n*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||za,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),n=document.createRange();n.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(n)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const n=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=n||za,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(th,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Br()||!!(this._immersive&&Zh()===!1);this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),n=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||n,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",n),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":n?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=n?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var n;const t=await((n=this.sound)==null?void 0:n.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Br()){U0();return}if(!Zh()){this._toggleImmersive();return}D0().then(t=>{t||this._showFullscreenFallbackTip()})}_toggleImmersive(){var t;this._immersive=!this._immersive,document.body.classList.toggle("immersive-mode",this._immersive),this.setToolbarHidden(this._immersive),this.btnFull.classList.toggle("active",this._immersive),this.btnFull.textContent=this._immersive?"退出全屏":"全屏",this._immersive&&this.experience.mobile&&((t=this._showToast)==null||t.call(this,"沉浸模式：点「设置」可再次展开控制栏"))}setToolbarHidden(t){const n=this.btnToolbarHide.closest(".toolbar"),i=t?n.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,n.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g,p,w,y,v,P,M;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var A;const E=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(E),this.syncModeUI(),(A=this.sound)==null||A.playSfx(E==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",E=>{this.experience.setQuality(E.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(n=this.btnCamCollapse)==null||n.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(l=this.blessingModal)==null||l.addEventListener("click",E=>{E.target===this.blessingModal&&this.closeBlessingModal()}),(c=this.btnBlessingReset)==null||c.addEventListener("click",()=>{this.inputBlessingTo.value=Ri.to,this.inputBlessingBody.value=Ri.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const E=this.inputBlessingTo.value.trim(),A=this.inputBlessingBody.value.split(/\r?\n/).map(S=>S.trim()).filter(Boolean);this.blessing={...E||A.length?{to:E,lines:A}:Ri,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(eh,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",E=>{E.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(m=document.getElementById("btn-tree-export"))==null||m.addEventListener("click",()=>this.exportTree()),(_=document.getElementById("btn-tree-import"))==null||_.addEventListener("click",()=>{var E;(E=document.getElementById("tree-import-input"))==null||E.click()}),(g=document.getElementById("tree-import-input"))==null||g.addEventListener("change",async E=>{var S;const A=(S=E.target.files)==null?void 0:S[0];E.target.value="",A&&await this.importTree(A)}),(p=this.photoInput)==null||p.addEventListener("change",async E=>{var D,W;const A=Array.from(E.target.files||[]);if(E.target.value="",!A.length)return;const S=Math.max(0,cn-this.experience.photoWall.items.length);if(S<=0){this._setPhotoModalStatus(`每位用户最多上传 ${cn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const x=A.slice(0,S),C=A.length-x.length;let I=0;const L=[];for(const V of x){if(this.experience.photoWall.items.length>=cn)break;try{const K=await cl(V),H={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...K};await((D=this.photoStore)==null?void 0:D.add(H))===!1&&L.push(((W=this.photoStore)==null?void 0:W.lastError)||"浏览器拒绝了本地存储"),this.experience.photoWall.addPhoto(H),I++}catch(K){console.warn("Upload photo skipped:",K)}}L.length?this._setPhotoModalStatus(`⚠️ 有 ${L.length} 张照片只存在于当前页面（${L[0]}），刷新或退出后会消失。请换用 Chrome / Safari 打开，或先截图保存。`):C>0?this._setPhotoModalStatus(`每位用户最多上传 ${cn} 张照片，已添加前 ${I} 张（超出 ${C} 张未导入）。`):this._setPhotoModalStatus(`已保存到本机 · 共 ${this.experience.photoWall.items.length} 张`),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(w=this.btnPhotoClear)==null||w.addEventListener("click",async()=>{var E;await((E=this.photoStore)==null?void 0:E.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var A;const E=this.experience.mode;this.experience.resetView(),this.syncModeUI(),E!=="TREE"&&((A=this.sound)==null||A.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(y=this.btnToolbarHide)==null||y.addEventListener("click",()=>this.setToolbarHidden(!0)),(v=this.btnToolbarShow)==null||v.addEventListener("click",()=>this.setToolbarHidden(!1)),(P=this.btnSound)==null||P.addEventListener("click",()=>{var E;return(E=this.sound)==null?void 0:E.toggle()}),(M=this.btnMusicNext)==null||M.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",E=>{E.key==="Enter"?(E.preventDefault(),this._finishEditGreeting(!0)):E.key==="Escape"&&(E.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",E=>{var x,C,I,L,D;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(E.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const A=(x=document.activeElement)==null?void 0:x.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(A))return;const S=E.key.toLowerCase();if(E.code==="Space"){if(A==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;E.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(S==="x"||S==="2"){const W=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(W),this.syncModeUI(),(C=this.sound)==null||C.playSfx(W==="SCATTER"?"explode":"gather")}else if(S==="t"||S==="1"){const W=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),W!=="TREE"&&((I=this.sound)==null||I.playSfx("gather"))}else if(S==="r"){const W=this.experience.mode;this.experience.resetView(),this.syncModeUI(),W!=="TREE"&&((L=this.sound)==null||L.playSfx("gather"))}else S==="i"?(this.experience.replayIntro(),this.syncModeUI()):S==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():S==="f"?this._toggleFullscreen():S==="h"?this.setToolbarHidden(!this.toolbarHidden):S==="m"?(D=this.sound)==null||D.toggle():S==="n"&&this._switchTrack()})}}const nh=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],Fw="./audio/fireworks/",Nw={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},ih=(e,t,n)=>Math.max(t,Math.min(n,e)),Bw="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function kw(e,t){return new Promise((n,i)=>{const s=e.decodeAudioData(t,n,i);s&&typeof s.then=="function"&&s.then(n,i)})}class Ow{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return nh[this.currentTrackIdx]||nh[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const n=t.userAgent||"";return/iPhone|iPad|iPod/i.test(n)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const n=(t=globalThis.navigator)==null?void 0:t.audioSession;n&&n.type!=="playback"&&(n.type="playback")}catch{}}_primeIOSAudio(t){var n,i,s,r,o;if(!((n=globalThis.navigator)!=null&&n.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(Bw);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const n=this._getAudioContextCtor();if(!n)return null;this._configureAudioSession();const i=new n;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const n=[];for(const[i,s]of Object.entries(Nw))for(const r of s)n.push(globalThis.fetch(Fw+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?kw(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(n).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:n=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),n&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=ih(n,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.48,n+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.9,n+.8)},t*1e3)}playBellNote(t,n=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=ih(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+n+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+n+.02),[h,u]}playWarmPad(t,n=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,n*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+n+.03)}}playSleighShaker(t=.065,n=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,n=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};n(),this.musicTimer=globalThis.setInterval(n,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:n=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:n?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:n=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=n?"burst":"burstSmall",s=n?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),n||Math.random()<.65){const o=n?"crackle":"crackleSmall",a=n?"crackleSmall":"crackle",l={pan:ih(t+(Math.random()-.5)*.35,-.85,.85),volume:n?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const n=this.ctx;if(!(!n||n.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=n.currentTime,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=n.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,n={}){t==="launch"?this.playFireworkLaunch(n):t==="burst"?this.playFireworkBurst(n):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const n=this._isIOS();if(n&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(n&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%nh.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var n,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((n=this.ctx)==null?void 0:n.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}function zw(){tn||"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&window.addEventListener("load",()=>{navigator.serviceWorker.register(new URL("sw.js",document.baseURI).href,{scope:"./"}).catch(()=>{})})}const Gw=document.getElementById("scene"),Su=document.getElementById("webgl-error"),a_=document.getElementById("webgl-error-title"),l_=document.getElementById("webgl-error-text"),Sr=new URL(location.href).searchParams.get("s");let Vn;function c_(e){var i,s;if(l_.textContent=e,Su.classList.remove("hidden"),Sr===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const n=document.createElement("a");if(n.href=Id(),n.className="tool-btn",n.textContent="制作我的圣诞树",a_.textContent=(Vn==null?void 0:Vn.greeting)||"无法打开圣诞树分享",t.replaceChildren(),Vn){const r=document.createElement("p");r.textContent=[(i=Vn.blessing)==null?void 0:i.to,...((s=Vn.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of Vn.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(n)}async function Vw(){var u;await HS(),zw();const e=new Ow({deferStart:!0}),t=d=>{var f,m;(m=(f=d.target)==null?void 0:f.closest)!=null&&m.call(f,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const d of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(d,t,{capture:!0,passive:!0});const n=()=>e.unlock({fromGesture:!0});typeof((u=window.WeixinJSBridge)==null?void 0:u.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},n):document.addEventListener("WeixinJSBridgeReady",n,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden));const i=Sr===null?hm(location.href):null;if(Sr!==null||i){if(a_.textContent="正在打开圣诞树分享",l_.textContent="正在读取照片和祝福…",Su.classList.remove("hidden"),Vn=i?await J1(i):await Db(Sr),!Vn)throw new Error("这条分享链接不完整，可能被聊天软件截断了，请让好友重新发送");Su.classList.add("hidden")}let s=null,r;const o=()=>r==null?void 0:r.setPlaying(!c.introCompleted||!!(s!=null&&s.openingPlaying)||c.photoFireworks.playing),a=!!Vn&&Sr===null&&!!hm(location.href),l=Vn&&!a?null:new Pb,c=new LM(Gw,{onStatus:d=>s==null?void 0:s.updateStatus(d),onError:d=>c_(d),onSpark:()=>{var d;return e.playSpark((((d=c._ndc)==null?void 0:d.x)||0)*.65)},onFireworkSound:(d,f)=>e.playFireworkEvent(d,f),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(s==null||s.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),s==null||s.cancelIntroPoetry(),o()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{s==null||s.playIntroPoetry(),o(),h.schedulePreload()},onFocusChange:d=>{s==null||s.syncModeUI(),d&&e.playSfx("flip")},onReticleUpdate:d=>s==null?void 0:s.updateReticle(d),onCanvasTap:()=>r==null?void 0:r.toggleControls(),onPhotoFireworksChange:(d,f)=>{s==null||s.syncPhotoFireworksUI(d,f),o()},playFireworksWithoutPhotos:d=>s.playFireworksWithoutPhotos(d)}),h=new wb({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:d=>s==null?void 0:s.handleCamState(d),onGestureLabel:(d,f)=>s==null?void 0:s.handleGestureLabel(d,f),onFireworksGesture:()=>s==null?void 0:s.startFireworks(),onModeCommand:d=>{c.photoFireworks.playing||d==="SCATTER"&&c.mode==="FOCUS"||c.mode!==d&&(c.setMode(d),s==null||s.syncModeUI(),e.playSfx(d==="SCATTER"?"explode":"gather"))},hasPhotos:()=>c.photoWall.hasVisiblePhotos()&&(c.mode==="SCATTER"||c.mode==="FOCUS"),onPinchGrab:(d,f)=>{c.grabNearestPhoto(d,f,!0)},onPinchRelease:()=>c.releasePinchedPhoto(),onPinchSpark:(d,f)=>{c.triggerSparkAtNDC(d,f)},onFrame:(d,f)=>{c.applyHandInput(d,f)}});s=new Uw({experience:c,handController:h,photoStore:l,sharedTree:Vn,sound:e,onOpeningPlaybackChange:o,shareId:Sr,incomingReplyCode:j1(location.href),treePackage:a}),r=AM(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),c.mobile,()=>s.setToolbarHidden(!0)),o(),s.updateStatus({count:c.treeParticles.particleCount,mode:c.mode,theme:c.targetTheme.name})}Vw().catch(e=>{console.error(e),c_((e==null?void 0:e.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});export{Vi as _};
