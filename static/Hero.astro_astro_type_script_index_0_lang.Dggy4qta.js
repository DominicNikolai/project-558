/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gi="srgb",Ul="srgb-linear",Ol="linear",bt="srgb";const Zd="300 es";function Y_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function j_(){const i=lo("canvas");return i.style.display="block",i}const Jd={};function Qd(...i){const e="THREE."+i.shift();console.log(e,...i)}function tp(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=tp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=tp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dc(...i){const e=i.join(" ");e in Jd||(Jd[e]=!0,We(...i))}function $_(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const K_={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=Math.PI/180,hc=180/Math.PI;function Co(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Z_(i,e){return(i%e+e)%e}function fu(i,e,t){return(1-t)*i+t*e}function Ta(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class pt{static{pt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Sa{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],u=n[r+1],c=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],_=s[a+2],g=s[a+3];if(h!==g||l!==d||u!==f||c!==_){let p=l*d+u*f+c*_+h*g;p<0&&(d=-d,f=-f,_=-_,g=-g,p=-p);let m=1-o;if(p<.9995){const b=Math.acos(p),y=Math.sin(b);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y,l=l*m+d*o,u=u*m+f*o,c=c*m+_*o,h=h*m+g*o}else{l=l*m+d*o,u=u*m+f*o,c=c*m+_*o,h=h*m+g*o;const b=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=b,u*=b,c*=b,h*=b}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],u=n[r+2],c=n[r+3],h=s[a],d=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+c*h+l*f-u*d,e[t+1]=l*_+c*d+u*h-o*f,e[t+2]=u*_+c*f+o*d-l*h,e[t+3]=c*_-o*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*c*h+u*f*_,this._y=u*f*h-d*c*_,this._z=u*c*_+d*f*h,this._w=u*c*h-d*f*_;break;case"YXZ":this._x=d*c*h+u*f*_,this._y=u*f*h-d*c*_,this._z=u*c*_-d*f*h,this._w=u*c*h+d*f*_;break;case"ZXY":this._x=d*c*h-u*f*_,this._y=u*f*h+d*c*_,this._z=u*c*_+d*f*h,this._w=u*c*h-d*f*_;break;case"ZYX":this._x=d*c*h-u*f*_,this._y=u*f*h+d*c*_,this._z=u*c*_-d*f*h,this._w=u*c*h+d*f*_;break;case"YZX":this._x=d*c*h+u*f*_,this._y=u*f*h+d*c*_,this._z=u*c*_-d*f*h,this._w=u*c*h-d*f*_;break;case"XZY":this._x=d*c*h-u*f*_,this._y=u*f*h-d*c*_,this._z=u*c*_+d*f*h,this._w=u*c*h+d*f*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],u=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(a-r)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+u)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-u)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=n*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-n*u,this._z=s*c+a*u+n*l-r*o,this._w=a*c-n*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{static{Y.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*n),c=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*u+a*h-o*c,this.y=n+l*c+o*u-s*h,this.z=r+l*h+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pu=new Y,eh=new Sa;class je{static{je.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,u)}set(e,t,n,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],c=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=r[0],p=r[3],m=r[6],b=r[1],y=r[4],S=r[7],A=r[2],C=r[5],M=r[8];return s[0]=a*g+o*b+l*A,s[3]=a*p+o*y+l*C,s[6]=a*m+o*S+l*M,s[1]=u*g+c*b+h*A,s[4]=u*p+c*y+h*C,s[7]=u*m+c*S+h*M,s[2]=d*g+f*b+_*A,s[5]=d*p+f*y+_*C,s[8]=d*m+f*S+_*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*a*c-t*o*u-n*s*c+n*o*l+r*s*u-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*a-o*u,d=o*l-c*s,f=u*s-a*l,_=t*h+n*d+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*u-c*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(c*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=f*g,e[7]=(n*l-u*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mu.makeScale(e,t)),this}rotate(e){return this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mu=new je,th=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J_(){const i={enabled:!0,workingColorSpace:Ul,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(r.r=na(r.r),r.g=na(r.g),r.b=na(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ol:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return dc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return dc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ul]:{primaries:e,whitePoint:n,transfer:Ol,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),i}const lt=J_();function or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class Q_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=lo("canvas")),Rs.width=e.width,Rs.height=e.height;const r=Rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=or(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(or(t[n]/255)*255):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eg=0;class Yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(_u(r[a].image)):s.push(_u(r[a]))}else s=_u(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function _u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Q_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let tg=0;const gu=new Y;class Tn extends ws{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,l=1009,u=Tn.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Co(),this.name="",this.source=new Yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=300;Tn.DEFAULT_ANISOTROPY=1;class jt{static{jt.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(f+1)/2,A=(m+1)/2,C=(c+d)/4,M=(h+g)/4,v=(_+p)/4;return y>S&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=C/n,s=M/n):S>A?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=C/r,s=v/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=M/s,r=v/s),this.set(n,r,s,t),this}let b=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(p-_)/b,this.y=(h-g)/b,this.z=(d-c)/b,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ng extends ws{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Tn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends ng{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class np extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ig extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{static{tn.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,u,c,h,d,f,_,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,u,c,h,d,f,_,g,p)}set(e,t,n,r,s,a,o,l,u,c,h,d,f,_,g,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=c,m[10]=h,m[14]=d,m[3]=f,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*c,f=a*h,_=o*c,g=o*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=f+_*u,t[5]=d-g*u,t[9]=-o*l,t[2]=g-d*u,t[6]=_+f*u,t[10]=a*l}else if(e.order==="YXZ"){const d=l*c,f=l*h,_=u*c,g=u*h;t[0]=d+g*o,t[4]=_*o-f,t[8]=a*u,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=f*o-_,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*c,f=l*h,_=u*c,g=u*h;t[0]=d-g*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*c,t[9]=g-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*c,f=a*h,_=o*c,g=o*h;t[0]=l*c,t[4]=_*u-f,t[8]=d*u+g,t[1]=l*h,t[5]=g*u+d,t[9]=f*u-_,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*u,_=o*l,g=o*u;t[0]=l*c,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-u*c,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=a*l,f=a*u,_=o*l,g=o*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=d*h+g,t[5]=a*c,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*c,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,sg)}lookAt(e,t,n){const r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),br.crossVectors(n,Kn),br.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),br.crossVectors(n,Kn)),br.normalize(),zo.crossVectors(Kn,br),r[0]=br.x,r[4]=zo.x,r[8]=Kn.x,r[1]=br.y,r[5]=zo.y,r[9]=Kn.y,r[2]=br.z,r[6]=zo.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],c=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],p=n[10],m=n[14],b=n[3],y=n[7],S=n[11],A=n[15],C=r[0],M=r[4],v=r[8],w=r[12],R=r[1],F=r[5],N=r[9],H=r[13],T=r[2],P=r[6],U=r[10],I=r[14],z=r[3],j=r[7],L=r[11],ae=r[15];return s[0]=a*C+o*R+l*T+u*z,s[4]=a*M+o*F+l*P+u*j,s[8]=a*v+o*N+l*U+u*L,s[12]=a*w+o*H+l*I+u*ae,s[1]=c*C+h*R+d*T+f*z,s[5]=c*M+h*F+d*P+f*j,s[9]=c*v+h*N+d*U+f*L,s[13]=c*w+h*H+d*I+f*ae,s[2]=_*C+g*R+p*T+m*z,s[6]=_*M+g*F+p*P+m*j,s[10]=_*v+g*N+p*U+m*L,s[14]=_*w+g*H+p*I+m*ae,s[3]=b*C+y*R+S*T+A*z,s[7]=b*M+y*F+S*P+A*j,s[11]=b*v+y*N+S*U+A*L,s[15]=b*w+y*H+S*I+A*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],p=e[11],m=e[15],b=l*f-u*d,y=o*f-u*h,S=o*d-l*h,A=a*f-u*c,C=a*d-l*c,M=a*h-o*c;return t*(g*b-p*y+m*S)-n*(_*b-p*A+m*C)+r*(_*y-g*A+m*M)-s*(_*S-g*C+p*M)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],p=e[14],m=e[15],b=t*o-n*a,y=t*l-r*a,S=t*u-s*a,A=n*l-r*o,C=n*u-s*o,M=r*u-s*l,v=c*g-h*_,w=c*p-d*_,R=c*m-f*_,F=h*p-d*g,N=h*m-f*g,H=d*m-f*p,T=b*H-y*N+S*F+A*R-C*w+M*v;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return e[0]=(o*H-l*N+u*F)*P,e[1]=(r*N-n*H-s*F)*P,e[2]=(g*M-p*C+m*A)*P,e[3]=(d*C-h*M-f*A)*P,e[4]=(l*R-a*H-u*w)*P,e[5]=(t*H-r*R+s*w)*P,e[6]=(p*S-_*M-m*y)*P,e[7]=(c*M-d*S+f*y)*P,e[8]=(a*N-o*R+u*v)*P,e[9]=(n*R-t*N-s*v)*P,e[10]=(_*C-g*S+m*b)*P,e[11]=(h*S-c*C-f*b)*P,e[12]=(o*w-a*F-l*v)*P,e[13]=(t*F-n*w+r*v)*P,e[14]=(g*y-_*A-p*b)*P,e[15]=(c*A-h*y+d*b)*P,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+n,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+n,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,u=s+s,c=a+a,h=o+o,d=s*u,f=s*c,_=s*h,g=a*c,p=a*h,m=o*h,b=l*u,y=l*c,S=l*h,A=n.x,C=n.y,M=n.z;return r[0]=(1-(g+m))*A,r[1]=(f+S)*A,r[2]=(_-y)*A,r[3]=0,r[4]=(f-S)*C,r[5]=(1-(d+m))*C,r[6]=(p+b)*C,r[7]=0,r[8]=(_+y)*M,r[9]=(p-b)*M,r[10]=(1-(d+g))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(r[0],r[1],r[2]).length();const o=Fs.set(r[4],r[5],r[6]).length(),l=Fs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),wi.copy(this);const u=1/a,c=1/o,h=1/l;return wi.elements[0]*=u,wi.elements[1]*=u,wi.elements[2]*=u,wi.elements[4]*=c,wi.elements[5]*=c,wi.elements[6]*=c,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=2e3,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let _,g;if(l)_=s/(a-s),g=a*s/(a-s);else if(o===2e3)_=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===2001)_=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3,l=!1){const u=this.elements,c=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let _,g;if(l)_=1/(a-s),g=a/(a-s);else if(o===2e3)_=-2/(a-s),g=-(a+s)/(a-s);else if(o===2001)_=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=_,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fs=new Y,wi=new tn,rg=new Y(0,0,0),sg=new Y(1,1,1),br=new Y,zo=new Y,Kn=new Y,ih=new tn,rh=new Sa;class gs{constructor(e=0,t=0,n=0,r=gs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gs.DEFAULT_ORDER="XYZ";class ip{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ag=0;const sh=new Y,Ls=new Sa,Ki=new tn,Go=new Y,Da=new Y,og=new Y,lg=new Sa,ah=new Y(1,0,0),oh=new Y(0,1,0),lh=new Y(0,0,1),uh={type:"added"},ug={type:"removed"},Is={type:"childadded",child:null},vu={type:"childremoved",child:null};class ai extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ai.DEFAULT_UP.clone();const e=new Y,t=new gs,n=new Sa,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tn},normalMatrix:{value:new je}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=ai.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Da,Go,this.up):Ki.lookAt(Go,Da,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),Is.child=e,this.dispatchEvent(Is),Is.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),vu.child=e,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}ai.DEFAULT_UP=new Y(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ho extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cg={type:"move"};class xu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),m=this._getHandJoint(u,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,_=.005;u.inputState.pinching&&d>f+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ho;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function bu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=Z_(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=bu(a,s,e+1/3),this.g=bu(a,s,e),this.b=bu(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=gi){function n(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){const n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return lt.workingToColorSpace(En.copy(this),e),Math.round(ut(En.r*255,0,255))*65536+Math.round(ut(En.g*255,0,255))*256+Math.round(ut(En.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(En.copy(this),t);const n=En.r,r=En.g,s=En.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=c<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=gi){lt.workingToColorSpace(En.copy(this),e);const t=En.r,n=En.g,r=En.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Wo);const n=fu(Sr.h,Wo.h,t),r=fu(Sr.s,Wo.s,t),s=fu(Sr.l,Wo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Et;Et.NAMES=rp;class dg extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Mi=new Y,Zi=new Y,Su=new Y,Ji=new Y,Ns=new Y,Us=new Y,ch=new Y,Eu=new Y,yu=new Y,wu=new Y,Mu=new jt,Cu=new jt,Tu=new jt;class Ai{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Mi.subVectors(e,t),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Mi.subVectors(r,t),Zi.subVectors(n,t),Su.subVectors(e,t);const a=Mi.dot(Mi),o=Mi.dot(Zi),l=Mi.dot(Su),u=Zi.dot(Zi),c=Zi.dot(Su),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(u*l-o*c)*d,_=(a*c-o*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Mu.setScalar(0),Cu.setScalar(0),Tu.setScalar(0),Mu.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Mu,s.x),a.addScaledVector(Cu,s.y),a.addScaledVector(Tu,s.z),a}static isFrontFacing(e,t,n,r){return Mi.subVectors(n,t),Zi.subVectors(e,t),Mi.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Mi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Ns.subVectors(r,n),Us.subVectors(s,n),Eu.subVectors(e,n);const l=Ns.dot(Eu),u=Us.dot(Eu);if(l<=0&&u<=0)return t.copy(n);yu.subVectors(e,r);const c=Ns.dot(yu),h=Us.dot(yu);if(c>=0&&h<=c)return t.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(Ns,a);wu.subVectors(e,s);const f=Ns.dot(wu),_=Us.dot(wu);if(_>=0&&f<=_)return t.copy(s);const g=f*u-l*_;if(g<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(Us,o);const p=c*_-f*h;if(p<=0&&h-c>=0&&f-_>=0)return ch.subVectors(s,r),o=(h-c)/(h-c+(f-_)),t.copy(r).addScaledVector(ch,o);const m=1/(p+g+d);return a=g*m,o=d*m,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class To{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(s,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),qo.subVectors(this.max,Aa),Os.subVectors(e.a,Aa),Bs.subVectors(e.b,Aa),ks.subVectors(e.c,Aa),Er.subVectors(Bs,Os),yr.subVectors(ks,Bs),jr.subVectors(Os,ks);let t=[0,-Er.z,Er.y,0,-yr.z,yr.y,0,-jr.z,jr.y,Er.z,0,-Er.x,yr.z,0,-yr.x,jr.z,0,-jr.x,-Er.y,Er.x,0,-yr.y,yr.x,0,-jr.y,jr.x,0];return!Du(t,Os,Bs,ks,qo)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,Os,Bs,ks,qo))?!1:(Yo.crossVectors(Er,yr),t=[Yo.x,Yo.y,Yo.z],Du(t,Os,Bs,ks,qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ci=new Y,Xo=new To,Os=new Y,Bs=new Y,ks=new Y,Er=new Y,yr=new Y,jr=new Y,Aa=new Y,qo=new Y,Yo=new Y,$r=new Y;function Du(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){$r.fromArray(i,s);const o=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),u=t.dot($r),c=n.dot($r);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const Jt=new Y,jo=new pt;let hg=0;class Hi extends ws{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ta(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ta(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ta(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ta(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ta(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),n=Bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),n=Bn(n,this.array),r=Bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),n=Bn(n,this.array),r=Bn(r,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class sp extends Hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ap extends Hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lr extends Hi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fg=new To,Pa=new Y,Au=new Y;class jc{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const t=Pa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Pa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(Au)),this.expandByPoint(Pa.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pg=0;const pi=new tn,Pu=new ai,Vs=new Y,Zn=new To,Ra=new To,fn=new Y;class mr extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y_(e)?ap:sp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lr(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Zn.min,Ra.min),Zn.expandByPoint(fn),fn.addVectors(Zn.max,Ra.max),Zn.expandByPoint(fn)):(Zn.expandByPoint(Ra.min),Zn.expandByPoint(Ra.max))}Zn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)fn.fromBufferAttribute(o,u),l&&(Vs.fromBufferAttribute(e,u),fn.add(Vs)),r=Math.max(r,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new Y,l[v]=new Y;const u=new Y,c=new Y,h=new Y,d=new pt,f=new pt,_=new pt,g=new Y,p=new Y;function m(v,w,R){u.fromBufferAttribute(n,v),c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,R),d.fromBufferAttribute(s,v),f.fromBufferAttribute(s,w),_.fromBufferAttribute(s,R),c.sub(u),h.sub(u),f.sub(d),_.sub(d);const F=1/(f.x*_.y-_.x*f.y);isFinite(F)&&(g.copy(c).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(F),p.copy(h).multiplyScalar(f.x).addScaledVector(c,-_.x).multiplyScalar(F),o[v].add(g),o[w].add(g),o[R].add(g),l[v].add(p),l[w].add(p),l[R].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,w=b.length;v<w;++v){const R=b[v],F=R.start,N=R.count;for(let H=F,T=F+N;H<T;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const y=new Y,S=new Y,A=new Y,C=new Y;function M(v){A.fromBufferAttribute(r,v),C.copy(A);const w=o[v];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),S.crossVectors(C,w);const F=S.dot(l[v])<0?-1:1;a.setXYZW(v,y.x,y.y,y.z,F)}for(let v=0,w=b.length;v<w;++v){const R=b[v],F=R.start,N=R.count;for(let H=F,T=F+N;H<T;H+=3)M(e.getX(H+0)),M(e.getX(H+1)),M(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Hi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new Y,s=new Y,a=new Y,o=new Y,l=new Y,u=new Y,c=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,p),o.add(c),l.add(c),u.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c);let f=0,_=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*c;for(let m=0;m<c;m++)d[_++]=u[f++]}return new Hi(d,c,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mr,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,n);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){const d=u[c],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let mg=0;class eu extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const er=new Y,Ru=new Y,$o=new Y,wr=new Y,Fu=new Y,Ko=new Y,Lu=new Y;class _g{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ru.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Ru);const s=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=wr.dot(this.direction),l=-wr.dot($o),u=wr.lengthSq(),c=Math.abs(1-a*a);let h,d,f,_;if(c>0)if(h=a*l-o,d=a*o-l,_=s*c,h>=0)if(d>=-_)if(d<=_){const g=1/c;h*=g,d*=g,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+u}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;else d<=-_?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+u):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ru).addScaledVector($o,d),f}intersectSphere(e,t){er.subVectors(e.center,this.origin);const n=er.dot(this.direction),r=er.dot(er)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,n,r,s){Fu.subVectors(t,e),Ko.subVectors(n,e),Lu.crossVectors(Fu,Ko);let a=this.direction.dot(Lu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wr.subVectors(this.origin,e);const l=o*this.direction.dot(Ko.crossVectors(wr,Ko));if(l<0)return null;const u=o*this.direction.dot(Fu.cross(wr));if(u<0||l+u>a)return null;const c=-o*wr.dot(Lu);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class op extends eu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dh=new tn,Kr=new _g,Zo=new jc,hh=new Y,Jo=new Y,Qo=new Y,el=new Y,Iu=new Y,tl=new Y,fh=new Y,nl=new Y;class Xi extends ai{constructor(e=new mr,t=new op){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){tl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],h=s[l];c!==0&&(Iu.fromBufferAttribute(h,e),a?tl.addScaledVector(Iu,c):tl.addScaledVector(Iu.sub(t),c))}t.add(tl)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Zo.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Zo,hh)===null||Kr.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(dh.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=a[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,A=y;S<A;S+=3){const C=o.getX(S),M=o.getX(S+1),v=o.getX(S+2);r=il(this,m,e,n,u,c,h,C,M,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=_,m=g;p<m;p+=3){const b=o.getX(p),y=o.getX(p+1),S=o.getX(p+2);r=il(this,a,e,n,u,c,h,b,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=a[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,A=y;S<A;S+=3){const C=S,M=S+1,v=S+2;r=il(this,m,e,n,u,c,h,C,M,v),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=_,m=g;p<m;p+=3){const b=p,y=p+1,S=p+2;r=il(this,a,e,n,u,c,h,b,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function gg(i,e,t,n,r,s,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(nl);return u<t.near||u>t.far?null:{distance:u,point:nl.clone(),object:i}}function il(i,e,t,n,r,s,a,o,l,u){i.getVertexPosition(o,Jo),i.getVertexPosition(l,Qo),i.getVertexPosition(u,el);const c=gg(i,e,t,n,Jo,Qo,el,fh);if(c){const h=new Y;Ai.getBarycoord(fh,Jo,Qo,el,h),r&&(c.uv=Ai.getInterpolatedAttribute(r,o,l,u,h,new pt)),s&&(c.uv1=Ai.getInterpolatedAttribute(s,o,l,u,h,new pt)),a&&(c.normal=Ai.getInterpolatedAttribute(a,o,l,u,h,new Y),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:u,normal:new Y,materialIndex:0};Ai.getNormal(Jo,Qo,el,d.normal),c.face=d,c.barycoord=h}return c}class vg extends Tn{constructor(e=null,t=1,n=1,r,s,a,o,l,u=1003,c=1003,h,d){super(null,a,o,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nu=new Y,xg=new Y,bg=new je;class ts{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Nu.subVectors(n,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Nu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bg.getNormalMatrix(e),r=this.coplanarPoint(Nu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zr=new jc,Sg=new pt(.5,.5),rl=new Y;class lp{constructor(e=new ts,t=new ts,n=new ts,r=new ts,s=new ts,a=new ts){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],f=s[7],_=s[8],g=s[9],p=s[10],m=s[11],b=s[12],y=s[13],S=s[14],A=s[15];if(r[0].setComponents(u-a,f-c,m-_,A-b).normalize(),r[1].setComponents(u+a,f+c,m+_,A+b).normalize(),r[2].setComponents(u+o,f+h,m+g,A+y).normalize(),r[3].setComponents(u-o,f-h,m-g,A-y).normalize(),n)r[4].setComponents(l,d,p,S).normalize(),r[5].setComponents(u-l,f-d,m-p,A-S).normalize();else if(r[4].setComponents(u-l,f-d,m-p,A-S).normalize(),t===2e3)r[5].setComponents(u+l,f+d,m+p,A+S).normalize();else if(t===2001)r[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const t=Sg.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class up extends Tn{constructor(e=[],t=301,n,r,s,a,o,l,u,c){super(e,t,n,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends Tn{constructor(e,t,n=1014,r,s,a,o=1003,l=1003,u,c=1026,h=1){if(c!==1026&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,a,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Eg extends ha{constructor(e,t=1014,n=301,r,s,a=1003,o=1003,l,u=1026){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,r,s,a,o,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cp extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Do extends mr{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new lr(u,3)),this.setAttribute("normal",new lr(c,3)),this.setAttribute("uv",new lr(h,2));function _(g,p,m,b,y,S,A,C,M,v,w){const R=S/M,F=A/v,N=S/2,H=A/2,T=C/2,P=M+1,U=v+1;let I=0,z=0;const j=new Y;for(let L=0;L<U;L++){const ae=L*F-H;for(let pe=0;pe<P;pe++){const Ge=pe*R-N;j[g]=Ge*b,j[p]=ae*y,j[m]=T,u.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[m]=C>0?1:-1,c.push(j.x,j.y,j.z),h.push(pe/M),h.push(1-L/v),I+=1}}for(let L=0;L<v;L++)for(let ae=0;ae<M;ae++){const pe=d+ae+P*L,Ge=d+ae+P*(L+1),Oe=d+(ae+1)+P*(L+1),Pe=d+(ae+1)+P*L;l.push(pe,Ge,Pe),l.push(Ge,Oe,Pe),z+=6}o.addGroup(f,z,w),f+=z,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ao extends mr{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),u=o+1,c=l+1,h=e/o,d=t/l,f=[],_=[],g=[],p=[];for(let m=0;m<c;m++){const b=m*d-a;for(let y=0;y<u;y++){const S=y*h-s;_.push(S,-b,0),g.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const y=b+u*m,S=b+u*(m+1),A=b+1+u*(m+1),C=b+1+u*m;f.push(y,S,C),f.push(S,A,C)}this.setIndex(f),this.setAttribute("position",new lr(_,3)),this.setAttribute("normal",new lr(g,3)),this.setAttribute("uv",new lr(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.width,e.height,e.widthSegments,e.heightSegments)}}function fa(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(ph(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(ph(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Rn(i){const e={};for(let t=0;t<i.length;t++){const n=fa(i[t]);for(const r in n)e[r]=n[r]}return e}function ph(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const wg={clone:fa,merge:Rn};var Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends eu{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Tg extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dg extends eu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ag extends eu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Uu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Pg{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){const f=u[h],_=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Rg=new Pg;class $c{constructor(e){this.manager=e!==void 0?e:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}$c.DEFAULT_MATERIAL_NAME="__DEFAULT";const zs=new WeakMap;class Fg extends $c{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Uu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=zs.get(a);h===void 0&&(h=[],zs.set(a,h)),h.push({onLoad:t,onError:r})}return a}const o=lo("img");function l(){c(),t&&t(this);const h=zs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}zs.delete(this),s.manager.itemEnd(e)}function u(h){c(),r&&r(h),Uu.remove(`image:${e}`);const d=zs.get(this)||[];for(let f=0;f<d.length;f++){const _=d[f];_.onError&&_.onError(h)}zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Uu.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class Lg extends $c{constructor(e){super(e)}load(e,t,n,r){const s=new Tn,a=new Fg(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}const sl=new Y,al=new Sa,Fi=new Y;class hp extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,al,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(sl,al,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new Y,_h=new pt,gh=new pt;class Di extends hp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(hu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,_h,gh),t.subVectors(gh,_h)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/u,r*=a.width/l,n*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kc extends hp{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gs=-90,Hs=1;class Ig extends ai{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Di(Gs,Hs,e,t);r.layers=this.layers,this.add(r);const s=new Di(Gs,Hs,e,t);s.layers=this.layers,this.add(s);const a=new Di(Gs,Hs,e,t);a.layers=this.layers,this.add(a);const o=new Di(Gs,Hs,e,t);o.layers=this.layers,this.add(o);const l=new Di(Gs,Hs,e,t);l.layers=this.layers,this.add(l);const u=new Di(Gs,Hs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const u of t)this.remove(u);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Ng extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class fp{static{fp.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}}function vh(i,e,t,n){const r=Ug(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Og(i){const e=new WeakMap;function t(o,l){const u=o.array,c=o.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,c),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){const c=l.array,h=l.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,c);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];i.bufferSubData(u,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,lv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_v=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Uv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ov=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,y0=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,sx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ax=`#define PHONG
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
}`,ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,lx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,cx=`#define TOON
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
}`,dx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,hx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,_x=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Bg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:zg,alphatest_fragment:Gg,alphatest_pars_fragment:Hg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:jg,beginnormal_vertex:$g,bsdfs:Kg,iridescence_fragment:Zg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:rv,color_pars_vertex:sv,color_vertex:av,common:ov,cube_uv_reflection_fragment:lv,defaultnormal_vertex:uv,displacementmap_pars_vertex:cv,displacementmap_vertex:dv,emissivemap_fragment:hv,emissivemap_pars_fragment:fv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:_v,envmap_common_pars_fragment:gv,envmap_pars_fragment:vv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Pv,envmap_vertex:bv,fog_vertex:Sv,fog_pars_vertex:Ev,fog_fragment:yv,fog_pars_fragment:wv,gradientmap_pars_fragment:Mv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Av,lights_toon_fragment:Rv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Iv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:kv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:jv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:Jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:r0,normal_pars_vertex:s0,normal_vertex:a0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:d0,opaque_fragment:h0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:_0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:E0,shadowmask_pars_fragment:y0,skinbase_vertex:w0,skinning_pars_vertex:M0,skinning_vertex:C0,skinnormal_vertex:T0,specularmap_fragment:D0,specularmap_pars_fragment:A0,tonemapping_fragment:P0,tonemapping_pars_fragment:R0,transmission_fragment:F0,transmission_pars_fragment:L0,uv_pars_fragment:I0,uv_pars_vertex:N0,uv_vertex:U0,worldpos_vertex:O0,background_vert:B0,background_frag:k0,backgroundCube_vert:V0,backgroundCube_frag:z0,cube_vert:G0,cube_frag:H0,depth_vert:W0,depth_frag:X0,distance_vert:q0,distance_frag:Y0,equirect_vert:j0,equirect_frag:$0,linedashed_vert:K0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:Q0,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:rx,meshnormal_frag:sx,meshphong_vert:ax,meshphong_frag:ox,meshphysical_vert:lx,meshphysical_frag:ux,meshtoon_vert:cx,meshtoon_frag:dx,points_vert:hx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:_x,sprite_frag:gx},Se={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Rn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Rn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Rn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Et(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Rn([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Rn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Rn([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Rn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Rn([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Rn([Se.common,Se.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Rn([Se.lights,Se.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ol={r:0,b:0,g:0},vx=new tn,mp=new je;mp.set(-1,0,0,0,1,0,0,0,1);function xx(i,e,t,n,r,s){const a=new Et(0);let o=r===!0?0:1,l,u,c=null,h=0,d=null;function f(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const S=b.backgroundBlurriness>0;y=e.get(y,S)}return y}function _(b){let y=!1;const S=f(b);S===null?p(a,o):S&&S.isColor&&(p(S,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,y){const S=f(y);S&&(S.isCubeTexture||S.mapping===306)?(u===void 0&&(u=new Xi(new Do(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:fa(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mp),u.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,(c!==S||h!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Xi(new Ao(2,2),new Pi({name:"BackgroundMaterial",uniforms:fa(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(ol,dp(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,y,s)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:_,addToRenderList:g,dispose:m}}function bx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(F,N,H,T,P){let U=!1;const I=h(F,T,H,N);s!==I&&(s=I,u(s.object)),U=f(F,T,H,P),U&&_(F,T,H,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(F,N,H,T),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function u(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function h(F,N,H,T){const P=T.wireframe===!0;let U=n[N.id];U===void 0&&(U={},n[N.id]=U);const I=F.isInstancedMesh===!0?F.id:0;let z=U[I];z===void 0&&(z={},U[I]=z);let j=z[H.id];j===void 0&&(j={},z[H.id]=j);let L=j[P];return L===void 0&&(L=d(l()),j[P]=L),L}function d(F){const N=[],H=[],T=[];for(let P=0;P<t;P++)N[P]=0,H[P]=0,T[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:T,object:F,attributes:{},index:null}}function f(F,N,H,T){const P=s.attributes,U=N.attributes;let I=0;const z=H.getAttributes();for(const j in z)if(z[j].location>=0){const ae=P[j];let pe=U[j];if(pe===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(pe=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(pe=F.instanceColor)),ae===void 0||ae.attribute!==pe||pe&&ae.data!==pe.data)return!0;I++}return s.attributesNum!==I||s.index!==T}function _(F,N,H,T){const P={},U=N.attributes;let I=0;const z=H.getAttributes();for(const j in z)if(z[j].location>=0){let ae=U[j];ae===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(ae=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(ae=F.instanceColor));const pe={};pe.attribute=ae,ae&&ae.data&&(pe.data=ae.data),P[j]=pe,I++}s.attributes=P,s.attributesNum=I,s.index=T}function g(){const F=s.newAttributes;for(let N=0,H=F.length;N<H;N++)F[N]=0}function p(F){m(F,0)}function m(F,N){const H=s.newAttributes,T=s.enabledAttributes,P=s.attributeDivisors;H[F]=1,T[F]===0&&(i.enableVertexAttribArray(F),T[F]=1),P[F]!==N&&(i.vertexAttribDivisor(F,N),P[F]=N)}function b(){const F=s.newAttributes,N=s.enabledAttributes;for(let H=0,T=N.length;H<T;H++)N[H]!==F[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function y(F,N,H,T,P,U,I){I===!0?i.vertexAttribIPointer(F,N,H,P,U):i.vertexAttribPointer(F,N,H,T,P,U)}function S(F,N,H,T){g();const P=T.attributes,U=H.getAttributes(),I=N.defaultAttributeValues;for(const z in U){const j=U[z];if(j.location>=0){let L=P[z];if(L===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(L=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(L=F.instanceColor)),L!==void 0){const ae=L.normalized,pe=L.itemSize,Ge=e.get(L);if(Ge===void 0)continue;const Oe=Ge.buffer,Pe=Ge.type,K=Ge.bytesPerElement,le=Pe===i.INT||Pe===i.UNSIGNED_INT||L.gpuType===1013;if(L.isInterleavedBufferAttribute){const re=L.data,Me=re.stride,Le=L.offset;if(re.isInstancedInterleavedBuffer){for(let Ce=0;Ce<j.locationSize;Ce++)m(j.location+Ce,re.meshPerAttribute);F.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)p(j.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let Ce=0;Ce<j.locationSize;Ce++)y(j.location+Ce,pe/j.locationSize,Pe,ae,Me*K,(Le+pe/j.locationSize*Ce)*K,le)}else{if(L.isInstancedBufferAttribute){for(let re=0;re<j.locationSize;re++)m(j.location+re,L.meshPerAttribute);F.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let re=0;re<j.locationSize;re++)p(j.location+re);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let re=0;re<j.locationSize;re++)y(j.location+re,pe/j.locationSize,Pe,ae,pe*K,pe/j.locationSize*re*K,le)}}else if(I!==void 0){const ae=I[z];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(j.location,ae);break;case 3:i.vertexAttrib3fv(j.location,ae);break;case 4:i.vertexAttrib4fv(j.location,ae);break;default:i.vertexAttrib1fv(j.location,ae)}}}}b()}function A(){w();for(const F in n){const N=n[F];for(const H in N){const T=N[H];for(const P in T){const U=T[P];for(const I in U)c(U[I].object),delete U[I];delete T[P]}}delete n[F]}}function C(F){if(n[F.id]===void 0)return;const N=n[F.id];for(const H in N){const T=N[H];for(const P in T){const U=T[P];for(const I in U)c(U[I].object),delete U[I];delete T[P]}}delete n[F.id]}function M(F){for(const N in n){const H=n[N];for(const T in H){const P=H[T];if(P[F.id]===void 0)continue;const U=P[F.id];for(const I in U)c(U[I].object),delete U[I];delete P[F.id]}}}function v(F){for(const N in n){const H=n[N],T=F.isInstancedMesh===!0?F.id:0,P=H[T];if(P!==void 0){for(const U in P){const I=P[U];for(const z in I)c(I[z].object),delete I[z];delete P[U]}delete H[T],Object.keys(H).length===0&&delete n[N]}}}function w(){R(),a=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfObject:v,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:p,disableUnusedAttributes:b}}function Sx(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,c){c!==0&&(i.drawArraysInstanced(n,l,u,c),t.update(u,n,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Ex(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(M){return!(M!==1023&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const v=M===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==1009&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==1015&&!v)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(We("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:C}}function yx(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new ts,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||_===null||_.length===0||s&&!p)s?c(null):u();else{const b=s?0:n,y=b*4;let S=m.clippingState||null;l.value=S,S=c(_,d,y,f);for(let A=0;A!==y;++A)S[A]=t[A];m.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,d,f,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const m=f+g*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,S=f;y!==g;++y,S+=4)a.copy(h[y]).applyMatrix4(b,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}const Rr=4,xh=[.125,.215,.35,.446,.526,.582],ss=20,wx=256,Fa=new Kc,bh=new Et;let Ou=null,Bu=0,ku=0,Vu=!1;const Mx=new Y;class Sh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Mx}=s;Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,Bu,ku),this._renderer.xr.enabled=Vu,e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Ul,depthBuffer:!1},r=Eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Cx(s)),this._blurMaterial=Dx(s,e,t),this._ggxMaterial=Tx(s,e,t)}return r}_compileMaterial(e){const t=new Xi(new mr,e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,n,r,s){const l=new Di(90,1,t,n),u=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bh),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xi(new Do,new op({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,p=g.material;let m=!1;const b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,m=!0):(p.color.copy(bh),m=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[y],s.y,s.z)):S===1?(l.up.set(0,0,u[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[y],s.z)):(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[y]));const A=this._cubeSize;Ws(r,S*A,y>2?A:0,A,A),h.setRenderTarget(r),m&&h.render(g,l),h.render(e,l)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Ws(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,u=n/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(u*u-c*c),d=0+u*1.25,f=h*d,{_lodMax:_}=this,g=this._sizeLods[n],p=3*g*(n>_-Rr?n-_+Rr:0),m=4*(this._cubeSize-g);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=_-t,Ws(s,p,m,3*g,2*g),r.setRenderTarget(s),r.render(o,Fa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=_-n,Ws(e,p,m,3*g,2*g),r.setRenderTarget(e),r.render(o,Fa)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ht("blur direction must be either latitudinal or longitudinal!");const c=3,h=this._lodMeshes[r];h.material=u;const d=u.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ss-1),g=s/_,p=isFinite(s)?1+Math.floor(c*g):ss;p>ss&&We(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ss}`);const m=[];let b=0;for(let M=0;M<ss;++M){const v=M/g,w=Math.exp(-v*v/2);m.push(w),M===0?b+=w:M<p&&(b+=2*w)}for(let M=0;M<m.length;M++)m[M]=m[M]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const S=this._sizeLods[r],A=3*S*(r>y-Rr?r-y+Rr:0),C=4*(this._cubeSize-S);Ws(t,A,C,3*S,2*S),l.setRenderTarget(t),l.render(h,Fa)}}function Cx(i){const e=[],t=[],n=[];let r=i;const s=i-Rr+1+xh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Rr?l=xh[a-i+Rr-1]:a===0&&(l=0),t.push(l);const u=1/(o-2),c=-u,h=1+u,d=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,_=6,g=3,p=2,m=1,b=new Float32Array(g*_*f),y=new Float32Array(p*_*f),S=new Float32Array(m*_*f);for(let C=0;C<f;C++){const M=C%3*2/3-1,v=C>2?0:-1,w=[M,v,0,M+2/3,v,0,M+2/3,v+1,0,M,v,0,M+2/3,v+1,0,M,v+1,0];b.set(w,g*_*C),y.set(d,p*_*C);const R=[C,C,C,C,C,C];S.set(R,m*_*C)}const A=new mr;A.setAttribute("position",new Hi(b,g)),A.setAttribute("uv",new Hi(y,p)),A.setAttribute("faceIndex",new Hi(S,m)),n.push(new Xi(A,null)),r>Rr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Eh(i,e,t){const n=new Gi(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Tx(i,e,t){return new Pi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dx(i,e,t){const n=new Float32Array(ss),r=new Y(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function yh(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wh(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}class _p extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new up(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Do(5,5,5),s=new Pi({name:"CubemapFromEquirect",uniforms:fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Xi(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Ig(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function Ax(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===303||f===304)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new _p(_.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",u),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,_=f===303||f===304,g=f===301||f===302;if(_||g){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Sh(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const b=d.image;return _&&b&&b.height>0||g&&b&&l(b)?(n===null&&(n=new Sh(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function o(d,f){return f===303?d.mapping=301:f===304&&(d.mapping=302),d}function l(d){let f=0;const _=6;for(let g=0;g<_;g++)d[g]!==void 0&&f++;return f===_}function u(d){const f=d.target;f.removeEventListener("dispose",u);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Px(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&dc("WebGLRenderer: "+n+" extension not supported."),r}}}function Rx(i,e,t,n){const r={},s=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function u(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(_===void 0)return;if(f!==null){const b=f.array;g=f.version;for(let y=0,S=b.length;y<S;y+=3){const A=b[y+0],C=b[y+1],M=b[y+2];d.push(A,C,C,M,M,A)}}else{const b=_.array;g=_.version;for(let y=0,S=b.length/3-1;y<S;y+=3){const A=y+0,C=y+1,M=y+2;d.push(A,C,C,M,M,A)}}const p=new(_.count>=65535?ap:sp)(d,1);p.version=g;const m=s.get(h);m&&e.remove(m),s.set(h,p)}function c(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function Fx(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function u(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function c(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let g=0;for(let p=0;p<f;p++)g+=d[p];t.update(g,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function Lx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ix(i,e,t){const n=new WeakMap,r=new jt;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var f=R;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),g===!0&&(S=2),p===!0&&(S=3);let A=o.attributes.position.count*S,C=1;A>e.maxTextureSize&&(C=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const M=new Float32Array(A*C*4*h),v=new np(M,A,C,h);v.type=1015,v.needsUpdate=!0;const w=S*4;for(let F=0;F<h;F++){const N=m[F],H=b[F],T=y[F],P=A*C*4*F;for(let U=0;U<N.count;U++){const I=U*w;_===!0&&(r.fromBufferAttribute(N,U),M[P+I+0]=r.x,M[P+I+1]=r.y,M[P+I+2]=r.z,M[P+I+3]=0),g===!0&&(r.fromBufferAttribute(H,U),M[P+I+4]=r.x,M[P+I+5]=r.y,M[P+I+6]=r.z,M[P+I+7]=0),p===!0&&(r.fromBufferAttribute(T,U),M[P+I+8]=r.x,M[P+I+9]=r.y,M[P+I+10]=r.z,M[P+I+11]=T.itemSize===4?r.w:1)}}d={count:h,texture:v,size:new pt(A,C)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<u.length;p++)_+=u[p];const g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Nx(i,e,t,n,r){let s=new WeakMap;function a(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}const Ux={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Ox(i,e,t,n,r){const s=new Gi(e,t,{type:i,depthBuffer:n,stencilBuffer:r,depthTexture:n?new ha(e,t):void 0}),a=new Gi(e,t,{type:1016,depthBuffer:!1,stencilBuffer:!1}),o=new mr;o.setAttribute("position",new lr([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new lr([0,2,0,0,2,0],2));const l=new Tg({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Xi(o,l),c=new Kc(-1,1,1,-1,0,1);let h=null,d=null,f=!1,_,g=null,p=[],m=!1;this.setSize=function(b,y){s.setSize(b,y),a.setSize(b,y);for(let S=0;S<p.length;S++){const A=p[S];A.setSize&&A.setSize(b,y)}},this.setEffects=function(b){p=b,m=p.length>0&&p[0].isRenderPass===!0;const y=s.width,S=s.height;for(let A=0;A<p.length;A++){const C=p[A];C.setSize&&C.setSize(y,S)}},this.begin=function(b,y){if(f||b.toneMapping===0&&p.length===0)return!1;if(g=y,y!==null){const S=y.width,A=y.height;(s.width!==S||s.height!==A)&&this.setSize(S,A)}return m===!1&&b.setRenderTarget(s),_=b.toneMapping,b.toneMapping=0,!0},this.hasRenderPass=function(){return m},this.end=function(b,y){b.toneMapping=_,f=!0;let S=s,A=a;for(let C=0;C<p.length;C++){const M=p[C];if(M.enabled!==!1&&(M.render(b,A,S,y),M.needsSwap!==!1)){const v=S;S=A,A=v}}if(h!==b.outputColorSpace||d!==b.toneMapping){h=b.outputColorSpace,d=b.toneMapping,l.defines={},lt.getTransfer(h)===bt&&(l.defines.SRGB_TRANSFER="");const C=Ux[d];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(g),b.render(u,c),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const gp=new Tn,fc=new ha(1,1),vp=new np,xp=new ig,bp=new up,Mh=[],Ch=[],Th=new Float32Array(16),Dh=new Float32Array(9),Ah=new Float32Array(4);function Ea(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Mh[r];if(s===void 0&&(s=new Float32Array(r),Mh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nu(i,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function Gx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),un(t,n)}}function Hx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),un(t,n)}}function Wx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;Th.set(n),i.uniformMatrix4fv(this.addr,!1,Th),un(t,n)}}function Xx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function Yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function jx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function $x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function Zx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function Jx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Qx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(fc.compareFunction=t.isReversedDepthBuffer()?518:515,s=fc):s=gp,t.setTexture2D(e||s,r)}function eb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xp,r)}function tb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bp,r)}function nb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vp,r)}function ib(i){switch(i){case 5126:return Bx;case 35664:return kx;case 35665:return Vx;case 35666:return zx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return Kx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}function rb(i,e){i.uniform1fv(this.addr,e)}function sb(i,e){const t=Ea(e,this.size,2);i.uniform2fv(this.addr,t)}function ab(i,e){const t=Ea(e,this.size,3);i.uniform3fv(this.addr,t)}function ob(i,e){const t=Ea(e,this.size,4);i.uniform4fv(this.addr,t)}function lb(i,e){const t=Ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ub(i,e){const t=Ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cb(i,e){const t=Ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function db(i,e){i.uniform1iv(this.addr,e)}function hb(i,e){i.uniform2iv(this.addr,e)}function fb(i,e){i.uniform3iv(this.addr,e)}function pb(i,e){i.uniform4iv(this.addr,e)}function mb(i,e){i.uniform1uiv(this.addr,e)}function _b(i,e){i.uniform2uiv(this.addr,e)}function gb(i,e){i.uniform3uiv(this.addr,e)}function vb(i,e){i.uniform4uiv(this.addr,e)}function xb(i,e,t){const n=this.cache,r=e.length,s=nu(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=fc:a=gp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function bb(i,e,t){const n=this.cache,r=e.length,s=nu(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xp,s[a])}function Sb(i,e,t){const n=this.cache,r=e.length,s=nu(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bp,s[a])}function Eb(i,e,t){const n=this.cache,r=e.length,s=nu(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vp,s[a])}function yb(i){switch(i){case 5126:return rb;case 35664:return sb;case 35665:return ab;case 35666:return ob;case 35674:return lb;case 35675:return ub;case 35676:return cb;case 5124:case 35670:return db;case 35667:case 35671:return hb;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return _b;case 36295:return gb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Eb}}class wb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ib(t.type)}}class Mb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}}class Cb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const zu=/(\w+)(\])?(\[|\.)?/g;function Ph(i,e){i.seq.push(e),i.map[e.id]=e}function Tb(i,e,t){const n=i.name,r=n.length;for(zu.lastIndex=0;;){const s=zu.exec(n),a=zu.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){Ph(t,u===void 0?new wb(o,i,e):new Mb(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Cb(o),Ph(t,h)),t=h}}}class yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Db=37297;let Ab=0;function Pb(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Fh=new je;function Rb(i){lt._getMatrix(Fh,lt.workingColorSpace,i);const e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case Ol:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Pb(i.getShaderSource(e),o)}else return s}function Fb(i,e){const t=Rb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Lb={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Ib(i,e){const t=Lb[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ll=new Y;function Nb(){lt.getLuminanceCoefficients(ll);const i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Ob(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bb(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ga(i){return i!==""}function Ih(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(kb,zb)}const Vb=new Map;function zb(i,e){let t=Je[e];if(t===void 0){const n=Vb.get(e);if(n!==void 0)t=Je[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pc(t)}const Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(Gb,Hb)}function Hb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Oh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Wb={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Xb(i){return Wb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qb={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Yb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":qb[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const jb={302:"ENVMAP_MODE_REFRACTION"};function $b(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kb={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Zb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[i.combine]||"ENVMAP_BLENDING_NONE"}function Jb(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qb(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Xb(t),u=Yb(t),c=$b(t),h=Zb(t),d=Jb(t),f=Ub(t),_=Ob(s),g=r.createProgram();let p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ga).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(p=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Je.tonemapping_pars_fragment:"",t.toneMapping!==0?Ib("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Fb("linearToOutputTexel",t.outputColorSpace),Nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=pc(a),a=Ih(a,t),a=Nh(a,t),o=pc(o),o=Ih(o,t),o=Nh(o,t),a=Uh(a),o=Uh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=b+p+a,S=b+m+o,A=Rh(r,r.VERTEX_SHADER,y),C=Rh(r,r.FRAGMENT_SHADER,S);r.attachShader(g,A),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(F){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",H=r.getShaderInfoLog(A)||"",T=r.getShaderInfoLog(C)||"",P=N.trim(),U=H.trim(),I=T.trim();let z=!0,j=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,C);else{const L=Lh(r,A,"vertex"),ae=Lh(r,C,"fragment");ht("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+P+`
`+L+`
`+ae)}else P!==""?We("WebGLProgram: Program Info Log:",P):(U===""||I==="")&&(j=!1);j&&(F.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:p},fragmentShader:{log:I,prefix:m}})}r.deleteShader(A),r.deleteShader(C),v=new yl(r,g),w=Bb(r,g)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,Db)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ab++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}let eS=0;class tS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new nS(e),t.set(e,n)),n}}class nS{constructor(e){this.id=eS++,this.code=e,this.usedTimes=0}}function iS(i){return i===1030||i===37490||i===36285}function rS(i,e,t,n,r,s){const a=new ip,o=new tS,l=new Set,u=[],c=new Map,h=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,R,F,N,H){const T=F.fog,P=N.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?F.environment:null,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||U,I),j=z&&z.mapping===306?z.image.height:null,L=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const ae=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,pe=ae!==void 0?ae.length:0;let Ge=0;P.morphAttributes.position!==void 0&&(Ge=1),P.morphAttributes.normal!==void 0&&(Ge=2),P.morphAttributes.color!==void 0&&(Ge=3);let Oe,Pe,K,le;if(L){const de=Oi[L];Oe=de.vertexShader,Pe=de.fragmentShader}else Oe=v.vertexShader,Pe=v.fragmentShader,o.update(v),K=o.getVertexShaderID(v),le=o.getFragmentShaderID(v);const re=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Ye=!!v.map,Ee=!!v.matcap,Ie=!!z,Re=!!v.aoMap,Be=!!v.lightMap,X=!!v.bumpMap,st=!!v.normalMap,Ut=!!v.displacementMap,B=!!v.emissiveMap,$e=!!v.metalnessMap,Xe=!!v.roughnessMap,ot=v.anisotropy>0,me=v.clearcoat>0,Ze=v.dispersion>0,D=v.iridescence>0,x=v.sheen>0,V=v.transmission>0,Z=ot&&!!v.anisotropyMap,ee=me&&!!v.clearcoatMap,he=me&&!!v.clearcoatNormalMap,ne=me&&!!v.clearcoatRoughnessMap,$=D&&!!v.iridescenceMap,Q=D&&!!v.iridescenceThicknessMap,ge=x&&!!v.sheenColorMap,we=x&&!!v.sheenRoughnessMap,fe=!!v.specularMap,ue=!!v.specularColorMap,_e=!!v.specularIntensityMap,ze=V&&!!v.transmissionMap,qe=V&&!!v.thicknessMap,O=!!v.gradientMap,oe=!!v.alphaMap,J=v.alphaTest>0,xe=!!v.alphaHash,ce=!!v.extensions;let te=0;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(te=i.toneMapping);const se={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:Oe,fragmentShader:Pe,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ye,matcap:Ee,envMap:Ie,envMapMode:Ie&&z.mapping,envMapCubeUVHeight:j,aoMap:Re,lightMap:Be,bumpMap:X,normalMap:st,displacementMap:Ut,emissiveMap:B,normalMapObjectSpace:st&&v.normalMapType===1,normalMapTangentSpace:st&&v.normalMapType===0,packedNormalMap:st&&v.normalMapType===0&&iS(v.normalMap.format),metalnessMap:$e,roughnessMap:Xe,anisotropy:ot,anisotropyMap:Z,clearcoat:me,clearcoatMap:ee,clearcoatNormalMap:he,clearcoatRoughnessMap:ne,dispersion:Ze,iridescence:D,iridescenceMap:$,iridescenceThicknessMap:Q,sheen:x,sheenColorMap:ge,sheenRoughnessMap:we,specularMap:fe,specularColorMap:ue,specularIntensityMap:_e,transmission:V,transmissionMap:ze,thicknessMap:qe,gradientMap:O,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:oe,alphaTest:J,alphaHash:xe,combine:v.combine,mapUv:Ye&&_(v.map.channel),aoMapUv:Re&&_(v.aoMap.channel),lightMapUv:Be&&_(v.lightMap.channel),bumpMapUv:X&&_(v.bumpMap.channel),normalMapUv:st&&_(v.normalMap.channel),displacementMapUv:Ut&&_(v.displacementMap.channel),emissiveMapUv:B&&_(v.emissiveMap.channel),metalnessMapUv:$e&&_(v.metalnessMap.channel),roughnessMapUv:Xe&&_(v.roughnessMap.channel),anisotropyMapUv:Z&&_(v.anisotropyMap.channel),clearcoatMapUv:ee&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(v.sheenRoughnessMap.channel),specularMapUv:fe&&_(v.specularMap.channel),specularColorMapUv:ue&&_(v.specularColorMap.channel),specularIntensityMapUv:_e&&_(v.specularIntensityMap.channel),transmissionMapUv:ze&&_(v.transmissionMap.channel),thicknessMapUv:qe&&_(v.thicknessMap.channel),alphaMapUv:oe&&_(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(st||ot),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ye||oe),fog:!!T,useFog:v.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ge,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ye&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:B&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ce&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&v.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(w,v),b(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function b(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),v.push(a.mask)}function y(v){const w=f[v.type];let R;if(w){const F=Oi[w];R=wg.clone(F.uniforms)}else R=v.uniforms;return R}function S(v,w){let R=c.get(w);return R!==void 0?++R.usedTimes:(R=new Qb(i,w,v,r),u.push(R),c.set(w,R)),R}function A(v){if(--v.usedTimes===0){const w=u.indexOf(v);u[w]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:M}}function sS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function aS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,g,p,m){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:p,group:m},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=_,b.materialVariant=a(d),b.groupOrder=g,b.renderOrder=d.renderOrder,b.z=p,b.group=m),e++,b}function l(d,f,_,g,p,m){const b=o(d,f,_,g,p,m);_.transmission>0?n.push(b):_.transparent===!0?r.push(b):t.push(b)}function u(d,f,_,g,p,m){const b=o(d,f,_,g,p,m);_.transmission>0?n.unshift(b):_.transparent===!0?r.unshift(b):t.unshift(b)}function c(d,f){t.length>1&&t.sort(d||aS),n.length>1&&n.sort(f||Bh),r.length>1&&r.sort(f||Bh)}function h(){for(let d=e,f=i.length;d<f;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function oS(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new kh,i.set(n,[a])):r>=s.length?(a=new kh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Et};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":t={color:new Et,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function uS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let cS=0;function dS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hS(i){const e=new lS,t=uS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new Y);const r=new Y,s=new tn,a=new tn;function o(u){let c=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,_=0,g=0,p=0,m=0,b=0,y=0,S=0,A=0,C=0,M=0;u.sort(dS);for(let w=0,R=u.length;w<R;w++){const F=u[w],N=F.color,H=F.intensity,T=F.distance;let P=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===1030?P=F.shadow.map.texture:P=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=N.r*H,h+=N.g*H,d+=N.b*H;else if(F.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(F.sh.coefficients[U],H);M++}else if(F.isDirectionalLight){const U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const I=F.shadow,z=t.get(F);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=F.shadow.matrix,b++}n.directional[f]=U,f++}else if(F.isSpotLight){const U=e.get(F);U.position.setFromMatrixPosition(F.matrixWorld),U.color.copy(N).multiplyScalar(H),U.distance=T,U.coneCos=Math.cos(F.angle),U.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),U.decay=F.decay,n.spot[g]=U;const I=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,I.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[g]=I.matrix,F.castShadow){const z=t.get(F);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=P,S++}g++}else if(F.isRectAreaLight){const U=e.get(F);U.color.copy(N).multiplyScalar(H),U.halfWidth.set(F.width*.5,0,0),U.halfHeight.set(0,F.height*.5,0),n.rectArea[p]=U,p++}else if(F.isPointLight){const U=e.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),U.distance=F.distance,U.decay=F.decay,F.castShadow){const I=F.shadow,z=t.get(F);z.shadowIntensity=I.intensity,z.shadowBias=I.bias,z.shadowNormalBias=I.normalBias,z.shadowRadius=I.radius,z.shadowMapSize=I.mapSize,z.shadowCameraNear=I.camera.near,z.shadowCameraFar=I.camera.far,n.pointShadow[_]=z,n.pointShadowMap[_]=P,n.pointShadowMatrix[_]=F.shadow.matrix,y++}n.point[_]=U,_++}else if(F.isHemisphereLight){const U=e.get(F);U.skyColor.copy(F.color).multiplyScalar(H),U.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=d;const v=n.hash;(v.directionalLength!==f||v.pointLength!==_||v.spotLength!==g||v.rectAreaLength!==p||v.hemiLength!==m||v.numDirectionalShadows!==b||v.numPointShadows!==y||v.numSpotShadows!==S||v.numSpotMaps!==A||v.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=M,v.directionalLength=f,v.pointLength=_,v.spotLength=g,v.rectAreaLength=p,v.hemiLength=m,v.numDirectionalShadows=b,v.numPointShadows=y,v.numSpotShadows=S,v.numSpotMaps=A,v.numLightProbes=M,n.version=cS++)}function l(u,c){let h=0,d=0,f=0,_=0,g=0;const p=c.matrixWorldInverse;for(let m=0,b=u.length;m<b;m++){const y=u[m];if(y.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),h++}else if(y.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Vh(i){const e=new hS(i),t=[],n=[],r=[];function s(d){h.camera=d,t.length=0,n.length=0,r.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){r.push(d)}function u(){e.setup(t)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:u,setupLightsView:c,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function fS(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Vh(i),e.set(r,[o])):s>=a.length?(o=new Vh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_S=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],gS=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],zh=new tn,La=new Y,Gu=new Y;function vS(i,e,t){let n=new lp;const r=new pt,s=new pt,a=new jt,o=new Dg,l=new Ag,u={},c=t.maxTextureSize,h={0:1,1:0,2:2},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new mr;_.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Xi(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(C,M,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===2&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const w=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),N=i.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=m!==this.type;H&&M.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(P=>P.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,P=C.length;T<P;T++){const U=C[T],I=U.shadow;if(I===void 0){We("WebGLShadowMap:",U,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const z=I.getFrameExtents();r.multiply(z),s.copy(I.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/z.x),r.x=s.x*z.x,I.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/z.y),r.y=s.y*z.y,I.mapSize.y=s.y));const j=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=j,I.map===null||H===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===3){if(U.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Gi(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),I.map.texture.name=U.name+".shadowMap",I.map.depthTexture=new ha(r.x,r.y,1015),I.map.depthTexture.name=U.name+".shadowMapDepth",I.map.depthTexture.format=1026,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003}else U.isPointLight?(I.map=new _p(r.x),I.map.depthTexture=new Eg(r.x,1014)):(I.map=new Gi(r.x,r.y),I.map.depthTexture=new ha(r.x,r.y,1014)),I.map.depthTexture.name=U.name+".shadowMap",I.map.depthTexture.format=1026,this.type===1?(I.map.depthTexture.compareFunction=j?518:515,I.map.depthTexture.minFilter=1006,I.map.depthTexture.magFilter=1006):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003);I.camera.updateProjectionMatrix()}const L=I.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<L;ae++){if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(I.map),i.clear());const pe=I.getViewport(ae);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),N.viewport(a)}if(U.isPointLight){const pe=I.camera,Ge=I.matrix,Oe=U.distance||pe.far;Oe!==pe.far&&(pe.far=Oe,pe.updateProjectionMatrix()),La.setFromMatrixPosition(U.matrixWorld),pe.position.copy(La),Gu.copy(pe.position),Gu.add(_S[ae]),pe.up.copy(gS[ae]),pe.lookAt(Gu),pe.updateMatrixWorld(),Ge.makeTranslation(-La.x,-La.y,-La.z),zh.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(zh,pe.coordinateSystem,pe.reversedDepth)}else I.updateMatrices(U);n=I.getFrustum(),S(M,v,I.camera,U,this.type)}I.isPointLightShadow!==!0&&this.type===3&&b(I,v),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,R,F)};function b(C,M){const v=e.update(g);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Gi(r.x,r.y,{format:1030,type:1016})),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(M,null,v,d,g,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(M,null,v,f,g,null)}function y(C,M,v,w){let R=null;const F=v.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)R=F;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const N=R.uuid,H=M.uuid;let T=u[N];T===void 0&&(T={},u[N]=T);let P=T[H];P===void 0&&(P=R.clone(),T[H]=P,M.addEventListener("dispose",A)),R=P}if(R.visible=M.visible,R.wireframe=M.wireframe,w===3?R.side=M.shadowSide!==null?M.shadowSide:M.side:R.side=M.shadowSide!==null?M.shadowSide:h[M.side],R.alphaMap=M.alphaMap,R.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,R.map=M.map,R.clipShadows=M.clipShadows,R.clippingPlanes=M.clippingPlanes,R.clipIntersection=M.clipIntersection,R.displacementMap=M.displacementMap,R.displacementScale=M.displacementScale,R.displacementBias=M.displacementBias,R.wireframeLinewidth=M.wireframeLinewidth,R.linewidth=M.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=i.properties.get(R);N.light=v}return R}function S(C,M,v,w,R){if(C.visible===!1)return;if(C.layers.test(M.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&R===3)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,C.matrixWorld);const H=e.update(C),T=C.material;if(Array.isArray(T)){const P=H.groups;for(let U=0,I=P.length;U<I;U++){const z=P[U],j=T[z.materialIndex];if(j&&j.visible){const L=y(C,j,w,R);C.onBeforeShadow(i,C,M,v,H,L,z),i.renderBufferDirect(v,null,H,L,C,z),C.onAfterShadow(i,C,M,v,H,L,z)}}}else if(T.visible){const P=y(C,T,w,R);C.onBeforeShadow(i,C,M,v,H,P,null),i.renderBufferDirect(v,null,H,P,C,null),C.onAfterShadow(i,C,M,v,H,P,null)}}const N=C.children;for(let H=0,T=N.length;H<T;H++)S(N[H],M,v,w,R)}function A(C){C.target.removeEventListener("dispose",A);for(const v in u){const w=u[v],R=C.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function xS(i,e){function t(){let O=!1;const oe=new jt;let J=null;const xe=new jt(0,0,0,0);return{setMask:function(ce){J!==ce&&!O&&(i.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){O=ce},setClear:function(ce,te,se,de,ke){ke===!0&&(ce*=de,te*=de,se*=de),oe.set(ce,te,se,de),xe.equals(oe)===!1&&(i.clearColor(ce,te,se,de),xe.copy(oe))},reset:function(){O=!1,J=null,xe.set(-1,0,0,0)}}}function n(){let O=!1,oe=!1,J=null,xe=null,ce=null;return{setReversed:function(te){if(oe!==te){const se=e.get("EXT_clip_control");te?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),oe=te;const de=ce;ce=null,this.setClear(de)}},getReversed:function(){return oe},setTest:function(te){te?re(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(te){J!==te&&!O&&(i.depthMask(te),J=te)},setFunc:function(te){if(oe&&(te=K_[te]),xe!==te){switch(te){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=te}},setLocked:function(te){O=te},setClear:function(te){ce!==te&&(ce=te,oe&&(te=1-te),i.clearDepth(te))},reset:function(){O=!1,J=null,xe=null,ce=null,oe=!1}}}function r(){let O=!1,oe=null,J=null,xe=null,ce=null,te=null,se=null,de=null,ke=null;return{setTest:function(ie){O||(ie?re(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ie){oe!==ie&&!O&&(i.stencilMask(ie),oe=ie)},setFunc:function(ie,Ve,Ae){(J!==ie||xe!==Ve||ce!==Ae)&&(i.stencilFunc(ie,Ve,Ae),J=ie,xe=Ve,ce=Ae)},setOp:function(ie,Ve,Ae){(te!==ie||se!==Ve||de!==Ae)&&(i.stencilOp(ie,Ve,Ae),te=ie,se=Ve,de=Ae)},setLocked:function(ie){O=ie},setClear:function(ie){ke!==ie&&(i.clearStencil(ie),ke=ie)},reset:function(){O=!1,oe=null,J=null,xe=null,ce=null,te=null,se=null,de=null,ke=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,u=new WeakMap;let c={},h={},d={},f=new WeakMap,_=[],g=null,p=!1,m=null,b=null,y=null,S=null,A=null,C=null,M=null,v=new Et(0,0,0),w=0,R=!1,F=null,N=null,H=null,T=null,P=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,z=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(j)[1]),I=z>=1):j.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),I=z>=2);let L=null,ae={};const pe=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Oe=new jt().fromArray(pe),Pe=new jt().fromArray(Ge);function K(O,oe,J,xe){const ce=new Uint8Array(4),te=i.createTexture();i.bindTexture(O,te),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<J;se++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(oe+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return te}const le={};le[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(3),X(!1),st(1),re(i.CULL_FACE),Re(0);function re(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function Me(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function Le(O,oe){return d[O]!==oe?(i.bindFramebuffer(O,oe),d[O]=oe,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=oe),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ce(O,oe){let J=_,xe=!1;if(O){J=f.get(oe),J===void 0&&(J=[],f.set(oe,J));const ce=O.textures;if(J.length!==ce.length||J[0]!==i.COLOR_ATTACHMENT0){for(let te=0,se=ce.length;te<se;te++)J[te]=i.COLOR_ATTACHMENT0+te;J.length=ce.length,xe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,xe=!0);xe&&i.drawBuffers(J)}function Ye(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const Ee={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Ee[103]=i.MIN,Ee[104]=i.MAX;const Ie={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Re(O,oe,J,xe,ce,te,se,de,ke,ie){if(O===0){p===!0&&(Me(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),O!==5){if(O!==m||ie!==R){if((b!==100||A!==100)&&(i.blendEquation(i.FUNC_ADD),b=100,A=100),ie)switch(O){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",O);break}else switch(O){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",O);break}y=null,S=null,C=null,M=null,v.set(0,0,0),w=0,m=O,R=ie}return}ce=ce||oe,te=te||J,se=se||xe,(oe!==b||ce!==A)&&(i.blendEquationSeparate(Ee[oe],Ee[ce]),b=oe,A=ce),(J!==y||xe!==S||te!==C||se!==M)&&(i.blendFuncSeparate(Ie[J],Ie[xe],Ie[te],Ie[se]),y=J,S=xe,C=te,M=se),(de.equals(v)===!1||ke!==w)&&(i.blendColor(de.r,de.g,de.b,ke),v.copy(de),w=ke),m=O,R=!1}function Be(O,oe){O.side===2?Me(i.CULL_FACE):re(i.CULL_FACE);let J=O.side===1;oe&&(J=!J),X(J),O.blending===1&&O.transparent===!1?Re(0):Re(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const xe=O.stencilWrite;o.setTest(xe),xe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),B(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(O){F!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),F=O)}function st(O){O!==0?(re(i.CULL_FACE),O!==N&&(O===1?i.cullFace(i.BACK):O===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),N=O}function Ut(O){O!==H&&(I&&i.lineWidth(O),H=O)}function B(O,oe,J){O?(re(i.POLYGON_OFFSET_FILL),(T!==oe||P!==J)&&(T=oe,P=J,a.getReversed()&&(oe=-oe),i.polygonOffset(oe,J))):Me(i.POLYGON_OFFSET_FILL)}function $e(O){O?re(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Xe(O){O===void 0&&(O=i.TEXTURE0+U-1),L!==O&&(i.activeTexture(O),L=O)}function ot(O,oe,J){J===void 0&&(L===null?J=i.TEXTURE0+U-1:J=L);let xe=ae[J];xe===void 0&&(xe={type:void 0,texture:void 0},ae[J]=xe),(xe.type!==O||xe.texture!==oe)&&(L!==J&&(i.activeTexture(J),L=J),i.bindTexture(O,oe||le[O]),xe.type=O,xe.texture=oe)}function me(){const O=ae[L];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function x(){try{i.texSubImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function V(){try{i.texSubImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function he(){try{i.texStorage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function ne(){try{i.texStorage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function $(){try{i.texImage2D(...arguments)}catch(O){ht("WebGLState:",O)}}function Q(){try{i.texImage3D(...arguments)}catch(O){ht("WebGLState:",O)}}function ge(O){return h[O]!==void 0?h[O]:i.getParameter(O)}function we(O,oe){h[O]!==oe&&(i.pixelStorei(O,oe),h[O]=oe)}function fe(O){Oe.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Oe.copy(O))}function ue(O){Pe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Pe.copy(O))}function _e(O,oe){let J=u.get(oe);J===void 0&&(J=new WeakMap,u.set(oe,J));let xe=J.get(O);xe===void 0&&(xe=i.getUniformBlockIndex(oe,O.name),J.set(O,xe))}function ze(O,oe){const xe=u.get(oe).get(O);l.get(oe)!==xe&&(i.uniformBlockBinding(oe,xe,O.__bindingPointIndex),l.set(oe,xe))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},h={},L=null,ae={},d={},f=new WeakMap,_=[],g=null,p=!1,m=null,b=null,y=null,S=null,A=null,C=null,M=null,v=new Et(0,0,0),w=0,R=!1,F=null,N=null,H=null,T=null,P=null,Oe.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:re,disable:Me,bindFramebuffer:Le,drawBuffers:Ce,useProgram:Ye,setBlending:Re,setMaterial:Be,setFlipSided:X,setCullFace:st,setLineWidth:Ut,setPolygonOffset:B,setScissorTest:$e,activeTexture:Xe,bindTexture:ot,unbindTexture:me,compressedTexImage2D:Ze,compressedTexImage3D:D,texImage2D:$,texImage3D:Q,pixelStorei:we,getParameter:ge,updateUBOMapping:_e,uniformBlockBinding:ze,texStorage2D:he,texStorage3D:ne,texSubImage2D:x,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:ee,scissor:fe,viewport:ue,reset:qe}}function bS(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new pt,c=new WeakMap,h=new Set;let d;const f=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,x){return _?new OffscreenCanvas(D,x):lo("canvas")}function p(D,x,V){let Z=1;const ee=Ze(D);if((ee.width>V||ee.height>V)&&(Z=V/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const he=Math.floor(Z*ee.width),ne=Math.floor(Z*ee.height);d===void 0&&(d=g(he,ne));const $=x?g(he,ne):d;return $.width=he,$.height=ne,$.getContext("2d").drawImage(D,0,0,he,ne),We("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+ne+")."),$}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function b(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,x,V,Z,ee,he=!1){if(D!==null){if(i[D]!==void 0)return i[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ne;Z&&(ne=e.get("EXT_texture_norm16"),ne||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8),V===i.UNSIGNED_SHORT&&ne&&($=ne.R16_EXT),V===i.SHORT&&ne&&($=ne.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),x===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8),V===i.UNSIGNED_SHORT&&ne&&($=ne.RG16_EXT),V===i.SHORT&&ne&&($=ne.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&ne&&($=ne.RGB16_EXT),V===i.SHORT&&ne&&($=ne.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){const Q=he?Ol:lt.getTransfer(ee);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=Q===bt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ne&&($=ne.RGBA16_EXT),V===i.SHORT&&ne&&($=ne.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function A(D,x){let V;return D?x===null||x===1014||x===1020?V=i.DEPTH24_STENCIL8:x===1015?V=i.DEPTH32F_STENCIL8:x===1012&&(V=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?V=i.DEPTH_COMPONENT24:x===1015?V=i.DEPTH_COMPONENT32F:x===1012&&(V=i.DEPTH_COMPONENT16),V}function C(D,x){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==1003&&D.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function M(D){const x=D.target;x.removeEventListener("dispose",M),w(x),x.isVideoTexture&&c.delete(x),x.isHTMLTexture&&h.delete(x)}function v(D){const x=D.target;x.removeEventListener("dispose",v),F(x)}function w(D){const x=n.get(D);if(x.__webglInit===void 0)return;const V=D.source,Z=f.get(V);if(Z){const ee=Z[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&R(D),Object.keys(Z).length===0&&f.delete(V)}n.remove(D)}function R(D){const x=n.get(D);i.deleteTexture(x.__webglTexture);const V=D.source,Z=f.get(V);delete Z[x.__cacheKey],a.memory.textures--}function F(D){const x=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let ee=0;ee<x.__webglFramebuffer[Z].length;ee++)i.deleteFramebuffer(x.__webglFramebuffer[Z][ee]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const V=D.textures;for(let Z=0,ee=V.length;Z<ee;Z++){const he=n.get(V[Z]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(D)}let N=0;function H(){N=0}function T(){return N}function P(D){N=D}function U(){const D=N;return D>=r.maxTextures&&We("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),N+=1,D}function I(D){const x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function z(D,x){const V=n.get(D);if(D.isVideoTexture&&ot(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){const Z=D.image;if(Z===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(V,D,x);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function j(D,x){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){Me(V,D,x);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function L(D,x){const V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){Me(V,D,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function ae(D,x){const V=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&V.__version!==D.version){Le(V,D,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}const pe={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Ge={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Oe={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Pe(D,x){if(x.type===1015&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,pe[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,pe[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,pe[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ge[x.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ge[x.minFilter]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function K(D,x){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",M));const Z=x.source;let ee=f.get(Z);ee===void 0&&(ee={},f.set(Z,ee));const he=I(x);if(he!==D.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[he].usedTimes++;const ne=ee[D.__cacheKey];ne!==void 0&&(ee[D.__cacheKey].usedTimes--,ne.usedTimes===0&&R(x)),D.__cacheKey=he,D.__webglTexture=ee[he].texture}return V}function le(D,x,V){return Math.floor(Math.floor(D/V)/x)}function re(D,x,V,Z){const he=D.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,Z,x.data);else{he.sort((we,fe)=>we.start-fe.start);let ne=0;for(let we=1;we<he.length;we++){const fe=he[ne],ue=he[we],_e=fe.start+fe.count,ze=le(ue.start,x.width,4),qe=le(fe.start,x.width,4);ue.start<=_e+1&&ze===qe&&le(ue.start+ue.count-1,x.width,4)===ze?fe.count=Math.max(fe.count,ue.start+ue.count-fe.start):(++ne,he[ne]=ue)}he.length=ne+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let we=0,fe=he.length;we<fe;we++){const ue=he[we],_e=Math.floor(ue.start/4),ze=Math.ceil(ue.count/4),qe=_e%x.width,O=Math.floor(_e/x.width),oe=ze,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,qe,O,oe,J,V,Z,x.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Me(D,x,V){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);const ee=K(D,x),he=x.source;t.bindTexture(Z,D.__webglTexture,i.TEXTURE0+V);const ne=n.get(he);if(he.version!==ne.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const J=lt.getPrimaries(lt.workingColorSpace),xe=x.colorSpace===""?null:lt.getPrimaries(x.colorSpace),ce=x.colorSpace===""||J===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=p(x.image,!1,r.maxTextureSize);Q=me(x,Q);const ge=s.convert(x.format,x.colorSpace),we=s.convert(x.type);let fe=S(x.internalFormat,ge,we,x.normalized,x.colorSpace,x.isVideoTexture);Pe(Z,x);let ue;const _e=x.mipmaps,ze=x.isVideoTexture!==!0,qe=ne.__version===void 0||ee===!0,O=he.dataReady,oe=C(x,Q);if(x.isDepthTexture)fe=A(x.format===1027,x.type),qe&&(ze?t.texStorage2D(i.TEXTURE_2D,1,fe,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,fe,Q.width,Q.height,0,ge,we,null));else if(x.isDataTexture)if(_e.length>0){ze&&qe&&t.texStorage2D(i.TEXTURE_2D,oe,fe,_e[0].width,_e[0].height);for(let J=0,xe=_e.length;J<xe;J++)ue=_e[J],ze?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ge,we,ue.data):t.texImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ge,we,ue.data);x.generateMipmaps=!1}else ze?(qe&&t.texStorage2D(i.TEXTURE_2D,oe,fe,Q.width,Q.height),O&&re(x,Q,ge,we)):t.texImage2D(i.TEXTURE_2D,0,fe,Q.width,Q.height,0,ge,we,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ze&&qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,fe,_e[0].width,_e[0].height,Q.depth);for(let J=0,xe=_e.length;J<xe;J++)if(ue=_e[J],x.format!==1023)if(ge!==null)if(ze){if(O)if(x.layerUpdates.size>0){const ce=vh(ue.width,ue.height,x.format,x.type);for(const te of x.layerUpdates){const se=ue.data.subarray(te*ce/ue.data.BYTES_PER_ELEMENT,(te+1)*ce/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,te,ue.width,ue.height,1,ge,se)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ge,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ue.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ue.width,ue.height,Q.depth,ge,we,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,fe,ue.width,ue.height,Q.depth,0,ge,we,ue.data)}else{ze&&qe&&t.texStorage2D(i.TEXTURE_2D,oe,fe,_e[0].width,_e[0].height);for(let J=0,xe=_e.length;J<xe;J++)ue=_e[J],x.format!==1023?ge!==null?ze?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ge,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ue.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ue.width,ue.height,ge,we,ue.data):t.texImage2D(i.TEXTURE_2D,J,fe,ue.width,ue.height,0,ge,we,ue.data)}else if(x.isDataArrayTexture)if(ze){if(qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,fe,Q.width,Q.height,Q.depth),O)if(x.layerUpdates.size>0){const J=vh(Q.width,Q.height,x.format,x.type);for(const xe of x.layerUpdates){const ce=Q.data.subarray(xe*J/Q.data.BYTES_PER_ELEMENT,(xe+1)*J/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Q.width,Q.height,1,ge,we,ce)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,Q.width,Q.height,Q.depth,0,ge,we,Q.data);else if(x.isData3DTexture)ze?(qe&&t.texStorage3D(i.TEXTURE_3D,oe,fe,Q.width,Q.height,Q.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,fe,Q.width,Q.height,Q.depth,0,ge,we,Q.data);else if(x.isFramebufferTexture){if(qe)if(ze)t.texStorage2D(i.TEXTURE_2D,oe,fe,Q.width,Q.height);else{let J=Q.width,xe=Q.height;for(let ce=0;ce<oe;ce++)t.texImage2D(i.TEXTURE_2D,ce,fe,J,xe,0,ge,we,null),J>>=1,xe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const J=i.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),Q.parentNode!==J){J.appendChild(Q),h.add(x),J.onpaint=de=>{const ke=de.changedElements;for(const ie of h)ke.includes(ie.image)&&(ie.needsUpdate=!0)},J.requestPaint();return}const xe=0,ce=i.RGBA,te=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,xe,ce,te,se,Q),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ze&&qe){const J=Ze(_e[0]);t.texStorage2D(i.TEXTURE_2D,oe,fe,J.width,J.height)}for(let J=0,xe=_e.length;J<xe;J++)ue=_e[J],ze?O&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,ge,we,ue):t.texImage2D(i.TEXTURE_2D,J,fe,ge,we,ue);x.generateMipmaps=!1}else if(ze){if(qe){const J=Ze(Q);t.texStorage2D(i.TEXTURE_2D,oe,fe,J.width,J.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,fe,ge,we,Q);m(x)&&b(Z),ne.__version=he.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function Le(D,x,V){if(x.image.length!==6)return;const Z=K(D,x),ee=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);const he=n.get(ee);if(ee.version!==he.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);const ne=lt.getPrimaries(lt.workingColorSpace),$=x.colorSpace===""?null:lt.getPrimaries(x.colorSpace),Q=x.colorSpace===""||ne===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ge=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let te=0;te<6;te++)!ge&&!we?fe[te]=p(x.image[te],!0,r.maxCubemapSize):fe[te]=we?x.image[te].image:x.image[te],fe[te]=me(x,fe[te]);const ue=fe[0],_e=s.convert(x.format,x.colorSpace),ze=s.convert(x.type),qe=S(x.internalFormat,_e,ze,x.normalized,x.colorSpace),O=x.isVideoTexture!==!0,oe=he.__version===void 0||Z===!0,J=ee.dataReady;let xe=C(x,ue);Pe(i.TEXTURE_CUBE_MAP,x);let ce;if(ge){O&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,qe,ue.width,ue.height);for(let te=0;te<6;te++){ce=fe[te].mipmaps;for(let se=0;se<ce.length;se++){const de=ce[se];x.format!==1023?_e!==null?O?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se,0,0,de.width,de.height,_e,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se,qe,de.width,de.height,0,de.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se,0,0,de.width,de.height,_e,ze,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se,qe,de.width,de.height,0,_e,ze,de.data)}}}else{if(ce=x.mipmaps,O&&oe){ce.length>0&&xe++;const te=Ze(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,qe,te.width,te.height)}for(let te=0;te<6;te++)if(we){O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,fe[te].width,fe[te].height,_e,ze,fe[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,fe[te].width,fe[te].height,0,_e,ze,fe[te].data);for(let se=0;se<ce.length;se++){const ke=ce[se].image[te].image;O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se+1,0,0,ke.width,ke.height,_e,ze,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se+1,qe,ke.width,ke.height,0,_e,ze,ke.data)}}else{O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e,ze,fe[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,qe,_e,ze,fe[te]);for(let se=0;se<ce.length;se++){const de=ce[se];O?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se+1,0,0,_e,ze,de.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se+1,qe,_e,ze,de.image[te])}}}m(x)&&b(i.TEXTURE_CUBE_MAP),he.__version=ee.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function Ce(D,x,V,Z,ee,he){const ne=s.convert(V.format,V.colorSpace),$=s.convert(V.type),Q=S(V.internalFormat,ne,$,V.normalized,V.colorSpace),ge=n.get(x),we=n.get(V);if(we.__renderTarget=x,!ge.__hasExternalTextures){const fe=Math.max(1,x.width>>he),ue=Math.max(1,x.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Q,fe,ue,x.depth,0,ne,$,null):t.texImage2D(ee,he,Q,fe,ue,0,ne,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ee,we.__webglTexture,0,$e(x)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ee,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(D,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){const Z=x.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,he=A(x.stencilBuffer,ee),ne=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Xe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),he,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,D)}else{const Z=x.textures;for(let ee=0;ee<Z.length;ee++){const he=Z[ee],ne=s.convert(he.format,he.colorSpace),$=s.convert(he.type),Q=S(he.internalFormat,ne,$,he.normalized,he.colorSpace);Xe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),Q,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(D,x,V){const Z=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(x.depthTexture);if(ee.__renderTarget=x,(!ee.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,x.depthTexture.addEventListener("dispose",M)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,x.depthTexture);const ge=s.convert(x.depthTexture.format),we=s.convert(x.depthTexture.type);let fe;x.depthTexture.format===1026?fe=i.DEPTH_COMPONENT24:x.depthTexture.format===1027&&(fe=i.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,fe,x.width,x.height,0,ge,we,null)}}else z(x.depthTexture,0);const he=ee.__webglTexture,ne=$e(x),$=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Q=x.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===1026)Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,he,0);else if(x.depthTexture.format===1027)Xe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,he,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const x=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=Z}if(D.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)Ee(x.__webglFramebuffer[Z],D,Z);else{const Z=D.texture.mipmaps;Z&&Z.length>0?Ee(x.__webglFramebuffer[0],D,0):Ee(x.__webglFramebuffer,D,0)}else if(V){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Ye(x.__webglDepthbuffer[Z],D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else{const Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ye(x.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(D,x,V){const Z=n.get(D);x!==void 0&&Ce(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ie(D)}function Be(D){const x=D.texture,V=n.get(D),Z=n.get(x);D.addEventListener("dispose",v);const ee=D.textures,he=D.isWebGLCubeRenderTarget===!0,ne=ee.length>1;if(ne||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let Q=0;Q<x.mipmaps.length;Q++)V.__webglFramebuffer[$][Q]=i.createFramebuffer()}else V.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)V.__webglFramebuffer[$]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ne)for(let $=0,Q=ee.length;$<Q;$++){const ge=n.get(ee[$]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Xe(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){const Q=ee[$];V.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[$]);const ge=s.convert(Q.format,Q.colorSpace),we=s.convert(Q.type),fe=S(Q.internalFormat,ge,we,Q.normalized,Q.colorSpace,D.isXRRenderTarget===!0),ue=$e(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,fe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,V.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Ce(V.__webglFramebuffer[$][Q],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Ce(V.__webglFramebuffer[$],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(x)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let $=0,Q=ee.length;$<Q;$++){const ge=ee[$],we=n.get(ge);let fe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,we.__webglTexture),Pe(fe,ge),Ce(V.__webglFramebuffer,D,ge,i.COLOR_ATTACHMENT0+$,fe,0),m(ge)&&b(fe)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,Z.__webglTexture),Pe($,x),x.mipmaps&&x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Ce(V.__webglFramebuffer[Q],D,x,i.COLOR_ATTACHMENT0,$,Q);else Ce(V.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,$,0);m(x)&&b($),t.unbindTexture()}D.depthBuffer&&Ie(D)}function X(D){const x=D.textures;for(let V=0,Z=x.length;V<Z;V++){const ee=x[V];if(m(ee)){const he=y(D),ne=n.get(ee).__webglTexture;t.bindTexture(he,ne),b(he),t.unbindTexture()}}}const st=[],Ut=[];function B(D){if(D.samples>0){if(Xe(D)===!1){const x=D.textures,V=D.width,Z=D.height;let ee=i.COLOR_BUFFER_BIT;const he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(D),$=x.length>1;if($)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);const Q=D.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);const we=n.get(x[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,ee,i.NEAREST),l===!0&&(st.length=0,Ut.length=0,st.push(i.COLOR_ATTACHMENT0+ge),D.depthBuffer&&D.resolveDepthBuffer===!1&&(st.push(he),Ut.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ge]);const we=n.get(x[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function $e(D){return Math.min(r.maxSamples,D.samples)}function Xe(D){const x=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ot(D){const x=a.render.frame;c.get(D)!==x&&(c.set(D,x),D.update())}function me(D,x){const V=D.colorSpace,Z=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Ul&&V!==""&&(lt.getTransfer(V)===bt?(Z!==1023||ee!==1009)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",V)),x}function Ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=U,this.resetTextureUnits=H,this.getTextureUnits=T,this.setTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=j,this.setTexture3D=L,this.setTextureCube=ae,this.rebindTextures=Re,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function SS(i,e){function t(n,r=""){let s;const a=lt.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const ES=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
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

}`;class wS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new cp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pi({vertexShader:ES,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xi(new Ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MS extends ws{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,_=null;const g=typeof XRWebGLBinding<"u",p=new wS,m={},b=t.getContextAttributes();let y=null,S=null;const A=[],C=[],M=new pt;let v=null;const w=new Di;w.viewport=new jt;const R=new Di;R.viewport=new jt;const F=[w,R],N=new Ng;let H=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=A[K];return le===void 0&&(le=new xu,A[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=A[K];return le===void 0&&(le=new xu,A[K]=le),le.getGripSpace()},this.getHand=function(K){let le=A[K];return le===void 0&&(le=new xu,A[K]=le),le.getHandSpace()};function P(K){const le=C.indexOf(K.inputSource);if(le===-1)return;const re=A[le];re!==void 0&&(re.update(K.inputSource,K.frame,u||a),re.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",I);for(let K=0;K<A.length;K++){const le=C[K];le!==null&&(C[K]=null,A[K].disconnect(le))}H=null,T=null,p.reset();for(const K in m)delete m[K];e.setRenderTarget(y),f=null,d=null,h=null,r=null,S=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",U),r.addEventListener("inputsourceschange",I),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(M),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Me=null,Le=null;b.depth&&(Le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?1027:1026,Me=b.stencil?1020:1014);const Ce={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Gi(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new ha(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Gi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(K){for(let le=0;le<K.removed.length;le++){const re=K.removed[le],Me=C.indexOf(re);Me>=0&&(C[Me]=null,A[Me].disconnect(re))}for(let le=0;le<K.added.length;le++){const re=K.added[le];let Me=C.indexOf(re);if(Me===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=C.length){C.push(re),Me=Ce;break}else if(C[Ce]===null){C[Ce]=re,Me=Ce;break}if(Me===-1)break}const Le=A[Me];Le&&Le.connect(re)}}const z=new Y,j=new Y;function L(K,le,re){z.setFromMatrixPosition(le.matrixWorld),j.setFromMatrixPosition(re.matrixWorld);const Me=z.distanceTo(j),Le=le.projectionMatrix.elements,Ce=re.projectionMatrix.elements,Ye=Le[14]/(Le[10]-1),Ee=Le[14]/(Le[10]+1),Ie=(Le[9]+1)/Le[5],Re=(Le[9]-1)/Le[5],Be=(Le[8]-1)/Le[0],X=(Ce[8]+1)/Ce[0],st=Ye*Be,Ut=Ye*X,B=Me/(-Be+X),$e=B*-Be;if(le.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX($e),K.translateZ(B),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Le[10]===-1)K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Xe=Ye+B,ot=Ee+B,me=st-$e,Ze=Ut+(Me-$e),D=Ie*Ee/ot*Xe,x=Re*Ee/ot*Xe;K.projectionMatrix.makePerspective(me,Ze,D,x,Xe,ot),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ae(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,re=K.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(re=p.depthFar)),N.near=R.near=w.near=le,N.far=R.far=w.far=re,(H!==N.near||T!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,T=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;const Me=K.parent,Le=N.cameras;ae(N,Me);for(let Ce=0;Ce<Le.length;Ce++)ae(Le[Ce],Me);Le.length===2?L(N,w,R):N.projectionMatrix.copy(w.projectionMatrix),pe(K,N,Me)};function pe(K,le,re){re===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let Ge=null;function Oe(K,le){if(c=le.getViewerPose(u||a),_=le,c!==null){const re=c.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Me=!1;re.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let Ee=0;Ee<re.length;Ee++){const Ie=re[Ee];let Re=null;if(f!==null)Re=f.getViewport(Ie);else{const X=h.getViewSubImage(d,Ie);Re=X.viewport,Ee===0&&(e.setRenderTargetTextures(S,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(S))}let Be=F[Ee];Be===void 0&&(Be=new Di,Be.layers.enable(Ee),Be.viewport=new jt,F[Ee]=Be),Be.matrix.fromArray(Ie.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ie.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Re.x,Re.y,Re.width,Re.height),Ee===0&&(N.matrix.copy(Be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(Be)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const Ee=h.getDepthInformation(re[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,r.renderState)}if(Le&&Le.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Ee=0;Ee<re.length;Ee++){const Ie=re[Ee].camera;if(Ie){let Re=m[Ie];Re||(Re=new cp,m[Ie]=Re);const Be=h.getCameraImage(Ie);Re.sourceTexture=Be}}}}for(let re=0;re<A.length;re++){const Me=C[re],Le=A[re];Me!==null&&Le!==void 0&&Le.update(Me,le,u||a)}Ge&&Ge(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}const Pe=new pp;Pe.setAnimationLoop(Oe),this.setAnimationLoop=function(K){Ge=K},this.dispose=function(){}}}const CS=new tn,Sp=new je;Sp.set(-1,0,0,0,1,0,0,0,1);function TS(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,dp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,b,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,y):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=e.get(m),y=b.envMap,S=b.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function DS(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const S=y.program;n.uniformBlockBinding(b,S)}function u(b,y){let S=r[b.id];S===void 0&&(_(b),S=c(b),r[b.id]=S,b.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(b,A);const C=e.render.frame;s[b.id]!==C&&(d(b),s[b.id]=C)}function c(b){const y=h();b.__bindingPointIndex=y;const S=i.createBuffer(),A=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return ht("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=r[b.id],S=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,M=S.length;C<M;C++){const v=Array.isArray(S[C])?S[C]:[S[C]];for(let w=0,R=v.length;w<R;w++){const F=v[w];if(f(F,C,w,A)===!0){const N=F.__offset,H=Array.isArray(F.value)?F.value:[F.value];let T=0;for(let P=0;P<H.length;P++){const U=H[P],I=g(U);typeof U=="number"||typeof U=="boolean"?(F.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+T,F.__data)):U.isMatrix3?(F.__data[0]=U.elements[0],F.__data[1]=U.elements[1],F.__data[2]=U.elements[2],F.__data[3]=0,F.__data[4]=U.elements[3],F.__data[5]=U.elements[4],F.__data[6]=U.elements[5],F.__data[7]=0,F.__data[8]=U.elements[6],F.__data[9]=U.elements[7],F.__data[10]=U.elements[8],F.__data[11]=0):ArrayBuffer.isView(U)?F.__data.set(new U.constructor(U.buffer,U.byteOffset,F.__data.length)):(U.toArray(F.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,S,A){const C=b.value,M=y+"_"+S;if(A[M]===void 0)return typeof C=="number"||typeof C=="boolean"?A[M]=C:ArrayBuffer.isView(C)?A[M]=C.slice():A[M]=C.clone(),!0;{const v=A[M];if(typeof C=="number"||typeof C=="boolean"){if(v!==C)return A[M]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(v.equals(C)===!1)return v.copy(C),!0}}return!1}function _(b){const y=b.uniforms;let S=0;const A=16;for(let M=0,v=y.length;M<v;M++){const w=Array.isArray(y[M])?y[M]:[y[M]];for(let R=0,F=w.length;R<F;R++){const N=w[R],H=Array.isArray(N.value)?N.value:[N.value];for(let T=0,P=H.length;T<P;T++){const U=H[T],I=g(U),z=S%A,j=z%I.boundary,L=z+j;S+=j,L!==0&&A-L<I.storage&&(S+=A-L),N.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=I.storage}}}const C=S%A;return C>0&&(S+=A-C),b.__size=S,b.__cache={},this}function g(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):We("WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){const y=b.target;y.removeEventListener("dispose",p);const S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(const b in r)i.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:l,update:u,dispose:m}}const AS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function PS(){return Li===null&&(Li=new vg(AS,16,16,1030,1016),Li.name="DFG_LUT",Li.minFilter=1006,Li.magFilter=1006,Li.wrapS=1001,Li.wrapT=1001,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class RS{constructor(e={}){const{canvas:t=j_(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=1009}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const g=f,p=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),b=new Uint32Array(4),y=new Int32Array(4),S=new Y;let A=null,C=null;const M=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let F=!1,N=null;this._outputColorSpace=gi;let H=0,T=0,P=null,U=-1,I=null;const z=new jt,j=new jt;let L=null;const ae=new Et(0);let pe=0,Ge=t.width,Oe=t.height,Pe=1,K=null,le=null;const re=new jt(0,0,Ge,Oe),Me=new jt(0,0,Ge,Oe);let Le=!1;const Ce=new lp;let Ye=!1,Ee=!1;const Ie=new tn,Re=new Y,Be=new jt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Ut(){return P===null?Pe:1}let B=n;function $e(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r184"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",se,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){const k="webgl2";if(B=$e(k,E),B===null)throw $e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw ht("WebGLRenderer: "+E.message),E}let Xe,ot,me,Ze,D,x,V,Z,ee,he,ne,$,Q,ge,we,fe,ue,_e,ze,qe,O,oe,J;function xe(){Xe=new Px(B),Xe.init(),O=new SS(B,Xe),ot=new Ex(B,Xe,e,O),me=new xS(B,Xe),ot.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),Ze=new Lx(B),D=new sS,x=new bS(B,Xe,me,D,ot,O,Ze),V=new Ax(R),Z=new Og(B),oe=new bx(B,Z),ee=new Rx(B,Z,Ze,oe),he=new Nx(B,ee,Z,oe,Ze),_e=new Ix(B,ot,x),we=new yx(D),ne=new rS(R,V,Xe,ot,oe,we),$=new TS(R,D),Q=new oS,ge=new fS(Xe),ue=new xx(R,V,me,he,_,l),fe=new vS(R,he,ot),J=new DS(B,Ze,ot,me),ze=new Sx(B,Xe,Ze),qe=new Fx(B,Xe,Ze),Ze.programs=ne.programs,R.capabilities=ot,R.extensions=Xe,R.properties=D,R.renderLists=Q,R.shadowMap=fe,R.state=me,R.info=Ze}xe(),g!==1009&&(w=new Ox(g,t.width,t.height,r,s));const ce=new MS(R,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(E){E!==void 0&&(Pe=E,this.setSize(Ge,Oe,!1))},this.getSize=function(E){return E.set(Ge,Oe)},this.setSize=function(E,k,q=!0){if(ce.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=E,Oe=k,t.width=Math.floor(E*Pe),t.height=Math.floor(k*Pe),q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Ge*Pe,Oe*Pe).floor()},this.setDrawingBufferSize=function(E,k,q){Ge=E,Oe=k,Pe=q,t.width=Math.floor(E*q),t.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(g===1009){ht("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){We("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(re)},this.setViewport=function(E,k,q,G){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,k,q,G),me.viewport(z.copy(re).multiplyScalar(Pe).round())},this.getScissor=function(E){return E.copy(Me)},this.setScissor=function(E,k,q,G){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,k,q,G),me.scissor(j.copy(Me).multiplyScalar(Pe).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){me.setScissorTest(Le=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,q=!0){let G=0;if(E){let W=!1;if(P!==null){const ve=P.texture.format;W=p.has(ve)}if(W){const ve=P.texture.type,be=m.has(ve),ye=ue.getClearColor(),Fe=ue.getClearAlpha(),Ne=ye.r,Ke=ye.g,Qe=ye.b;be?(b[0]=Ne,b[1]=Ke,b[2]=Qe,b[3]=Fe,B.clearBufferuiv(B.COLOR,0,b)):(y[0]=Ne,y[1]=Ke,y[2]=Qe,y[3]=Fe,B.clearBufferiv(B.COLOR,0,y))}else G|=B.COLOR_BUFFER_BIT}k&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",se,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ue.dispose(),Q.dispose(),ge.dispose(),D.dispose(),V.dispose(),he.dispose(),oe.dispose(),J.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",nt),ce.removeEventListener("sessionend",Ft),Lt.stop()};function te(E){E.preventDefault(),Qd("WebGLRenderer: Context Lost."),F=!0}function se(){Qd("WebGLRenderer: Context Restored."),F=!1;const E=Ze.autoReset,k=fe.enabled,q=fe.autoUpdate,G=fe.needsUpdate,W=fe.type;xe(),Ze.autoReset=E,fe.enabled=k,fe.autoUpdate=q,fe.needsUpdate=G,fe.type=W}function de(E){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ke(E){const k=E.target;k.removeEventListener("dispose",ke),ie(k)}function ie(E){Ve(E),D.remove(E)}function Ve(E){const k=D.get(E).programs;k!==void 0&&(k.forEach(function(q){ne.releaseProgram(q)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,G,W,ve){k===null&&(k=X);const be=W.isMesh&&W.matrixWorld.determinant()<0,ye=dn(E,k,q,G,W);me.setMaterial(G,be);let Fe=q.index,Ne=1;if(G.wireframe===!0){if(Fe=ee.getWireframeAttribute(q),Fe===void 0)return;Ne=2}const Ke=q.drawRange,Qe=q.attributes.position;let Ue=Ke.start*Ne,St=(Ke.start+Ke.count)*Ne;ve!==null&&(Ue=Math.max(Ue,ve.start*Ne),St=Math.min(St,(ve.start+ve.count)*Ne)),Fe!==null?(Ue=Math.max(Ue,0),St=Math.min(St,Fe.count)):Qe!=null&&(Ue=Math.max(Ue,0),St=Math.min(St,Qe.count));const Xt=St-Ue;if(Xt<0||Xt===1/0)return;oe.setup(W,G,ye,q,Fe);let zt,wt=ze;if(Fe!==null&&(zt=Z.get(Fe),wt=qe,wt.setIndex(zt)),W.isMesh)G.wireframe===!0?(me.setLineWidth(G.wireframeLinewidth*Ut()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(W.isLine){let bn=G.linewidth;bn===void 0&&(bn=1),me.setLineWidth(bn*Ut()),W.isLineSegments?wt.setMode(B.LINES):W.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else W.isPoints?wt.setMode(B.POINTS):W.isSprite&&wt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const bn=W._multiDrawStarts,Te=W._multiDrawCounts,$n=W._multiDrawCount,dt=Fe?Z.get(Fe).bytesPerElement:1,fi=D.get(G).currentProgram.getUniforms();for(let Ri=0;Ri<$n;Ri++)fi.setValue(B,"_gl_DrawID",Ri),wt.render(bn[Ri]/dt,Te[Ri])}else if(W.isInstancedMesh)wt.renderInstances(Ue,Xt,W.count);else if(q.isInstancedBufferGeometry){const bn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,bn);wt.renderInstances(Ue,Xt,Te)}else wt.render(Ue,Xt)};function Ae(E,k,q){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,cn(E,k,q),E.side=0,E.needsUpdate=!0,cn(E,k,q),E.side=2):cn(E,k,q)}this.compile=function(E,k,q=null){q===null&&(q=E),C=ge.get(q),C.init(k),v.push(C),q.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),E!==q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(C.pushLight(W),W.castShadow&&C.pushShadow(W))}),C.setupLights();const G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ve=W.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){const ye=ve[be];Ae(ye,q,W),G.add(ye)}else Ae(ve,q,W),G.add(ve)}),C=v.pop(),G},this.compileAsync=function(E,k,q=null){const G=this.compile(E,k,q);return new Promise(W=>{function ve(){if(G.forEach(function(be){D.get(be).currentProgram.isReady()&&G.delete(be)}),G.size===0){W(E);return}setTimeout(ve,10)}Xe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let He=null;function Kt(E){He&&He(E)}function nt(){Lt.stop()}function Ft(){Lt.start()}const Lt=new pp;Lt.setAnimationLoop(Kt),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(E){He=E,ce.setAnimationLoop(E),E===null?Lt.stop():Lt.start()},ce.addEventListener("sessionstart",nt),ce.addEventListener("sessionend",Ft),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(E,k);const q=ce.enabled===!0&&ce.isPresenting===!0,G=w!==null&&(P===null||q)&&w.begin(R,P);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,P),C=ge.get(E,v.length),C.init(k),C.state.textureUnits=x.getTextureUnits(),v.push(C),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ce.setFromProjectionMatrix(Ie,2e3,k.reversedDepth),Ee=this.localClippingEnabled,Ye=we.init(this.clippingPlanes,Ee),A=Q.get(E,M.length),A.init(),M.push(A),ce.enabled===!0&&ce.isPresenting===!0){const be=R.xr.getDepthSensingMesh();be!==null&&Dt(be,k,-1/0,R.sortObjects)}Dt(E,k,0,R.sortObjects),A.finish(),R.sortObjects===!0&&A.sort(K,le),st=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,st&&ue.addToRenderList(A,E),this.info.render.frame++,Ye===!0&&we.beginShadows();const W=C.state.shadowsArray;if(fe.render(W,E,k),Ye===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&w.hasRenderPass())===!1){const be=A.opaque,ye=A.transmissive;if(C.setupLights(),k.isArrayCamera){const Fe=k.cameras;if(ye.length>0)for(let Ne=0,Ke=Fe.length;Ne<Ke;Ne++){const Qe=Fe[Ne];_t(be,ye,E,Qe)}st&&ue.render(E);for(let Ne=0,Ke=Fe.length;Ne<Ke;Ne++){const Qe=Fe[Ne];yt(A,E,Qe,Qe.viewport)}}else ye.length>0&&_t(be,ye,E,k),st&&ue.render(E),yt(A,E,k)}P!==null&&T===0&&(x.updateMultisampleRenderTarget(P),x.updateRenderTargetMipmap(P)),G&&w.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),oe.resetDefaultState(),U=-1,I=null,v.pop(),v.length>0?(C=v[v.length-1],x.setTextureUnits(C.state.textureUnits),Ye===!0&&we.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,N!==null&&N.renderEnd()};function Dt(E,k,q,G){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLightProbeGrid)C.pushLightProbeGrid(E);else if(E.isLight)C.pushLight(E),E.castShadow&&C.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ce.intersectsSprite(E)){G&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ie);const be=he.update(E),ye=E.material;ye.visible&&A.push(E,be,ye,q,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ce.intersectsObject(E))){const be=he.update(E),ye=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Be.copy(be.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(Ie)),Array.isArray(ye)){const Fe=be.groups;for(let Ne=0,Ke=Fe.length;Ne<Ke;Ne++){const Qe=Fe[Ne],Ue=ye[Qe.materialIndex];Ue&&Ue.visible&&A.push(E,be,Ue,q,Be.z,Qe)}}else ye.visible&&A.push(E,be,ye,q,Be.z,null)}}const ve=E.children;for(let be=0,ye=ve.length;be<ye;be++)Dt(ve[be],k,q,G)}function yt(E,k,q,G){const{opaque:W,transmissive:ve,transparent:be}=E;C.setupLightsView(q),Ye===!0&&we.setGlobalState(R.clippingPlanes,q),G&&me.viewport(z.copy(G)),W.length>0&&xn(W,k,q),ve.length>0&&xn(ve,k,q),be.length>0&&xn(be,k,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function _t(E,k,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[G.id]===void 0){const Ue=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[G.id]=new Gi(1,1,{generateMipmaps:!0,type:Ue?1016:1009,minFilter:1008,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const ve=C.state.transmissionRenderTarget[G.id],be=G.viewport||z;ve.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);const ye=R.getRenderTarget(),Fe=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(ae),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),st&&ue.render(q);const Ke=R.toneMapping;R.toneMapping=0;const Qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),C.setupLightsView(G),Ye===!0&&we.setGlobalState(R.clippingPlanes,G),xn(E,q,G),x.updateMultisampleRenderTarget(ve),x.updateRenderTargetMipmap(ve),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let St=0,Xt=k.length;St<Xt;St++){const zt=k[St],{object:wt,geometry:bn,material:Te,group:$n}=zt;if(Te.side===2&&wt.layers.test(G.layers)){const dt=Te.side;Te.side=1,Te.needsUpdate=!0,At(wt,q,G,bn,Te,$n),Te.side=dt,Te.needsUpdate=!0,Ue=!0}}Ue===!0&&(x.updateMultisampleRenderTarget(ve),x.updateRenderTargetMipmap(ve))}R.setRenderTarget(ye,Fe,Ne),R.setClearColor(ae,pe),Qe!==void 0&&(G.viewport=Qe),R.toneMapping=Ke}function xn(E,k,q){const G=k.isScene===!0?k.overrideMaterial:null;for(let W=0,ve=E.length;W<ve;W++){const be=E[W],{object:ye,geometry:Fe,group:Ne}=be;let Ke=be.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),ye.layers.test(q.layers)&&At(ye,k,q,Fe,Ke,Ne)}}function At(E,k,q,G,W,ve){E.onBeforeRender(R,k,q,G,W,ve),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,k,q,G,E,ve),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1?(W.side=1,W.needsUpdate=!0,R.renderBufferDirect(q,k,G,W,E,ve),W.side=0,W.needsUpdate=!0,R.renderBufferDirect(q,k,G,W,E,ve),W.side=2):R.renderBufferDirect(q,k,G,W,E,ve),E.onAfterRender(R,k,q,G,W,ve)}function cn(E,k,q){k.isScene!==!0&&(k=X);const G=D.get(E),W=C.state.lights,ve=C.state.shadowsArray,be=W.state.version,ye=ne.getParameters(E,W.state,ve,k,q,C.state.lightProbeGridArray),Fe=ne.getProgramCacheKey(ye);let Ne=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;const Ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=V.get(E.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",ke),Ne=new Map,G.programs=Ne);let Qe=Ne.get(Fe);if(Qe!==void 0){if(G.currentProgram===Qe&&G.lightsStateVersion===be)return Zt(E,ye),Qe}else ye.uniforms=ne.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,q,ye),E.onBeforeCompile(ye,R),Qe=ne.acquireProgram(ye,Fe),Ne.set(Fe,Qe),G.uniforms=ye.uniforms;const Ue=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=we.uniform),Zt(E,ye),G.needsLights=Ds(E),G.lightsStateVersion=be,G.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=C.state.lightProbeGridArray.length>0,G.currentProgram=Qe,G.uniformsList=null,Qe}function jn(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=yl.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Zt(E,k){const q=D.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function rn(E,k){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;S.setFromMatrixPosition(k.matrixWorld);for(let q=0,G=E.length;q<G;q++){const W=E[q];if(W.texture!==null&&W.boundingBox.containsPoint(S))return W}return null}function dn(E,k,q,G,W){k.isScene!==!0&&(k=X),x.resetTextureUnits();const ve=k.fog,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,ye=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lt.workingColorSpace,Fe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=V.get(G.envMap||be,Fe),Ke=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!q.morphAttributes.position,St=!!q.morphAttributes.normal,Xt=!!q.morphAttributes.color;let zt=0;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(zt=R.toneMapping);const wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,bn=wt!==void 0?wt.length:0,Te=D.get(G),$n=C.state.lights;if(Ye===!0&&(Ee===!0||E!==I)){const Pt=E===I&&G.id===U;we.setState(G,E,Pt)}let dt=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==$n.state.version||Te.outputColorSpace!==ye||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==Ne||G.fog===!0&&Te.fog!==ve||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==we.numPlanes||Te.numIntersection!==we.numIntersection)||Te.vertexAlphas!==Ke||Te.vertexTangents!==Qe||Te.morphTargets!==Ue||Te.morphNormals!==St||Te.morphColors!==Xt||Te.toneMapping!==zt||Te.morphTargetsCount!==bn||!!Te.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Te.__version=G.version);let fi=Te.currentProgram;dt===!0&&(fi=cn(G,k,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,fi,Te));let Ri=!1,gr=!1,As=!1;const Mt=fi.getUniforms(),qt=Te.uniforms;if(me.useProgram(fi.program)&&(Ri=!0,gr=!0,As=!0),G.id!==U&&(U=G.id,gr=!0),Te.needsLights){const Pt=rn(C.state.lightProbeGridArray,W);Te.lightProbeGrid!==Pt&&(Te.lightProbeGrid=Pt,gr=!0)}if(Ri||I!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Mt.setValue(B,"projectionMatrix",E.projectionMatrix),Mt.setValue(B,"viewMatrix",E.matrixWorldInverse);const xr=Mt.map.cameraPosition;xr!==void 0&&xr.setValue(B,Re.setFromMatrixPosition(E.matrixWorld)),ot.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,gr=!0,As=!0)}if(Te.needsLights&&($n.state.directionalShadowMap.length>0&&Mt.setValue(B,"directionalShadowMap",$n.state.directionalShadowMap,x),$n.state.spotShadowMap.length>0&&Mt.setValue(B,"spotShadowMap",$n.state.spotShadowMap,x),$n.state.pointShadowMap.length>0&&Mt.setValue(B,"pointShadowMap",$n.state.pointShadowMap,x)),W.isSkinnedMesh){Mt.setOptional(B,W,"bindMatrix"),Mt.setOptional(B,W,"bindMatrixInverse");const Pt=W.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),Mt.setValue(B,"boneTexture",Pt.boneTexture,x))}W.isBatchedMesh&&(Mt.setOptional(B,W,"batchingTexture"),Mt.setValue(B,"batchingTexture",W._matricesTexture,x),Mt.setOptional(B,W,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",W._indirectTexture,x),Mt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",W._colorsTexture,x));const vr=q.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&_e.update(W,q,fi),(gr||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,Mt.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(qt.envMapIntensity.value=k.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=PS()),gr){if(Mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Te.needsLights&&$i(qt,As),ve&&G.fog===!0&&$.refreshFogUniforms(qt,ve),$.refreshMaterialUniforms(qt,G,Pe,Oe,C.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.lightProbeGrid){const Pt=Te.lightProbeGrid;qt.probesSH.value=Pt.texture,qt.probesMin.value.copy(Pt.boundingBox.min),qt.probesMax.value.copy(Pt.boundingBox.max),qt.probesResolution.value.copy(Pt.resolution)}yl.upload(B,jn(Te),qt,x)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yl.upload(B,jn(Te),qt,x),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Mt.setValue(B,"center",W.center),Mt.setValue(B,"modelViewMatrix",W.modelViewMatrix),Mt.setValue(B,"normalMatrix",W.normalMatrix),Mt.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Pt=G.uniformsGroups;for(let xr=0,Ps=Pt.length;xr<Ps;xr++){const Kd=Pt[xr];J.update(Kd,fi),J.bind(Kd,fi)}}return fi}function $i(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ds(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,k,q){const G=D.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),D.get(E.texture).__webglTexture=k,D.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const q=D.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const hn=B.createFramebuffer();this.setRenderTarget=function(E,k=0,q=0){P=E,H=k,T=q;let G=null,W=!1,ve=!1;if(E){const ye=D.get(E);if(ye.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),z.copy(E.viewport),j.copy(E.scissor),L=E.scissorTest,me.viewport(z),me.scissor(j),me.setScissorTest(L),U=-1;return}else if(ye.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(ye.__hasExternalTextures)x.rebindTextures(E,D.get(E.texture).__webglTexture,D.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ke=E.depthTexture;if(ye.__boundDepthTexture!==Ke){if(Ke!==null&&D.has(Ke)&&(E.width!==Ke.image.width||E.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ve=!0);const Ne=D.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[k])?G=Ne[k][q]:G=Ne[k],W=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?G=D.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[q]:G=Ne,z.copy(E.viewport),j.copy(E.scissor),L=E.scissorTest}else z.copy(re).multiplyScalar(Pe).floor(),j.copy(Me).multiplyScalar(Pe).floor(),L=Le;if(q!==0&&(G=hn),me.bindFramebuffer(B.FRAMEBUFFER,G)&&me.drawBuffers(E,G),me.viewport(z),me.scissor(j),me.setScissorTest(L),W){const ye=D.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,q)}else if(ve){const ye=k;for(let Fe=0;Fe<E.textures.length;Fe++){const Ne=D.get(E.textures[Fe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Fe,Ne.__webglTexture,q,ye)}}else if(E!==null&&q!==0){const ye=D.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,q)}U=-1},this.readRenderTargetPixels=function(E,k,q,G,W,ve,be,ye=0){if(!(E&&E.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Fe=Fe[be]),Fe){me.bindFramebuffer(B.FRAMEBUFFER,Fe);try{const Ne=E.textures[ye],Ke=Ne.format,Qe=Ne.type;if(E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye),!ot.textureFormatReadable(Ke)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Qe)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-G&&q>=0&&q<=E.height-W&&B.readPixels(k,q,G,W,O.convert(Ke),O.convert(Qe),ve)}finally{const Ne=P!==null?D.get(P).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,G,W,ve,be,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Fe=Fe[be]),Fe)if(k>=0&&k<=E.width-G&&q>=0&&q<=E.height-W){me.bindFramebuffer(B.FRAMEBUFFER,Fe);const Ne=E.textures[ye],Ke=Ne.format,Qe=Ne.type;if(E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye),!ot.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(k,q,G,W,O.convert(Ke),O.convert(Qe),0);const St=P!==null?D.get(P).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,St);const Xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await $_(B,Xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ue),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.deleteBuffer(Ue),B.deleteSync(Xt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,q=0){const G=Math.pow(2,-q),W=Math.floor(E.image.width*G),ve=Math.floor(E.image.height*G),be=k!==null?k.x:0,ye=k!==null?k.y:0;x.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,be,ye,W,ve),me.unbindTexture()};const Wt=B.createFramebuffer(),hi=B.createFramebuffer();this.copyTextureToTexture=function(E,k,q=null,G=null,W=0,ve=0){let be,ye,Fe,Ne,Ke,Qe,Ue,St,Xt;const zt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(q!==null)be=q.max.x-q.min.x,ye=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Ke=q.min.y,Qe=q.isBox3?q.min.z:0;else{const qt=Math.pow(2,-W);be=Math.floor(zt.width*qt),ye=Math.floor(zt.height*qt),E.isDataArrayTexture?Fe=zt.depth:E.isData3DTexture?Fe=Math.floor(zt.depth*qt):Fe=1,Ne=0,Ke=0,Qe=0}G!==null?(Ue=G.x,St=G.y,Xt=G.z):(Ue=0,St=0,Xt=0);const wt=O.convert(k.format),bn=O.convert(k.type);let Te;k.isData3DTexture?(x.setTexture3D(k,0),Te=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(x.setTexture2DArray(k,0),Te=B.TEXTURE_2D_ARRAY):(x.setTexture2D(k,0),Te=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const $n=me.getParameter(B.UNPACK_ROW_LENGTH),dt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),fi=me.getParameter(B.UNPACK_SKIP_PIXELS),Ri=me.getParameter(B.UNPACK_SKIP_ROWS),gr=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),me.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),me.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe);const As=E.isDataArrayTexture||E.isData3DTexture,Mt=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const qt=D.get(E),vr=D.get(k),Pt=D.get(qt.__renderTarget),xr=D.get(vr.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,Pt.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,xr.__webglFramebuffer);for(let Ps=0;Ps<Fe;Ps++)As&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,D.get(E).__webglTexture,W,Qe+Ps),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,D.get(k).__webglTexture,ve,Xt+Ps)),B.blitFramebuffer(Ne,Ke,be,ye,Ue,St,be,ye,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||D.has(E)){const qt=D.get(E),vr=D.get(k);me.bindFramebuffer(B.READ_FRAMEBUFFER,Wt),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,hi);for(let Pt=0;Pt<Fe;Pt++)As?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.__webglTexture,W,Qe+Pt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qt.__webglTexture,W),Mt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vr.__webglTexture,ve,Xt+Pt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vr.__webglTexture,ve),W!==0?B.blitFramebuffer(Ne,Ke,be,ye,Ue,St,be,ye,B.COLOR_BUFFER_BIT,B.NEAREST):Mt?B.copyTexSubImage3D(Te,ve,Ue,St,Xt+Pt,Ne,Ke,be,ye):B.copyTexSubImage2D(Te,ve,Ue,St,Ne,Ke,be,ye);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Mt?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Te,ve,Ue,St,Xt,be,ye,Fe,wt,bn,zt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,ve,Ue,St,Xt,be,ye,Fe,wt,zt.data):B.texSubImage3D(Te,ve,Ue,St,Xt,be,ye,Fe,wt,bn,zt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Ue,St,be,ye,wt,bn,zt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Ue,St,zt.width,zt.height,wt,zt.data):B.texSubImage2D(B.TEXTURE_2D,ve,Ue,St,be,ye,wt,bn,zt);me.pixelStorei(B.UNPACK_ROW_LENGTH,$n),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,fi),me.pixelStorei(B.UNPACK_SKIP_ROWS,Ri),me.pixelStorei(B.UNPACK_SKIP_IMAGES,gr),ve===0&&k.generateMipmaps&&B.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(E){D.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){H=0,T=0,P=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}/*! Tweakpane 4.0.5 (c) 2016 cocopon, licensed under the MIT license. */function Rt(i){return i==null}function Zc(i){return i!==null&&typeof i=="object"}function mc(i){return i!==null&&typeof i=="object"}function FS(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}function vs(i,e){return Array.from(new Set([...Object.keys(i),...Object.keys(e)])).reduce((n,r)=>{const s=i[r],a=e[r];return mc(s)&&mc(a)?Object.assign(Object.assign({},n),{[r]:vs(s,a)}):Object.assign(Object.assign({},n),{[r]:r in e?a:s})},{})}function Jc(i){return Zc(i)?"target"in i:!1}const LS={alreadydisposed:()=>"View has been already disposed",invalidparams:i=>`Invalid parameters for '${i.name}'`,nomatchingcontroller:i=>`No matching controller for '${i.key}'`,nomatchingview:i=>`No matching view for '${JSON.stringify(i.params)}'`,notbindable:()=>"Value is not bindable",notcompatible:i=>`Not compatible with  plugin '${i.id}'`,propertynotfound:i=>`Property '${i.name}' not found`,shouldneverhappen:()=>"This error should never happen"};class Gt{static alreadyDisposed(){return new Gt({type:"alreadydisposed"})}static notBindable(){return new Gt({type:"notbindable"})}static notCompatible(e,t){return new Gt({type:"notcompatible",context:{id:`${e}.${t}`}})}static propertyNotFound(e){return new Gt({type:"propertynotfound",context:{name:e}})}static shouldNeverHappen(){return new Gt({type:"shouldneverhappen"})}constructor(e){var t;this.message=(t=LS[e.type](e.context))!==null&&t!==void 0?t:"Unexpected error",this.name=this.constructor.name,this.stack=new Error(this.message).stack,this.type=e.type}toString(){return this.message}}class Bl{constructor(e,t){this.obj_=e,this.key=t}static isBindable(e){return!(e===null||typeof e!="object"&&typeof e!="function")}read(){return this.obj_[this.key]}write(e){this.obj_[this.key]=e}writeProperty(e,t){const n=this.read();if(!Bl.isBindable(n))throw Gt.notBindable();if(!(e in n))throw Gt.propertyNotFound(e);n[e]=t}}class nn{constructor(){this.observers_={}}on(e,t,n){var r;let s=this.observers_[e];return s||(s=this.observers_[e]=[]),s.push({handler:t,key:(r=n?.key)!==null&&r!==void 0?r:t}),this}off(e,t){const n=this.observers_[e];return n&&(this.observers_[e]=n.filter(r=>r.key!==t)),this}emit(e,t){const n=this.observers_[e];n&&n.forEach(r=>{r.handler(t)})}}class IS{constructor(e,t){var n;this.constraint_=t?.constraint,this.equals_=(n=t?.equals)!==null&&n!==void 0?n:((r,s)=>r===s),this.emitter=new nn,this.rawValue_=e}get constraint(){return this.constraint_}get rawValue(){return this.rawValue_}set rawValue(e){this.setRawValue(e,{forceEmit:!1,last:!0})}setRawValue(e,t){const n=t??{forceEmit:!1,last:!0},r=this.constraint_?this.constraint_.constrain(e):e,s=this.rawValue_;this.equals_(s,r)&&!n.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.rawValue_=r,this.emitter.emit("change",{options:n,previousRawValue:s,rawValue:r,sender:this}))}}class NS{constructor(e){this.emitter=new nn,this.value_=e}get rawValue(){return this.value_}set rawValue(e){this.setRawValue(e,{forceEmit:!1,last:!0})}setRawValue(e,t){const n=t??{forceEmit:!1,last:!0},r=this.value_;r===e&&!n.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.value_=e,this.emitter.emit("change",{options:n,previousRawValue:r,rawValue:this.value_,sender:this}))}}class US{constructor(e){this.emitter=new nn,this.onValueBeforeChange_=this.onValueBeforeChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.value_=e,this.value_.emitter.on("beforechange",this.onValueBeforeChange_),this.value_.emitter.on("change",this.onValueChange_)}get rawValue(){return this.value_.rawValue}onValueBeforeChange_(e){this.emitter.emit("beforechange",Object.assign(Object.assign({},e),{sender:this}))}onValueChange_(e){this.emitter.emit("change",Object.assign(Object.assign({},e),{sender:this}))}}function Nt(i,e){const t=e?.constraint,n=e?.equals;return!t&&!n?new NS(i):new IS(i,e)}function OS(i){return[new US(i),(e,t)=>{i.setRawValue(e,t)}]}class tt{constructor(e){this.emitter=new nn,this.valMap_=e;for(const t in this.valMap_)this.valMap_[t].emitter.on("change",()=>{this.emitter.emit("change",{key:t,sender:this})})}static createCore(e){return Object.keys(e).reduce((n,r)=>Object.assign(n,{[r]:Nt(e[r])}),{})}static fromObject(e){const t=this.createCore(e);return new tt(t)}get(e){return this.valMap_[e].rawValue}set(e,t){this.valMap_[e].rawValue=t}value(e){return this.valMap_[e]}}class Po{constructor(e){this.values=tt.fromObject({max:e.max,min:e.min})}constrain(e){const t=this.values.get("max"),n=this.values.get("min");return Math.min(Math.max(e,n),t)}}class BS{constructor(e){this.values=tt.fromObject({max:e.max,min:e.min})}constrain(e){const t=this.values.get("max"),n=this.values.get("min");let r=e;return Rt(n)||(r=Math.max(r,n)),Rt(t)||(r=Math.min(r,t)),r}}class kS{constructor(e,t=0){this.step=e,this.origin=t}constrain(e){const t=this.origin%this.step,n=Math.round((e-t)/this.step);return t+n*this.step}}class VS{constructor(e){this.text=e}evaluate(){return Number(this.text)}toString(){return this.text}}const zS={"**":(i,e)=>Math.pow(i,e),"*":(i,e)=>i*e,"/":(i,e)=>i/e,"%":(i,e)=>i%e,"+":(i,e)=>i+e,"-":(i,e)=>i-e,"<<":(i,e)=>i<<e,">>":(i,e)=>i>>e,">>>":(i,e)=>i>>>e,"&":(i,e)=>i&e,"^":(i,e)=>i^e,"|":(i,e)=>i|e};class GS{constructor(e,t,n){this.left=t,this.operator=e,this.right=n}evaluate(){const e=zS[this.operator];if(!e)throw new Error(`unexpected binary operator: '${this.operator}`);return e(this.left.evaluate(),this.right.evaluate())}toString(){return["b(",this.left.toString(),this.operator,this.right.toString(),")"].join(" ")}}const HS={"+":i=>i,"-":i=>-i,"~":i=>~i};class WS{constructor(e,t){this.operator=e,this.expression=t}evaluate(){const e=HS[this.operator];if(!e)throw new Error(`unexpected unary operator: '${this.operator}`);return e(this.expression.evaluate())}toString(){return["u(",this.operator,this.expression.toString(),")"].join(" ")}}function Qc(i){return(e,t)=>{for(let n=0;n<i.length;n++){const r=i[n](e,t);if(r!=="")return r}return""}}function uo(i,e){var t;const n=i.substr(e).match(/^\s+/);return(t=n&&n[0])!==null&&t!==void 0?t:""}function XS(i,e){const t=i.substr(e,1);return t.match(/^[1-9]$/)?t:""}function co(i,e){var t;const n=i.substr(e).match(/^[0-9]+/);return(t=n&&n[0])!==null&&t!==void 0?t:""}function qS(i,e){const t=co(i,e);if(t!=="")return t;const n=i.substr(e,1);if(e+=1,n!=="-"&&n!=="+")return"";const r=co(i,e);return r===""?"":n+r}function ed(i,e){const t=i.substr(e,1);if(e+=1,t.toLowerCase()!=="e")return"";const n=qS(i,e);return n===""?"":t+n}function Ep(i,e){const t=i.substr(e,1);if(t==="0")return t;const n=XS(i,e);return e+=n.length,n===""?"":n+co(i,e)}function YS(i,e){const t=Ep(i,e);if(e+=t.length,t==="")return"";const n=i.substr(e,1);if(e+=n.length,n!==".")return"";const r=co(i,e);return e+=r.length,t+n+r+ed(i,e)}function jS(i,e){const t=i.substr(e,1);if(e+=t.length,t!==".")return"";const n=co(i,e);return e+=n.length,n===""?"":t+n+ed(i,e)}function $S(i,e){const t=Ep(i,e);return e+=t.length,t===""?"":t+ed(i,e)}const KS=Qc([YS,jS,$S]);function ZS(i,e){var t;const n=i.substr(e).match(/^[01]+/);return(t=n&&n[0])!==null&&t!==void 0?t:""}function JS(i,e){const t=i.substr(e,2);if(e+=t.length,t.toLowerCase()!=="0b")return"";const n=ZS(i,e);return n===""?"":t+n}function QS(i,e){var t;const n=i.substr(e).match(/^[0-7]+/);return(t=n&&n[0])!==null&&t!==void 0?t:""}function eE(i,e){const t=i.substr(e,2);if(e+=t.length,t.toLowerCase()!=="0o")return"";const n=QS(i,e);return n===""?"":t+n}function tE(i,e){var t;const n=i.substr(e).match(/^[0-9a-f]+/i);return(t=n&&n[0])!==null&&t!==void 0?t:""}function nE(i,e){const t=i.substr(e,2);if(e+=t.length,t.toLowerCase()!=="0x")return"";const n=tE(i,e);return n===""?"":t+n}const iE=Qc([JS,eE,nE]),rE=Qc([iE,KS]);function sE(i,e){const t=rE(i,e);return e+=t.length,t===""?null:{evaluable:new VS(t),cursor:e}}function aE(i,e){const t=i.substr(e,1);if(e+=t.length,t!=="(")return null;const n=wp(i,e);if(!n)return null;e=n.cursor,e+=uo(i,e).length;const r=i.substr(e,1);return e+=r.length,r!==")"?null:{evaluable:n.evaluable,cursor:e}}function oE(i,e){var t;return(t=sE(i,e))!==null&&t!==void 0?t:aE(i,e)}function yp(i,e){const t=oE(i,e);if(t)return t;const n=i.substr(e,1);if(e+=n.length,n!=="+"&&n!=="-"&&n!=="~")return null;const r=yp(i,e);return r?(e=r.cursor,{cursor:e,evaluable:new WS(n,r.evaluable)}):null}function lE(i,e,t){t+=uo(e,t).length;const n=i.filter(r=>e.startsWith(r,t))[0];return n?(t+=n.length,t+=uo(e,t).length,{cursor:t,operator:n}):null}function uE(i,e){return(t,n)=>{const r=i(t,n);if(!r)return null;n=r.cursor;let s=r.evaluable;for(;;){const a=lE(e,t,n);if(!a)break;n=a.cursor;const o=i(t,n);if(!o)return null;n=o.cursor,s=new GS(a.operator,s,o.evaluable)}return s?{cursor:n,evaluable:s}:null}}const cE=[["**"],["*","/","%"],["+","-"],["<<",">>>",">>"],["&"],["^"],["|"]].reduce((i,e)=>uE(i,e),yp);function wp(i,e){return e+=uo(i,e).length,cE(i,e)}function dE(i){const e=wp(i,0);return!e||e.cursor+uo(i,e.cursor).length!==i.length?null:e.evaluable}function dr(i){var e;const t=dE(i);return(e=t?.evaluate())!==null&&e!==void 0?e:null}function Mp(i){if(typeof i=="number")return i;if(typeof i=="string"){const e=dr(i);if(!Rt(e))return e}return 0}function hE(i){return String(i)}function qn(i){return e=>e.toFixed(Math.max(Math.min(i,20),0))}function vt(i,e,t,n,r){const s=(i-e)/(t-e);return n+s*(r-n)}function Gh(i){return String(i.toFixed(10)).split(".")[1].replace(/0+$/,"").length}function on(i,e,t){return Math.min(Math.max(i,e),t)}function Cp(i,e){return(i%e+e)%e}function fE(i,e){return Rt(i.step)?Math.max(Gh(e),2):Gh(i.step)}function Tp(i){var e;return(e=i.step)!==null&&e!==void 0?e:1}function Dp(i,e){var t;const n=Math.abs((t=i.step)!==null&&t!==void 0?t:e);return n===0?.1:Math.pow(10,Math.floor(Math.log10(n))-1)}function Ap(i,e){return Rt(i.step)?null:new kS(i.step,e)}function Pp(i){return!Rt(i.max)&&!Rt(i.min)?new Po({max:i.max,min:i.min}):!Rt(i.max)||!Rt(i.min)?new BS({max:i.max,min:i.min}):null}function Rp(i,e){var t,n,r;return{formatter:(t=i.format)!==null&&t!==void 0?t:qn(fE(i,e)),keyScale:(n=i.keyScale)!==null&&n!==void 0?n:Tp(i),pointerScale:(r=i.pointerScale)!==null&&r!==void 0?r:Dp(i,e)}}function Fp(i){return{format:i.optional.function,keyScale:i.optional.number,max:i.optional.number,min:i.optional.number,pointerScale:i.optional.number,step:i.optional.number}}function td(i){return{constraint:i.constraint,textProps:tt.fromObject(Rp(i.params,i.initialValue))}}class Ms{constructor(e){this.controller=e}get element(){return this.controller.view.element}get disabled(){return this.controller.viewProps.get("disabled")}set disabled(e){this.controller.viewProps.set("disabled",e)}get hidden(){return this.controller.viewProps.get("hidden")}set hidden(e){this.controller.viewProps.set("hidden",e)}dispose(){this.controller.viewProps.set("disposed",!0)}importState(e){return this.controller.importState(e)}exportState(){return this.controller.exportState()}}class iu{constructor(e){this.target=e}}class Ro extends iu{constructor(e,t,n){super(e),this.value=t,this.last=n??!0}}class pE extends iu{constructor(e,t){super(e),this.expanded=t}}class mE extends iu{constructor(e,t){super(e),this.index=t}}class _E extends iu{constructor(e,t){super(e),this.native=t}}class ho extends Ms{constructor(e){super(e),this.onValueChange_=this.onValueChange_.bind(this),this.emitter_=new nn,this.controller.value.emitter.on("change",this.onValueChange_)}get label(){return this.controller.labelController.props.get("label")}set label(e){this.controller.labelController.props.set("label",e)}get key(){return this.controller.value.binding.target.key}get tag(){return this.controller.tag}set tag(e){this.controller.tag=e}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}refresh(){this.controller.value.fetch()}onValueChange_(e){const t=this.controller.value;this.emitter_.emit("change",new Ro(this,t.binding.target.read(),e.options.last))}}class gE{constructor(e,t){this.onValueBeforeChange_=this.onValueBeforeChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.binding=t,this.value_=e,this.value_.emitter.on("beforechange",this.onValueBeforeChange_),this.value_.emitter.on("change",this.onValueChange_),this.emitter=new nn}get rawValue(){return this.value_.rawValue}set rawValue(e){this.value_.rawValue=e}setRawValue(e,t){this.value_.setRawValue(e,t)}fetch(){this.value_.rawValue=this.binding.read()}push(){this.binding.write(this.value_.rawValue)}onValueBeforeChange_(e){this.emitter.emit("beforechange",Object.assign(Object.assign({},e),{sender:this}))}onValueChange_(e){this.push(),this.emitter.emit("change",Object.assign(Object.assign({},e),{sender:this}))}}function vE(i){if(!("binding"in i))return!1;const e=i.binding;return Jc(e)&&"read"in e&&"write"in e}function xE(i,e){const n=Object.keys(e).reduce((r,s)=>{if(r===void 0)return;const a=e[s],o=a(i[s]);return o.succeeded?Object.assign(Object.assign({},r),{[s]:o.value}):void 0},{});return n}function bE(i,e){return i.reduce((t,n)=>{if(t===void 0)return;const r=e(n);if(!(!r.succeeded||r.value===void 0))return[...t,r.value]},[])}function SE(i){return i===null?!1:typeof i=="object"}function tr(i){return e=>t=>{if(!e&&t===void 0)return{succeeded:!1,value:void 0};if(e&&t===void 0)return{succeeded:!0,value:void 0};const n=i(t);return n!==void 0?{succeeded:!0,value:n}:{succeeded:!1,value:void 0}}}function Hh(i){return{custom:e=>tr(e)(i),boolean:tr(e=>typeof e=="boolean"?e:void 0)(i),number:tr(e=>typeof e=="number"?e:void 0)(i),string:tr(e=>typeof e=="string"?e:void 0)(i),function:tr(e=>typeof e=="function"?e:void 0)(i),constant:e=>tr(t=>t===e?e:void 0)(i),raw:tr(e=>e)(i),object:e=>tr(t=>{if(SE(t))return xE(t,e)})(i),array:e=>tr(t=>{if(Array.isArray(t))return bE(t,e)})(i)}}const _c={optional:Hh(!0),required:Hh(!1)};function Vt(i,e){const t=e(_c),n=_c.required.object(t)(i);return n.succeeded?n.value:void 0}function ci(i,e,t,n){if(e&&!e(i))return!1;const r=Vt(i,t);return r?n(r):!1}function di(i,e){var t;return vs((t=i?.())!==null&&t!==void 0?t:{},e)}function us(i){return"value"in i}function Lp(i){if(!Zc(i)||!("binding"in i))return!1;const e=i.binding;return Jc(e)}const ki="http://www.w3.org/2000/svg";function kl(i){i.offsetHeight}function EE(i,e){const t=i.style.transition;i.style.transition="none",e(),i.style.transition=t}function nd(i){return i.ontouchstart!==void 0}function yE(){return globalThis}function wE(){return yE().document}function ME(i){const e=i.ownerDocument.defaultView;return e&&"document"in e?i.getContext("2d",{willReadFrequently:!0}):null}const CE={check:'<path d="M2 8l4 4l8 -8"/>',dropdown:'<path d="M5 7h6l-3 3 z"/>',p2dpad:'<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>'};function ru(i,e){const t=i.createElementNS(ki,"svg");return t.innerHTML=CE[e],t}function Ip(i,e,t){i.insertBefore(e,i.children[t])}function id(i){i.parentElement&&i.parentElement.removeChild(i)}function Np(i){for(;i.children.length>0;)i.removeChild(i.children[0])}function TE(i){for(;i.childNodes.length>0;)i.removeChild(i.childNodes[0])}function Up(i){return i.relatedTarget?i.relatedTarget:"explicitOriginalTarget"in i?i.explicitOriginalTarget:null}function ur(i,e){i.emitter.on("change",t=>{e(t.rawValue)}),e(i.rawValue)}function qi(i,e,t){ur(i.value(e),t)}const DE="tp";function ft(i){return(t,n)=>[DE,"-",i,"v",t?`_${t}`:"",n?`-${n}`:""].join("")}const Ia=ft("lbl");function AE(i,e){const t=i.createDocumentFragment();return e.split(`
`).map(r=>i.createTextNode(r)).forEach((r,s)=>{s>0&&t.appendChild(i.createElement("br")),t.appendChild(r)}),t}class Op{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Ia()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Ia("l")),qi(t.props,"label",s=>{Rt(s)?this.element.classList.add(Ia(void 0,"nol")):(this.element.classList.remove(Ia(void 0,"nol")),TE(n),n.appendChild(AE(e,s)))}),this.element.appendChild(n),this.labelElement=n;const r=e.createElement("div");r.classList.add(Ia("v")),this.element.appendChild(r),this.valueElement=r}}class Bp{constructor(e,t){this.props=t.props,this.valueController=t.valueController,this.viewProps=t.valueController.viewProps,this.view=new Op(e,{props:t.props,viewProps:this.viewProps}),this.view.valueElement.appendChild(this.valueController.view.element)}importProps(e){return ci(e,null,t=>({label:t.optional.string}),t=>(this.props.set("label",t.label),!0))}exportProps(){return di(null,{label:this.props.get("label")})}}function PE(){return["veryfirst","first","last","verylast"]}const Wh=ft(""),Xh={veryfirst:"vfst",first:"fst",last:"lst",verylast:"vlst"};class su{constructor(e){this.parent_=null,this.blade=e.blade,this.view=e.view,this.viewProps=e.viewProps;const t=this.view.element;this.blade.value("positions").emitter.on("change",()=>{PE().forEach(n=>{t.classList.remove(Wh(void 0,Xh[n]))}),this.blade.get("positions").forEach(n=>{t.classList.add(Wh(void 0,Xh[n]))})}),this.viewProps.handleDispose(()=>{id(t)})}get parent(){return this.parent_}set parent(e){this.parent_=e,this.viewProps.set("parent",this.parent_?this.parent_.viewProps:null)}importState(e){return ci(e,null,t=>({disabled:t.required.boolean,hidden:t.required.boolean}),t=>(this.viewProps.importState(t),!0))}exportState(){return di(null,Object.assign({},this.viewProps.exportState()))}}class xs extends su{constructor(e,t){if(t.value!==t.valueController.value)throw Gt.shouldNeverHappen();const n=t.valueController.viewProps,r=new Bp(e,{blade:t.blade,props:t.props,valueController:t.valueController});super(Object.assign(Object.assign({},t),{view:new Op(e,{props:t.props,viewProps:n}),viewProps:n})),this.labelController=r,this.value=t.value,this.valueController=t.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}importState(e){return ci(e,t=>{var n,r,s;return super.importState(t)&&this.labelController.importProps(t)&&((s=(r=(n=this.valueController).importProps)===null||r===void 0?void 0:r.call(n,e))!==null&&s!==void 0?s:!0)},t=>({value:t.optional.raw}),t=>(t.value&&(this.value.rawValue=t.value),!0))}exportState(){var e,t,n;return di(()=>super.exportState(),Object.assign(Object.assign({value:this.value.rawValue},this.labelController.exportProps()),(n=(t=(e=this.valueController).exportProps)===null||t===void 0?void 0:t.call(e))!==null&&n!==void 0?n:{}))}}function qh(i){const e=Object.assign({},i);return delete e.value,e}class kp extends xs{constructor(e,t){super(e,t),this.tag=t.tag}importState(e){return ci(e,t=>super.importState(qh(e)),t=>({tag:t.optional.string}),t=>(this.tag=t.tag,!0))}exportState(){return di(()=>qh(super.exportState()),{binding:{key:this.value.binding.target.key,value:this.value.binding.target.read()},tag:this.tag})}}function RE(i){return us(i)&&Lp(i.value)}class FE extends kp{importState(e){return ci(e,t=>super.importState(t),t=>({binding:t.required.object({value:t.required.raw})}),t=>(this.value.binding.inject(t.binding.value),this.value.fetch(),!0))}}function LE(i){return us(i)&&vE(i.value)}function Vp(i,e){for(;i.length<e;)i.push(void 0)}function IE(i){const e=[];return Vp(e,i),e}function NE(i){const e=i.indexOf(void 0);return e<0?i:i.slice(0,e)}function UE(i,e){const t=[...NE(i),e];return t.length>i.length?t.splice(0,t.length-i.length):Vp(t,i.length),t}class OE{constructor(e){this.emitter=new nn,this.onTick_=this.onTick_.bind(this),this.onValueBeforeChange_=this.onValueBeforeChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.binding=e.binding,this.value_=Nt(IE(e.bufferSize)),this.value_.emitter.on("beforechange",this.onValueBeforeChange_),this.value_.emitter.on("change",this.onValueChange_),this.ticker=e.ticker,this.ticker.emitter.on("tick",this.onTick_),this.fetch()}get rawValue(){return this.value_.rawValue}set rawValue(e){this.value_.rawValue=e}setRawValue(e,t){this.value_.setRawValue(e,t)}fetch(){this.value_.rawValue=UE(this.value_.rawValue,this.binding.read())}onTick_(){this.fetch()}onValueBeforeChange_(e){this.emitter.emit("beforechange",Object.assign(Object.assign({},e),{sender:this}))}onValueChange_(e){this.emitter.emit("change",Object.assign(Object.assign({},e),{sender:this}))}}function BE(i){if(!("binding"in i))return!1;const e=i.binding;return Jc(e)&&"read"in e&&!("write"in e)}class kE extends kp{exportState(){return di(()=>super.exportState(),{binding:{readonly:!0}})}}function VE(i){return us(i)&&BE(i.value)}class zE extends Ms{get label(){return this.controller.labelController.props.get("label")}set label(e){this.controller.labelController.props.set("label",e)}get title(){var e;return(e=this.controller.buttonController.props.get("title"))!==null&&e!==void 0?e:""}set title(e){this.controller.buttonController.props.set("title",e)}on(e,t){const n=t.bind(this);return this.controller.buttonController.emitter.on(e,s=>{n(new _E(this,s.nativeEvent))}),this}off(e,t){return this.controller.buttonController.emitter.off(e,t),this}}function GE(i,e,t){t?i.classList.add(e):i.classList.remove(e)}function ya(i,e){return t=>{GE(i,e,t)}}function rd(i,e){ur(i,t=>{e.textContent=t??""})}const Hu=ft("btn");class HE{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Hu()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("button");n.classList.add(Hu("b")),t.viewProps.bindDisabled(n),this.element.appendChild(n),this.buttonElement=n;const r=e.createElement("div");r.classList.add(Hu("t")),rd(t.props.value("title"),r),this.buttonElement.appendChild(r)}}class WE{constructor(e,t){this.emitter=new nn,this.onClick_=this.onClick_.bind(this),this.props=t.props,this.viewProps=t.viewProps,this.view=new HE(e,{props:this.props,viewProps:this.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}importProps(e){return ci(e,null,t=>({title:t.optional.string}),t=>(this.props.set("title",t.title),!0))}exportProps(){return di(null,{title:this.props.get("title")})}onClick_(e){this.emitter.emit("click",{nativeEvent:e,sender:this})}}class Yh extends su{constructor(e,t){const n=new WE(e,{props:t.buttonProps,viewProps:t.viewProps}),r=new Bp(e,{blade:t.blade,props:t.labelProps,valueController:n});super({blade:t.blade,view:r.view,viewProps:t.viewProps}),this.buttonController=n,this.labelController=r}importState(e){return ci(e,t=>super.importState(t)&&this.buttonController.importProps(t)&&this.labelController.importProps(t),()=>({}),()=>!0)}exportState(){return di(()=>super.exportState(),Object.assign(Object.assign({},this.buttonController.exportProps()),this.labelController.exportProps()))}}class zp{constructor(e){const[t,n]=e.split("-"),r=t.split(".");this.major=parseInt(r[0],10),this.minor=parseInt(r[1],10),this.patch=parseInt(r[2],10),this.prerelease=n??null}toString(){const e=[this.major,this.minor,this.patch].join(".");return this.prerelease!==null?[e,this.prerelease].join("-"):e}}const wa=new zp("2.0.5");function On(i){return Object.assign({core:wa},i)}const XE=On({id:"button",type:"blade",accept(i){const e=Vt(i,t=>({title:t.required.string,view:t.required.constant("button"),label:t.optional.string}));return e?{params:e}:null},controller(i){return new Yh(i.document,{blade:i.blade,buttonProps:tt.fromObject({title:i.params.title}),labelProps:tt.fromObject({label:i.params.label}),viewProps:i.viewProps})},api(i){return i.controller instanceof Yh?new zE(i.controller):null}});function qE(i,e){return i.addBlade(Object.assign(Object.assign({},e),{view:"button"}))}function YE(i,e){return i.addBlade(Object.assign(Object.assign({},e),{view:"folder"}))}function jE(i,e){return i.addBlade(Object.assign(Object.assign({},e),{view:"tab"}))}function $E(i){return Zc(i)?"refresh"in i&&typeof i.refresh=="function":!1}function KE(i,e){if(!Bl.isBindable(i))throw Gt.notBindable();return new Bl(i,e)}class ZE{constructor(e,t){this.onRackValueChange_=this.onRackValueChange_.bind(this),this.controller_=e,this.emitter_=new nn,this.pool_=t,this.controller_.rack.emitter.on("valuechange",this.onRackValueChange_)}get children(){return this.controller_.rack.children.map(e=>this.pool_.createApi(e))}addBinding(e,t,n){const r=n??{},s=this.controller_.element.ownerDocument,a=this.pool_.createBinding(s,KE(e,t),r),o=this.pool_.createBindingApi(a);return this.add(o,r.index)}addFolder(e){return YE(this,e)}addButton(e){return qE(this,e)}addTab(e){return jE(this,e)}add(e,t){const n=e.controller;return this.controller_.rack.add(n,t),e}remove(e){this.controller_.rack.remove(e.controller)}addBlade(e){const t=this.controller_.element.ownerDocument,n=this.pool_.createBlade(t,e),r=this.pool_.createApi(n);return this.add(r,e.index)}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}refresh(){this.children.forEach(e=>{$E(e)&&e.refresh()})}onRackValueChange_(e){const t=e.bladeController,n=this.pool_.createApi(t),r=Lp(t.value)?t.value.binding:null;this.emitter_.emit("change",new Ro(n,r?r.target.read():t.value.rawValue,e.options.last))}}class sd extends Ms{constructor(e,t){super(e),this.rackApi_=new ZE(e.rackController,t)}refresh(){this.rackApi_.refresh()}}class ad extends su{constructor(e){super({blade:e.blade,view:e.view,viewProps:e.rackController.viewProps}),this.rackController=e.rackController}importState(e){return ci(e,t=>super.importState(t),t=>({children:t.required.array(t.required.raw)}),t=>this.rackController.rack.children.every((n,r)=>n.importState(t.children[r])))}exportState(){return di(()=>super.exportState(),{children:this.rackController.rack.children.map(e=>e.exportState())})}}function gc(i){return"rackController"in i}class JE{constructor(e){this.emitter=new nn,this.items_=[],this.cache_=new Set,this.onSubListAdd_=this.onSubListAdd_.bind(this),this.onSubListRemove_=this.onSubListRemove_.bind(this),this.extract_=e}get items(){return this.items_}allItems(){return Array.from(this.cache_)}find(e){for(const t of this.allItems())if(e(t))return t;return null}includes(e){return this.cache_.has(e)}add(e,t){if(this.includes(e))throw Gt.shouldNeverHappen();const n=t!==void 0?t:this.items_.length;this.items_.splice(n,0,e),this.cache_.add(e);const r=this.extract_(e);r&&(r.emitter.on("add",this.onSubListAdd_),r.emitter.on("remove",this.onSubListRemove_),r.allItems().forEach(s=>{this.cache_.add(s)})),this.emitter.emit("add",{index:n,item:e,root:this,target:this})}remove(e){const t=this.items_.indexOf(e);if(t<0)return;this.items_.splice(t,1),this.cache_.delete(e);const n=this.extract_(e);n&&(n.allItems().forEach(r=>{this.cache_.delete(r)}),n.emitter.off("add",this.onSubListAdd_),n.emitter.off("remove",this.onSubListRemove_)),this.emitter.emit("remove",{index:t,item:e,root:this,target:this})}onSubListAdd_(e){this.cache_.add(e.item),this.emitter.emit("add",{index:e.index,item:e.item,root:this,target:e.target})}onSubListRemove_(e){this.cache_.delete(e.item),this.emitter.emit("remove",{index:e.index,item:e.item,root:this,target:e.target})}}function QE(i,e){for(let t=0;t<i.length;t++){const n=i[t];if(us(n)&&n.value===e)return n}return null}function ey(i){return gc(i)?i.rackController.rack.bcSet_:null}class ty{constructor(e){var t,n;this.emitter=new nn,this.onBladePositionsChange_=this.onBladePositionsChange_.bind(this),this.onSetAdd_=this.onSetAdd_.bind(this),this.onSetRemove_=this.onSetRemove_.bind(this),this.onChildDispose_=this.onChildDispose_.bind(this),this.onChildPositionsChange_=this.onChildPositionsChange_.bind(this),this.onChildValueChange_=this.onChildValueChange_.bind(this),this.onChildViewPropsChange_=this.onChildViewPropsChange_.bind(this),this.onRackLayout_=this.onRackLayout_.bind(this),this.onRackValueChange_=this.onRackValueChange_.bind(this),this.blade_=(t=e.blade)!==null&&t!==void 0?t:null,(n=this.blade_)===null||n===void 0||n.value("positions").emitter.on("change",this.onBladePositionsChange_),this.viewProps=e.viewProps,this.bcSet_=new JE(ey),this.bcSet_.emitter.on("add",this.onSetAdd_),this.bcSet_.emitter.on("remove",this.onSetRemove_)}get children(){return this.bcSet_.items}add(e,t){var n;(n=e.parent)===null||n===void 0||n.remove(e),e.parent=this,this.bcSet_.add(e,t)}remove(e){e.parent=null,this.bcSet_.remove(e)}find(e){return this.bcSet_.allItems().filter(e)}onSetAdd_(e){this.updatePositions_();const t=e.target===e.root;if(this.emitter.emit("add",{bladeController:e.item,index:e.index,root:t,sender:this}),!t)return;const n=e.item;if(n.viewProps.emitter.on("change",this.onChildViewPropsChange_),n.blade.value("positions").emitter.on("change",this.onChildPositionsChange_),n.viewProps.handleDispose(this.onChildDispose_),us(n))n.value.emitter.on("change",this.onChildValueChange_);else if(gc(n)){const r=n.rackController.rack;if(r){const s=r.emitter;s.on("layout",this.onRackLayout_),s.on("valuechange",this.onRackValueChange_)}}}onSetRemove_(e){this.updatePositions_();const t=e.target===e.root;if(this.emitter.emit("remove",{bladeController:e.item,root:t,sender:this}),!t)return;const n=e.item;if(us(n))n.value.emitter.off("change",this.onChildValueChange_);else if(gc(n)){const r=n.rackController.rack;if(r){const s=r.emitter;s.off("layout",this.onRackLayout_),s.off("valuechange",this.onRackValueChange_)}}}updatePositions_(){const e=this.bcSet_.items.filter(r=>!r.viewProps.get("hidden")),t=e[0],n=e[e.length-1];this.bcSet_.items.forEach(r=>{const s=[];r===t&&(s.push("first"),(!this.blade_||this.blade_.get("positions").includes("veryfirst"))&&s.push("veryfirst")),r===n&&(s.push("last"),(!this.blade_||this.blade_.get("positions").includes("verylast"))&&s.push("verylast")),r.blade.set("positions",s)})}onChildPositionsChange_(){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildViewPropsChange_(e){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildDispose_(){this.bcSet_.items.filter(t=>t.viewProps.get("disposed")).forEach(t=>{this.bcSet_.remove(t)})}onChildValueChange_(e){const t=QE(this.find(us),e.sender);if(!t)throw Gt.alreadyDisposed();this.emitter.emit("valuechange",{bladeController:t,options:e.options,sender:this})}onRackLayout_(e){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onRackValueChange_(e){this.emitter.emit("valuechange",{bladeController:e.bladeController,options:e.options,sender:this})}onBladePositionsChange_(){this.updatePositions_()}}class od{constructor(e){this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this),this.element=e.element,this.viewProps=e.viewProps;const t=new ty({blade:e.root?void 0:e.blade,viewProps:e.viewProps});t.emitter.on("add",this.onRackAdd_),t.emitter.on("remove",this.onRackRemove_),this.rack=t,this.viewProps.handleDispose(()=>{for(let n=this.rack.children.length-1;n>=0;n--)this.rack.children[n].viewProps.set("disposed",!0)})}onRackAdd_(e){e.root&&Ip(this.element,e.bladeController.view.element,e.index)}onRackRemove_(e){e.root&&id(e.bladeController.view.element)}}function Ma(){return new tt({positions:Nt([],{equals:FS})})}class Fo extends tt{constructor(e){super(e)}static create(e){const t={completed:!0,expanded:e,expandedHeight:null,shouldFixHeight:!1,temporaryExpanded:null},n=tt.createCore(t);return new Fo(n)}get styleExpanded(){var e;return(e=this.get("temporaryExpanded"))!==null&&e!==void 0?e:this.get("expanded")}get styleHeight(){if(!this.styleExpanded)return"0";const e=this.get("expandedHeight");return this.get("shouldFixHeight")&&!Rt(e)?`${e}px`:"auto"}bindExpandedClass(e,t){const n=()=>{this.styleExpanded?e.classList.add(t):e.classList.remove(t)};qi(this,"expanded",n),qi(this,"temporaryExpanded",n)}cleanUpTransition(){this.set("shouldFixHeight",!1),this.set("expandedHeight",null),this.set("completed",!0)}}function ny(i,e){let t=0;return EE(e,()=>{i.set("expandedHeight",null),i.set("temporaryExpanded",!0),kl(e),t=e.clientHeight,i.set("temporaryExpanded",null),kl(e)}),t}function jh(i,e){e.style.height=i.styleHeight}function ld(i,e){i.value("expanded").emitter.on("beforechange",()=>{if(i.set("completed",!1),Rt(i.get("expandedHeight"))){const t=ny(i,e);t>0&&i.set("expandedHeight",t)}i.set("shouldFixHeight",!0),kl(e)}),i.emitter.on("change",()=>{jh(i,e)}),jh(i,e),e.addEventListener("transitionend",t=>{t.propertyName==="height"&&i.cleanUpTransition()})}class Gp extends sd{constructor(e,t){super(e,t),this.emitter_=new nn,this.controller.foldable.value("expanded").emitter.on("change",n=>{this.emitter_.emit("fold",new pE(this,n.sender.rawValue))}),this.rackApi_.on("change",n=>{this.emitter_.emit("change",n)})}get expanded(){return this.controller.foldable.get("expanded")}set expanded(e){this.controller.foldable.set("expanded",e)}get title(){return this.controller.props.get("title")}set title(e){this.controller.props.set("title",e)}get children(){return this.rackApi_.children}addBinding(e,t,n){return this.rackApi_.addBinding(e,t,n)}addFolder(e){return this.rackApi_.addFolder(e)}addButton(e){return this.rackApi_.addButton(e)}addTab(e){return this.rackApi_.addTab(e)}add(e,t){return this.rackApi_.add(e,t)}remove(e){this.rackApi_.remove(e)}addBlade(e){return this.rackApi_.addBlade(e)}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}}const Hp=ft("cnt");class iy{constructor(e,t){var n;this.className_=ft((n=t.viewName)!==null&&n!==void 0?n:"fld"),this.element=e.createElement("div"),this.element.classList.add(this.className_(),Hp()),t.viewProps.bindClassModifiers(this.element),this.foldable_=t.foldable,this.foldable_.bindExpandedClass(this.element,this.className_(void 0,"expanded")),qi(this.foldable_,"completed",ya(this.element,this.className_(void 0,"cpl")));const r=e.createElement("button");r.classList.add(this.className_("b")),qi(t.props,"title",u=>{Rt(u)?this.element.classList.add(this.className_(void 0,"not")):this.element.classList.remove(this.className_(void 0,"not"))}),t.viewProps.bindDisabled(r),this.element.appendChild(r),this.buttonElement=r;const s=e.createElement("div");s.classList.add(this.className_("i")),this.element.appendChild(s);const a=e.createElement("div");a.classList.add(this.className_("t")),rd(t.props.value("title"),a),this.buttonElement.appendChild(a),this.titleElement=a;const o=e.createElement("div");o.classList.add(this.className_("m")),this.buttonElement.appendChild(o);const l=e.createElement("div");l.classList.add(this.className_("c")),this.element.appendChild(l),this.containerElement=l}}class vc extends ad{constructor(e,t){var n;const r=Fo.create((n=t.expanded)!==null&&n!==void 0?n:!0),s=new iy(e,{foldable:r,props:t.props,viewName:t.root?"rot":void 0,viewProps:t.viewProps});super(Object.assign(Object.assign({},t),{rackController:new od({blade:t.blade,element:s.containerElement,root:t.root,viewProps:t.viewProps}),view:s})),this.onTitleClick_=this.onTitleClick_.bind(this),this.props=t.props,this.foldable=r,ld(this.foldable,this.view.containerElement),this.rackController.rack.emitter.on("add",()=>{this.foldable.cleanUpTransition()}),this.rackController.rack.emitter.on("remove",()=>{this.foldable.cleanUpTransition()}),this.view.buttonElement.addEventListener("click",this.onTitleClick_)}get document(){return this.view.element.ownerDocument}importState(e){return ci(e,t=>super.importState(t),t=>({expanded:t.required.boolean,title:t.optional.string}),t=>(this.foldable.set("expanded",t.expanded),this.props.set("title",t.title),!0))}exportState(){return di(()=>super.exportState(),{expanded:this.foldable.get("expanded"),title:this.props.get("title")})}onTitleClick_(){this.foldable.set("expanded",!this.foldable.get("expanded"))}}const ry=On({id:"folder",type:"blade",accept(i){const e=Vt(i,t=>({title:t.required.string,view:t.required.constant("folder"),expanded:t.optional.boolean}));return e?{params:e}:null},controller(i){return new vc(i.document,{blade:i.blade,expanded:i.params.expanded,props:tt.fromObject({title:i.params.title}),viewProps:i.viewProps})},api(i){return i.controller instanceof vc?new Gp(i.controller,i.pool):null}}),sy=ft("");function $h(i,e){return ya(i,sy(void 0,e))}class _r extends tt{constructor(e){var t;super(e),this.onDisabledChange_=this.onDisabledChange_.bind(this),this.onParentChange_=this.onParentChange_.bind(this),this.onParentGlobalDisabledChange_=this.onParentGlobalDisabledChange_.bind(this),[this.globalDisabled_,this.setGlobalDisabled_]=OS(Nt(this.getGlobalDisabled_())),this.value("disabled").emitter.on("change",this.onDisabledChange_),this.value("parent").emitter.on("change",this.onParentChange_),(t=this.get("parent"))===null||t===void 0||t.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_)}static create(e){var t,n,r;const s=e??{};return new _r(tt.createCore({disabled:(t=s.disabled)!==null&&t!==void 0?t:!1,disposed:!1,hidden:(n=s.hidden)!==null&&n!==void 0?n:!1,parent:(r=s.parent)!==null&&r!==void 0?r:null}))}get globalDisabled(){return this.globalDisabled_}bindClassModifiers(e){ur(this.globalDisabled_,$h(e,"disabled")),qi(this,"hidden",$h(e,"hidden"))}bindDisabled(e){ur(this.globalDisabled_,t=>{e.disabled=t})}bindTabIndex(e){ur(this.globalDisabled_,t=>{e.tabIndex=t?-1:0})}handleDispose(e){this.value("disposed").emitter.on("change",t=>{t&&e()})}importState(e){this.set("disabled",e.disabled),this.set("hidden",e.hidden)}exportState(){return{disabled:this.get("disabled"),hidden:this.get("hidden")}}getGlobalDisabled_(){const e=this.get("parent");return(e?e.globalDisabled.rawValue:!1)||this.get("disabled")}updateGlobalDisabled_(){this.setGlobalDisabled_(this.getGlobalDisabled_())}onDisabledChange_(){this.updateGlobalDisabled_()}onParentGlobalDisabledChange_(){this.updateGlobalDisabled_()}onParentChange_(e){var t;const n=e.previousRawValue;n?.globalDisabled.emitter.off("change",this.onParentGlobalDisabledChange_),(t=this.get("parent"))===null||t===void 0||t.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_),this.updateGlobalDisabled_()}}const Kh=ft("tbp");class ay{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Kh()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Kh("c")),this.element.appendChild(n),this.containerElement=n}}const Na=ft("tbi");class oy{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Na()),t.viewProps.bindClassModifiers(this.element),qi(t.props,"selected",s=>{s?this.element.classList.add(Na(void 0,"sel")):this.element.classList.remove(Na(void 0,"sel"))});const n=e.createElement("button");n.classList.add(Na("b")),t.viewProps.bindDisabled(n),this.element.appendChild(n),this.buttonElement=n;const r=e.createElement("div");r.classList.add(Na("t")),rd(t.props.value("title"),r),this.buttonElement.appendChild(r),this.titleElement=r}}class ly{constructor(e,t){this.emitter=new nn,this.onClick_=this.onClick_.bind(this),this.props=t.props,this.viewProps=t.viewProps,this.view=new oy(e,{props:t.props,viewProps:t.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class xc extends ad{constructor(e,t){const n=new ay(e,{viewProps:t.viewProps});super(Object.assign(Object.assign({},t),{rackController:new od({blade:t.blade,element:n.containerElement,viewProps:t.viewProps}),view:n})),this.onItemClick_=this.onItemClick_.bind(this),this.ic_=new ly(e,{props:t.itemProps,viewProps:_r.create()}),this.ic_.emitter.on("click",this.onItemClick_),this.props=t.props,qi(this.props,"selected",r=>{this.itemController.props.set("selected",r),this.viewProps.set("hidden",!r)})}get itemController(){return this.ic_}importState(e){return ci(e,t=>super.importState(t),t=>({selected:t.required.boolean,title:t.required.string}),t=>(this.ic_.props.set("selected",t.selected),this.ic_.props.set("title",t.title),!0))}exportState(){return di(()=>super.exportState(),{selected:this.ic_.props.get("selected"),title:this.ic_.props.get("title")})}onItemClick_(){this.props.set("selected",!0)}}class uy extends sd{constructor(e,t){super(e,t),this.emitter_=new nn,this.onSelect_=this.onSelect_.bind(this),this.pool_=t,this.rackApi_.on("change",n=>{this.emitter_.emit("change",n)}),this.controller.tab.selectedIndex.emitter.on("change",this.onSelect_)}get pages(){return this.rackApi_.children}addPage(e){const t=this.controller.view.element.ownerDocument,n=new xc(t,{blade:Ma(),itemProps:tt.fromObject({selected:!1,title:e.title}),props:tt.fromObject({selected:!1}),viewProps:_r.create()}),r=this.pool_.createApi(n);return this.rackApi_.add(r,e.index)}removePage(e){this.rackApi_.remove(this.rackApi_.children[e])}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}onSelect_(e){this.emitter_.emit("select",new mE(this,e.rawValue))}}class cy extends sd{get title(){var e;return(e=this.controller.itemController.props.get("title"))!==null&&e!==void 0?e:""}set title(e){this.controller.itemController.props.set("title",e)}get selected(){return this.controller.props.get("selected")}set selected(e){this.controller.props.set("selected",e)}get children(){return this.rackApi_.children}addButton(e){return this.rackApi_.addButton(e)}addFolder(e){return this.rackApi_.addFolder(e)}addTab(e){return this.rackApi_.addTab(e)}add(e,t){this.rackApi_.add(e,t)}remove(e){this.rackApi_.remove(e)}addBinding(e,t,n){return this.rackApi_.addBinding(e,t,n)}addBlade(e){return this.rackApi_.addBlade(e)}}const Zh=-1;class dy{constructor(){this.onItemSelectedChange_=this.onItemSelectedChange_.bind(this),this.empty=Nt(!0),this.selectedIndex=Nt(Zh),this.items_=[]}add(e,t){const n=t??this.items_.length;this.items_.splice(n,0,e),e.emitter.on("change",this.onItemSelectedChange_),this.keepSelection_()}remove(e){const t=this.items_.indexOf(e);t<0||(this.items_.splice(t,1),e.emitter.off("change",this.onItemSelectedChange_),this.keepSelection_())}keepSelection_(){if(this.items_.length===0){this.selectedIndex.rawValue=Zh,this.empty.rawValue=!0;return}const e=this.items_.findIndex(t=>t.rawValue);e<0?(this.items_.forEach((t,n)=>{t.rawValue=n===0}),this.selectedIndex.rawValue=0):(this.items_.forEach((t,n)=>{t.rawValue=n===e}),this.selectedIndex.rawValue=e),this.empty.rawValue=!1}onItemSelectedChange_(e){if(e.rawValue){const t=this.items_.findIndex(n=>n===e.sender);this.items_.forEach((n,r)=>{n.rawValue=r===t}),this.selectedIndex.rawValue=t}else this.keepSelection_()}}const Ua=ft("tab");class hy{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Ua(),Hp()),t.viewProps.bindClassModifiers(this.element),ur(t.empty,ya(this.element,Ua(void 0,"nop")));const n=e.createElement("div");n.classList.add(Ua("t")),this.element.appendChild(n),this.itemsElement=n;const r=e.createElement("div");r.classList.add(Ua("i")),this.element.appendChild(r);const s=e.createElement("div");s.classList.add(Ua("c")),this.element.appendChild(s),this.contentsElement=s}}class Jh extends ad{constructor(e,t){const n=new dy,r=new hy(e,{empty:n.empty,viewProps:t.viewProps});super({blade:t.blade,rackController:new od({blade:t.blade,element:r.contentsElement,viewProps:t.viewProps}),view:r}),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this);const s=this.rackController.rack;s.emitter.on("add",this.onRackAdd_),s.emitter.on("remove",this.onRackRemove_),this.tab=n}add(e,t){this.rackController.rack.add(e,t)}remove(e){this.rackController.rack.remove(this.rackController.rack.children[e])}onRackAdd_(e){if(!e.root)return;const t=e.bladeController;Ip(this.view.itemsElement,t.itemController.view.element,e.index),t.itemController.viewProps.set("parent",this.viewProps),this.tab.add(t.props.value("selected"))}onRackRemove_(e){if(!e.root)return;const t=e.bladeController;id(t.itemController.view.element),t.itemController.viewProps.set("parent",null),this.tab.remove(t.props.value("selected"))}}const Wp=On({id:"tab",type:"blade",accept(i){const e=Vt(i,t=>({pages:t.required.array(t.required.object({title:t.required.string})),view:t.required.constant("tab")}));return!e||e.pages.length===0?null:{params:e}},controller(i){const e=new Jh(i.document,{blade:i.blade,viewProps:i.viewProps});return i.params.pages.forEach(t=>{const n=new xc(i.document,{blade:Ma(),itemProps:tt.fromObject({selected:!1,title:t.title}),props:tt.fromObject({selected:!1}),viewProps:_r.create()});e.add(n)}),e},api(i){return i.controller instanceof Jh?new uy(i.controller,i.pool):i.controller instanceof xc?new cy(i.controller,i.pool):null}});function fy(i,e){const t=i.accept(e.params);if(!t)return null;const n=Vt(e.params,r=>({disabled:r.optional.boolean,hidden:r.optional.boolean}));return i.controller({blade:Ma(),document:e.document,params:Object.assign(Object.assign({},t.params),{disabled:n?.disabled,hidden:n?.hidden}),viewProps:_r.create({disabled:n?.disabled,hidden:n?.hidden})})}class ud extends ho{get options(){return this.controller.valueController.props.get("options")}set options(e){this.controller.valueController.props.set("options",e)}}class py{constructor(){this.disabled=!1,this.emitter=new nn}dispose(){}tick(){this.disabled||this.emitter.emit("tick",{sender:this})}}class my{constructor(e,t){this.disabled_=!1,this.timerId_=null,this.onTick_=this.onTick_.bind(this),this.doc_=e,this.emitter=new nn,this.interval_=t,this.setTimer_()}get disabled(){return this.disabled_}set disabled(e){this.disabled_=e,this.disabled_?this.clearTimer_():this.setTimer_()}dispose(){this.clearTimer_()}clearTimer_(){if(this.timerId_===null)return;const e=this.doc_.defaultView;e&&e.clearInterval(this.timerId_),this.timerId_=null}setTimer_(){if(this.clearTimer_(),this.interval_<=0)return;const e=this.doc_.defaultView;e&&(this.timerId_=e.setInterval(this.onTick_,this.interval_))}onTick_(){this.disabled_||this.emitter.emit("tick",{sender:this})}}class Lo{constructor(e){this.constraints=e}constrain(e){return this.constraints.reduce((t,n)=>n.constrain(t),e)}}function Vl(i,e){if(i instanceof e)return i;if(i instanceof Lo){const t=i.constraints.reduce((n,r)=>n||(r instanceof e?r:null),null);if(t)return t}return null}class Io{constructor(e){this.values=tt.fromObject({options:e})}constrain(e){const t=this.values.get("options");return t.length===0||t.filter(r=>r.value===e).length>0?e:t[0].value}}function No(i){var e;const t=_c;if(Array.isArray(i))return(e=Vt({items:i},n=>({items:n.required.array(n.required.object({text:n.required.string,value:n.required.raw}))})))===null||e===void 0?void 0:e.items;if(typeof i=="object")return t.required.raw(i).value}function cd(i){if(Array.isArray(i))return i;const e=[];return Object.keys(i).forEach(t=>{e.push({text:t,value:i[t]})}),e}function dd(i){return Rt(i)?null:new Io(cd(i))}const Wu=ft("lst");class _y{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),this.props_=t.props,this.element=e.createElement("div"),this.element.classList.add(Wu()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("select");n.classList.add(Wu("s")),t.viewProps.bindDisabled(n),this.element.appendChild(n),this.selectElement=n;const r=e.createElement("div");r.classList.add(Wu("m")),r.appendChild(ru(e,"dropdown")),this.element.appendChild(r),t.value.emitter.on("change",this.onValueChange_),this.value_=t.value,qi(this.props_,"options",s=>{Np(this.selectElement),s.forEach(a=>{const o=e.createElement("option");o.textContent=a.text,this.selectElement.appendChild(o)}),this.update_()})}update_(){const e=this.props_.get("options").map(t=>t.value);this.selectElement.selectedIndex=e.indexOf(this.value_.rawValue)}onValueChange_(){this.update_()}}class Gr{constructor(e,t){this.onSelectChange_=this.onSelectChange_.bind(this),this.props=t.props,this.value=t.value,this.viewProps=t.viewProps,this.view=new _y(e,{props:this.props,value:this.value,viewProps:this.viewProps}),this.view.selectElement.addEventListener("change",this.onSelectChange_)}onSelectChange_(e){const t=e.currentTarget;this.value.rawValue=this.props.get("options")[t.selectedIndex].value}importProps(e){return ci(e,null,t=>({options:t.required.custom(No)}),t=>(this.props.set("options",cd(t.options)),!0))}exportProps(){return di(null,{options:this.props.get("options")})}}const Qh=ft("pop");class gy{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Qh()),t.viewProps.bindClassModifiers(this.element),ur(t.shows,ya(this.element,Qh(void 0,"v")))}}class Xp{constructor(e,t){this.shows=Nt(!1),this.viewProps=t.viewProps,this.view=new gy(e,{shows:this.shows,viewProps:this.viewProps})}}const ef=ft("txt");class vy{constructor(e,t){this.onChange_=this.onChange_.bind(this),this.element=e.createElement("div"),this.element.classList.add(ef()),t.viewProps.bindClassModifiers(this.element),this.props_=t.props,this.props_.emitter.on("change",this.onChange_);const n=e.createElement("input");n.classList.add(ef("i")),n.type="text",t.viewProps.bindDisabled(n),this.element.appendChild(n),this.inputElement=n,t.value.emitter.on("change",this.onChange_),this.value_=t.value,this.refresh()}refresh(){const e=this.props_.get("formatter");this.inputElement.value=e(this.value_.rawValue)}onChange_(){this.refresh()}}class fo{constructor(e,t){this.onInputChange_=this.onInputChange_.bind(this),this.parser_=t.parser,this.props=t.props,this.value=t.value,this.viewProps=t.viewProps,this.view=new vy(e,{props:t.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(e){const n=e.currentTarget.value,r=this.parser_(n);Rt(r)||(this.value.rawValue=r),this.view.refresh()}}function xy(i){return String(i)}function qp(i){return i==="false"?!1:!!i}function tf(i){return xy(i)}function by(i){return e=>i.reduce((t,n)=>t!==null?t:n(e),null)}const Sy=qn(0);function zl(i){return Sy(i)+"%"}function Yp(i){return String(i)}function bc(i){return i}function Ca({primary:i,secondary:e,forward:t,backward:n}){let r=!1;function s(a){r||(r=!0,a(),r=!1)}i.emitter.on("change",a=>{s(()=>{e.setRawValue(t(i.rawValue,e.rawValue),a.options)})}),e.emitter.on("change",a=>{s(()=>{i.setRawValue(n(i.rawValue,e.rawValue),a.options)}),s(()=>{e.setRawValue(t(i.rawValue,e.rawValue),a.options)})}),s(()=>{e.setRawValue(t(i.rawValue,e.rawValue),{forceEmit:!1,last:!0})})}function zn(i,e){const t=i*(e.altKey?.1:1)*(e.shiftKey?10:1);return e.upKey?+t:e.downKey?-t:0}function po(i){return{altKey:i.altKey,downKey:i.key==="ArrowDown",shiftKey:i.shiftKey,upKey:i.key==="ArrowUp"}}function hr(i){return{altKey:i.altKey,downKey:i.key==="ArrowLeft",shiftKey:i.shiftKey,upKey:i.key==="ArrowRight"}}function Ey(i){return i==="ArrowUp"||i==="ArrowDown"}function jp(i){return Ey(i)||i==="ArrowLeft"||i==="ArrowRight"}function Xu(i,e){var t,n;const r=e.ownerDocument.defaultView,s=e.getBoundingClientRect();return{x:i.pageX-(((t=r&&r.scrollX)!==null&&t!==void 0?t:0)+s.left),y:i.pageY-(((n=r&&r.scrollY)!==null&&n!==void 0?n:0)+s.top)}}class Cs{constructor(e){this.lastTouch_=null,this.onDocumentMouseMove_=this.onDocumentMouseMove_.bind(this),this.onDocumentMouseUp_=this.onDocumentMouseUp_.bind(this),this.onMouseDown_=this.onMouseDown_.bind(this),this.onTouchEnd_=this.onTouchEnd_.bind(this),this.onTouchMove_=this.onTouchMove_.bind(this),this.onTouchStart_=this.onTouchStart_.bind(this),this.elem_=e,this.emitter=new nn,e.addEventListener("touchstart",this.onTouchStart_,{passive:!1}),e.addEventListener("touchmove",this.onTouchMove_,{passive:!0}),e.addEventListener("touchend",this.onTouchEnd_),e.addEventListener("mousedown",this.onMouseDown_)}computePosition_(e){const t=this.elem_.getBoundingClientRect();return{bounds:{width:t.width,height:t.height},point:e?{x:e.x,y:e.y}:null}}onMouseDown_(e){var t;e.preventDefault(),(t=e.currentTarget)===null||t===void 0||t.focus();const n=this.elem_.ownerDocument;n.addEventListener("mousemove",this.onDocumentMouseMove_),n.addEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("down",{altKey:e.altKey,data:this.computePosition_(Xu(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onDocumentMouseMove_(e){this.emitter.emit("move",{altKey:e.altKey,data:this.computePosition_(Xu(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onDocumentMouseUp_(e){const t=this.elem_.ownerDocument;t.removeEventListener("mousemove",this.onDocumentMouseMove_),t.removeEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("up",{altKey:e.altKey,data:this.computePosition_(Xu(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onTouchStart_(e){e.preventDefault();const t=e.targetTouches.item(0),n=this.elem_.getBoundingClientRect();this.emitter.emit("down",{altKey:e.altKey,data:this.computePosition_(t?{x:t.clientX-n.left,y:t.clientY-n.top}:void 0),sender:this,shiftKey:e.shiftKey}),this.lastTouch_=t}onTouchMove_(e){const t=e.targetTouches.item(0),n=this.elem_.getBoundingClientRect();this.emitter.emit("move",{altKey:e.altKey,data:this.computePosition_(t?{x:t.clientX-n.left,y:t.clientY-n.top}:void 0),sender:this,shiftKey:e.shiftKey}),this.lastTouch_=t}onTouchEnd_(e){var t;const n=(t=e.targetTouches.item(0))!==null&&t!==void 0?t:this.lastTouch_,r=this.elem_.getBoundingClientRect();this.emitter.emit("up",{altKey:e.altKey,data:this.computePosition_(n?{x:n.clientX-r.left,y:n.clientY-r.top}:void 0),sender:this,shiftKey:e.shiftKey})}}const mi=ft("txt");class yy{constructor(e,t){this.onChange_=this.onChange_.bind(this),this.props_=t.props,this.props_.emitter.on("change",this.onChange_),this.element=e.createElement("div"),this.element.classList.add(mi(),mi(void 0,"num")),t.arrayPosition&&this.element.classList.add(mi(void 0,t.arrayPosition)),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("input");n.classList.add(mi("i")),n.type="text",t.viewProps.bindDisabled(n),this.element.appendChild(n),this.inputElement=n,this.onDraggingChange_=this.onDraggingChange_.bind(this),this.dragging_=t.dragging,this.dragging_.emitter.on("change",this.onDraggingChange_),this.element.classList.add(mi()),this.inputElement.classList.add(mi("i"));const r=e.createElement("div");r.classList.add(mi("k")),this.element.appendChild(r),this.knobElement=r;const s=e.createElementNS(ki,"svg");s.classList.add(mi("g")),this.knobElement.appendChild(s);const a=e.createElementNS(ki,"path");a.classList.add(mi("gb")),s.appendChild(a),this.guideBodyElem_=a;const o=e.createElementNS(ki,"path");o.classList.add(mi("gh")),s.appendChild(o),this.guideHeadElem_=o;const l=e.createElement("div");l.classList.add(ft("tt")()),this.knobElement.appendChild(l),this.tooltipElem_=l,t.value.emitter.on("change",this.onChange_),this.value=t.value,this.refresh()}onDraggingChange_(e){if(e.rawValue===null){this.element.classList.remove(mi(void 0,"drg"));return}this.element.classList.add(mi(void 0,"drg"));const t=e.rawValue/this.props_.get("pointerScale"),n=t+(t>0?-1:t<0?1:0),r=on(-n,-4,4);this.guideHeadElem_.setAttributeNS(null,"d",[`M ${n+r},0 L${n},4 L${n+r},8`,`M ${t},-1 L${t},9`].join(" ")),this.guideBodyElem_.setAttributeNS(null,"d",`M 0,4 L${t},4`);const s=this.props_.get("formatter");this.tooltipElem_.textContent=s(this.value.rawValue),this.tooltipElem_.style.left=`${t}px`}refresh(){const e=this.props_.get("formatter");this.inputElement.value=e(this.value.rawValue)}onChange_(){this.refresh()}}class Uo{constructor(e,t){var n;this.originRawValue_=0,this.onInputChange_=this.onInputChange_.bind(this),this.onInputKeyDown_=this.onInputKeyDown_.bind(this),this.onInputKeyUp_=this.onInputKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.parser_=t.parser,this.props=t.props,this.sliderProps_=(n=t.sliderProps)!==null&&n!==void 0?n:null,this.value=t.value,this.viewProps=t.viewProps,this.dragging_=Nt(null),this.view=new yy(e,{arrayPosition:t.arrayPosition,dragging:this.dragging_,props:this.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_),this.view.inputElement.addEventListener("keydown",this.onInputKeyDown_),this.view.inputElement.addEventListener("keyup",this.onInputKeyUp_);const r=new Cs(this.view.knobElement);r.emitter.on("down",this.onPointerDown_),r.emitter.on("move",this.onPointerMove_),r.emitter.on("up",this.onPointerUp_)}constrainValue_(e){var t,n;const r=(t=this.sliderProps_)===null||t===void 0?void 0:t.get("min"),s=(n=this.sliderProps_)===null||n===void 0?void 0:n.get("max");let a=e;return r!==void 0&&(a=Math.max(a,r)),s!==void 0&&(a=Math.min(a,s)),a}onInputChange_(e){const n=e.currentTarget.value,r=this.parser_(n);Rt(r)||(this.value.rawValue=this.constrainValue_(r)),this.view.refresh()}onInputKeyDown_(e){const t=zn(this.props.get("keyScale"),po(e));t!==0&&this.value.setRawValue(this.constrainValue_(this.value.rawValue+t),{forceEmit:!1,last:!1})}onInputKeyUp_(e){zn(this.props.get("keyScale"),po(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}onPointerDown_(){this.originRawValue_=this.value.rawValue,this.dragging_.rawValue=0}computeDraggingValue_(e){if(!e.point)return null;const t=e.point.x-e.bounds.width/2;return this.constrainValue_(this.originRawValue_+t*this.props.get("pointerScale"))}onPointerMove_(e){const t=this.computeDraggingValue_(e.data);t!==null&&(this.value.setRawValue(t,{forceEmit:!1,last:!1}),this.dragging_.rawValue=this.value.rawValue-this.originRawValue_)}onPointerUp_(e){const t=this.computeDraggingValue_(e.data);t!==null&&(this.value.setRawValue(t,{forceEmit:!0,last:!0}),this.dragging_.rawValue=null)}}const qu=ft("sld");class wy{constructor(e,t){this.onChange_=this.onChange_.bind(this),this.props_=t.props,this.props_.emitter.on("change",this.onChange_),this.element=e.createElement("div"),this.element.classList.add(qu()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(qu("t")),t.viewProps.bindTabIndex(n),this.element.appendChild(n),this.trackElement=n;const r=e.createElement("div");r.classList.add(qu("k")),this.trackElement.appendChild(r),this.knobElement=r,t.value.emitter.on("change",this.onChange_),this.value=t.value,this.update_()}update_(){const e=on(vt(this.value.rawValue,this.props_.get("min"),this.props_.get("max"),0,100),0,100);this.knobElement.style.width=`${e}%`}onChange_(){this.update_()}}class My{constructor(e,t){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDownOrMove_=this.onPointerDownOrMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.props=t.props,this.view=new wy(e,{props:this.props,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Cs(this.view.trackElement),this.ptHandler_.emitter.on("down",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("move",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.trackElement.addEventListener("keydown",this.onKeyDown_),this.view.trackElement.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,t){e.point&&this.value.setRawValue(vt(on(e.point.x,0,e.bounds.width),0,e.bounds.width,this.props.get("min"),this.props.get("max")),t)}onPointerDownOrMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const t=zn(this.props.get("keyScale"),hr(e));t!==0&&this.value.setRawValue(this.value.rawValue+t,{forceEmit:!1,last:!1})}onKeyUp_(e){zn(this.props.get("keyScale"),hr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const Yu=ft("sldtxt");class Cy{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Yu());const n=e.createElement("div");n.classList.add(Yu("s")),this.sliderView_=t.sliderView,n.appendChild(this.sliderView_.element),this.element.appendChild(n);const r=e.createElement("div");r.classList.add(Yu("t")),this.textView_=t.textView,r.appendChild(this.textView_.element),this.element.appendChild(r)}}class Gl{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.sliderC_=new My(e,{props:t.sliderProps,value:t.value,viewProps:this.viewProps}),this.textC_=new Uo(e,{parser:t.parser,props:t.textProps,sliderProps:t.sliderProps,value:t.value,viewProps:t.viewProps}),this.view=new Cy(e,{sliderView:this.sliderC_.view,textView:this.textC_.view})}get sliderController(){return this.sliderC_}get textController(){return this.textC_}importProps(e){return ci(e,null,t=>({max:t.required.number,min:t.required.number}),t=>{const n=this.sliderC_.props;return n.set("max",t.max),n.set("min",t.min),!0})}exportProps(){const e=this.sliderC_.props;return di(null,{max:e.get("max"),min:e.get("min")})}}function $p(i){return{sliderProps:new tt({keyScale:i.keyScale,max:i.max,min:i.min}),textProps:new tt({formatter:Nt(i.formatter),keyScale:i.keyScale,pointerScale:Nt(i.pointerScale)})}}const Ty={containerUnitSize:"cnt-usz"};function Kp(i){return`--${Ty[i]}`}function mo(i){return Fp(i)}function Fr(i){if(mc(i))return Vt(i,mo)}function sr(i,e){if(!i)return;const t=[],n=Ap(i,e);n&&t.push(n);const r=Pp(i);return r&&t.push(r),new Lo(t)}function Dy(i){return i?i.major===wa.major:!1}function Zp(i){if(i==="inline"||i==="popup")return i}function Oo(i,e){i.write(e)}const ul=ft("ckb");class Ay{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),this.element=e.createElement("div"),this.element.classList.add(ul()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("label");n.classList.add(ul("l")),this.element.appendChild(n),this.labelElement=n;const r=e.createElement("input");r.classList.add(ul("i")),r.type="checkbox",this.labelElement.appendChild(r),this.inputElement=r,t.viewProps.bindDisabled(this.inputElement);const s=e.createElement("div");s.classList.add(ul("w")),this.labelElement.appendChild(s);const a=ru(e,"check");s.appendChild(a),t.value.emitter.on("change",this.onValueChange_),this.value=t.value,this.update_()}update_(){this.inputElement.checked=this.value.rawValue}onValueChange_(){this.update_()}}class Py{constructor(e,t){this.onInputChange_=this.onInputChange_.bind(this),this.onLabelMouseDown_=this.onLabelMouseDown_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.view=new Ay(e,{value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_),this.view.labelElement.addEventListener("mousedown",this.onLabelMouseDown_)}onInputChange_(e){const t=e.currentTarget;this.value.rawValue=t.checked,e.preventDefault(),e.stopPropagation()}onLabelMouseDown_(e){e.preventDefault()}}function Ry(i){const e=[],t=dd(i.options);return t&&e.push(t),new Lo(e)}const Fy=On({id:"input-bool",type:"input",accept:(i,e)=>{if(typeof i!="boolean")return null;const t=Vt(e,n=>({options:n.optional.custom(No),readonly:n.optional.constant(!1)}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>qp,constraint:i=>Ry(i.params),writer:i=>Oo},controller:i=>{const e=i.document,t=i.value,n=i.constraint,r=n&&Vl(n,Io);return r?new Gr(e,{props:new tt({options:r.values.value("options")}),value:t,viewProps:i.viewProps}):new Py(e,{value:t,viewProps:i.viewProps})},api(i){return typeof i.controller.value.rawValue!="boolean"?null:i.controller.valueController instanceof Gr?new ud(i.controller):null}}),Jr=ft("col");class Ly{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Jr()),t.foldable.bindExpandedClass(this.element,Jr(void 0,"expanded")),qi(t.foldable,"completed",ya(this.element,Jr(void 0,"cpl")));const n=e.createElement("div");n.classList.add(Jr("h")),this.element.appendChild(n);const r=e.createElement("div");r.classList.add(Jr("s")),n.appendChild(r),this.swatchElement=r;const s=e.createElement("div");if(s.classList.add(Jr("t")),n.appendChild(s),this.textElement=s,t.pickerLayout==="inline"){const a=e.createElement("div");a.classList.add(Jr("p")),this.element.appendChild(a),this.pickerElement=a}else this.pickerElement=null}}function Iy(i,e,t){const n=on(i/255,0,1),r=on(e/255,0,1),s=on(t/255,0,1),a=Math.max(n,r,s),o=Math.min(n,r,s),l=a-o;let u=0,c=0;const h=(o+a)/2;return l!==0&&(c=l/(1-Math.abs(a+o-1)),n===a?u=(r-s)/l:r===a?u=2+(s-n)/l:u=4+(n-r)/l,u=u/6+(u<0?1:0)),[u*360,c*100,h*100]}function Ny(i,e,t){const n=(i%360+360)%360,r=on(e/100,0,1),s=on(t/100,0,1),a=(1-Math.abs(2*s-1))*r,o=a*(1-Math.abs(n/60%2-1)),l=s-a/2;let u,c,h;return n>=0&&n<60?[u,c,h]=[a,o,0]:n>=60&&n<120?[u,c,h]=[o,a,0]:n>=120&&n<180?[u,c,h]=[0,a,o]:n>=180&&n<240?[u,c,h]=[0,o,a]:n>=240&&n<300?[u,c,h]=[o,0,a]:[u,c,h]=[a,0,o],[(u+l)*255,(c+l)*255,(h+l)*255]}function Uy(i,e,t){const n=on(i/255,0,1),r=on(e/255,0,1),s=on(t/255,0,1),a=Math.max(n,r,s),o=Math.min(n,r,s),l=a-o;let u;l===0?u=0:a===n?u=60*(((r-s)/l%6+6)%6):a===r?u=60*((s-n)/l+2):u=60*((n-r)/l+4);const c=a===0?0:l/a,h=a;return[u,c*100,h*100]}function Jp(i,e,t){const n=Cp(i,360),r=on(e/100,0,1),s=on(t/100,0,1),a=s*r,o=a*(1-Math.abs(n/60%2-1)),l=s-a;let u,c,h;return n>=0&&n<60?[u,c,h]=[a,o,0]:n>=60&&n<120?[u,c,h]=[o,a,0]:n>=120&&n<180?[u,c,h]=[0,a,o]:n>=180&&n<240?[u,c,h]=[0,o,a]:n>=240&&n<300?[u,c,h]=[o,0,a]:[u,c,h]=[a,0,o],[(u+l)*255,(c+l)*255,(h+l)*255]}function Oy(i,e,t){const n=t+e*(100-Math.abs(2*t-100))/200;return[i,n!==0?e*(100-Math.abs(2*t-100))/n:0,t+e*(100-Math.abs(2*t-100))/200]}function By(i,e,t){const n=100-Math.abs(t*(200-e)/100-100);return[i,n!==0?e*t/n:0,t*(200-e)/200]}function Yi(i){return[i[0],i[1],i[2]]}function au(i,e){return[i[0],i[1],i[2],e]}const ky={hsl:{hsl:(i,e,t)=>[i,e,t],hsv:Oy,rgb:Ny},hsv:{hsl:By,hsv:(i,e,t)=>[i,e,t],rgb:Jp},rgb:{hsl:Iy,hsv:Uy,rgb:(i,e,t)=>[i,e,t]}};function pa(i,e){return[e==="float"?1:i==="rgb"?255:360,e==="float"?1:i==="rgb"?255:100,e==="float"?1:i==="rgb"?255:100]}function Vy(i,e){return i===e?e:Cp(i,e)}function Qp(i,e,t){var n;const r=pa(e,t);return[e==="rgb"?on(i[0],0,r[0]):Vy(i[0],r[0]),on(i[1],0,r[1]),on(i[2],0,r[2]),on((n=i[3])!==null&&n!==void 0?n:1,0,1)]}function nf(i,e,t,n){const r=pa(e,t),s=pa(e,n);return i.map((a,o)=>a/r[o]*s[o])}function em(i,e,t){const n=nf(i,e.mode,e.type,"int"),r=ky[e.mode][t.mode](...n);return nf(r,t.mode,"int",t.type)}class mt{static black(){return new mt([0,0,0],"rgb")}constructor(e,t){this.type="int",this.mode=t,this.comps_=Qp(e,t,this.type)}getComponents(e){return au(em(Yi(this.comps_),{mode:this.mode,type:this.type},{mode:e??this.mode,type:this.type}),this.comps_[3])}toRgbaObject(){const e=this.getComponents("rgb");return{r:e[0],g:e[1],b:e[2],a:e[3]}}}const Cr=ft("colp");class zy{constructor(e,t){this.alphaViews_=null,this.element=e.createElement("div"),this.element.classList.add(Cr()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Cr("hsv"));const r=e.createElement("div");r.classList.add(Cr("sv")),this.svPaletteView_=t.svPaletteView,r.appendChild(this.svPaletteView_.element),n.appendChild(r);const s=e.createElement("div");s.classList.add(Cr("h")),this.hPaletteView_=t.hPaletteView,s.appendChild(this.hPaletteView_.element),n.appendChild(s),this.element.appendChild(n);const a=e.createElement("div");if(a.classList.add(Cr("rgb")),this.textsView_=t.textsView,a.appendChild(this.textsView_.element),this.element.appendChild(a),t.alphaViews){this.alphaViews_={palette:t.alphaViews.palette,text:t.alphaViews.text};const o=e.createElement("div");o.classList.add(Cr("a"));const l=e.createElement("div");l.classList.add(Cr("ap")),l.appendChild(this.alphaViews_.palette.element),o.appendChild(l);const u=e.createElement("div");u.classList.add(Cr("at")),u.appendChild(this.alphaViews_.text.element),o.appendChild(u),this.element.appendChild(o)}}get allFocusableElements(){const e=[this.svPaletteView_.element,this.hPaletteView_.element,this.textsView_.modeSelectElement,...this.textsView_.inputViews.map(t=>t.inputElement)];return this.alphaViews_&&e.push(this.alphaViews_.palette.element,this.alphaViews_.text.inputElement),e}}function Gy(i){return i==="int"?"int":i==="float"?"float":void 0}function hd(i){return Vt(i,e=>({color:e.optional.object({alpha:e.optional.boolean,type:e.optional.custom(Gy)}),expanded:e.optional.boolean,picker:e.optional.custom(Zp),readonly:e.optional.constant(!1)}))}function bs(i){return i?.1:1}function tm(i){var e;return(e=i.color)===null||e===void 0?void 0:e.type}class fd{constructor(e,t){this.type="float",this.mode=t,this.comps_=Qp(e,t,this.type)}getComponents(e){return au(em(Yi(this.comps_),{mode:this.mode,type:this.type},{mode:e??this.mode,type:this.type}),this.comps_[3])}toRgbaObject(){const e=this.getComponents("rgb");return{r:e[0],g:e[1],b:e[2],a:e[3]}}}const Hy={int:(i,e)=>new mt(i,e),float:(i,e)=>new fd(i,e)};function pd(i,e,t){return Hy[t](i,e)}function Wy(i){return i.type==="float"}function Xy(i){return i.type==="int"}function qy(i){const e=i.getComponents(),t=pa(i.mode,"int");return new mt([Math.round(vt(e[0],0,1,0,t[0])),Math.round(vt(e[1],0,1,0,t[1])),Math.round(vt(e[2],0,1,0,t[2])),e[3]],i.mode)}function Yy(i){const e=i.getComponents(),t=pa(i.mode,"int");return new fd([vt(e[0],0,t[0],0,1),vt(e[1],0,t[1],0,1),vt(e[2],0,t[2],0,1),e[3]],i.mode)}function Un(i,e){if(i.type===e)return i;if(Xy(i)&&e==="float")return Yy(i);if(Wy(i)&&e==="int")return qy(i);throw Gt.shouldNeverHappen()}function jy(i,e){return i.alpha===e.alpha&&i.mode===e.mode&&i.notation===e.notation&&i.type===e.type}function bi(i,e){const t=i.match(/^(.+)%$/);return Math.min(t?parseFloat(t[1])*.01*e:parseFloat(i),e)}const $y={deg:i=>i,grad:i=>i*360/400,rad:i=>i*360/(2*Math.PI),turn:i=>i*360};function nm(i){const e=i.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);if(!e)return parseFloat(i);const t=parseFloat(e[1]),n=e[2];return $y[n](t)}function im(i){const e=i.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const t=[bi(e[1],255),bi(e[2],255),bi(e[3],255)];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])?null:t}function Ky(i){const e=im(i);return e?new mt(e,"rgb"):null}function rm(i){const e=i.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const t=[bi(e[1],255),bi(e[2],255),bi(e[3],255),bi(e[4],1)];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])||isNaN(t[3])?null:t}function Zy(i){const e=rm(i);return e?new mt(e,"rgb"):null}function sm(i){const e=i.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const t=[nm(e[1]),bi(e[2],100),bi(e[3],100)];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])?null:t}function Jy(i){const e=sm(i);return e?new mt(e,"hsl"):null}function am(i){const e=i.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const t=[nm(e[1]),bi(e[2],100),bi(e[3],100),bi(e[4],1)];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])||isNaN(t[3])?null:t}function Qy(i){const e=am(i);return e?new mt(e,"hsl"):null}function om(i){const e=i.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(e)return[parseInt(e[1]+e[1],16),parseInt(e[2]+e[2],16),parseInt(e[3]+e[3],16)];const t=i.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return t?[parseInt(t[1],16),parseInt(t[2],16),parseInt(t[3],16)]:null}function ew(i){const e=om(i);return e?new mt(e,"rgb"):null}function lm(i){const e=i.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(e)return[parseInt(e[1]+e[1],16),parseInt(e[2]+e[2],16),parseInt(e[3]+e[3],16),vt(parseInt(e[4]+e[4],16),0,255,0,1)];const t=i.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return t?[parseInt(t[1],16),parseInt(t[2],16),parseInt(t[3],16),vt(parseInt(t[4],16),0,255,0,1)]:null}function tw(i){const e=lm(i);return e?new mt(e,"rgb"):null}function um(i){const e=i.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!e)return null;const t=[parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3])];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])?null:t}function nw(i){return e=>{const t=um(e);return t?pd(t,"rgb",i):null}}function cm(i){const e=i.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!e)return null;const t=[parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]),parseFloat(e[4])];return isNaN(t[0])||isNaN(t[1])||isNaN(t[2])||isNaN(t[3])?null:t}function iw(i){return e=>{const t=cm(e);return t?pd(t,"rgb",i):null}}const rw=[{parser:om,result:{alpha:!1,mode:"rgb",notation:"hex"}},{parser:lm,result:{alpha:!0,mode:"rgb",notation:"hex"}},{parser:im,result:{alpha:!1,mode:"rgb",notation:"func"}},{parser:rm,result:{alpha:!0,mode:"rgb",notation:"func"}},{parser:sm,result:{alpha:!1,mode:"hsl",notation:"func"}},{parser:am,result:{alpha:!0,mode:"hsl",notation:"func"}},{parser:um,result:{alpha:!1,mode:"rgb",notation:"object"}},{parser:cm,result:{alpha:!0,mode:"rgb",notation:"object"}}];function sw(i){return rw.reduce((e,{parser:t,result:n})=>e||(t(i)?n:null),null)}function aw(i,e="int"){const t=sw(i);return t?t.notation==="hex"&&e!=="float"?Object.assign(Object.assign({},t),{type:"int"}):t.notation==="func"?Object.assign(Object.assign({},t),{type:e}):null:null}function Bo(i){const e=[ew,tw,Ky,Zy,Jy,Qy];e.push(nw("int"),iw("int"));const t=by(e);return n=>{const r=t(n);return r?Un(r,i):null}}function ow(i){const e=Bo("int");if(typeof i!="string")return mt.black();const t=e(i);return t??mt.black()}function dm(i){const e=on(Math.floor(i),0,255).toString(16);return e.length===1?`0${e}`:e}function md(i,e="#"){const t=Yi(i.getComponents("rgb")).map(dm).join("");return`${e}${t}`}function _d(i,e="#"){const t=i.getComponents("rgb"),n=[t[0],t[1],t[2],t[3]*255].map(dm).join("");return`${e}${n}`}function hm(i){const e=qn(0),t=Un(i,"int");return`rgb(${Yi(t.getComponents("rgb")).map(r=>e(r)).join(", ")})`}function wl(i){const e=qn(2),t=qn(0);return`rgba(${Un(i,"int").getComponents("rgb").map((s,a)=>(a===3?e:t)(s)).join(", ")})`}function lw(i){const e=[qn(0),zl,zl],t=Un(i,"int");return`hsl(${Yi(t.getComponents("hsl")).map((r,s)=>e[s](r)).join(", ")})`}function uw(i){const e=[qn(0),zl,zl,qn(2)];return`hsla(${Un(i,"int").getComponents("hsl").map((r,s)=>e[s](r)).join(", ")})`}function fm(i,e){const t=qn(e==="float"?2:0),n=["r","g","b"],r=Un(i,e);return`{${Yi(r.getComponents("rgb")).map((a,o)=>`${n[o]}: ${t(a)}`).join(", ")}}`}function cw(i){return e=>fm(e,i)}function pm(i,e){const t=qn(2),n=qn(e==="float"?2:0),r=["r","g","b","a"];return`{${Un(i,e).getComponents("rgb").map((o,l)=>{const u=l===3?t:n;return`${r[l]}: ${u(o)}`}).join(", ")}}`}function dw(i){return e=>pm(e,i)}const hw=[{format:{alpha:!1,mode:"rgb",notation:"hex",type:"int"},stringifier:md},{format:{alpha:!0,mode:"rgb",notation:"hex",type:"int"},stringifier:_d},{format:{alpha:!1,mode:"rgb",notation:"func",type:"int"},stringifier:hm},{format:{alpha:!0,mode:"rgb",notation:"func",type:"int"},stringifier:wl},{format:{alpha:!1,mode:"hsl",notation:"func",type:"int"},stringifier:lw},{format:{alpha:!0,mode:"hsl",notation:"func",type:"int"},stringifier:uw},...["int","float"].reduce((i,e)=>[...i,{format:{alpha:!1,mode:"rgb",notation:"object",type:e},stringifier:cw(e)},{format:{alpha:!0,mode:"rgb",notation:"object",type:e},stringifier:dw(e)}],[])];function mm(i){return hw.reduce((e,t)=>e||(jy(t.format,i)?t.stringifier:null),null)}const Oa=ft("apl");class fw{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),this.value=t.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add(Oa()),t.viewProps.bindClassModifiers(this.element),t.viewProps.bindTabIndex(this.element);const n=e.createElement("div");n.classList.add(Oa("b")),this.element.appendChild(n);const r=e.createElement("div");r.classList.add(Oa("c")),n.appendChild(r),this.colorElem_=r;const s=e.createElement("div");s.classList.add(Oa("m")),this.element.appendChild(s),this.markerElem_=s;const a=e.createElement("div");a.classList.add(Oa("p")),this.markerElem_.appendChild(a),this.previewElem_=a,this.update_()}update_(){const e=this.value.rawValue,t=e.getComponents("rgb"),n=new mt([t[0],t[1],t[2],0],"rgb"),r=new mt([t[0],t[1],t[2],255],"rgb"),s=["to right",wl(n),wl(r)];this.colorElem_.style.background=`linear-gradient(${s.join(",")})`,this.previewElem_.style.backgroundColor=wl(e);const a=vt(t[3],0,1,0,100);this.markerElem_.style.left=`${a}%`}onValueChange_(){this.update_()}}class pw{constructor(e,t){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.view=new fw(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Cs(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,t){if(!e.point)return;const n=e.point.x/e.bounds.width,r=this.value.rawValue,[s,a,o]=r.getComponents("hsv");this.value.setRawValue(new mt([s,a,o,n],"hsv"),t)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const t=zn(bs(!0),hr(e));if(t===0)return;const n=this.value.rawValue,[r,s,a,o]=n.getComponents("hsv");this.value.setRawValue(new mt([r,s,a,o+t],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){zn(bs(!0),hr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const Xs=ft("coltxt");function mw(i){const e=i.createElement("select"),t=[{text:"RGB",value:"rgb"},{text:"HSL",value:"hsl"},{text:"HSV",value:"hsv"},{text:"HEX",value:"hex"}];return e.appendChild(t.reduce((n,r)=>{const s=i.createElement("option");return s.textContent=r.text,s.value=r.value,n.appendChild(s),n},i.createDocumentFragment())),e}class _w{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(Xs()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Xs("m")),this.modeElem_=mw(e),this.modeElem_.classList.add(Xs("ms")),n.appendChild(this.modeSelectElement),t.viewProps.bindDisabled(this.modeElem_);const r=e.createElement("div");r.classList.add(Xs("mm")),r.appendChild(ru(e,"dropdown")),n.appendChild(r),this.element.appendChild(n);const s=e.createElement("div");s.classList.add(Xs("w")),this.element.appendChild(s),this.inputsElem_=s,this.inputViews_=t.inputViews,this.applyInputViews_(),ur(t.mode,a=>{this.modeElem_.value=a})}get modeSelectElement(){return this.modeElem_}get inputViews(){return this.inputViews_}set inputViews(e){this.inputViews_=e,this.applyInputViews_()}applyInputViews_(){Np(this.inputsElem_);const e=this.element.ownerDocument;this.inputViews_.forEach(t=>{const n=e.createElement("div");n.classList.add(Xs("c")),n.appendChild(t.element),this.inputsElem_.appendChild(n)})}}function gw(i){return qn(i==="float"?2:0)}function vw(i,e,t){const n=pa(i,e)[t];return new Po({min:0,max:n})}function xw(i,e,t){return new Uo(i,{arrayPosition:t===0?"fst":t===2?"lst":"mid",parser:e.parser,props:tt.fromObject({formatter:gw(e.colorType),keyScale:bs(!1),pointerScale:e.colorType==="float"?.01:1}),value:Nt(0,{constraint:vw(e.colorMode,e.colorType,t)}),viewProps:e.viewProps})}function bw(i,e){const t={colorMode:e.colorMode,colorType:e.colorType,parser:dr,viewProps:e.viewProps};return[0,1,2].map(n=>{const r=xw(i,t,n);return Ca({primary:e.value,secondary:r.value,forward(s){return Un(s,e.colorType).getComponents(e.colorMode)[n]},backward(s,a){const o=e.colorMode,u=Un(s,e.colorType).getComponents(o);u[n]=a;const c=pd(au(Yi(u),u[3]),o,e.colorType);return Un(c,"int")}}),r})}function Sw(i,e){const t=new fo(i,{parser:Bo("int"),props:tt.fromObject({formatter:md}),value:Nt(mt.black()),viewProps:e.viewProps});return Ca({primary:e.value,secondary:t.value,forward:n=>new mt(Yi(n.getComponents()),n.mode),backward:(n,r)=>new mt(au(Yi(r.getComponents(n.mode)),n.getComponents()[3]),n.mode)}),[t]}function Ew(i){return i!=="hex"}class yw{constructor(e,t){this.onModeSelectChange_=this.onModeSelectChange_.bind(this),this.colorType_=t.colorType,this.value=t.value,this.viewProps=t.viewProps,this.colorMode=Nt(this.value.rawValue.mode),this.ccs_=this.createComponentControllers_(e),this.view=new _w(e,{mode:this.colorMode,inputViews:[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view],viewProps:this.viewProps}),this.view.modeSelectElement.addEventListener("change",this.onModeSelectChange_)}createComponentControllers_(e){const t=this.colorMode.rawValue;return Ew(t)?bw(e,{colorMode:t,colorType:this.colorType_,value:this.value,viewProps:this.viewProps}):Sw(e,{value:this.value,viewProps:this.viewProps})}onModeSelectChange_(e){const t=e.currentTarget;this.colorMode.rawValue=t.value,this.ccs_=this.createComponentControllers_(this.view.element.ownerDocument),this.view.inputViews=this.ccs_.map(n=>n.view)}}const ju=ft("hpl");class ww{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),this.value=t.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add(ju()),t.viewProps.bindClassModifiers(this.element),t.viewProps.bindTabIndex(this.element);const n=e.createElement("div");n.classList.add(ju("c")),this.element.appendChild(n);const r=e.createElement("div");r.classList.add(ju("m")),this.element.appendChild(r),this.markerElem_=r,this.update_()}update_(){const e=this.value.rawValue,[t]=e.getComponents("hsv");this.markerElem_.style.backgroundColor=hm(new mt([t,100,100],"hsv"));const n=vt(t,0,360,0,100);this.markerElem_.style.left=`${n}%`}onValueChange_(){this.update_()}}class Mw{constructor(e,t){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.view=new ww(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Cs(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,t){if(!e.point)return;const n=vt(on(e.point.x,0,e.bounds.width),0,e.bounds.width,0,360),r=this.value.rawValue,[,s,a,o]=r.getComponents("hsv");this.value.setRawValue(new mt([n,s,a,o],"hsv"),t)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const t=zn(bs(!1),hr(e));if(t===0)return;const n=this.value.rawValue,[r,s,a,o]=n.getComponents("hsv");this.value.setRawValue(new mt([r+t,s,a,o],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){zn(bs(!1),hr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const $u=ft("svp"),rf=64;class Cw{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),this.value=t.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add($u()),t.viewProps.bindClassModifiers(this.element),t.viewProps.bindTabIndex(this.element);const n=e.createElement("canvas");n.height=rf,n.width=rf,n.classList.add($u("c")),this.element.appendChild(n),this.canvasElement=n;const r=e.createElement("div");r.classList.add($u("m")),this.element.appendChild(r),this.markerElem_=r,this.update_()}update_(){const e=ME(this.canvasElement);if(!e)return;const n=this.value.rawValue.getComponents("hsv"),r=this.canvasElement.width,s=this.canvasElement.height,a=e.getImageData(0,0,r,s),o=a.data;for(let c=0;c<s;c++)for(let h=0;h<r;h++){const d=vt(h,0,r,0,100),f=vt(c,0,s,100,0),_=Jp(n[0],d,f),g=(c*r+h)*4;o[g]=_[0],o[g+1]=_[1],o[g+2]=_[2],o[g+3]=255}e.putImageData(a,0,0);const l=vt(n[1],0,100,0,100);this.markerElem_.style.left=`${l}%`;const u=vt(n[2],0,100,100,0);this.markerElem_.style.top=`${u}%`}onValueChange_(){this.update_()}}class Tw{constructor(e,t){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.view=new Cw(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Cs(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,t){if(!e.point)return;const n=vt(e.point.x,0,e.bounds.width,0,100),r=vt(e.point.y,0,e.bounds.height,100,0),[s,,,a]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new mt([s,n,r,a],"hsv"),t)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){jp(e.key)&&e.preventDefault();const[t,n,r,s]=this.value.rawValue.getComponents("hsv"),a=bs(!1),o=zn(a,hr(e)),l=zn(a,po(e));o===0&&l===0||this.value.setRawValue(new mt([t,n+o,r+l,s],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){const t=bs(!1),n=zn(t,hr(e)),r=zn(t,po(e));n===0&&r===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class Dw{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.hPaletteC_=new Mw(e,{value:this.value,viewProps:this.viewProps}),this.svPaletteC_=new Tw(e,{value:this.value,viewProps:this.viewProps}),this.alphaIcs_=t.supportsAlpha?{palette:new pw(e,{value:this.value,viewProps:this.viewProps}),text:new Uo(e,{parser:dr,props:tt.fromObject({pointerScale:.01,keyScale:.1,formatter:qn(2)}),value:Nt(0,{constraint:new Po({min:0,max:1})}),viewProps:this.viewProps})}:null,this.alphaIcs_&&Ca({primary:this.value,secondary:this.alphaIcs_.text.value,forward:n=>n.getComponents()[3],backward:(n,r)=>{const s=n.getComponents();return s[3]=r,new mt(s,n.mode)}}),this.textsC_=new yw(e,{colorType:t.colorType,value:this.value,viewProps:this.viewProps}),this.view=new zy(e,{alphaViews:this.alphaIcs_?{palette:this.alphaIcs_.palette.view,text:this.alphaIcs_.text.view}:null,hPaletteView:this.hPaletteC_.view,supportsAlpha:t.supportsAlpha,svPaletteView:this.svPaletteC_.view,textsView:this.textsC_.view,viewProps:this.viewProps})}get textsController(){return this.textsC_}}const Ku=ft("colsw");class Aw{constructor(e,t){this.onValueChange_=this.onValueChange_.bind(this),t.value.emitter.on("change",this.onValueChange_),this.value=t.value,this.element=e.createElement("div"),this.element.classList.add(Ku()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Ku("sw")),this.element.appendChild(n),this.swatchElem_=n;const r=e.createElement("button");r.classList.add(Ku("b")),t.viewProps.bindDisabled(r),this.element.appendChild(r),this.buttonElement=r,this.update_()}update_(){const e=this.value.rawValue;this.swatchElem_.style.backgroundColor=_d(e)}onValueChange_(){this.update_()}}class Pw{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.view=new Aw(e,{value:this.value,viewProps:this.viewProps})}}class gd{constructor(e,t){this.onButtonBlur_=this.onButtonBlur_.bind(this),this.onButtonClick_=this.onButtonClick_.bind(this),this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.foldable_=Fo.create(t.expanded),this.swatchC_=new Pw(e,{value:this.value,viewProps:this.viewProps});const n=this.swatchC_.view.buttonElement;n.addEventListener("blur",this.onButtonBlur_),n.addEventListener("click",this.onButtonClick_),this.textC_=new fo(e,{parser:t.parser,props:tt.fromObject({formatter:t.formatter}),value:this.value,viewProps:this.viewProps}),this.view=new Ly(e,{foldable:this.foldable_,pickerLayout:t.pickerLayout}),this.view.swatchElement.appendChild(this.swatchC_.view.element),this.view.textElement.appendChild(this.textC_.view.element),this.popC_=t.pickerLayout==="popup"?new Xp(e,{viewProps:this.viewProps}):null;const r=new Dw(e,{colorType:t.colorType,supportsAlpha:t.supportsAlpha,value:this.value,viewProps:this.viewProps});r.view.allFocusableElements.forEach(s=>{s.addEventListener("blur",this.onPopupChildBlur_),s.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=r,this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(r.view.element),Ca({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:s=>s,backward:(s,a)=>a})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),ld(this.foldable_,this.view.pickerElement))}get textController(){return this.textC_}onButtonBlur_(e){if(!this.popC_)return;const t=this.view.element,n=e.relatedTarget;(!n||!t.contains(n))&&(this.popC_.shows.rawValue=!1)}onButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(e){if(!this.popC_)return;const t=this.popC_.view.element,n=Up(e);n&&t.contains(n)||n&&n===this.swatchC_.view.buttonElement&&!nd(t.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(e){this.popC_?e.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&e.key==="Escape"&&this.swatchC_.view.buttonElement.focus()}}function Rw(i){return Yi(i.getComponents("rgb")).reduce((e,t)=>e<<8|Math.floor(t)&255,0)}function Fw(i){return i.getComponents("rgb").reduce((e,t,n)=>{const r=Math.floor(n===3?t*255:t)&255;return e<<8|r},0)>>>0}function Lw(i){return new mt([i>>16&255,i>>8&255,i&255],"rgb")}function Iw(i){return new mt([i>>24&255,i>>16&255,i>>8&255,vt(i&255,0,255,0,1)],"rgb")}function Nw(i){return typeof i!="number"?mt.black():Lw(i)}function Uw(i){return typeof i!="number"?mt.black():Iw(i)}function Ml(i,e){return typeof i!="object"||Rt(i)?!1:e in i&&typeof i[e]=="number"}function _m(i){return Ml(i,"r")&&Ml(i,"g")&&Ml(i,"b")}function gm(i){return _m(i)&&Ml(i,"a")}function vm(i){return _m(i)}function vd(i,e){if(i.mode!==e.mode||i.type!==e.type)return!1;const t=i.getComponents(),n=e.getComponents();for(let r=0;r<t.length;r++)if(t[r]!==n[r])return!1;return!0}function sf(i){return"a"in i?[i.r,i.g,i.b,i.a]:[i.r,i.g,i.b]}function Ow(i){const e=mm(i);return e?(t,n)=>{Oo(t,e(n))}:null}function Bw(i){const e=i?Fw:Rw;return(t,n)=>{Oo(t,e(n))}}function kw(i,e,t){const r=Un(e,t).toRgbaObject();i.writeProperty("r",r.r),i.writeProperty("g",r.g),i.writeProperty("b",r.b),i.writeProperty("a",r.a)}function Vw(i,e,t){const r=Un(e,t).toRgbaObject();i.writeProperty("r",r.r),i.writeProperty("g",r.g),i.writeProperty("b",r.b)}function zw(i,e){return(t,n)=>{i?kw(t,n,e):Vw(t,n,e)}}function Gw(i){var e;return!!(!((e=i?.color)===null||e===void 0)&&e.alpha)}function Hw(i){return i?e=>_d(e,"0x"):e=>md(e,"0x")}function Ww(i){return"color"in i||i.view==="color"}const Xw=On({id:"input-color-number",type:"input",accept:(i,e)=>{if(typeof i!="number"||!Ww(e))return null;const t=hd(e);return t?{initialValue:i,params:Object.assign(Object.assign({},t),{supportsAlpha:Gw(e)})}:null},binding:{reader:i=>i.params.supportsAlpha?Uw:Nw,equals:vd,writer:i=>Bw(i.params.supportsAlpha)},controller:i=>{var e,t;return new gd(i.document,{colorType:"int",expanded:(e=i.params.expanded)!==null&&e!==void 0?e:!1,formatter:Hw(i.params.supportsAlpha),parser:Bo("int"),pickerLayout:(t=i.params.picker)!==null&&t!==void 0?t:"popup",supportsAlpha:i.params.supportsAlpha,value:i.value,viewProps:i.viewProps})}});function qw(i,e){if(!vm(i))return Un(mt.black(),e);if(e==="int"){const t=sf(i);return new mt(t,"rgb")}if(e==="float"){const t=sf(i);return new fd(t,"rgb")}return Un(mt.black(),"int")}function Yw(i){return gm(i)}function jw(i){return e=>{const t=qw(e,i);return Un(t,"int")}}function $w(i,e){return t=>i?pm(t,e):fm(t,e)}const Kw=On({id:"input-color-object",type:"input",accept:(i,e)=>{var t;if(!vm(i))return null;const n=hd(e);return n?{initialValue:i,params:Object.assign(Object.assign({},n),{colorType:(t=tm(e))!==null&&t!==void 0?t:"int"})}:null},binding:{reader:i=>jw(i.params.colorType),equals:vd,writer:i=>zw(Yw(i.initialValue),i.params.colorType)},controller:i=>{var e,t;const n=gm(i.initialValue);return new gd(i.document,{colorType:i.params.colorType,expanded:(e=i.params.expanded)!==null&&e!==void 0?e:!1,formatter:$w(n,i.params.colorType),parser:Bo("int"),pickerLayout:(t=i.params.picker)!==null&&t!==void 0?t:"popup",supportsAlpha:n,value:i.value,viewProps:i.viewProps})}}),Zw=On({id:"input-color-string",type:"input",accept:(i,e)=>{if(typeof i!="string"||e.view==="text")return null;const t=aw(i,tm(e));if(!t)return null;const n=mm(t);if(!n)return null;const r=hd(e);return r?{initialValue:i,params:Object.assign(Object.assign({},r),{format:t,stringifier:n})}:null},binding:{reader:()=>ow,equals:vd,writer:i=>{const e=Ow(i.params.format);if(!e)throw Gt.notBindable();return e}},controller:i=>{var e,t;return new gd(i.document,{colorType:i.params.format.type,expanded:(e=i.params.expanded)!==null&&e!==void 0?e:!1,formatter:i.params.stringifier,parser:Bo("int"),pickerLayout:(t=i.params.picker)!==null&&t!==void 0?t:"popup",supportsAlpha:i.params.format.alpha,value:i.value,viewProps:i.viewProps})}});class xd{constructor(e){this.components=e.components,this.asm_=e.assembly}constrain(e){const t=this.asm_.toComponents(e).map((n,r)=>{var s,a;return(a=(s=this.components[r])===null||s===void 0?void 0:s.constrain(n))!==null&&a!==void 0?a:n});return this.asm_.fromComponents(t)}}const af=ft("pndtxt");class Jw{constructor(e,t){this.textViews=t.textViews,this.element=e.createElement("div"),this.element.classList.add(af()),this.textViews.forEach(n=>{const r=e.createElement("div");r.classList.add(af("a")),r.appendChild(n.element),this.element.appendChild(r)})}}function Qw(i,e,t){return new Uo(i,{arrayPosition:t===0?"fst":t===e.axes.length-1?"lst":"mid",parser:e.parser,props:e.axes[t].textProps,value:Nt(0,{constraint:e.axes[t].constraint}),viewProps:e.viewProps})}class bd{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.acs_=t.axes.map((n,r)=>Qw(e,t,r)),this.acs_.forEach((n,r)=>{Ca({primary:this.value,secondary:n.value,forward:s=>t.assembly.toComponents(s)[r],backward:(s,a)=>{const o=t.assembly.toComponents(s);return o[r]=a,t.assembly.fromComponents(o)}})}),this.view=new Jw(e,{textViews:this.acs_.map(n=>n.view)})}get textControllers(){return this.acs_}}class eM extends ho{get max(){return this.controller.valueController.sliderController.props.get("max")}set max(e){this.controller.valueController.sliderController.props.set("max",e)}get min(){return this.controller.valueController.sliderController.props.get("min")}set min(e){this.controller.valueController.sliderController.props.set("min",e)}}function tM(i,e){const t=[],n=Ap(i,e);n&&t.push(n);const r=Pp(i);r&&t.push(r);const s=dd(i.options);return s&&t.push(s),new Lo(t)}const nM=On({id:"input-number",type:"input",accept:(i,e)=>{if(typeof i!="number")return null;const t=Vt(e,n=>Object.assign(Object.assign({},Fp(n)),{options:n.optional.custom(No),readonly:n.optional.constant(!1)}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>Mp,constraint:i=>tM(i.params,i.initialValue),writer:i=>Oo},controller:i=>{const e=i.value,t=i.constraint,n=t&&Vl(t,Io);if(n)return new Gr(i.document,{props:new tt({options:n.values.value("options")}),value:e,viewProps:i.viewProps});const r=Rp(i.params,e.rawValue),s=t&&Vl(t,Po);return s?new Gl(i.document,Object.assign(Object.assign({},$p(Object.assign(Object.assign({},r),{keyScale:Nt(r.keyScale),max:s.values.value("max"),min:s.values.value("min")}))),{parser:dr,value:e,viewProps:i.viewProps})):new Uo(i.document,{parser:dr,props:tt.fromObject(r),value:e,viewProps:i.viewProps})},api(i){return typeof i.controller.value.rawValue!="number"?null:i.controller.valueController instanceof Gl?new eM(i.controller):i.controller.valueController instanceof Gr?new ud(i.controller):null}});class Br{constructor(e=0,t=0){this.x=e,this.y=t}getComponents(){return[this.x,this.y]}static isObject(e){if(Rt(e))return!1;const t=e.x,n=e.y;return!(typeof t!="number"||typeof n!="number")}static equals(e,t){return e.x===t.x&&e.y===t.y}toObject(){return{x:this.x,y:this.y}}}const xm={toComponents:i=>i.getComponents(),fromComponents:i=>new Br(...i)},qs=ft("p2d");class iM{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(qs()),t.viewProps.bindClassModifiers(this.element),ur(t.expanded,ya(this.element,qs(void 0,"expanded")));const n=e.createElement("div");n.classList.add(qs("h")),this.element.appendChild(n);const r=e.createElement("button");r.classList.add(qs("b")),r.appendChild(ru(e,"p2dpad")),t.viewProps.bindDisabled(r),n.appendChild(r),this.buttonElement=r;const s=e.createElement("div");if(s.classList.add(qs("t")),n.appendChild(s),this.textElement=s,t.pickerLayout==="inline"){const a=e.createElement("div");a.classList.add(qs("p")),this.element.appendChild(a),this.pickerElement=a}else this.pickerElement=null}}const Tr=ft("p2dp");class rM{constructor(e,t){this.onFoldableChange_=this.onFoldableChange_.bind(this),this.onPropsChange_=this.onPropsChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.props_=t.props,this.props_.emitter.on("change",this.onPropsChange_),this.element=e.createElement("div"),this.element.classList.add(Tr()),t.layout==="popup"&&this.element.classList.add(Tr(void 0,"p")),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("div");n.classList.add(Tr("p")),t.viewProps.bindTabIndex(n),this.element.appendChild(n),this.padElement=n;const r=e.createElementNS(ki,"svg");r.classList.add(Tr("g")),this.padElement.appendChild(r),this.svgElem_=r;const s=e.createElementNS(ki,"line");s.classList.add(Tr("ax")),s.setAttributeNS(null,"x1","0"),s.setAttributeNS(null,"y1","50%"),s.setAttributeNS(null,"x2","100%"),s.setAttributeNS(null,"y2","50%"),this.svgElem_.appendChild(s);const a=e.createElementNS(ki,"line");a.classList.add(Tr("ax")),a.setAttributeNS(null,"x1","50%"),a.setAttributeNS(null,"y1","0"),a.setAttributeNS(null,"x2","50%"),a.setAttributeNS(null,"y2","100%"),this.svgElem_.appendChild(a);const o=e.createElementNS(ki,"line");o.classList.add(Tr("l")),o.setAttributeNS(null,"x1","50%"),o.setAttributeNS(null,"y1","50%"),this.svgElem_.appendChild(o),this.lineElem_=o;const l=e.createElement("div");l.classList.add(Tr("m")),this.padElement.appendChild(l),this.markerElem_=l,t.value.emitter.on("change",this.onValueChange_),this.value=t.value,this.update_()}get allFocusableElements(){return[this.padElement]}update_(){const[e,t]=this.value.rawValue.getComponents(),n=this.props_.get("max"),r=vt(e,-n,+n,0,100),s=vt(t,-n,+n,0,100),a=this.props_.get("invertsY")?100-s:s;this.lineElem_.setAttributeNS(null,"x2",`${r}%`),this.lineElem_.setAttributeNS(null,"y2",`${a}%`),this.markerElem_.style.left=`${r}%`,this.markerElem_.style.top=`${a}%`}onValueChange_(){this.update_()}onPropsChange_(){this.update_()}onFoldableChange_(){this.update_()}}function of(i,e,t){return[zn(e[0],hr(i)),zn(e[1],po(i))*(t?1:-1)]}class sM{constructor(e,t){this.onPadKeyDown_=this.onPadKeyDown_.bind(this),this.onPadKeyUp_=this.onPadKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.props=t.props,this.value=t.value,this.viewProps=t.viewProps,this.view=new rM(e,{layout:t.layout,props:this.props,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Cs(this.view.padElement),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.padElement.addEventListener("keydown",this.onPadKeyDown_),this.view.padElement.addEventListener("keyup",this.onPadKeyUp_)}handlePointerEvent_(e,t){if(!e.point)return;const n=this.props.get("max"),r=vt(e.point.x,0,e.bounds.width,-n,+n),s=vt(this.props.get("invertsY")?e.bounds.height-e.point.y:e.point.y,0,e.bounds.height,-n,+n);this.value.setRawValue(new Br(r,s),t)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onPadKeyDown_(e){jp(e.key)&&e.preventDefault();const[t,n]=of(e,[this.props.get("xKeyScale"),this.props.get("yKeyScale")],this.props.get("invertsY"));t===0&&n===0||this.value.setRawValue(new Br(this.value.rawValue.x+t,this.value.rawValue.y+n),{forceEmit:!1,last:!1})}onPadKeyUp_(e){const[t,n]=of(e,[this.props.get("xKeyScale"),this.props.get("yKeyScale")],this.props.get("invertsY"));t===0&&n===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class aM{constructor(e,t){var n,r;this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.onPadButtonBlur_=this.onPadButtonBlur_.bind(this),this.onPadButtonClick_=this.onPadButtonClick_.bind(this),this.value=t.value,this.viewProps=t.viewProps,this.foldable_=Fo.create(t.expanded),this.popC_=t.pickerLayout==="popup"?new Xp(e,{viewProps:this.viewProps}):null;const s=new sM(e,{layout:t.pickerLayout,props:new tt({invertsY:Nt(t.invertsY),max:Nt(t.max),xKeyScale:t.axes[0].textProps.value("keyScale"),yKeyScale:t.axes[1].textProps.value("keyScale")}),value:this.value,viewProps:this.viewProps});s.view.allFocusableElements.forEach(a=>{a.addEventListener("blur",this.onPopupChildBlur_),a.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=s,this.textC_=new bd(e,{assembly:xm,axes:t.axes,parser:t.parser,value:this.value,viewProps:this.viewProps}),this.view=new iM(e,{expanded:this.foldable_.value("expanded"),pickerLayout:t.pickerLayout,viewProps:this.viewProps}),this.view.textElement.appendChild(this.textC_.view.element),(n=this.view.buttonElement)===null||n===void 0||n.addEventListener("blur",this.onPadButtonBlur_),(r=this.view.buttonElement)===null||r===void 0||r.addEventListener("click",this.onPadButtonClick_),this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(this.pickerC_.view.element),Ca({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:a=>a,backward:(a,o)=>o})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),ld(this.foldable_,this.view.pickerElement))}get textController(){return this.textC_}onPadButtonBlur_(e){if(!this.popC_)return;const t=this.view.element,n=e.relatedTarget;(!n||!t.contains(n))&&(this.popC_.shows.rawValue=!1)}onPadButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(e){if(!this.popC_)return;const t=this.popC_.view.element,n=Up(e);n&&t.contains(n)||n&&n===this.view.buttonElement&&!nd(t.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(e){this.popC_?e.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&e.key==="Escape"&&this.view.buttonElement.focus()}}function oM(i){return Br.isObject(i)?new Br(i.x,i.y):new Br}function lM(i,e){i.writeProperty("x",e.x),i.writeProperty("y",e.y)}function uM(i,e){return new xd({assembly:xm,components:[sr(Object.assign(Object.assign({},i),i.x),e.x),sr(Object.assign(Object.assign({},i),i.y),e.y)]})}function lf(i,e){var t,n;if(!Rt(i.min)||!Rt(i.max))return Math.max(Math.abs((t=i.min)!==null&&t!==void 0?t:0),Math.abs((n=i.max)!==null&&n!==void 0?n:0));const r=Tp(i);return Math.max(Math.abs(r)*10,Math.abs(e)*10)}function cM(i,e){var t,n;const r=lf(vs(i,(t=i.x)!==null&&t!==void 0?t:{}),e.x),s=lf(vs(i,(n=i.y)!==null&&n!==void 0?n:{}),e.y);return Math.max(r,s)}function dM(i){if(!("y"in i))return!1;const e=i.y;return e&&"inverted"in e?!!e.inverted:!1}const hM=On({id:"input-point2d",type:"input",accept:(i,e)=>{if(!Br.isObject(i))return null;const t=Vt(e,n=>Object.assign(Object.assign({},mo(n)),{expanded:n.optional.boolean,picker:n.optional.custom(Zp),readonly:n.optional.constant(!1),x:n.optional.custom(Fr),y:n.optional.object(Object.assign(Object.assign({},mo(n)),{inverted:n.optional.boolean}))}));return t?{initialValue:i,params:t}:null},binding:{reader:()=>oM,constraint:i=>uM(i.params,i.initialValue),equals:Br.equals,writer:()=>lM},controller:i=>{var e,t;const n=i.document,r=i.value,s=i.constraint,a=[i.params.x,i.params.y];return new aM(n,{axes:r.rawValue.getComponents().map((o,l)=>{var u;return td({constraint:s.components[l],initialValue:o,params:vs(i.params,(u=a[l])!==null&&u!==void 0?u:{})})}),expanded:(e=i.params.expanded)!==null&&e!==void 0?e:!1,invertsY:dM(i.params),max:cM(i.params,r.rawValue),parser:dr,pickerLayout:(t=i.params.picker)!==null&&t!==void 0?t:"popup",value:r,viewProps:i.viewProps})}});class ia{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}getComponents(){return[this.x,this.y,this.z]}static isObject(e){if(Rt(e))return!1;const t=e.x,n=e.y,r=e.z;return!(typeof t!="number"||typeof n!="number"||typeof r!="number")}static equals(e,t){return e.x===t.x&&e.y===t.y&&e.z===t.z}toObject(){return{x:this.x,y:this.y,z:this.z}}}const bm={toComponents:i=>i.getComponents(),fromComponents:i=>new ia(...i)};function fM(i){return ia.isObject(i)?new ia(i.x,i.y,i.z):new ia}function pM(i,e){i.writeProperty("x",e.x),i.writeProperty("y",e.y),i.writeProperty("z",e.z)}function mM(i,e){return new xd({assembly:bm,components:[sr(Object.assign(Object.assign({},i),i.x),e.x),sr(Object.assign(Object.assign({},i),i.y),e.y),sr(Object.assign(Object.assign({},i),i.z),e.z)]})}const _M=On({id:"input-point3d",type:"input",accept:(i,e)=>{if(!ia.isObject(i))return null;const t=Vt(e,n=>Object.assign(Object.assign({},mo(n)),{readonly:n.optional.constant(!1),x:n.optional.custom(Fr),y:n.optional.custom(Fr),z:n.optional.custom(Fr)}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>fM,constraint:i=>mM(i.params,i.initialValue),equals:ia.equals,writer:i=>pM},controller:i=>{const e=i.value,t=i.constraint,n=[i.params.x,i.params.y,i.params.z];return new bd(i.document,{assembly:bm,axes:e.rawValue.getComponents().map((r,s)=>{var a;return td({constraint:t.components[s],initialValue:r,params:vs(i.params,(a=n[s])!==null&&a!==void 0?a:{})})}),parser:dr,value:e,viewProps:i.viewProps})}});class ra{constructor(e=0,t=0,n=0,r=0){this.x=e,this.y=t,this.z=n,this.w=r}getComponents(){return[this.x,this.y,this.z,this.w]}static isObject(e){if(Rt(e))return!1;const t=e.x,n=e.y,r=e.z,s=e.w;return!(typeof t!="number"||typeof n!="number"||typeof r!="number"||typeof s!="number")}static equals(e,t){return e.x===t.x&&e.y===t.y&&e.z===t.z&&e.w===t.w}toObject(){return{x:this.x,y:this.y,z:this.z,w:this.w}}}const Sm={toComponents:i=>i.getComponents(),fromComponents:i=>new ra(...i)};function gM(i){return ra.isObject(i)?new ra(i.x,i.y,i.z,i.w):new ra}function vM(i,e){i.writeProperty("x",e.x),i.writeProperty("y",e.y),i.writeProperty("z",e.z),i.writeProperty("w",e.w)}function xM(i,e){return new xd({assembly:Sm,components:[sr(Object.assign(Object.assign({},i),i.x),e.x),sr(Object.assign(Object.assign({},i),i.y),e.y),sr(Object.assign(Object.assign({},i),i.z),e.z),sr(Object.assign(Object.assign({},i),i.w),e.w)]})}const bM=On({id:"input-point4d",type:"input",accept:(i,e)=>{if(!ra.isObject(i))return null;const t=Vt(e,n=>Object.assign(Object.assign({},mo(n)),{readonly:n.optional.constant(!1),w:n.optional.custom(Fr),x:n.optional.custom(Fr),y:n.optional.custom(Fr),z:n.optional.custom(Fr)}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>gM,constraint:i=>xM(i.params,i.initialValue),equals:ra.equals,writer:i=>vM},controller:i=>{const e=i.value,t=i.constraint,n=[i.params.x,i.params.y,i.params.z,i.params.w];return new bd(i.document,{assembly:Sm,axes:e.rawValue.getComponents().map((r,s)=>{var a;return td({constraint:t.components[s],initialValue:r,params:vs(i.params,(a=n[s])!==null&&a!==void 0?a:{})})}),parser:dr,value:e,viewProps:i.viewProps})}});function SM(i){const e=[],t=dd(i.options);return t&&e.push(t),new Lo(e)}const EM=On({id:"input-string",type:"input",accept:(i,e)=>{if(typeof i!="string")return null;const t=Vt(e,n=>({readonly:n.optional.constant(!1),options:n.optional.custom(No)}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>Yp,constraint:i=>SM(i.params),writer:i=>Oo},controller:i=>{const e=i.document,t=i.value,n=i.constraint,r=n&&Vl(n,Io);return r?new Gr(e,{props:new tt({options:r.values.value("options")}),value:t,viewProps:i.viewProps}):new fo(e,{parser:s=>s,props:tt.fromObject({formatter:bc}),value:t,viewProps:i.viewProps})},api(i){return typeof i.controller.value.rawValue!="string"?null:i.controller.valueController instanceof Gr?new ud(i.controller):null}}),ko={monitor:{defaultInterval:200,defaultRows:3}},uf=ft("mll");class yM{constructor(e,t){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=t.formatter,this.element=e.createElement("div"),this.element.classList.add(uf()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("textarea");n.classList.add(uf("i")),n.style.height=`calc(var(${Kp("containerUnitSize")}) * ${t.rows})`,n.readOnly=!0,t.viewProps.bindDisabled(n),this.element.appendChild(n),this.textareaElem_=n,t.value.emitter.on("change",this.onValueUpdate_),this.value=t.value,this.update_()}update_(){const e=this.textareaElem_,t=e.scrollTop===e.scrollHeight-e.clientHeight,n=[];this.value.rawValue.forEach(r=>{r!==void 0&&n.push(this.formatter_(r))}),e.textContent=n.join(`
`),t&&(e.scrollTop=e.scrollHeight)}onValueUpdate_(){this.update_()}}class Sd{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.view=new yM(e,{formatter:t.formatter,rows:t.rows,value:this.value,viewProps:this.viewProps})}}const cf=ft("sgl");class wM{constructor(e,t){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=t.formatter,this.element=e.createElement("div"),this.element.classList.add(cf()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("input");n.classList.add(cf("i")),n.readOnly=!0,n.type="text",t.viewProps.bindDisabled(n),this.element.appendChild(n),this.inputElement=n,t.value.emitter.on("change",this.onValueUpdate_),this.value=t.value,this.update_()}update_(){const e=this.value.rawValue,t=e[e.length-1];this.inputElement.value=t!==void 0?this.formatter_(t):""}onValueUpdate_(){this.update_()}}class Ed{constructor(e,t){this.value=t.value,this.viewProps=t.viewProps,this.view=new wM(e,{formatter:t.formatter,value:this.value,viewProps:this.viewProps})}}const MM=On({id:"monitor-bool",type:"monitor",accept:(i,e)=>{if(typeof i!="boolean")return null;const t=Vt(e,n=>({readonly:n.required.constant(!0),rows:n.optional.number}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>qp},controller:i=>{var e;return i.value.rawValue.length===1?new Ed(i.document,{formatter:tf,value:i.value,viewProps:i.viewProps}):new Sd(i.document,{formatter:tf,rows:(e=i.params.rows)!==null&&e!==void 0?e:ko.monitor.defaultRows,value:i.value,viewProps:i.viewProps})}});class CM extends ho{get max(){return this.controller.valueController.props.get("max")}set max(e){this.controller.valueController.props.set("max",e)}get min(){return this.controller.valueController.props.get("min")}set min(e){this.controller.valueController.props.set("min",e)}}const Dr=ft("grl");class TM{constructor(e,t){this.onCursorChange_=this.onCursorChange_.bind(this),this.onValueUpdate_=this.onValueUpdate_.bind(this),this.element=e.createElement("div"),this.element.classList.add(Dr()),t.viewProps.bindClassModifiers(this.element),this.formatter_=t.formatter,this.props_=t.props,this.cursor_=t.cursor,this.cursor_.emitter.on("change",this.onCursorChange_);const n=e.createElementNS(ki,"svg");n.classList.add(Dr("g")),n.style.height=`calc(var(${Kp("containerUnitSize")}) * ${t.rows})`,this.element.appendChild(n),this.svgElem_=n;const r=e.createElementNS(ki,"polyline");this.svgElem_.appendChild(r),this.lineElem_=r;const s=e.createElement("div");s.classList.add(Dr("t"),ft("tt")()),this.element.appendChild(s),this.tooltipElem_=s,t.value.emitter.on("change",this.onValueUpdate_),this.value=t.value,this.update_()}get graphElement(){return this.svgElem_}update_(){const{clientWidth:e,clientHeight:t}=this.element,n=this.value.rawValue.length-1,r=this.props_.get("min"),s=this.props_.get("max"),a=[];this.value.rawValue.forEach((h,d)=>{if(h===void 0)return;const f=vt(d,0,n,0,e),_=vt(h,r,s,t,0);a.push([f,_].join(","))}),this.lineElem_.setAttributeNS(null,"points",a.join(" "));const o=this.tooltipElem_,l=this.value.rawValue[this.cursor_.rawValue];if(l===void 0){o.classList.remove(Dr("t","a"));return}const u=vt(this.cursor_.rawValue,0,n,0,e),c=vt(l,r,s,t,0);o.style.left=`${u}px`,o.style.top=`${c}px`,o.textContent=`${this.formatter_(l)}`,o.classList.contains(Dr("t","a"))||(o.classList.add(Dr("t","a"),Dr("t","in")),kl(o),o.classList.remove(Dr("t","in")))}onValueUpdate_(){this.update_()}onCursorChange_(){this.update_()}}class Em{constructor(e,t){if(this.onGraphMouseMove_=this.onGraphMouseMove_.bind(this),this.onGraphMouseLeave_=this.onGraphMouseLeave_.bind(this),this.onGraphPointerDown_=this.onGraphPointerDown_.bind(this),this.onGraphPointerMove_=this.onGraphPointerMove_.bind(this),this.onGraphPointerUp_=this.onGraphPointerUp_.bind(this),this.props=t.props,this.value=t.value,this.viewProps=t.viewProps,this.cursor_=Nt(-1),this.view=new TM(e,{cursor:this.cursor_,formatter:t.formatter,rows:t.rows,props:this.props,value:this.value,viewProps:this.viewProps}),!nd(e))this.view.element.addEventListener("mousemove",this.onGraphMouseMove_),this.view.element.addEventListener("mouseleave",this.onGraphMouseLeave_);else{const n=new Cs(this.view.element);n.emitter.on("down",this.onGraphPointerDown_),n.emitter.on("move",this.onGraphPointerMove_),n.emitter.on("up",this.onGraphPointerUp_)}}importProps(e){return ci(e,null,t=>({max:t.required.number,min:t.required.number}),t=>(this.props.set("max",t.max),this.props.set("min",t.min),!0))}exportProps(){return di(null,{max:this.props.get("max"),min:this.props.get("min")})}onGraphMouseLeave_(){this.cursor_.rawValue=-1}onGraphMouseMove_(e){const{clientWidth:t}=this.view.element;this.cursor_.rawValue=Math.floor(vt(e.offsetX,0,t,0,this.value.rawValue.length))}onGraphPointerDown_(e){this.onGraphPointerMove_(e)}onGraphPointerMove_(e){if(!e.data.point){this.cursor_.rawValue=-1;return}this.cursor_.rawValue=Math.floor(vt(e.data.point.x,0,e.data.bounds.width,0,this.value.rawValue.length))}onGraphPointerUp_(){this.cursor_.rawValue=-1}}function Sc(i){return Rt(i.format)?qn(2):i.format}function DM(i){var e;return i.value.rawValue.length===1?new Ed(i.document,{formatter:Sc(i.params),value:i.value,viewProps:i.viewProps}):new Sd(i.document,{formatter:Sc(i.params),rows:(e=i.params.rows)!==null&&e!==void 0?e:ko.monitor.defaultRows,value:i.value,viewProps:i.viewProps})}function AM(i){var e,t,n;return new Em(i.document,{formatter:Sc(i.params),rows:(e=i.params.rows)!==null&&e!==void 0?e:ko.monitor.defaultRows,props:tt.fromObject({max:(t=i.params.max)!==null&&t!==void 0?t:100,min:(n=i.params.min)!==null&&n!==void 0?n:0}),value:i.value,viewProps:i.viewProps})}function df(i){return i.view==="graph"}const PM=On({id:"monitor-number",type:"monitor",accept:(i,e)=>{if(typeof i!="number")return null;const t=Vt(e,n=>({format:n.optional.function,max:n.optional.number,min:n.optional.number,readonly:n.required.constant(!0),rows:n.optional.number,view:n.optional.string}));return t?{initialValue:i,params:t}:null},binding:{defaultBufferSize:i=>df(i)?64:1,reader:i=>Mp},controller:i=>df(i.params)?AM(i):DM(i),api:i=>i.controller.valueController instanceof Em?new CM(i.controller):null}),RM=On({id:"monitor-string",type:"monitor",accept:(i,e)=>{if(typeof i!="string")return null;const t=Vt(e,n=>({multiline:n.optional.boolean,readonly:n.required.constant(!0),rows:n.optional.number}));return t?{initialValue:i,params:t}:null},binding:{reader:i=>Yp},controller:i=>{var e;const t=i.value;return t.rawValue.length>1||i.params.multiline?new Sd(i.document,{formatter:bc,rows:(e=i.params.rows)!==null&&e!==void 0?e:ko.monitor.defaultRows,value:t,viewProps:i.viewProps}):new Ed(i.document,{formatter:bc,value:t,viewProps:i.viewProps})}});class FM{constructor(){this.map_=new Map}get(e){var t;return(t=this.map_.get(e))!==null&&t!==void 0?t:null}has(e){return this.map_.has(e)}add(e,t){return this.map_.set(e,t),e.viewProps.handleDispose(()=>{this.map_.delete(e)}),t}}class LM{constructor(e){this.target=e.target,this.reader_=e.reader,this.writer_=e.writer}read(){return this.reader_(this.target.read())}write(e){this.writer_(this.target,e)}inject(e){this.write(this.reader_(e))}}function IM(i,e){var t;const n=i.accept(e.target.read(),e.params);if(Rt(n))return null;const r={target:e.target,initialValue:n.initialValue,params:n.params},s=Vt(e.params,h=>({disabled:h.optional.boolean,hidden:h.optional.boolean,label:h.optional.string,tag:h.optional.string})),a=i.binding.reader(r),o=i.binding.constraint?i.binding.constraint(r):void 0,l=new LM({reader:a,target:e.target,writer:i.binding.writer(r)}),u=new gE(Nt(a(n.initialValue),{constraint:o,equals:i.binding.equals}),l),c=i.controller({constraint:o,document:e.document,initialValue:n.initialValue,params:n.params,value:u,viewProps:_r.create({disabled:s?.disabled,hidden:s?.hidden})});return new FE(e.document,{blade:Ma(),props:tt.fromObject({label:"label"in e.params?(t=s?.label)!==null&&t!==void 0?t:null:e.target.key}),tag:s?.tag,value:u,valueController:c})}class NM{constructor(e){this.target=e.target,this.reader_=e.reader}read(){return this.reader_(this.target.read())}}function UM(i,e){return e===0?new py:new my(i,e??ko.monitor.defaultInterval)}function OM(i,e){var t,n,r;const s=i.accept(e.target.read(),e.params);if(Rt(s))return null;const a={target:e.target,initialValue:s.initialValue,params:s.params},o=Vt(e.params,d=>({bufferSize:d.optional.number,disabled:d.optional.boolean,hidden:d.optional.boolean,interval:d.optional.number,label:d.optional.string})),l=i.binding.reader(a),u=(n=(t=o?.bufferSize)!==null&&t!==void 0?t:i.binding.defaultBufferSize&&i.binding.defaultBufferSize(s.params))!==null&&n!==void 0?n:1,c=new OE({binding:new NM({reader:l,target:e.target}),bufferSize:u,ticker:UM(e.document,o?.interval)}),h=i.controller({document:e.document,params:s.params,value:c,viewProps:_r.create({disabled:o?.disabled,hidden:o?.hidden})});return h.viewProps.bindDisabled(c.ticker),h.viewProps.handleDispose(()=>{c.ticker.dispose()}),new kE(e.document,{blade:Ma(),props:tt.fromObject({label:"label"in e.params?(r=o?.label)!==null&&r!==void 0?r:null:e.target.key}),value:c,valueController:h})}class BM{constructor(e){this.pluginsMap_={blades:[],inputs:[],monitors:[]},this.apiCache_=e}getAll(){return[...this.pluginsMap_.blades,...this.pluginsMap_.inputs,...this.pluginsMap_.monitors]}register(e,t){if(!Dy(t.core))throw Gt.notCompatible(e,t.id);t.type==="blade"?this.pluginsMap_.blades.unshift(t):t.type==="input"?this.pluginsMap_.inputs.unshift(t):t.type==="monitor"&&this.pluginsMap_.monitors.unshift(t)}createInput_(e,t,n){return this.pluginsMap_.inputs.reduce((r,s)=>r??IM(s,{document:e,target:t,params:n}),null)}createMonitor_(e,t,n){return this.pluginsMap_.monitors.reduce((r,s)=>r??OM(s,{document:e,params:n,target:t}),null)}createBinding(e,t,n){const r=t.read();if(Rt(r))throw new Gt({context:{key:t.key},type:"nomatchingcontroller"});const s=this.createInput_(e,t,n);if(s)return s;const a=this.createMonitor_(e,t,n);if(a)return a;throw new Gt({context:{key:t.key},type:"nomatchingcontroller"})}createBlade(e,t){const n=this.pluginsMap_.blades.reduce((r,s)=>r??fy(s,{document:e,params:t}),null);if(!n)throw new Gt({type:"nomatchingview",context:{params:t}});return n}createInputBindingApi_(e){const t=this.pluginsMap_.inputs.reduce((n,r)=>{var s,a;return n||((a=(s=r.api)===null||s===void 0?void 0:s.call(r,{controller:e}))!==null&&a!==void 0?a:null)},null);return this.apiCache_.add(e,t??new ho(e))}createMonitorBindingApi_(e){const t=this.pluginsMap_.monitors.reduce((n,r)=>{var s,a;return n||((a=(s=r.api)===null||s===void 0?void 0:s.call(r,{controller:e}))!==null&&a!==void 0?a:null)},null);return this.apiCache_.add(e,t??new ho(e))}createBindingApi(e){if(this.apiCache_.has(e))return this.apiCache_.get(e);if(LE(e))return this.createInputBindingApi_(e);if(VE(e))return this.createMonitorBindingApi_(e);throw Gt.shouldNeverHappen()}createApi(e){if(this.apiCache_.has(e))return this.apiCache_.get(e);if(RE(e))return this.createBindingApi(e);const t=this.pluginsMap_.blades.reduce((n,r)=>n??r.api({controller:e,pool:this}),null);if(!t)throw Gt.shouldNeverHappen();return this.apiCache_.add(e,t)}}const kM=new FM;function VM(){const i=new BM(kM);return[hM,_M,bM,EM,nM,Zw,Kw,Xw,Fy,MM,RM,PM,XE,ry,Wp].forEach(e=>{i.register("core",e)}),i}class zM extends Ms{constructor(e){super(e),this.emitter_=new nn,this.controller.value.emitter.on("change",t=>{this.emitter_.emit("change",new Ro(this,t.rawValue))})}get label(){return this.controller.labelController.props.get("label")}set label(e){this.controller.labelController.props.set("label",e)}get options(){return this.controller.valueController.props.get("options")}set options(e){this.controller.valueController.props.set("options",e)}get value(){return this.controller.value.rawValue}set value(e){this.controller.value.rawValue=e}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}}class GM extends Ms{}class HM extends Ms{constructor(e){super(e),this.emitter_=new nn,this.controller.value.emitter.on("change",t=>{this.emitter_.emit("change",new Ro(this,t.rawValue))})}get label(){return this.controller.labelController.props.get("label")}set label(e){this.controller.labelController.props.set("label",e)}get max(){return this.controller.valueController.sliderController.props.get("max")}set max(e){this.controller.valueController.sliderController.props.set("max",e)}get min(){return this.controller.valueController.sliderController.props.get("min")}set min(e){this.controller.valueController.sliderController.props.set("min",e)}get value(){return this.controller.value.rawValue}set value(e){this.controller.value.rawValue=e}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}}class WM extends Ms{constructor(e){super(e),this.emitter_=new nn,this.controller.value.emitter.on("change",t=>{this.emitter_.emit("change",new Ro(this,t.rawValue))})}get label(){return this.controller.labelController.props.get("label")}set label(e){this.controller.labelController.props.set("label",e)}get formatter(){return this.controller.valueController.props.get("formatter")}set formatter(e){this.controller.valueController.props.set("formatter",e)}get value(){return this.controller.value.rawValue}set value(e){this.controller.value.rawValue=e}on(e,t){const n=t.bind(this);return this.emitter_.on(e,r=>{n(r)},{key:t}),this}off(e,t){return this.emitter_.off(e,t),this}}const XM=(function(){return{id:"list",type:"blade",core:wa,accept(i){const e=Vt(i,t=>({options:t.required.custom(No),value:t.required.raw,view:t.required.constant("list"),label:t.optional.string}));return e?{params:e}:null},controller(i){const e=new Io(cd(i.params.options)),t=Nt(i.params.value,{constraint:e}),n=new Gr(i.document,{props:new tt({options:e.values.value("options")}),value:t,viewProps:i.viewProps});return new xs(i.document,{blade:i.blade,props:tt.fromObject({label:i.params.label}),value:t,valueController:n})},api(i){return!(i.controller instanceof xs)||!(i.controller.valueController instanceof Gr)?null:new zM(i.controller)}}})();class qM extends Gp{constructor(e,t){super(e,t)}get element(){return this.controller.view.element}}class YM extends vc{constructor(e,t){super(e,{expanded:t.expanded,blade:t.blade,props:t.props,root:!0,viewProps:t.viewProps})}}const hf=ft("spr");class jM{constructor(e,t){this.element=e.createElement("div"),this.element.classList.add(hf()),t.viewProps.bindClassModifiers(this.element);const n=e.createElement("hr");n.classList.add(hf("r")),this.element.appendChild(n)}}class ff extends su{constructor(e,t){super(Object.assign(Object.assign({},t),{view:new jM(e,{viewProps:t.viewProps})}))}}const $M={id:"separator",type:"blade",core:wa,accept(i){const e=Vt(i,t=>({view:t.required.constant("separator")}));return e?{params:e}:null},controller(i){return new ff(i.document,{blade:i.blade,viewProps:i.viewProps})},api(i){return i.controller instanceof ff?new GM(i.controller):null}},KM={id:"slider",type:"blade",core:wa,accept(i){const e=Vt(i,t=>({max:t.required.number,min:t.required.number,view:t.required.constant("slider"),format:t.optional.function,label:t.optional.string,value:t.optional.number}));return e?{params:e}:null},controller(i){var e,t;const n=(e=i.params.value)!==null&&e!==void 0?e:0,r=new Po({max:i.params.max,min:i.params.min}),s=Nt(n,{constraint:r}),a=new Gl(i.document,Object.assign(Object.assign({},$p({formatter:(t=i.params.format)!==null&&t!==void 0?t:hE,keyScale:Nt(1),max:r.values.value("max"),min:r.values.value("min"),pointerScale:Dp(i.params,n)})),{parser:dr,value:s,viewProps:i.viewProps}));return new xs(i.document,{blade:i.blade,props:tt.fromObject({label:i.params.label}),value:s,valueController:a})},api(i){return!(i.controller instanceof xs)||!(i.controller.valueController instanceof Gl)?null:new HM(i.controller)}},ZM=(function(){return{id:"text",type:"blade",core:wa,accept(i){const e=Vt(i,t=>({parse:t.required.function,value:t.required.raw,view:t.required.constant("text"),format:t.optional.function,label:t.optional.string}));return e?{params:e}:null},controller(i){var e;const t=Nt(i.params.value),n=new fo(i.document,{parser:i.params.parse,props:tt.fromObject({formatter:(e=i.params.format)!==null&&e!==void 0?e:(r=>String(r))}),value:t,viewProps:i.viewProps});return new xs(i.document,{blade:i.blade,props:tt.fromObject({label:i.params.label}),value:t,valueController:n})},api(i){return!(i.controller instanceof xs)||!(i.controller.valueController instanceof fo)?null:new WM(i.controller)}}})();function JM(i){const e=i.createElement("div");return e.classList.add(ft("dfw")()),i.body&&i.body.appendChild(e),e}function QM(i,e,t){if(i.querySelector(`style[data-tp-style=${e}]`))return;const n=i.createElement("style");n.dataset.tpStyle=e,n.textContent=t,i.head.appendChild(n)}class eC extends qM{constructor(e){var t,n;const r=e??{},s=(t=r.document)!==null&&t!==void 0?t:wE(),a=VM(),o=new YM(s,{expanded:r.expanded,blade:Ma(),props:tt.fromObject({title:r.title}),viewProps:_r.create()});super(o,a),this.pool_=a,this.containerElem_=(n=r.container)!==null&&n!==void 0?n:JM(s),this.containerElem_.appendChild(this.element),this.doc_=s,this.usesDefaultWrapper_=!r.container,this.setUpDefaultPlugins_()}get document(){if(!this.doc_)throw Gt.alreadyDisposed();return this.doc_}dispose(){const e=this.containerElem_;if(!e)throw Gt.alreadyDisposed();if(this.usesDefaultWrapper_){const t=e.parentElement;t&&t.removeChild(e)}this.containerElem_=null,this.doc_=null,super.dispose()}registerPlugin(e){e.css&&QM(this.document,`plugin-${e.id}`,e.css),("plugin"in e?[e.plugin]:"plugins"in e?e.plugins:[]).forEach(n=>{this.pool_.register(e.id,n)})}setUpDefaultPlugins_(){this.registerPlugin({id:"default",css:'.tp-tbiv_b,.tp-coltxtv_ms,.tp-colswv_b,.tp-ckbv_i,.tp-sglv_i,.tp-mllv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-rotv_b,.tp-fldv_b,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--bld-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--cnt-usz);line-height:var(--cnt-usz);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tbpv_c>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-vp))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tbpv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tbpv_c>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--cnt-usp)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tbpv_c>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tbpv_c>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tbpv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-vp)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tbpv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tbpv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tbpv_c>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tbpv_c>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--bld-br);border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tbpv_c .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--bld-br)}.tp-tbpv_c>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tbpv_c>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tbpv_c>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--bld-br)}.tp-tbpv_c .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--bld-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);overflow:hidden;padding-left:var(--cnt-hp);padding-right:calc(4px + var(--cnt-usz) + var(--cnt-hp));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-hp) + (var(--cnt-usz) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-vp);padding-top:var(--cnt-vp);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--cnt-usz);line-height:var(--cnt-usz);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-sglv_i,.tp-mllv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--bld-br);box-sizing:border-box;color:var(--mo-fg);height:var(--cnt-usz);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-sglv_i::-webkit-scrollbar,.tp-mllv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-sglv_i::-webkit-scrollbar-corner,.tp-mllv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-sglv_i::-webkit-scrollbar-thumb,.tp-mllv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-rotv{--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-br: var(--tp-base-border-radius, 6px);--bs-ff: var(--tp-base-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--bld-br: var(--tp-blade-border-radius, 2px);--bld-hp: var(--tp-blade-horizontal-padding, 4px);--bld-vw: var(--tp-blade-value-width, 160px);--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--cnt-hp: var(--tp-container-horizontal-padding, 4px);--cnt-vp: var(--tp-container-vertical-padding, 4px);--cnt-usp: var(--tp-container-unit-spacing, 4px);--cnt-usz: var(--tp-container-unit-size, 20px);--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--bld-br);cursor:pointer;display:block;height:var(--cnt-usz);position:relative;width:var(--cnt-usz)}.tp-ckbv_w svg{display:block;height:16px;inset:0;margin:auto;opacity:0;position:absolute;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--cnt-usz)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--cnt-usp);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--cnt-usp)}.tp-colpv_rgb{display:flex;margin-top:var(--cnt-usp);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-vp);padding-top:calc(var(--cnt-vp) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-hp));position:absolute;right:calc(-1*var(--cnt-hp));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--bld-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--cnt-usz)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--cnt-usz);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{inset:0;position:absolute}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--bld-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--bld-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;inset:0;position:absolute}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--bld-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{cursor:pointer;display:block;height:var(--cnt-usz);left:0;position:absolute;top:0;width:var(--cnt-usz)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--bld-br);content:"";display:block;inset:0;position:absolute}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--bld-br);color:var(--lbl-fg);cursor:pointer;height:var(--cnt-usz);line-height:var(--cnt-usz);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--cnt-usz)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-hp);padding-right:var(--cnt-hp)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:var(--bld-vw)}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 var(--bld-hp);width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--cnt-usz)*3);line-height:var(--cnt-usz);padding-left:var(--bld-hp);padding-right:var(--bld-hp);resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--cnt-usz);margin-right:4px;position:relative;width:var(--cnt-usz)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--cnt-usp);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-hp));right:calc(-1*var(--cnt-hp));top:var(--cnt-usz)}.tp-p2dpv{padding-left:calc(var(--cnt-usz) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:var(--bld-vw);padding:var(--cnt-vp) var(--cnt-hp);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--cnt-usz);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin:auto;position:absolute}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;content:"";display:block;height:2px;inset:0;margin-bottom:auto;margin-top:auto;position:absolute}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--bld-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--cnt-usz) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--cnt-usz) + 4px);width:max(var(--bs-br),4px)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-hp) + 4px);padding-right:calc(var(--cnt-hp) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);content:"";inset:0 0 2px;pointer-events:none;position:absolute}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--cnt-usz) + 4px);line-height:calc(var(--cnt-usz) + 4px);opacity:.5;overflow:hidden;position:relative;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-tbpv_c{padding-bottom:var(--cnt-vp);padding-left:4px;padding-top:var(--cnt-vp)}.tp-txtv{position:relative}.tp-txtv_i{padding-left:var(--bld-hp);padding-right:var(--bld-hp)}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:calc(var(--bld-hp) - 5px);position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--cnt-usz) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--bld-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--bs-ff);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--cnt-usz) + var(--cnt-hp));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0;transition-delay:0s;transition-duration:0s}.tp-rotv.tp-rotv-not>.tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst.tp-fldv-expanded>.tp-fldv_b{transition-delay:0s;transition-duration:0s}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-vp))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}',plugins:[XM,$M,KM,Wp,ZM]})}}new zp("4.0.5");function nr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function ym(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},_o={duration:.5,overwrite:!1,delay:0},yd,vn,It,Si=1e8,Tt=1/Si,Ec=Math.PI*2,tC=Ec/4,nC=0,wm=Math.sqrt,iC=Math.cos,rC=Math.sin,_n=function(e){return typeof e=="string"},Ht=function(e){return typeof e=="function"},fr=function(e){return typeof e=="number"},wd=function(e){return typeof e>"u"},ji=function(e){return typeof e=="object"},Gn=function(e){return e!==!1},Md=function(){return typeof window<"u"},cl=function(e){return Ht(e)||_n(e)},Mm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,sC=/random\([^)]+\)/g,aC=/,\s*/g,pf=/(?:-?\.?\d|\.)+/gi,Cm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Qs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Zu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Tm=/[+-]=-?[.\d]+/,oC=/[^,'"\[\]\s]+/gi,lC=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Bt,Ni,yc,Cd,li={},Hl={},Dm,Am=function(e){return(Hl=ma(e,li))&&Yn},Td=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},go=function(e,t){return!t&&console.warn(e)},Pm=function(e,t){return e&&(li[e]=t)&&Hl&&(Hl[e]=t)||li},vo=function(){return 0},uC={suppressEvents:!0,isStart:!0,kill:!1},Cl={suppressEvents:!0,kill:!1},cC={suppressEvents:!0},Dd={},kr=[],wc={},Rm,ei={},Ju={},mf=30,Tl=[],Ad="",Pd=function(e){var t=e[0],n,r;if(ji(t)||Ht(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Tl.length;r--&&!Tl[r].targetTest(t););n=Tl[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Qm(e[r],n)))||e.splice(r,1);return e},cs=function(e){return e._gsap||Pd(Ei(e))[0]._gsap},Fm=function(e,t,n){return(n=e[t])&&Ht(n)?e[t]():wd(n)&&e.getAttribute&&e.getAttribute(t)||n},Hn=function(e,t){return(e=e.split(",")).forEach(t)||e},Yt=function(e){return Math.round(e*1e5)/1e5||0},Ot=function(e){return Math.round(e*1e7)/1e7||0},sa=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},dC=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Wl=function(){var e=kr.length,t=kr.slice(0),n,r;for(wc={},kr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Rd=function(e){return!!(e._initted||e._startAt||e.add)},Lm=function(e,t,n,r){kr.length&&!vn&&Wl(),e.render(t,n,!!(vn&&t<0&&Rd(e))),kr.length&&!vn&&Wl()},Im=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(oC).length<2?t:_n(e)?e.trim():e},Nm=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},hC=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},ma=function(e,t){for(var n in t)e[n]=t[n];return e},_f=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ji(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Xl=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Ka=function(e){var t=e.parent||Bt,n=e.keyframes?hC(Dn(e.keyframes)):ui;if(Gn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},fC=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Um=function(e,t,n,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},ou=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Hr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},pC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mc=function(e,t,n,r){return e._startAt&&(vn?e._startAt.revert(Cl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},mC=function i(e){return!e||e._ts&&i(e.parent)},gf=function(e){return e._repeat?_a(e._tTime,e=e.duration()+e._rDelay)*e:0},_a=function(e,t){var n=Math.floor(e=Ot(e/t));return e&&n===e?n-1:n},ql=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},lu=function(e){return e._end=Ot(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},uu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ot(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),lu(e),n._dirty||ds(n,e)),e},Om=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ql(e.rawTime(),t),(!t._dur||Vo(0,t.totalDuration(),n)-t._tTime>Tt)&&t.render(n,!0)),ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Tt}},Bi=function(e,t,n,r){return t.parent&&Hr(t),t._start=Ot((fr(n)?n:n||e!==Bt?_i(e,n,t):e._time)+t._delay),t._end=Ot(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Um(e,t,"_first","_last",e._sort?"_start":0),Cc(t)||(e._recent=t),r||Om(e,t),e._ts<0&&uu(e,e._tTime),e},Bm=function(e,t){return(li.ScrollTrigger||Td("scrollTrigger",t))&&li.ScrollTrigger.create(t,e)},km=function(e,t,n,r,s){if(Ld(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!vn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Rm!==ni.frame)return kr.push(e),e._lazy=[s,r],1},_C=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Cc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},gC=function(e,t,n,r){var s=e.ratio,a=t<0||!t&&(!e._start&&_C(e)&&!(!e._initted&&Cc(e))||(e._ts<0||e._dp._ts<0)&&!Cc(e))?0:1,o=e._rDelay,l=0,u,c,h;if(o&&e._repeat&&(l=Vo(0,e._tDur,t),c=_a(l,o),e._yoyo&&c&1&&(a=1-a),c!==_a(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||vn||r||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&km(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?Tt:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,u=e._pt;u;)u.r(a,u.d),u=u._next;t<0&&Mc(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Hr(e,1),!n&&!vn&&(ri(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},vC=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ga=function(e,t,n,r){var s=e._repeat,a=Ot(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ot(a*(s+1)+e._rDelay*s):a,o>0&&!r&&uu(e,e._tTime=e._tDur*o),e.parent&&lu(e),n||ds(e.parent,e),e},vf=function(e){return e instanceof Vn?ds(e):ga(e,e._dur)},xC={_start:0,endTime:vo,totalDuration:vo},_i=function i(e,t,n){var r=e.labels,s=e._recent||xC,a=e.duration()>=Si?s.endTime(!1):e._dur,o,l,u;return _n(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(o<0?s:n).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),u&&n&&(l=l/100*(Dn(n)?n[0]:n).totalDuration()),o>1?i(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Za=function(e,t,n){var r=fr(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Gn(l.vars.inherit)&&l.parent;a.immediateRender=Gn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new en(t[0],a,t[s+1])},Yr=function(e,t){return e||e===0?t(e):t},Vo=function(e,t,n){return n<e?e:n>t?t:n},Mn=function(e,t){return!_n(e)||!(t=lC.exec(e))?"":t[1]},bC=function(e,t,n){return Yr(n,function(r){return Vo(e,t,r)})},Tc=[].slice,Vm=function(e,t){return e&&ji(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ji(e[0]))&&!e.nodeType&&e!==Ni},SC=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return _n(r)&&!t||Vm(r,1)?(s=n).push.apply(s,Ei(r)):n.push(r)})||n},Ei=function(e,t,n){return It&&!t&&It.selector?It.selector(e):_n(e)&&!n&&(yc||!va())?Tc.call((t||Cd).querySelectorAll(e),0):Dn(e)?SC(e,n):Vm(e)?Tc.call(e,0):e?[e]:[]},Dc=function(e){return e=Ei(e)[0]||go("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ei(t,n.querySelectorAll?n:n===e?go("Invalid scope")||Cd.createElement("div"):e)}},zm=function(e){return e.sort(function(){return .5-Math.random()})},Gm=function(e){if(Ht(e))return e;var t=ji(e)?e:{each:e},n=hs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,u=t.axis,c=r,h=r;return _n(r)?c=h={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(c=r[0],h=r[1]),function(d,f,_){var g=(_||t).length,p=a[g],m,b,y,S,A,C,M,v,w;if(!p){if(w=t.grid==="auto"?0:(t.grid||[1,Si])[1],!w){for(M=-Si;M<(M=_[w++].getBoundingClientRect().left)&&w<g;);w<g&&w--}for(p=a[g]=[],m=l?Math.min(w,g)*c-.5:r%w,b=w===Si?0:l?g*h/w-.5:r/w|0,M=0,v=Si,C=0;C<g;C++)y=C%w-m,S=b-(C/w|0),p[C]=A=u?Math.abs(u==="y"?S:y):wm(y*y+S*S),A>M&&(M=A),A<v&&(v=A);r==="random"&&zm(p),p.max=M-v,p.min=v,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(w>g?g-1:u?u==="y"?g/w:w:Math.max(w,g/w))||0)*(r==="edges"?-1:1),p.b=g<0?s-g:s,p.u=Mn(t.amount||t.each)||0,n=n&&g<0?IC(n):n}return g=(p[d]-p.min)/p.max||0,Ot(p.b+(n?n(g):g)*p.v)+p.u}},Ac=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Ot(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(fr(n)?0:Mn(n))}},Hm=function(e,t){var n=Dn(e),r,s;return!n&&ji(e)&&(r=n=e.radius||Si,e.values?(e=Ei(e.values),(s=!fr(e[0]))&&(r*=r)):e=Ac(e.increment)),Yr(t,n?Ht(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),u=Si,c=0,h=e.length,d,f;h--;)s?(d=e[h].x-o,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-o),d<u&&(u=d,c=h);return c=!r||u<=r?e[c]:a,s||c===a||fr(a)?c:c+Mn(a)}:Ac(e))},Wm=function(e,t,n,r){return Yr(Dn(e)?!t:n===!0?!!(n=0):!r,function(){return Dn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},EC=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,a){return a(s)},r)}},yC=function(e,t){return function(n){return e(parseFloat(n))+(t||Mn(n))}},wC=function(e,t,n){return qm(e,t,0,1,n)},Xm=function(e,t,n){return Yr(n,function(r){return e[~~t(r)]})},MC=function i(e,t,n){var r=t-e;return Dn(e)?Xm(e,i(0,e.length),t):Yr(n,function(s){return(r+(s-e)%r)%r+e})},CC=function i(e,t,n){var r=t-e,s=r*2;return Dn(e)?Xm(e,i(0,e.length-1),t):Yr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},xo=function(e){return e.replace(sC,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(aC);return Wm(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},qm=function(e,t,n,r,s){var a=t-e,o=r-n;return Yr(s,function(l){return n+((l-e)/a*o||0)})},TC=function i(e,t,n,r){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var a=_n(e),o={},l,u,c,h,d;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(Dn(e)&&!Dn(t)){for(c=[],h=e.length,d=h-2,u=1;u<h;u++)c.push(i(e[u-1],e[u]));h--,s=function(_){_*=h;var g=Math.min(d,~~_);return c[g](_-g)},n=t}else r||(e=ma(Dn(e)?[]:{},e));if(!c){for(l in t)Fd.call(o,e,l,"get",t[l]);s=function(_){return Ud(_,o)||(a?e.p:e)}}}return Yr(n,s)},xf=function(e,t,n){var r=e.labels,s=Si,a,o,l;for(a in r)o=r[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ri=function(e,t,n){var r=e.vars,s=r[t],a=It,o=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,n&&kr.length&&Wl(),o&&(It=o),c=l?s.apply(u,l):s.call(u),It=a,c},Ha=function(e){return Hr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!vn),e.progress()<1&&ri(e,"onInterrupt"),e},ea,Ym=[],jm=function(e){if(e)if(e=!e.name&&e.default||e,Md()||e.headless){var t=e.name,n=Ht(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:vo,render:Ud,add:Fd,kill:WC,modifier:HC,rawVars:0},a={targetTest:0,get:0,getSetter:Nd,aliases:{},register:0};if(va(),e!==r){if(ei[t])return;ui(r,ui(Xl(e,s),a)),ma(r.prototype,ma(s,Xl(e,a))),ei[r.prop=t]=r,e.targetTest&&(Tl.push(r),Dd[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Pm(t,r),e.register&&e.register(Yn,r,Wn)}else Ym.push(e)},Ct=255,Wa={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},Qu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},$m=function(e,t,n){var r=e?fr(e)?[e>>16,e>>8&Ct,e&Ct]:0:Wa.black,s,a,o,l,u,c,h,d,f,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Wa[e])r=Wa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ct,r&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(pf),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,a=c<=.5?c*(u+1):c+u-c*u,s=c*2-a,r.length>3&&(r[3]*=1),r[0]=Qu(l+1/3,s,a),r[1]=Qu(l,s,a),r[2]=Qu(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(Cm),n&&r.length<4&&(r[3]=1),r}else r=e.match(pf)||Wa.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/Ct,a=r[1]/Ct,o=r[2]/Ct,h=Math.max(s,a,o),d=Math.min(s,a,o),c=(h+d)/2,h===d?l=u=0:(f=h-d,u=c>.5?f/(2-h-d):f/(h+d),l=h===s?(a-o)/f+(a<o?6:0):h===a?(o-s)/f+2:(s-a)/f+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),n&&r.length<4&&(r[3]=1),r},Km=function(e){var t=[],n=[],r=-1;return e.split(Vr).forEach(function(s){var a=s.match(Qs)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},bf=function(e,t,n){var r="",s=(e+r).match(Vr),a=t?"hsla(":"rgba(",o=0,l,u,c,h;if(!s)return e;if(s=s.map(function(d){return(d=$m(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(c=Km(e),l=n.c,l.join(r)!==c.c.join(r)))for(u=e.replace(Vr,"1").split(Qs),h=u.length-1;o<h;o++)r+=u[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(c.length?c:s.length?s:n).shift());if(!u)for(u=e.split(Vr),h=u.length-1;o<h;o++)r+=u[o]+s[o];return r+u[h]},Vr=(function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Wa)i+="|"+e+"\\b";return new RegExp(i+")","gi")})(),DC=/hsl[a]?\(/,Zm=function(e){var t=e.join(" "),n;if(Vr.lastIndex=0,Vr.test(t))return n=DC.test(t),e[1]=bf(e[1],n),e[0]=bf(e[0],n,Km(e[1])),!0},bo,ni=(function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,u,c,h,d,f,_=function g(p){var m=i()-r,b=p===!0,y,S,A,C;if((m>e||m<0)&&(n+=m-t),r+=m,A=r-n,y=A-a,(y>0||b)&&(C=++h.frame,d=A-h.time*1e3,h.time=A=A/1e3,a+=y+(y>=s?4:s-y),S=1),b||(l=u(g)),S)for(f=0;f<o.length;f++)o[f](A,d,C,p)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Dm&&(!yc&&Md()&&(Ni=yc=window,Cd=Ni.document||{},li.gsap=Yn,(Ni.gsapVersions||(Ni.gsapVersions=[])).push(Yn.version),Am(Hl||Ni.GreenSockGlobals||!Ni.gsap&&Ni||{}),Ym.forEach(jm)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),u=c||function(p){return setTimeout(p,a-h.time*1e3+1|0)},bo=1,_(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),bo=0,u=vo},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=h.time*1e3+s},add:function(p,m,b){var y=m?function(S,A,C,M){p(S,A,C,M),h.remove(y)}:p;return h.remove(p),o[b?"unshift":"push"](y),va(),y},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&f>=m&&f--},_listeners:o},h})(),va=function(){return!bo&&ni.wake()},ct={},AC=/^[\d.\-M][\d.\-,\s]/,PC=/["']/g,RC=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,u;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),t[r]=isNaN(u)?u.replace(PC,"").trim():+u,r=l.substr(o+1).trim();return t},FC=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},LC=function(e){var t=(e+"").split("("),n=ct[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[RC(t[1])]:FC(e).split(",").map(Im)):ct._CE&&AC.test(e)?ct._CE("",e):n},IC=function(e){return function(t){return 1-e(1-t)}},hs=function(e,t){return e&&(Ht(e)?e:ct[e]||LC(e))||t},Ts=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},a;return Hn(e,function(o){ct[o]=li[o]=s,ct[a=o.toLowerCase()]=n;for(var l in s)ct[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ct[o+"."+l]=s[l]}),s},Jm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ec=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Ec*(Math.asin(1/r)||0),o=function(c){return c===1?1:r*Math.pow(2,-10*c)*rC((c-a)*s)+1},l=e==="out"?o:e==="in"?function(u){return 1-o(1-u)}:Jm(o);return s=Ec/s,l.config=function(u,c){return i(e,u,c)},l},tc=function i(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Jm(n);return r.config=function(s){return i(e,s)},r};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ts(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ct.Linear.easeNone=ct.none=ct.Linear.easeIn;Ts("Elastic",ec("in"),ec("out"),ec());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(o){return o<t?i*o*o:o<n?i*Math.pow(o-1.5/e,2)+.75:o<r?i*(o-=2.25/e)*o+.9375:i*Math.pow(o-2.625/e,2)+.984375};Ts("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Ts("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ts("Circ",function(i){return-(wm(1-i*i)-1)});Ts("Sine",function(i){return i===1?1:-iC(i*tC)+1});Ts("Back",tc("in"),tc("out"),tc());ct.SteppedEase=ct.steps=li.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,a=1-Tt;return function(o){return((r*Vo(0,a,o)|0)+s)*n}}};_o.ease=ct["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Ad+=i+","+i+"Params,"});var Qm=function(e,t){this.id=nC++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Fm,this.set=t?t.getSetter:Nd},So=(function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ga(this,+t.duration,1,1),this.data=t.data,It&&(this._ctx=It,It.data.push(this)),bo||ni.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ga(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(va(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(uu(this,n),!s._dp||s.parent||Om(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Lm(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+gf(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+gf(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?_a(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ql(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Tt?0:this._rts,this.totalTime(Vo(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),lu(this),pC(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(va(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Tt&&(this._tTime-=Tt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Ot(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Bi(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Gn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ql(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=cC);var r=vn;return vn=n,Rd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),vn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,vf(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,vf(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(_i(this,n),Gn(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Gn(r)),this._dur||(this._zTime=-Tt),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Tt)},e.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(a){var o=Ht(n)?n:Nm,l=function(){var c=r.then;r.then=null,s&&s(),Ht(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),a(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ha(this)},i})();ui(So.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Vn=(function(i){ym(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Gn(n.sortChildren),Bt&&Bi(n.parent||Bt,nr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Bm(nr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return Za(0,arguments,this),this},t.from=function(r,s,a){return Za(1,arguments,this),this},t.fromTo=function(r,s,a,o){return Za(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Ka(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new en(r,s,_i(this,a),1),this},t.call=function(r,s,a){return Bi(this,en.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,u,c){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new en(r,a,_i(this,l)),this},t.staggerFrom=function(r,s,a,o,l,u,c){return a.runBackwards=1,Ka(a).immediateRender=Gn(a.immediateRender),this.staggerTo(r,s,a,o,l,u,c)},t.staggerFromTo=function(r,s,a,o,l,u,c,h){return o.startAt=a,Ka(o).immediateRender=Gn(o.immediateRender),this.staggerTo(r,s,o,l,u,c,h)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Ot(r),h=this._zTime<0!=r<0&&(this._initted||!u),d,f,_,g,p,m,b,y,S,A,C,M;if(this!==Bt&&c>l&&r>=0&&(c=l),c!==this._tTime||a||h){if(o!==this._time&&u&&(c+=this._time-o,r+=this._time-o),d=c,S=this._start,y=this._ts,m=!y,h&&(u||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(C=this._yoyo,p=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,a);if(d=Ot(c%p),c===l?(g=this._repeat,d=u):(A=Ot(c/p),g=~~A,g&&g===A&&(d=u,g--),d>u&&(d=u)),A=_a(this._tTime,p),!o&&this._tTime&&A!==g&&this._tTime-A*p-this._dur<=0&&(A=g),C&&g&1&&(d=u-d,M=1),g!==A&&!this._lock){var v=C&&A&1,w=v===(C&&g&1);if(g<A&&(v=!v),o=v?0:c%u?u:c,this._lock=1,this.render(o||(M?0:Ot(g*p)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!M&&(this.invalidate()._lock=1,A=g),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,w&&(this._lock=2,o=v?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!M&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=vC(this,Ot(o),Ot(d)),b&&(c-=d-(d=b._start))),this._tTime=c,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&c&&u&&!s&&!A&&(ri(this,"onStart"),this._tTime!==c))return this;if(d>=o&&r>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&b!==f){if(f.parent!==this)return this.render(r,s,a);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,a),d!==this._time||!this._ts&&!m){b=0,_&&(c+=this._zTime=-Tt);break}}f=_}else{f=this._last;for(var R=r<0?r:d;f;){if(_=f._prev,(f._act||R<=f._end)&&f._ts&&b!==f){if(f.parent!==this)return this.render(r,s,a);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,s,a||vn&&Rd(f)),d!==this._time||!this._ts&&!m){b=0,_&&(c+=this._zTime=R?-Tt:Tt);break}}f=_}}if(b&&!s&&(this.pause(),b.render(d>=o?0:-Tt)._zTime=d>=o?1:-1,this._ts))return this._start=S,lu(this),this.render(r,s,a);this._onUpdate&&!s&&ri(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&Hr(this,1),!s&&!(r<0&&!o)&&(c||o||!l)&&(ri(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(fr(s)||(s=_i(this,s,r)),!(r instanceof So)){if(Dn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(_n(r))return this.addLabel(r,s);if(Ht(r))r=en.delayedCall(0,r);else return this}return this!==r?Bi(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-Si);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof en?s&&l.push(u):(a&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,a)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return _n(r)?this.removeLabel(r):Ht(r)?this.killTweensOf(r):(r.parent===this&&ou(this,r),r===this._recent&&(this._recent=this._last),ds(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ot(ni.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=_i(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=en.delayedCall(0,s||vo,a);return o.data="isPause",this._hasPause=1,Bi(this,o,_i(this,r))},t.removePause=function(r){var s=this._first;for(r=_i(this,r);s;)s._start===r&&s.data==="isPause"&&Hr(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Lr!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Ei(r),l=this._first,u=fr(s),c;l;)l instanceof en?dC(l._targets,o)&&(u?(!Lr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(c=l.getTweensOf(o,s)).length&&a.push.apply(a,c),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=_i(a,r),l=s,u=l.startAt,c=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=en.to(a,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||Tt,onStart:function(){if(a.pause(),!f){var p=s.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());_._dur!==p&&ga(_,p,0,1).render(_._time,!0,!0),f=1}c&&c.apply(_,h||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,ui({startAt:{time:_i(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),xf(this,_i(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),xf(this,_i(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(r=Ot(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(u in l)l[u]>=a&&(l[u]+=r);return ds(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ds(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=Si,u,c,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Bi(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(s-=c,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Ot(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=u;ga(a,a===Bt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Bt._ts&&(Lm(Bt,ql(r,Bt)),Rm=ni.frame),ni.frame>=mf){mf+=oi.autoSleep||120;var s=Bt._first;if((!s||!s._ts)&&oi.autoSleep&&ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ni.sleep()}}},e})(So);ui(Vn.prototype,{_lock:0,_hasPause:0,_forcing:0});var NC=function(e,t,n,r,s,a,o){var l=new Wn(this._pt,e,t,0,1,s_,null,s),u=0,c=0,h,d,f,_,g,p,m,b;for(l.b=n,l.e=r,n+="",r+="",(m=~r.indexOf("random("))&&(r=xo(r)),a&&(b=[n,r],a(b,e,t),n=b[0],r=b[1]),d=n.match(Zu)||[];h=Zu.exec(r);)_=h[0],g=r.substring(u,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[c++]&&(p=parseFloat(d[c-1])||0,l._pt={_next:l._pt,p:g||c===1?g:",",s:p,c:_.charAt(1)==="="?sa(p,_)-p:parseFloat(_)-p,m:f&&f<4?Math.round:0},u=Zu.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=o,(Tm.test(r)||m)&&(l.e=0),this._pt=l,l},Fd=function(e,t,n,r,s,a,o,l,u,c){Ht(r)&&(r=r(s||0,e,a));var h=e[t],d=n!=="get"?n:Ht(h)?u?e[t.indexOf("set")||!Ht(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():h,f=Ht(h)?u?VC:i_:Id,_;if(_n(r)&&(~r.indexOf("random(")&&(r=xo(r)),r.charAt(1)==="="&&(_=sa(d,r)+(Mn(d)||0),(_||_===0)&&(r=_))),!c||d!==r||Pc)return!isNaN(d*r)&&r!==""?(_=new Wn(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?GC:r_,0,f),u&&(_.fp=u),o&&_.modifier(o,this,e),this._pt=_):(!h&&!(t in e)&&Td(t,r),NC.call(this,e,t,d,r,f,l||oi.stringFilter,u))},UC=function(e,t,n,r,s){if(Ht(e)&&(e=Ja(e,s,t,n,r)),!ji(e)||e.style&&e.nodeType||Dn(e)||Mm(e))return _n(e)?Ja(e,s,t,n,r):e;var a={},o;for(o in e)a[o]=Ja(e[o],s,t,n,r);return a},e_=function(e,t,n,r,s,a){var o,l,u,c;if(ei[e]&&(o=new ei[e]).init(s,o.rawVars?t[e]:UC(t[e],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new Wn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==ea))for(u=n._ptLookup[n._targets.indexOf(s)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Lr,Pc,Ld=function i(e,t,n){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,h=r.yoyoEase,d=r.keyframes,f=r.autoRevert,_=e._dur,g=e._startAt,p=e._targets,m=e.parent,b=m&&m.data==="nested"?m.vars.targets:p,y=e._overwrite==="auto"&&!yd,S=e.timeline,A=r.easeReverse||h,C,M,v,w,R,F,N,H,T,P,U,I,z;if(S&&(!d||!s)&&(s="none"),e._ease=hs(s,_o.ease),e._rEase=A&&(hs(A)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||d&&!r.stagger){if(H=p[0]?cs(p[0]).harness:0,I=H&&r[H.prop],C=Xl(r,Dd),g&&(g._zTime<0&&g.progress(1),t<0&&c&&o&&!f?g.render(-1,!0):g.revert(c&&_?Cl:uC),g._lazy=0),a){if(Hr(e._startAt=en.set(p,ui({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&Gn(l),startAt:null,delay:0,onUpdate:u&&function(){return ri(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vn||!o&&!f)&&e._startAt.revert(Cl),o&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(c&&_&&!g){if(t&&(o=!1),v=ui({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Gn(l),immediateRender:o,stagger:0,parent:m},C),I&&(v[H.prop]=I),Hr(e._startAt=en.set(p,v)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(vn?e._startAt.revert(Cl):e._startAt.render(-1,!0)),e._zTime=t,!o)i(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Gn(l)||l&&!_,M=0;M<p.length;M++){if(R=p[M],N=R._gsap||Pd(p)[M]._gsap,e._ptLookup[M]=P={},wc[N.id]&&kr.length&&Wl(),U=b===p?M:b.indexOf(R),H&&(T=new H).init(R,I||C,e,U,b)!==!1&&(e._pt=w=new Wn(e._pt,R,T.name,0,1,T.render,T,0,T.priority),T._props.forEach(function(j){P[j]=w}),T.priority&&(F=1)),!H||I)for(v in C)ei[v]&&(T=e_(v,C,e,U,R,b))?T.priority&&(F=1):P[v]=w=Fd.call(e,R,v,"get",C[v],U,b,0,r.stringFilter);e._op&&e._op[M]&&e.kill(R,e._op[M]),y&&e._pt&&(Lr=e,Bt.killTweensOf(R,P,e.globalTime(t)),z=!e.parent,Lr=0),e._pt&&l&&(wc[N.id]=1)}F&&a_(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!z,d&&t<=0&&S.render(Si,!0,!0)},OC=function(e,t,n,r,s,a,o,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,h,d,f;if(!u)for(u=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(c=d[f][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Pc=1,e.vars[t]="+=0",Ld(e,o),Pc=0,l?go(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(f=u.length;f--;)h=u[f],c=h._pt||h,c.s=(r||r===0)&&!s?r:c.s+(r||0)+a*c.c,c.c=n-c.s,h.e&&(h.e=Yt(n)+Mn(h.e)),h.b&&(h.b=c.s+Mn(h.b))},BC=function(e,t){var n=e[0]?cs(e[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return t;s=ma({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},kC=function(e,t,n,r){var s=t.ease||r||"power1.inOut",a,o;if(Dn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,u){return o.push({t:u/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Ja=function(e,t,n,r,s){return Ht(e)?e.call(t,n,r,s):_n(e)&&~e.indexOf("random(")?xo(e):e},t_=Ad+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",n_={};Hn(t_+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return n_[i]=1});var en=(function(i){ym(e,i);function e(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:Ka(r))||this;var l=o.vars,u=l.duration,c=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=r.parent||Bt,b=(Dn(n)||Mm(n)?fr(n[0]):"length"in r)?[n]:Ei(n),y,S,A,C,M,v,w,R;if(o._targets=b.length?Pd(b):go("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||d||cl(u)||cl(c)){r=o.vars;var F=r.easeReverse||r.yoyoEase;if(y=o.timeline=new Vn({data:"nested",defaults:g||{},targets:m&&m.data==="nested"?m.vars.targets:b}),y.kill(),y.parent=y._dp=nr(o),y._start=0,d||cl(u)||cl(c)){if(C=b.length,w=d&&Gm(d),ji(d))for(M in d)~t_.indexOf(M)&&(R||(R={}),R[M]=d[M]);for(S=0;S<C;S++)A=Xl(r,n_),A.stagger=0,F&&(A.easeReverse=F),R&&ma(A,R),v=b[S],A.duration=+Ja(u,nr(o),S,v,b),A.delay=(+Ja(c,nr(o),S,v,b)||0)-o._delay,!d&&C===1&&A.delay&&(o._delay=c=A.delay,o._start+=c,A.delay=0),y.to(v,A,w?w(S,v,b):0),y._ease=ct.none;y.duration()?u=c=0:o.timeline=0}else if(_){Ka(ui(y.vars.defaults,{ease:"none"})),y._ease=hs(_.ease||r.ease||"none");var N=0,H,T,P;if(Dn(_))_.forEach(function(U){return y.to(b,U,">")}),y.duration();else{A={};for(M in _)M==="ease"||M==="easeEach"||kC(M,_[M],A,_.easeEach);for(M in A)for(H=A[M].sort(function(U,I){return U.t-I.t}),N=0,S=0;S<H.length;S++)T=H[S],P={ease:T.e,duration:(T.t-(S?H[S-1].t:0))/100*u},P[M]=T.v,y.to(b,P,N),N+=P.duration;y.duration()<u&&y.to({},{duration:u-y.duration()})}}u||o.duration(u=y.duration())}else o.timeline=0;return f===!0&&!yd&&(Lr=nr(o),Bt.killTweensOf(b),Lr=0),Bi(m,nr(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(h||!u&&!_&&o._start===Ot(m._time)&&Gn(h)&&mC(nr(o))&&m.data!=="nested")&&(o._tTime=-Tt,o.render(Math.max(0,-c)||0)),p&&Bm(nr(o),p),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,u=this._dur,c=r<0,h=r>l-Tt&&!c?l:r<Tt?0:r,d,f,_,g,p,m,b,y;if(!u)gC(this,r,s,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(d=h,y=this.timeline,this._repeat){if(g=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(g*100+r,s,a);if(d=Ot(h%g),h===l?(_=this._repeat,d=u):(p=Ot(h/g),_=~~p,_&&_===p?(d=u,_--):d>u&&(d=u)),m=this._yoyo&&_&1,m&&(d=u-d),p=_a(this._tTime,g),d===o&&!a&&this._initted&&_===p)return this._tTime=h,this;_!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==g&&this._initted&&(this._lock=a=1,this.render(Ot(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(km(this,c?r:d,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(u!==this._dur)return this.render(r,s,a)}if(this._rEase){var S=d<o;if(S!==this._inv){var A=S?o:u-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=A?(S?-1:1)/A:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(d/u);if(this._from&&(this.ratio=b=1-b),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!p&&(ri(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(b,f.d),f=f._next;y&&y.render(r<0?r:y._dur*y._ease(d/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&Mc(this,r,s,a),ri(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&ri(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(c&&!this._onUpdate&&Mc(this,r,!0,!0),(r||!u)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Hr(this,1),!s&&!(c&&!o)&&(h||o||m)&&(ri(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){bo||ni.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Ld(this,u),c=this._ease(u/this._dur),OC(this,r,s,a,o,c,u,l)?this.resetTo(r,s,a,o,1):(uu(this,0),this.parent||Um(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ha(this):this.scrollTrigger&&this.scrollTrigger.kill(!!vn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Lr&&Lr.vars.overwrite!==!0)._first||Ha(this),this.parent&&a!==this.timeline.totalDuration()&&ga(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Ei(r):o,u=this._ptLookup,c=this._pt,h,d,f,_,g,p,m;if((!s||s==="all")&&fC(o,l))return s==="all"&&(this._pt=0),Ha(this);for(h=this._op=this._op||[],s!=="all"&&(_n(s)&&(g={},Hn(s,function(b){return g[b]=1}),s=g),s=BC(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){d=u[m],s==="all"?(h[m]=s,_=d,f={}):(f=h[m]=h[m]||{},_=s);for(g in _)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&ou(this,p,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&c&&Ha(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Za(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return Za(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Bt.killTweensOf(r,s,a)},e})(So);ui(en.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(i){en[i]=function(){var e=new Vn,t=Tc.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var Id=function(e,t,n){return e[t]=n},i_=function(e,t,n){return e[t](n)},VC=function(e,t,n,r){return e[t](r.fp,n)},zC=function(e,t,n){return e.setAttribute(t,n)},Nd=function(e,t){return Ht(e[t])?i_:wd(e[t])&&e.setAttribute?zC:Id},r_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},GC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},s_=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Ud=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},HC=function(e,t,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,n),s=a},WC=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?ou(this,t,"_pt"):t.dep||(n=1),t=r;return!n},XC=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},a_=function(e){for(var t=e._pt,n,r,s,a;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=s},Wn=(function(){function i(t,n,r,s,a,o,l,u,c){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||r_,this.d=l||this,this.set=u||Id,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=XC,this.m=n,this.mt=s,this.tween=r},i})();Hn(Ad+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Dd[i]=1});li.TweenMax=li.TweenLite=en;li.TimelineLite=li.TimelineMax=Vn;Bt=new Vn({sortChildren:!1,defaults:_o,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=Zm;var fs=[],Dl={},qC=[],Sf=0,YC=0,nc=function(e){return(Dl[e]||qC).map(function(t){return t()})},Rc=function(){var e=Date.now(),t=[];e-Sf>2&&(nc("matchMediaInit"),fs.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,u;for(o in r)a=Ni.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,u=1);u&&(n.revert(),l&&t.push(n))}),nc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Sf=e,nc("matchMedia"))},o_=(function(){function i(t,n){this.selector=n&&Dc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=YC++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Ht(n)&&(s=r,r=n,n=Ht);var a=this,o=function(){var u=It,c=a.selector,h;return u&&u!==a&&u.data.push(a),s&&(a.selector=Dc(s)),It=a,h=r.apply(a,arguments),Ht(h)&&a._r.push(h),It=u,a.selector=c,a.isReverted=!1,h};return a.last=o,n===Ht?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var r=It;It=null,n(this),It=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof en&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,h){return h.g-c.g||-1/0}).forEach(function(c){return c.t.revert(n)}),l=s.data.length;l--;)u=s.data[l],u instanceof Vn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof en)&&u.revert&&u.revert(n);s._r.forEach(function(c){return c(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r)for(var a=fs.length;a--;)fs[a].id===this.id&&fs.splice(a,1)},e.revert=function(n){this.kill(n||{})},i})(),jC=(function(){function i(t){this.contexts=[],this.scope=t,It&&It.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ji(n)||(n={matches:n});var a=new o_(0,s||this.scope),o=a.conditions={},l,u,c;It&&!a.selector&&(a.selector=It.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(u in n)u==="all"?c=1:(l=Ni.matchMedia(n[u]),l&&(fs.indexOf(a)<0&&fs.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(Rc):l.addEventListener("change",Rc)));return c&&r(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i})(),Yl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return jm(r)})},timeline:function(e){return new Vn(e)},getTweensOf:function(e,t){return Bt.getTweensOf(e,t)},getProperty:function(e,t,n,r){_n(e)&&(e=Ei(e)[0]);var s=cs(e||{}).get,a=n?Nm:Im;return n==="native"&&(n=""),e&&(t?a((ei[t]&&ei[t].get||s)(e,t,n,r)):function(o,l,u){return a((ei[o]&&ei[o].get||s)(e,o,l,u))})},quickSetter:function(e,t,n){if(e=Ei(e),e.length>1){var r=e.map(function(c){return Yn.quickSetter(c,t,n)}),s=r.length;return function(c){for(var h=s;h--;)r[h](c)}}e=e[0]||{};var a=ei[t],o=cs(e),l=o.harness&&(o.harness.aliases||{})[t]||t,u=a?function(c){var h=new a;ea._pt=0,h.init(e,n?c+n:c,ea,0,[e]),h.render(1,h),ea._pt&&Ud(1,ea)}:o.set(e,l);return a?u:function(c){return u(e,l,n?c+n:c,o,1)}},quickTo:function(e,t,n){var r,s=Yn.to(e,ui((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,u,c){return s.resetTo(t,l,u,c)};return a.tween=s,a},isTweening:function(e){return Bt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hs(e.ease,_o.ease)),_f(_o,e||{})},config:function(e){return _f(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!ei[o]&&!li[o]&&go(t+" effect requires "+o+" plugin.")}),Ju[t]=function(o,l,u){return n(Ei(o),ui(l||{},s),u)},a&&(Vn.prototype[t]=function(o,l,u){return this.add(Ju[t](o,ji(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){ct[e]=hs(t)},parseEase:function(e,t){return arguments.length?hs(e,t):ct},getById:function(e){return Bt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Vn(e),r,s;for(n.smoothChildTiming=Gn(e.smoothChildTiming),Bt.remove(n),n._dp=0,n._time=n._tTime=Bt._time,r=Bt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof en&&r.vars.onComplete===r._targets[0]))&&Bi(n,r,r._start-r._delay),r=s;return Bi(Bt,n,0),n},context:function(e,t){return e?new o_(e,t):It},matchMedia:function(e){return new jC(e)},matchMediaRefresh:function(){return fs.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Rc()},addEventListener:function(e,t){var n=Dl[e]||(Dl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Dl[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:MC,wrapYoyo:CC,distribute:Gm,random:Wm,snap:Hm,normalize:wC,getUnit:Mn,clamp:bC,splitColor:$m,toArray:Ei,selector:Dc,mapRange:qm,pipe:EC,unitize:yC,interpolate:TC,shuffle:zm},install:Am,effects:Ju,ticker:ni,updateRoot:Vn.updateRoot,plugins:ei,globalTimeline:Bt,core:{PropTween:Wn,globals:Pm,Tween:en,Timeline:Vn,Animation:So,getCache:cs,_removeLinkedListItem:ou,reverting:function(){return vn},context:function(e){return e&&It&&(It.data.push(e),e._ctx=It),It},suppressOverwrites:function(e){return yd=e}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Yl[i]=en[i]});ni.add(Vn.updateRoot);ea=Yl.to({},{duration:0});var $C=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},KC=function(e,t){var n=e._targets,r,s,a;for(r in t)for(s=n.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=$C(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[s],r))},ic=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,u;if(_n(s)&&(l={},Hn(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}KC(o,s)}}}},Yn=Yl.registerPlugin({name:"attr",init:function(e,t,n,r,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)vn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ic("roundProps",Ac),ic("modifiers"),ic("snap",Hm))||Yl;en.version=Vn.version=Yn.version="3.15.0";Dm=1;Md()&&va();ct.Power0;ct.Power1;ct.Power2;ct.Power3;ct.Power4;ct.Linear;ct.Quad;ct.Cubic;ct.Quart;ct.Quint;ct.Strong;ct.Elastic;ct.Back;ct.SteppedEase;ct.Bounce;ct.Sine;ct.Expo;ct.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ef,Ir,aa,Od,as,yf,Bd,ZC=function(){return typeof window<"u"},pr={},ns=180/Math.PI,oa=Math.PI/180,Ys=Math.atan2,wf=1e8,kd=/([A-Z])/g,JC=/(left|right|width|margin|padding|x)/i,QC=/[\s,\(]\S/,Vi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Fc=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},eT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},tT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},nT=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},iT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},l_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},u_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},rT=function(e,t,n){return e.style[t]=n},sT=function(e,t,n){return e.style.setProperty(t,n)},aT=function(e,t,n){return e._gsap[t]=n},oT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},lT=function(e,t,n,r,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},uT=function(e,t,n,r,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},kt="transform",Xn=kt+"Origin",cT=function i(e,t){var n=this,r=this.target,s=r.style,a=r._gsap;if(e in pr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Vi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ir(r,o)}):this.tfm[e]=a.x?a[e]:ir(r,e),e===Xn&&(this.tfm.zOrigin=a.zOrigin);else return Vi.transform.split(",").forEach(function(o){return i.call(n,o,t)});if(this.props.indexOf(kt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Xn,t,"")),e=kt}(s||t)&&this.props.push(e,t,s[e])},c_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},dT=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(kd,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Bd(),(!s||!s.isStart)&&!n[kt]&&(c_(n),r.zOrigin&&n[Xn]&&(n[Xn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},d_=function(e,t){var n={target:e,props:[],revert:dT,save:cT};return e._gsap||Yn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},h_,Lc=function(e,t){var n=Ir.createElementNS?Ir.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ir.createElement(e);return n&&n.style?n:Ir.createElement(e)},si=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(kd,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,xa(t)||t,1)||""},Mf="O,Moz,ms,Ms,Webkit".split(","),xa=function(e,t,n){var r=t||as,s=r.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Mf[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Mf[a]:"")+e},Ic=function(){ZC()&&window.document&&(Ef=window,Ir=Ef.document,aa=Ir.documentElement,as=Lc("div")||{style:{}},Lc("div"),kt=xa(kt),Xn=kt+"Origin",as.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",h_=!!xa("perspective"),Bd=Yn.core.reverting,Od=1)},Cf=function(e){var t=e.ownerSVGElement,n=Lc("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),aa.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),aa.removeChild(n),s},Tf=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},f_=function(e){var t,n;try{t=e.getBBox()}catch{t=Cf(e),n=1}return t&&(t.width||t.height)||n||(t=Cf(e)),t&&!t.width&&!t.x&&!t.y?{x:+Tf(e,["x","cx","x1"])||0,y:+Tf(e,["y","cy","y1"])||0,width:0,height:0}:t},p_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&f_(e))},Wr=function(e,t){if(t){var n=e.style,r;t in pr&&t!==Xn&&(t=kt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(kd,"-$1").toLowerCase())):n.removeAttribute(t)}},Nr=function(e,t,n,r,s,a){var o=new Wn(e._pt,t,n,0,1,a?u_:l_);return e._pt=o,o.b=r,o.e=s,e._props.push(n),o},Df={deg:1,rad:1,turn:1},hT={grid:1,flex:1},Xr=function i(e,t,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=as.style,l=JC.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",f=r==="%",_,g,p,m;if(r===a||!s||Df[r]||Df[a])return s;if(a!=="px"&&!d&&(s=i(e,t,n,"px")),m=e.getCTM&&p_(e),(f||a==="%")&&(pr[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[c],Yt(f?s/_*h:s/100*_);if(o[l?"width":"height"]=h+(d?a:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Ir||!g.appendChild)&&(g=Ir.body),p=g._gsap,p&&f&&p.width&&l&&p.time===ni.time&&!p.uncache)return Yt(s/p.width*h);if(f&&(t==="height"||t==="width")){var b=e.style[t];e.style[t]=h+r,_=e[c],b?e.style[t]=b:Wr(e,t)}else(f||a==="%")&&!hT[si(g,"display")]&&(o.position=si(e,"position")),g===e&&(o.position="static"),g.appendChild(as),_=as[c],g.removeChild(as),o.position="absolute";return l&&f&&(p=cs(g),p.time=ni.time,p.width=g[c]),Yt(d?_*s/h:_&&s?h/_*s:0)},ir=function(e,t,n,r){var s;return Od||Ic(),t in Vi&&t!=="transform"&&(t=Vi[t],~t.indexOf(",")&&(t=t.split(",")[0])),pr[t]&&t!=="transform"?(s=yo(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:$l(si(e,Xn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=jl[t]&&jl[t](e,t,n)||si(e,t)||Fm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Xr(e,t,s,n)+n:s},fT=function(e,t,n,r){if(!n||n==="none"){var s=xa(t,e,1),a=s&&si(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=si(e,"borderTopColor"))}var o=new Wn(this._pt,e.style,t,0,1,s_),l=0,u=0,c,h,d,f,_,g,p,m,b,y,S,A;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=si(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=si(e,t)||r,g?e.style[t]=g:Wr(e,t)),c=[n,r],Zm(c),n=c[0],r=c[1],d=n.match(Qs)||[],A=r.match(Qs)||[],A.length){for(;h=Qs.exec(r);)p=h[0],b=r.substring(l,h.index),_?_=(_+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(_=1),p!==(g=d[u++]||"")&&(f=parseFloat(g)||0,S=g.substr((f+"").length),p.charAt(1)==="="&&(p=sa(f,p)+S),m=parseFloat(p),y=p.substr((m+"").length),l=Qs.lastIndex-y.length,y||(y=y||oi.units[t]||S,l===r.length&&(r+=y,o.e+=y)),S!==y&&(f=Xr(e,t,g,y)||0),o._pt={_next:o._pt,p:b||u===1?b:",",s:f,c:m-f,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?u_:l_;return Tm.test(r)&&(o.e=0),this._pt=o,o},Af={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},pT=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Af[n]||n,t[1]=Af[r]||r,t.join(" ")},mT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,a=n._gsap,o,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)o=s[u],pr[o]&&(l=1,o=o==="transformOrigin"?Xn:kt),Wr(n,o);l&&(Wr(n,kt),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",yo(n,1),a.uncache=1,c_(r)))}},jl={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Wn(e._pt,t,n,0,0,mT);return a.u=r,a.pr=-10,a.tween=s,e._props.push(n),1}}},Eo=[1,0,0,1,0,0],m_={},__=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Pf=function(e){var t=si(e,kt);return __(t)?Eo:t.substr(7).match(Cm).map(Yt)},Vd=function(e,t){var n=e._gsap||cs(e),r=e.style,s=Pf(e),a,o,l,u;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Eo:s):(s===Eo&&!e.offsetParent&&e!==aa&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,o=e.nextElementSibling,aa.appendChild(e)),s=Pf(e),l?r.display=l:Wr(e,"display"),u&&(o?a.insertBefore(e,o):a?a.appendChild(e):aa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Nc=function(e,t,n,r,s,a){var o=e._gsap,l=s||Vd(e,!0),u=o.xOrigin||0,c=o.yOrigin||0,h=o.xOffset||0,d=o.yOffset||0,f=l[0],_=l[1],g=l[2],p=l[3],m=l[4],b=l[5],y=t.split(" "),S=parseFloat(y[0])||0,A=parseFloat(y[1])||0,C,M,v,w;n?l!==Eo&&(M=f*p-_*g)&&(v=S*(p/M)+A*(-g/M)+(g*b-p*m)/M,w=S*(-_/M)+A*(f/M)-(f*b-_*m)/M,S=v,A=w):(C=f_(e),S=C.x+(~y[0].indexOf("%")?S/100*C.width:S),A=C.y+(~(y[1]||y[0]).indexOf("%")?A/100*C.height:A)),r||r!==!1&&o.smooth?(m=S-u,b=A-c,o.xOffset=h+(m*f+b*g)-m,o.yOffset=d+(m*_+b*p)-b):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=A,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Xn]="0px 0px",a&&(Nr(a,o,"xOrigin",u,S),Nr(a,o,"yOrigin",c,A),Nr(a,o,"xOffset",h,o.xOffset),Nr(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+A)},yo=function(e,t){var n=e._gsap||new Qm(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),u=si(e,Xn)||"0",c,h,d,f,_,g,p,m,b,y,S,A,C,M,v,w,R,F,N,H,T,P,U,I,z,j,L,ae,pe,Ge,Oe,Pe;return c=h=d=g=p=m=b=y=S=0,f=_=1,n.svg=!!(e.getCTM&&p_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[kt]!=="none"?l[kt]:"")),r.scale=r.rotate=r.translate="none"),M=Vd(e,n.svg),n.svg&&(n.uncache?(z=e.getBBox(),u=n.xOrigin-z.x+"px "+(n.yOrigin-z.y)+"px",I=""):I=!t&&e.getAttribute("data-svg-origin"),Nc(e,I||u,!!I||n.originIsAbsolute,n.smooth!==!1,M)),A=n.xOrigin||0,C=n.yOrigin||0,M!==Eo&&(F=M[0],N=M[1],H=M[2],T=M[3],c=P=M[4],h=U=M[5],M.length===6?(f=Math.sqrt(F*F+N*N),_=Math.sqrt(T*T+H*H),g=F||N?Ys(N,F)*ns:0,b=H||T?Ys(H,T)*ns+g:0,b&&(_*=Math.abs(Math.cos(b*oa))),n.svg&&(c-=A-(A*F+C*H),h-=C-(A*N+C*T))):(Pe=M[6],Ge=M[7],L=M[8],ae=M[9],pe=M[10],Oe=M[11],c=M[12],h=M[13],d=M[14],v=Ys(Pe,pe),p=v*ns,v&&(w=Math.cos(-v),R=Math.sin(-v),I=P*w+L*R,z=U*w+ae*R,j=Pe*w+pe*R,L=P*-R+L*w,ae=U*-R+ae*w,pe=Pe*-R+pe*w,Oe=Ge*-R+Oe*w,P=I,U=z,Pe=j),v=Ys(-H,pe),m=v*ns,v&&(w=Math.cos(-v),R=Math.sin(-v),I=F*w-L*R,z=N*w-ae*R,j=H*w-pe*R,Oe=T*R+Oe*w,F=I,N=z,H=j),v=Ys(N,F),g=v*ns,v&&(w=Math.cos(v),R=Math.sin(v),I=F*w+N*R,z=P*w+U*R,N=N*w-F*R,U=U*w-P*R,F=I,P=z),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),f=Yt(Math.sqrt(F*F+N*N+H*H)),_=Yt(Math.sqrt(U*U+Pe*Pe)),v=Ys(P,U),b=Math.abs(v)>2e-4?v*ns:0,S=Oe?1/(Oe<0?-Oe:Oe):0),n.svg&&(I=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!__(si(e,kt)),I&&e.setAttribute("transform",I))),Math.abs(b)>90&&Math.abs(b)<270&&(s?(f*=-1,b+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,b+=b<=0?180:-180)),t=t||n.uncache,n.x=c-((n.xPercent=c&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Yt(f),n.scaleY=Yt(_),n.rotation=Yt(g)+o,n.rotationX=Yt(p)+o,n.rotationY=Yt(m)+o,n.skewX=b+o,n.skewY=y+o,n.transformPerspective=S+a,(n.zOrigin=parseFloat(u.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Xn]=$l(u)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?gT:h_?g_:_T,n.uncache=0,n},$l=function(e){return(e=e.split(" "))[0]+" "+e[1]},rc=function(e,t,n){var r=Mn(t);return Yt(parseFloat(t)+parseFloat(Xr(e,"x",n+"px",r)))+r},_T=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,g_(e,t)},Qr="0deg",Ba="0px",es=") ",g_=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,u=n.rotation,c=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,b=n.target,y=n.zOrigin,S="",A=m==="auto"&&e&&e!==1||m===!0;if(y&&(h!==Qr||c!==Qr)){var C=parseFloat(c)*oa,M=Math.sin(C),v=Math.cos(C),w;C=parseFloat(h)*oa,w=Math.cos(C),a=rc(b,a,M*w*-y),o=rc(b,o,-Math.sin(C)*-y),l=rc(b,l,v*w*-y+y)}p!==Ba&&(S+="perspective("+p+es),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(A||a!==Ba||o!==Ba||l!==Ba)&&(S+=l!==Ba||A?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+es),u!==Qr&&(S+="rotate("+u+es),c!==Qr&&(S+="rotateY("+c+es),h!==Qr&&(S+="rotateX("+h+es),(d!==Qr||f!==Qr)&&(S+="skew("+d+", "+f+es),(_!==1||g!==1)&&(S+="scale("+_+", "+g+es),b.style[kt]=S||"translate(0, 0)"},gT=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,u=n.skewX,c=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,b=n.forceCSS,y=parseFloat(a),S=parseFloat(o),A,C,M,v,w;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=oa,u*=oa,A=Math.cos(l)*h,C=Math.sin(l)*h,M=Math.sin(l-u)*-d,v=Math.cos(l-u)*d,u&&(c*=oa,w=Math.tan(u-c),w=Math.sqrt(1+w*w),M*=w,v*=w,c&&(w=Math.tan(c),w=Math.sqrt(1+w*w),A*=w,C*=w)),A=Yt(A),C=Yt(C),M=Yt(M),v=Yt(v)):(A=h,v=d,C=M=0),(y&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(y=Xr(f,"x",a,"px"),S=Xr(f,"y",o,"px")),(_||g||p||m)&&(y=Yt(y+_-(_*A+g*M)+p),S=Yt(S+g-(_*C+g*v)+m)),(r||s)&&(w=f.getBBox(),y=Yt(y+r/100*w.width),S=Yt(S+s/100*w.height)),w="matrix("+A+","+C+","+M+","+v+","+y+","+S+")",f.setAttribute("transform",w),b&&(f.style[kt]=w)},vT=function(e,t,n,r,s){var a=360,o=_n(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ns:1),u=l-r,c=r+u+"deg",h,d;return o&&(h=s.split("_")[1],h==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),h==="cw"&&u<0?u=(u+a*wf)%a-~~(u/a)*a:h==="ccw"&&u>0&&(u=(u-a*wf)%a-~~(u/a)*a)),e._pt=d=new Wn(e._pt,t,n,r,u,eT),d.e=c,d.u="deg",e._props.push(n),d},Rf=function(e,t){for(var n in t)e[n]=t[n];return e},xT=function(e,t,n){var r=Rf({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,u,c,h,d,f,_;r.svg?(u=n.getAttribute("transform"),n.setAttribute("transform",""),a[kt]=t,o=yo(n,1),Wr(n,kt),n.setAttribute("transform",u)):(u=getComputedStyle(n)[kt],a[kt]=t,o=yo(n,1),a[kt]=u);for(l in pr)u=r[l],c=o[l],u!==c&&s.indexOf(l)<0&&(f=Mn(u),_=Mn(c),h=f!==_?Xr(n,l,u,_):parseFloat(u),d=parseFloat(c),e._pt=new Wn(e._pt,o,l,h,d-h,Fc),e._pt.u=_||0,e._props.push(l));Rf(o,r)};Hn("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",a=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(o){return e<2?i+o:"border"+o+i});jl[e>1?"border"+i:i]=function(o,l,u,c,h){var d,f;if(arguments.length<4)return d=a.map(function(_){return ir(o,_,u)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(c+"").split(" "),f={},a.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),o.init(l,f,h)}});var v_={name:"css",register:Ic,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var a=this._props,o=e.style,l=n.vars.startAt,u,c,h,d,f,_,g,p,m,b,y,S,A,C,M,v,w;Od||Ic(),this.styles=this.styles||d_(e),v=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(c=t[g],!(ei[g]&&e_(g,t,n,r,e,s)))){if(f=typeof c,_=jl[g],f==="function"&&(c=c.call(n,r,e,s),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=xo(c)),_)_(this,e,g,c,n)&&(M=1);else if(g.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(g)+"").trim(),c+="",Vr.lastIndex=0,Vr.test(u)||(p=Mn(u),m=Mn(c),m?p!==m&&(u=Xr(e,g,u,m)+m):p&&(c+=p)),this.add(o,"setProperty",u,c,r,s,0,0,g),a.push(g),v.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(u=typeof l[g]=="function"?l[g].call(n,r,e,s):l[g],_n(u)&&~u.indexOf("random(")&&(u=xo(u)),Mn(u+"")||u==="auto"||(u+=oi.units[g]||Mn(ir(e,g))||""),(u+"").charAt(1)==="="&&(u=ir(e,g))):u=ir(e,g),d=parseFloat(u),b=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),b&&(c=c.substr(2)),h=parseFloat(c),g in Vi&&(g==="autoAlpha"&&(d===1&&ir(e,"visibility")==="hidden"&&h&&(d=0),v.push("visibility",0,o.visibility),Nr(this,o,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Vi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in pr,y){if(this.styles.save(g),w=c,f==="string"&&c.substring(0,6)==="var(--"){if(c=si(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=c,c=si(e,"perspective"),R?e.style.perspective=R:Wr(e,"perspective")}h=parseFloat(c)}if(S||(A=e._gsap,A.renderTransform&&!t.parseTransform||yo(e,t.parseTransform),C=t.smoothOrigin!==!1&&A.smooth,S=this._pt=new Wn(this._pt,o,kt,0,1,A.renderTransform,A,0,-1),S.dep=1),g==="scale")this._pt=new Wn(this._pt,A,"scaleY",A.scaleY,(b?sa(A.scaleY,b+h):h)-A.scaleY||0,Fc),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){v.push(Xn,0,o[Xn]),c=pT(c),A.svg?Nc(e,c,0,C,0,this):(m=parseFloat(c.split(" ")[2])||0,m!==A.zOrigin&&Nr(this,A,"zOrigin",A.zOrigin,m),Nr(this,o,g,$l(u),$l(c)));continue}else if(g==="svgOrigin"){Nc(e,c,1,C,0,this);continue}else if(g in m_){vT(this,A,g,d,b?sa(d,b+c):c);continue}else if(g==="smoothOrigin"){Nr(this,A,"smooth",A.smooth,c);continue}else if(g==="force3D"){A[g]=c;continue}else if(g==="transform"){xT(this,c,e);continue}}else g in o||(g=xa(g)||g);if(y||(h||h===0)&&(d||d===0)&&!QC.test(c)&&g in o)p=(u+"").substr((d+"").length),h||(h=0),m=Mn(c)||(g in oi.units?oi.units[g]:p),p!==m&&(d=Xr(e,g,u,m)),this._pt=new Wn(this._pt,y?A:o,g,d,(b?sa(d,b+h):h)-d,!y&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?iT:Fc),this._pt.u=m||0,y&&w!==c?(this._pt.b=u,this._pt.e=w,this._pt.r=nT):p!==m&&m!=="%"&&(this._pt.b=u,this._pt.r=tT);else if(g in o)fT.call(this,e,g,u,b?b+c:c);else if(g in e)this.add(e,g,u||e[g],b?b+c:c,r,s);else if(g!=="parseTransform"){Td(g,c);continue}y||(g in o?v.push(g,0,o[g]):typeof e[g]=="function"?v.push(g,2,e[g]()):v.push(g,1,u||e[g])),a.push(g)}}M&&a_(this)},render:function(e,t){if(t.tween._time||!Bd())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ir,aliases:Vi,getSetter:function(e,t,n){var r=Vi[t];return r&&r.indexOf(",")<0&&(t=r),t in pr&&t!==Xn&&(e._gsap.x||ir(e,"x"))?n&&yf===n?t==="scale"?oT:aT:(yf=n||{})&&(t==="scale"?lT:uT):e.style&&!wd(e.style[t])?rT:~t.indexOf("-")?sT:Nd(e,t)},core:{_removeProperty:Wr,_getMatrix:Vd}};Yn.utils.checkPrefix=xa;Yn.core.getStyleSaver=d_;(function(i,e,t,n){var r=Hn(i+","+e+","+t,function(s){pr[s]=1});Hn(e,function(s){oi.units[s]="deg",m_[s]=1}),Vi[r[13]]=i+","+e,Hn(n,function(s){var a=s.split(":");Vi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){oi.units[i]="px"});Yn.registerPlugin(v_);var Pr=Yn.registerPlugin(v_)||Yn;Pr.core.Tween;function bT(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function ST(i,e,t){return e&&bT(i.prototype,e),i}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var gn,Al,ii,Ur,Or,la,x_,is,ua,b_,ar,Ti,S_,E_=function(){return gn||typeof window<"u"&&(gn=window.gsap)&&gn.registerPlugin&&gn},y_=1,ta=[],rt=[],Wi=[],Qa=Date.now,Uc=function(e,t){return t},ET=function(){var e=ua.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,rt),r.push.apply(r,Wi),rt=n,Wi=r,Uc=function(a,o){return t[a](o)}},zr=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},eo=function(e){return!!~b_.indexOf(e)},Pn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},An=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},dl="scrollLeft",hl="scrollTop",Oc=function(){return ar&&ar.isPressed||rt.cache++},Kl=function(e,t){var n=function r(s){if(s||s===0){y_&&(ii.history.scrollRestoration="manual");var a=ar&&ar.isPressed;s=r.v=Math.round(s)||(ar&&ar.iOS?1:0),e(s),r.cacheID=rt.cache,a&&Uc("ss",s)}else(t||rt.cache!==r.cacheID||Uc("ref"))&&(r.cacheID=rt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Nn={s:dl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Kl(function(i){return arguments.length?ii.scrollTo(i,an.sc()):ii.pageXOffset||Ur[dl]||Or[dl]||la[dl]||0})},an={s:hl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Kl(function(i){return arguments.length?ii.scrollTo(Nn.sc(),i):ii.pageYOffset||Ur[hl]||Or[hl]||la[hl]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||gn.utils.toArray)(e)[0]||(typeof e=="string"&&gn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},yT=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},qr=function(e,t){var n=t.s,r=t.sc;eo(e)&&(e=Ur.scrollingElement||Or);var s=rt.indexOf(e),a=r===an.sc?1:2;!~s&&(s=rt.push(e)-1),rt[s+a]||Pn(e,"scroll",Oc);var o=rt[s+a],l=o||(rt[s+a]=Kl(zr(e,n),!0)||(eo(e)?r:Kl(function(u){return arguments.length?e[n]=u:e[n]})));return l.target=e,o||(l.smooth=gn.getProperty(e,"scrollBehavior")==="smooth"),l},Bc=function(e,t,n){var r=e,s=e,a=Qa(),o=a,l=t||50,u=Math.max(500,l*3),c=function(_,g){var p=Qa();g||p-a>l?(s=r,r=_,o=a,a=p):n?r+=_:r=s+(_-s)/(p-o)*(a-o)},h=function(){s=r=n?0:r,o=a=0},d=function(_){var g=o,p=s,m=Qa();return(_||_===0)&&_!==r&&c(_),a===o||m-o>u?0:(r+(n?p:-p))/((n?m:a)-g)*1e3};return{update:c,reset:h,getVelocity:d}},ka=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Ff=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},w_=function(){ua=gn.core.globals().ScrollTrigger,ua&&ua.core&&ET()},M_=function(e){return gn=e||E_(),!Al&&gn&&typeof document<"u"&&document.body&&(ii=window,Ur=document,Or=Ur.documentElement,la=Ur.body,b_=[ii,Ur,Or,la],gn.utils.clamp,S_=gn.core.context||function(){},is="onpointerenter"in la?"pointer":"mouse",x_=$t.isTouch=ii.matchMedia&&ii.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ii||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ti=$t.eventTypes=("ontouchstart"in Or?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Or?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return y_=0},500),Al=1),ua||w_(),Al};Nn.op=an;rt.cache=0;var $t=(function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Al||M_(gn)||console.warn("Please gsap.registerPlugin(Observer)"),ua||w_();var r=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,u=n.debounce,c=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,g=n.event,p=n.onDragStart,m=n.onDragEnd,b=n.onDrag,y=n.onPress,S=n.onRelease,A=n.onRight,C=n.onLeft,M=n.onUp,v=n.onDown,w=n.onChangeX,R=n.onChangeY,F=n.onChange,N=n.onToggleX,H=n.onToggleY,T=n.onHover,P=n.onHoverEnd,U=n.onMove,I=n.ignoreCheck,z=n.isNormalizer,j=n.onGestureStart,L=n.onGestureEnd,ae=n.onWheel,pe=n.onEnable,Ge=n.onDisable,Oe=n.onClick,Pe=n.scrollSpeed,K=n.capture,le=n.allowClicks,re=n.lockAxis,Me=n.onLockAxis;this.target=o=kn(o)||Or,this.vars=n,f&&(f=gn.utils.toArray(f)),r=r||1e-9,s=s||0,_=_||1,Pe=Pe||1,a=a||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(ii.getComputedStyle(la).lineHeight)||22);var Le,Ce,Ye,Ee,Ie,Re,Be,X=this,st=0,Ut=0,B=n.passive||!c&&n.passive!==!1,$e=qr(o,Nn),Xe=qr(o,an),ot=$e(),me=Xe(),Ze=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ti[0]==="pointerdown",D=eo(o),x=o.ownerDocument||Ur,V=[0,0,0],Z=[0,0,0],ee=0,he=function(){return ee=Qa()},ne=function(de,ke){return(X.event=de)&&f&&yT(de.target,f)||ke&&Ze&&de.pointerType!=="touch"||I&&I(de,ke)},$=function(){X._vx.reset(),X._vy.reset(),Ce.pause(),h&&h(X)},Q=function(){var de=X.deltaX=Ff(V),ke=X.deltaY=Ff(Z),ie=Math.abs(de)>=r,Ve=Math.abs(ke)>=r;F&&(ie||Ve)&&F(X,de,ke,V,Z),ie&&(A&&X.deltaX>0&&A(X),C&&X.deltaX<0&&C(X),w&&w(X),N&&X.deltaX<0!=st<0&&N(X),st=X.deltaX,V[0]=V[1]=V[2]=0),Ve&&(v&&X.deltaY>0&&v(X),M&&X.deltaY<0&&M(X),R&&R(X),H&&X.deltaY<0!=Ut<0&&H(X),Ut=X.deltaY,Z[0]=Z[1]=Z[2]=0),(Ee||Ye)&&(U&&U(X),Ye&&(p&&Ye===1&&p(X),b&&b(X),Ye=0),Ee=!1),Re&&!(Re=!1)&&Me&&Me(X),Ie&&(ae(X),Ie=!1),Le=0},ge=function(de,ke,ie){V[ie]+=de,Z[ie]+=ke,X._vx.update(de),X._vy.update(ke),u?Le||(Le=requestAnimationFrame(Q)):Q()},we=function(de,ke){re&&!Be&&(X.axis=Be=Math.abs(de)>Math.abs(ke)?"x":"y",Re=!0),Be!=="y"&&(V[2]+=de,X._vx.update(de,!0)),Be!=="x"&&(Z[2]+=ke,X._vy.update(ke,!0)),u?Le||(Le=requestAnimationFrame(Q)):Q()},fe=function(de){if(!ne(de,1)){de=ka(de,c);var ke=de.clientX,ie=de.clientY,Ve=ke-X.x,Ae=ie-X.y,He=X.isDragging;X.x=ke,X.y=ie,(He||(Ve||Ae)&&(Math.abs(X.startX-ke)>=s||Math.abs(X.startY-ie)>=s))&&(Ye||(Ye=He?2:1),He||(X.isDragging=!0),we(Ve,Ae))}},ue=X.onPress=function(se){ne(se,1)||se&&se.button||(X.axis=Be=null,Ce.pause(),X.isPressed=!0,se=ka(se),st=Ut=0,X.startX=X.x=se.clientX,X.startY=X.y=se.clientY,X._vx.reset(),X._vy.reset(),Pn(z?o:x,Ti[1],fe,B,!0),X.deltaX=X.deltaY=0,y&&y(X))},_e=X.onRelease=function(se){if(!ne(se,1)){An(z?o:x,Ti[1],fe,!0);var de=!isNaN(X.y-X.startY),ke=X.isDragging,ie=ke&&(Math.abs(X.x-X.startX)>3||Math.abs(X.y-X.startY)>3),Ve=ka(se);!ie&&de&&(X._vx.reset(),X._vy.reset(),c&&le&&gn.delayedCall(.08,function(){if(Qa()-ee>300&&!se.defaultPrevented){if(se.target.click)se.target.click();else if(x.createEvent){var Ae=x.createEvent("MouseEvents");Ae.initMouseEvent("click",!0,!0,ii,1,Ve.screenX,Ve.screenY,Ve.clientX,Ve.clientY,!1,!1,!1,!1,0,null),se.target.dispatchEvent(Ae)}}})),X.isDragging=X.isGesturing=X.isPressed=!1,h&&ke&&!z&&Ce.restart(!0),Ye&&Q(),m&&ke&&m(X),S&&S(X,ie)}},ze=function(de){return de.touches&&de.touches.length>1&&(X.isGesturing=!0)&&j(de,X.isDragging)},qe=function(){return(X.isGesturing=!1)||L(X)},O=function(de){if(!ne(de)){var ke=$e(),ie=Xe();ge((ke-ot)*Pe,(ie-me)*Pe,1),ot=ke,me=ie,h&&Ce.restart(!0)}},oe=function(de){if(!ne(de)){de=ka(de,c),ae&&(Ie=!0);var ke=(de.deltaMode===1?l:de.deltaMode===2?ii.innerHeight:1)*_;ge(de.deltaX*ke,de.deltaY*ke,0),h&&!z&&Ce.restart(!0)}},J=function(de){if(!ne(de)){var ke=de.clientX,ie=de.clientY,Ve=ke-X.x,Ae=ie-X.y;X.x=ke,X.y=ie,Ee=!0,h&&Ce.restart(!0),(Ve||Ae)&&we(Ve,Ae)}},xe=function(de){X.event=de,T(X)},ce=function(de){X.event=de,P(X)},te=function(de){return ne(de)||ka(de,c)&&Oe(X)};Ce=X._dc=gn.delayedCall(d||.25,$).pause(),X.deltaX=X.deltaY=0,X._vx=Bc(0,50,!0),X._vy=Bc(0,50,!0),X.scrollX=$e,X.scrollY=Xe,X.isDragging=X.isGesturing=X.isPressed=!1,S_(this),X.enable=function(se){return X.isEnabled||(Pn(D?x:o,"scroll",Oc),a.indexOf("scroll")>=0&&Pn(D?x:o,"scroll",O,B,K),a.indexOf("wheel")>=0&&Pn(o,"wheel",oe,B,K),(a.indexOf("touch")>=0&&x_||a.indexOf("pointer")>=0)&&(Pn(o,Ti[0],ue,B,K),Pn(x,Ti[2],_e),Pn(x,Ti[3],_e),le&&Pn(o,"click",he,!0,!0),Oe&&Pn(o,"click",te),j&&Pn(x,"gesturestart",ze),L&&Pn(x,"gestureend",qe),T&&Pn(o,is+"enter",xe),P&&Pn(o,is+"leave",ce),U&&Pn(o,is+"move",J)),X.isEnabled=!0,X.isDragging=X.isGesturing=X.isPressed=Ee=Ye=!1,X._vx.reset(),X._vy.reset(),ot=$e(),me=Xe(),se&&se.type&&ue(se),pe&&pe(X)),X},X.disable=function(){X.isEnabled&&(ta.filter(function(se){return se!==X&&eo(se.target)}).length||An(D?x:o,"scroll",Oc),X.isPressed&&(X._vx.reset(),X._vy.reset(),An(z?o:x,Ti[1],fe,!0)),An(D?x:o,"scroll",O,K),An(o,"wheel",oe,K),An(o,Ti[0],ue,K),An(x,Ti[2],_e),An(x,Ti[3],_e),An(o,"click",he,!0),An(o,"click",te),An(x,"gesturestart",ze),An(x,"gestureend",qe),An(o,is+"enter",xe),An(o,is+"leave",ce),An(o,is+"move",J),X.isEnabled=X.isPressed=X.isDragging=!1,Ge&&Ge(X))},X.kill=X.revert=function(){X.disable();var se=ta.indexOf(X);se>=0&&ta.splice(se,1),ar===X&&(ar=0)},ta.push(X),z&&eo(o)&&(ar=X),X.enable(g)},ST(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i})();$t.version="3.15.0";$t.create=function(i){return new $t(i)};$t.register=M_;$t.getAll=function(){return ta.slice()};$t.getById=function(i){return ta.filter(function(e){return e.vars.id===i})[0]};E_()&&gn.registerPlugin($t);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var De,Zs,it,xt,ti,gt,zd,Zl,wo,to,Xa,fl,yn,cu,kc,Ln,Lf,If,Js,C_,sc,T_,Fn,Vc,D_,A_,Ar,zc,Gd,ca,Hd,no,Gc,ac,pl=1,wn=Date.now,oc=wn(),yi=0,qa=0,Nf=function(e,t,n){var r=Qn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Uf=function(e,t){return t&&(!Qn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},wT=function i(){return qa&&requestAnimationFrame(i)},Of=function(){return cu=1},Bf=function(){return cu=0},Ui=function(e){return e},Ya=function(e){return Math.round(e*1e5)/1e5||0},P_=function(){return typeof window<"u"},R_=function(){return De||P_()&&(De=window.gsap)&&De.registerPlugin&&De},Ss=function(e){return!!~zd.indexOf(e)},F_=function(e){return(e==="Height"?Hd:it["inner"+e])||ti["client"+e]||gt["client"+e]},L_=function(e){return zr(e,"getBoundingClientRect")||(Ss(e)?function(){return Il.width=it.innerWidth,Il.height=Hd,Il}:function(){return rr(e)})},MT=function(e,t,n){var r=n.d,s=n.d2,a=n.a;return(a=zr(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?F_(s):e["client"+s])||0}},CT=function(e,t){return!t||~Wi.indexOf(e)?L_(e):function(){return Il}},zi=function(e,t){var n=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=zr(e,n))?a()-L_(e)()[s]:Ss(e)?(ti[n]||gt[n])-F_(r):e[n]-e["offset"+r])},ml=function(e,t){for(var n=0;n<Js.length;n+=3)(!t||~t.indexOf(Js[n+1]))&&e(Js[n],Js[n+1],Js[n+2])},Qn=function(e){return typeof e=="string"},Cn=function(e){return typeof e=="function"},ja=function(e){return typeof e=="number"},rs=function(e){return typeof e=="object"},Va=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},js=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},$s=Math.abs,I_="left",N_="top",Wd="right",Xd="bottom",ps="width",ms="height",io="Right",ro="Left",so="Top",ao="Bottom",Qt="padding",vi="margin",ba="Width",qd="Height",sn="px",xi=function(e){return it.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},TT=function(e){var t=xi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},kf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},rr=function(e,t){var n=t&&xi(e)[kc]!=="matrix(1, 0, 0, 1, 0, 0)"&&De.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Jl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},U_=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},DT=function(e){return function(t){return De.utils.snap(U_(e),t)}},Yd=function(e){var t=De.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<n.length;o++)if(n[o]>=r)return n[o];return n[o-1]}else for(o=n.length,r+=a;o--;)if(n[o]<=r)return n[o];return n[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},AT=function(e){return function(t,n){return Yd(U_(e))(t,n.direction)}},_l=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},mn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},pn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},gl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Vf={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},vl={toggleActions:"play",anticipatePin:0},Ql={top:0,left:0,center:.5,bottom:1,right:1},Pl=function(e,t){if(Qn(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Ql?Ql[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},xl=function(e,t,n,r,s,a,o,l){var u=s.startColor,c=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,_=xt.createElement("div"),g=Ss(n)||zr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=g?gt:n.tagName==="IFRAME"?n.contentDocument.body:n,b=e.indexOf("start")!==-1,y=b?u:c,S="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(S+=(r===an?Wd:Xd)+":"+(a+parseFloat(d))+"px;"),o&&(S+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=b,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=S,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+r.op.d2],Rl(_,0,r,b),_},Rl=function(e,t,n,r){var s={display:"block"},a=n[r?"os2":"p2"],o=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+a+ba]=1,s["border"+o+ba]=0,s[n.p]=t+"px",De.set(e,s)},et=[],Hc={},Mo,zf=function(){return wn()-yi>34&&(Mo||(Mo=requestAnimationFrame(cr)))},Ks=function(){(!Fn||!Fn.isPressed||Fn.startX>gt.clientWidth)&&(rt.cache++,Fn?Mo||(Mo=requestAnimationFrame(cr)):cr(),yi||ys("scrollStart"),yi=wn())},lc=function(){A_=it.innerWidth,D_=it.innerHeight},$a=function(e){rt.cache++,(e===!0||!yn&&!T_&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!Vc||A_!==it.innerWidth||Math.abs(it.innerHeight-D_)>it.innerHeight*.25))&&Zl.restart(!0)},Es={},PT=[],O_=function i(){return pn(at,"scrollEnd",i)||os(!0)},ys=function(e){return Es[e]&&Es[e].map(function(t){return t()})||PT},Jn=[],B_=function(e){for(var t=0;t<Jn.length;t+=5)(!e||Jn[t+4]&&Jn[t+4].query===e)&&(Jn[t].style.cssText=Jn[t+1],Jn[t].getBBox&&Jn[t].setAttribute("transform",Jn[t+2]||""),Jn[t+3].uncache=1)},k_=function(){return rt.forEach(function(e){return Cn(e)&&++e.cacheID&&(e.rec=e())})},jd=function(e,t){var n;for(Ln=0;Ln<et.length;Ln++)n=et[Ln],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));no=!0,t&&B_(t),t||ys("revert")},V_=function(e,t){rt.cache++,(t||!In)&&rt.forEach(function(n){return Cn(n)&&n.cacheID++&&(n.rec=0)}),Qn(e)&&(it.history.scrollRestoration=Gd=e)},In,_s=0,Gf,RT=function(){if(Gf!==_s){var e=Gf=_s;requestAnimationFrame(function(){return e===_s&&os(!0)})}},z_=function(){gt.appendChild(ca),Hd=!Fn&&ca.offsetHeight||it.innerHeight,gt.removeChild(ca)},Hf=function(e){return wo(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},os=function(e,t){if(ti=xt.documentElement,gt=xt.body,zd=[it,xt,ti,gt],yi&&!e&&!no){mn(at,"scrollEnd",O_);return}z_(),In=at.isRefreshing=!0,no||k_();var n=ys("refreshInit");C_&&at.sort(),t||jd(),rt.forEach(function(r){Cn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),et.slice(0).forEach(function(r){return r.refresh()}),no=!1,et.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),Gc=1,Hf(!0),et.forEach(function(r){var s=zi(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),Hf(!1),Gc=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),rt.forEach(function(r){Cn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),V_(Gd,1),Zl.pause(),_s++,In=2,cr(2),et.forEach(function(r){return Cn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),In=at.isRefreshing=!1,ys("refresh")},Wc=0,Fl=1,oo,cr=function(e){if(e===2||!In&&!no){at.isUpdating=!0,oo&&oo.update(0);var t=et.length,n=wn(),r=n-oc>=50,s=t&&et[0].scroll();if(Fl=Wc>s?-1:1,In||(Wc=s),r&&(yi&&!cu&&n-yi>200&&(yi=0,ys("scrollEnd")),Xa=oc,oc=n),Fl<0){for(Ln=t;Ln-- >0;)et[Ln]&&et[Ln].update(0,r);Fl=1}else for(Ln=0;Ln<t;Ln++)et[Ln]&&et[Ln].update(0,r);at.isUpdating=!1}Mo=0},Xc=[I_,N_,Xd,Wd,vi+ao,vi+io,vi+so,vi+ro,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ll=Xc.concat([ps,ms,"boxSizing","max"+ba,"max"+qd,"position",vi,Qt,Qt+so,Qt+io,Qt+ao,Qt+ro]),FT=function(e,t,n){da(n);var r=e._gsap;if(r.spacerIsNative)da(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},uc=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Xc.length,a=t.style,o=e.style,l;s--;)l=Xc[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Xd]=o[Wd]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[ps]=Jl(e,Nn)+sn,a[ms]=Jl(e,an)+sn,a[Qt]=o[vi]=o[N_]=o[I_]="0",da(r),o[ps]=o["max"+ba]=n[ps],o[ms]=o["max"+qd]=n[ms],o[Qt]=n[Qt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},LT=/([A-Z])/g,da=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,a;for((e.t._gsap||De.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(LT,"-$1").toLowerCase())}},bl=function(e){for(var t=Ll.length,n=e.style,r=[],s=0;s<t;s++)r.push(Ll[s],n[Ll[s]]);return r.t=e,r},IT=function(e,t,n){for(var r=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Il={left:0,top:0},Wf=function(e,t,n,r,s,a,o,l,u,c,h,d,f,_){Cn(e)&&(e=e(l)),Qn(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Pl("0"+e.substr(3),n):0));var g=f?f.time():0,p,m,b;if(f&&f.seek(0),isNaN(e)||(e=+e),ja(e))f&&(e=De.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&Rl(o,n,r,!0);else{Cn(t)&&(t=t(l));var y=(e||"0").split(" "),S,A,C,M;b=kn(t,l)||gt,S=rr(b)||{},(!S||!S.left&&!S.top)&&xi(b).display==="none"&&(M=b.style.display,b.style.display="block",S=rr(b),M?b.style.display=M:b.style.removeProperty("display")),A=Pl(y[0],S[r.d]),C=Pl(y[1]||"0",n),e=S[r.p]-u[r.p]-c+A+s-C,o&&Rl(o,C,r,n-C<20||o._isStart&&C>20),n-=n-C}if(_&&(l[_]=e||-.001,e<0&&(e=0)),a){var v=e+n,w=a._isStart;p="scroll"+r.d2,Rl(a,v,r,w&&v>20||!w&&(h?Math.max(gt[p],ti[p]):a.parentNode[p])<=v+1),h&&(u=rr(o),h&&(a.style[r.op.p]=u[r.op.p]-r.op.m-a._offset+sn))}return f&&b&&(p=rr(b),f.seek(d),m=rr(b),f._caScrollDist=p[r.p]-m[r.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},NT=/(webkit|moz|length|cssText|inset)/i,Xf=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===gt){e._stOrig=s.cssText,o=xi(e);for(a in o)!+a&&!NT.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=r}else s.cssText=e._stOrig;De.core.getCache(e).uncache=1,t.appendChild(e)}},G_=function(e,t,n){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=r,r=Math.round(a),r}},Sl=function(e,t,n){var r={};r[t.p]="+="+n,De.set(e,r)},qf=function(e,t){var n=qr(e,t),r="_scroll"+t.p2,s=function a(o,l,u,c,h){var d=a.tween,f=l.onComplete,_={};u=u||n();var g=G_(n,u,function(){d.kill(),a.tween=0});return h=c&&h||0,c=c||o-u,d&&d.kill(),l[r]=o,l.inherit=!1,l.modifiers=_,_[r]=function(){return g(u+c*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){rt.cache++,a.tween&&cr()},l.onComplete=function(){a.tween=0,f&&f.call(d)},d=a.tween=De.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},mn(e,"wheel",n.wheelHandler),at.isTouch&&mn(e,"touchmove",n.wheelHandler),s},at=(function(){function i(t,n){Zs||i.register(De)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),zc(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!qa){this.update=this.refresh=this.kill=Ui;return}n=kf(Qn(n)||ja(n)||n.nodeType?{trigger:n}:n,vl);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,_=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,b=s.onSnapComplete,y=s.once,S=s.snap,A=s.pinReparent,C=s.pinSpacer,M=s.containerAnimation,v=s.fastScrollEnd,w=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:an,F=!h&&h!==0,N=kn(n.scroller||it),H=De.core.getCache(N),T=Ss(N),P=("pinType"in n?n.pinType:zr(N,"pinType")||T&&"fixed")==="fixed",U=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],I=F&&n.toggleActions.split(" "),z="markers"in n?n.markers:vl.markers,j=T?0:parseFloat(xi(N)["border"+R.p2+ba])||0,L=this,ae=n.onRefreshInit&&function(){return n.onRefreshInit(L)},pe=MT(N,T,R),Ge=CT(N,T),Oe=0,Pe=0,K=0,le=qr(N,R),re,Me,Le,Ce,Ye,Ee,Ie,Re,Be,X,st,Ut,B,$e,Xe,ot,me,Ze,D,x,V,Z,ee,he,ne,$,Q,ge,we,fe,ue,_e,ze,qe,O,oe,J,xe,ce;if(L._startClamp=L._endClamp=!1,L._dir=R,p*=45,L.scroller=N,L.scroll=M?M.time.bind(M):le,Ce=le(),L.vars=n,r=r||n.animation,"refreshPriority"in n&&(C_=1,n.refreshPriority===-9999&&(oo=L)),H.tweenScroll=H.tweenScroll||{top:qf(N,an),left:qf(N,Nn)},L.tweenTo=re=H.tweenScroll[R.p],L.scrubDuration=function(ie){ze=ja(ie)&&ie,ze?_e?_e.duration(ie):_e=De.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ze,paused:!0,onComplete:function(){return m&&m(L)}}):(_e&&_e.progress(1).kill(),_e=0)},r&&(r.vars.lazy=!1,r._initted&&!L.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),L.animation=r.pause(),r.scrollTrigger=L,L.scrubDuration(h),fe=0,l||(l=r.vars.id)),S&&((!rs(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in gt.style&&De.set(T?[gt,ti]:N,{scrollBehavior:"auto"}),rt.forEach(function(ie){return Cn(ie)&&ie.target===(T?xt.scrollingElement||ti:N)&&(ie.smooth=!1)}),Le=Cn(S.snapTo)?S.snapTo:S.snapTo==="labels"?DT(r):S.snapTo==="labelsDirectional"?AT(r):S.directional!==!1?function(ie,Ve){return Yd(S.snapTo)(ie,wn()-Pe<500?0:Ve.direction)}:De.utils.snap(S.snapTo),qe=S.duration||{min:.1,max:2},qe=rs(qe)?to(qe.min,qe.max):to(qe,qe),O=De.delayedCall(S.delay||ze/2||.1,function(){var ie=le(),Ve=wn()-Pe<500,Ae=re.tween;if((Ve||Math.abs(L.getVelocity())<10)&&!Ae&&!cu&&Oe!==ie){var He=(ie-Ee)/$e,Kt=r&&!F?r.totalProgress():He,nt=Ve?0:(Kt-ue)/(wn()-Xa)*1e3||0,Ft=De.utils.clamp(-He,1-He,$s(nt/2)*nt/.185),Lt=He+(S.inertia===!1?0:Ft),Dt,yt,_t=S,xn=_t.onStart,At=_t.onInterrupt,cn=_t.onComplete;if(Dt=Le(Lt,L),ja(Dt)||(Dt=Lt),yt=Math.max(0,Math.round(Ee+Dt*$e)),ie<=Ie&&ie>=Ee&&yt!==ie){if(Ae&&!Ae._initted&&Ae.data<=$s(yt-ie))return;S.inertia===!1&&(Ft=Dt-He),re(yt,{duration:qe($s(Math.max($s(Lt-Kt),$s(Dt-Kt))*.185/nt/.05||0)),ease:S.ease||"power3",data:$s(yt-ie),onInterrupt:function(){return O.restart(!0)&&At&&js(L,At)},onComplete:function(){L.update(),Oe=le(),r&&!F&&(_e?_e.resetTo("totalProgress",Dt,r._tTime/r._tDur):r.progress(Dt)),fe=ue=r&&!F?r.totalProgress():L.progress,b&&b(L),cn&&js(L,cn)}},ie,Ft*$e,yt-ie-Ft*$e),xn&&js(L,xn,re.tween)}}else L.isActive&&Oe!==ie&&O.restart(!0)}).pause()),l&&(Hc[l]=L),d=L.trigger=kn(d||f!==!0&&f),ce=d&&d._gsap&&d._gsap.stRevert,ce&&(ce=ce(L)),f=f===!0?d:kn(f),Qn(o)&&(o={targets:d,className:o}),f&&(_===!1||_===vi||(_=!_&&f.parentNode&&f.parentNode.style&&xi(f.parentNode).display==="flex"?!1:Qt),L.pin=f,Me=De.core.getCache(f),Me.spacer?Xe=Me.pinState:(C&&(C=kn(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),Me.spacerIsNative=!!C,C&&(Me.spacerState=bl(C))),Me.spacer=Ze=C||xt.createElement("div"),Ze.classList.add("pin-spacer"),l&&Ze.classList.add("pin-spacer-"+l),Me.pinState=Xe=bl(f)),n.force3D!==!1&&De.set(f,{force3D:!0}),L.spacer=Ze=Me.spacer,we=xi(f),he=we[_+R.os2],x=De.getProperty(f),V=De.quickSetter(f,R.a,sn),uc(f,Ze,we),me=bl(f)),z){Ut=rs(z)?kf(z,Vf):Vf,X=xl("scroller-start",l,N,R,Ut,0),st=xl("scroller-end",l,N,R,Ut,0,X),D=X["offset"+R.op.d2];var te=kn(zr(N,"content")||N);Re=this.markerStart=xl("start",l,te,R,Ut,D,0,M),Be=this.markerEnd=xl("end",l,te,R,Ut,D,0,M),M&&(xe=De.quickSetter([Re,Be],R.a,sn)),!P&&!(Wi.length&&zr(N,"fixedMarkers")===!0)&&(TT(T?gt:N),De.set([X,st],{force3D:!0}),$=De.quickSetter(X,R.a,sn),ge=De.quickSetter(st,R.a,sn))}if(M){var se=M.vars.onUpdate,de=M.vars.onUpdateParams;M.eventCallback("onUpdate",function(){L.update(0,0,1),se&&se.apply(M,de||[])})}if(L.previous=function(){return et[et.indexOf(L)-1]},L.next=function(){return et[et.indexOf(L)+1]},L.revert=function(ie,Ve){if(!Ve)return L.kill(!0);var Ae=ie!==!1||!L.enabled,He=yn;Ae!==L.isReverted&&(Ae&&(oe=Math.max(le(),L.scroll.rec||0),K=L.progress,J=r&&r.progress()),Re&&[Re,Be,X,st].forEach(function(Kt){return Kt.style.display=Ae?"none":"block"}),Ae&&(yn=L,L.update(Ae)),f&&(!A||!L.isActive)&&(Ae?FT(f,Ze,Xe):uc(f,Ze,xi(f),ne)),Ae||L.update(Ae),yn=He,L.isReverted=Ae)},L.refresh=function(ie,Ve,Ae,He){if(!((yn||!L.enabled)&&!Ve)){if(f&&ie&&yi){mn(i,"scrollEnd",O_);return}!In&&ae&&ae(L),yn=L,re.tween&&!Ae&&(re.tween.kill(),re.tween=0),_e&&_e.pause(),g&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(be){return be.vars.immediateRender&&be.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Kt=pe(),nt=Ge(),Ft=M?M.duration():zi(N,R),Lt=$e<=.01||!$e,Dt=0,yt=He||0,_t=rs(Ae)?Ae.end:n.end,xn=n.endTrigger||d,At=rs(Ae)?Ae.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),cn=L.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,L),jn=d&&Math.max(0,et.indexOf(L))||0,Zt=jn,rn,dn,$i,Ds,hn,Wt,hi,E,k,q,G,W,ve;for(z&&rs(Ae)&&(W=De.getProperty(X,R.p),ve=De.getProperty(st,R.p));Zt-- >0;)Wt=et[Zt],Wt.end||Wt.refresh(0,1)||(yn=L),hi=Wt.pin,hi&&(hi===d||hi===f||hi===cn)&&!Wt.isReverted&&(q||(q=[]),q.unshift(Wt),Wt.revert(!0,!0)),Wt!==et[Zt]&&(jn--,Zt--);for(Cn(At)&&(At=At(L)),At=Nf(At,"start",L),Ee=Wf(At,d,Kt,R,le(),Re,X,L,nt,j,P,Ft,M,L._startClamp&&"_startClamp")||(f?-.001:0),Cn(_t)&&(_t=_t(L)),Qn(_t)&&!_t.indexOf("+=")&&(~_t.indexOf(" ")?_t=(Qn(At)?At.split(" ")[0]:"")+_t:(Dt=Pl(_t.substr(2),Kt),_t=Qn(At)?At:(M?De.utils.mapRange(0,M.duration(),M.scrollTrigger.start,M.scrollTrigger.end,Ee):Ee)+Dt,xn=d)),_t=Nf(_t,"end",L),Ie=Math.max(Ee,Wf(_t||(xn?"100% 0":Ft),xn,Kt,R,le()+Dt,Be,st,L,nt,j,P,Ft,M,L._endClamp&&"_endClamp"))||-.001,Dt=0,Zt=jn;Zt--;)Wt=et[Zt]||{},hi=Wt.pin,hi&&Wt.start-Wt._pinPush<=Ee&&!M&&Wt.end>0&&(rn=Wt.end-(L._startClamp?Math.max(0,Wt.start):Wt.start),(hi===d&&Wt.start-Wt._pinPush<Ee||hi===cn)&&isNaN(At)&&(Dt+=rn*(1-Wt.progress)),hi===f&&(yt+=rn));if(Ee+=Dt,Ie+=Dt,L._startClamp&&(L._startClamp+=Dt),L._endClamp&&!In&&(L._endClamp=Ie||-.001,Ie=Math.min(Ie,zi(N,R))),$e=Ie-Ee||(Ee-=.01)&&.001,Lt&&(K=De.utils.clamp(0,1,De.utils.normalize(Ee,Ie,oe))),L._pinPush=yt,Re&&Dt&&(rn={},rn[R.a]="+="+Dt,cn&&(rn[R.p]="-="+le()),De.set([Re,Be],rn)),f&&!(Gc&&L.end>=zi(N,R)))rn=xi(f),Ds=R===an,$i=le(),Z=parseFloat(x(R.a))+yt,!Ft&&Ie>1&&(G=(T?xt.scrollingElement||ti:N).style,G={style:G,value:G["overflow"+R.a.toUpperCase()]},T&&xi(gt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(G.style["overflow"+R.a.toUpperCase()]="scroll")),uc(f,Ze,rn),me=bl(f),dn=rr(f,!0),E=P&&qr(N,Ds?Nn:an)(),_?(ne=[_+R.os2,$e+yt+sn],ne.t=Ze,Zt=_===Qt?Jl(f,R)+$e+yt:0,Zt&&(ne.push(R.d,Zt+sn),Ze.style.flexBasis!=="auto"&&(Ze.style.flexBasis=Zt+sn)),da(ne),cn&&et.forEach(function(be){be.pin===cn&&be.vars.pinSpacing!==!1&&(be._subPinOffset=!0)}),P&&le(oe)):(Zt=Jl(f,R),Zt&&Ze.style.flexBasis!=="auto"&&(Ze.style.flexBasis=Zt+sn)),P&&(hn={top:dn.top+(Ds?$i-Ee:E)+sn,left:dn.left+(Ds?E:$i-Ee)+sn,boxSizing:"border-box",position:"fixed"},hn[ps]=hn["max"+ba]=Math.ceil(dn.width)+sn,hn[ms]=hn["max"+qd]=Math.ceil(dn.height)+sn,hn[vi]=hn[vi+so]=hn[vi+io]=hn[vi+ao]=hn[vi+ro]="0",hn[Qt]=rn[Qt],hn[Qt+so]=rn[Qt+so],hn[Qt+io]=rn[Qt+io],hn[Qt+ao]=rn[Qt+ao],hn[Qt+ro]=rn[Qt+ro],ot=IT(Xe,hn,A),In&&le(0)),r?(k=r._initted,sc(1),r.render(r.duration(),!0,!0),ee=x(R.a)-Z+$e+yt,Q=Math.abs($e-ee)>1,P&&Q&&ot.splice(ot.length-2,2),r.render(0,!0,!0),k||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),sc(0)):ee=$e,G&&(G.value?G.style["overflow"+R.a.toUpperCase()]=G.value:G.style.removeProperty("overflow-"+R.a));else if(d&&le()&&!M)for(dn=d.parentNode;dn&&dn!==gt;)dn._pinOffset&&(Ee-=dn._pinOffset,Ie-=dn._pinOffset),dn=dn.parentNode;q&&q.forEach(function(be){return be.revert(!1,!0)}),L.start=Ee,L.end=Ie,Ce=Ye=In?oe:le(),!M&&!In&&(Ce<oe&&le(oe),L.scroll.rec=0),L.revert(!1,!0),Pe=wn(),O&&(Oe=-1,O.restart(!0)),yn=0,r&&F&&(r._initted||J)&&r.progress()!==J&&r.progress(J||0,!0).render(r.time(),!0,!0),(Lt||K!==L.progress||M||g||r&&!r._initted)&&(r&&!F&&(r._initted||K||r.vars.immediateRender!==!1)&&r.totalProgress(M&&Ee<-.001&&!K?De.utils.normalize(Ee,Ie,0):K,!0),L.progress=Lt||(Ce-Ee)/$e===K?0:K),f&&_&&(Ze._pinOffset=Math.round(L.progress*ee)),_e&&_e.invalidate(),isNaN(W)||(W-=De.getProperty(X,R.p),ve-=De.getProperty(st,R.p),Sl(X,R,W),Sl(Re,R,W-(He||0)),Sl(st,R,ve),Sl(Be,R,ve-(He||0))),Lt&&!In&&L.update(),c&&!In&&!B&&(B=!0,c(L),B=!1)}},L.getVelocity=function(){return(le()-Ye)/(wn()-Xa)*1e3||0},L.endAnimation=function(){Va(L.callbackAnimation),r&&(_e?_e.progress(1):r.paused()?F||Va(r,L.direction<0,1):Va(r,r.reversed()))},L.labelToScroll=function(ie){return r&&r.labels&&(Ee||L.refresh()||Ee)+r.labels[ie]/r.duration()*$e||0},L.getTrailing=function(ie){var Ve=et.indexOf(L),Ae=L.direction>0?et.slice(0,Ve).reverse():et.slice(Ve+1);return(Qn(ie)?Ae.filter(function(He){return He.vars.preventOverlaps===ie}):Ae).filter(function(He){return L.direction>0?He.end<=Ee:He.start>=Ie})},L.update=function(ie,Ve,Ae){if(!(M&&!Ae&&!ie)){var He=In===!0?oe:L.scroll(),Kt=ie?0:(He-Ee)/$e,nt=Kt<0?0:Kt>1?1:Kt||0,Ft=L.progress,Lt,Dt,yt,_t,xn,At,cn,jn;if(Ve&&(Ye=Ce,Ce=M?le():He,S&&(ue=fe,fe=r&&!F?r.totalProgress():nt)),p&&f&&!yn&&!pl&&yi&&(!nt&&Ee<He+(He-Ye)/(wn()-Xa)*p?nt=1e-4:nt===1&&Ie>He+(He-Ye)/(wn()-Xa)*p&&(nt=.9999)),nt!==Ft&&L.enabled){if(Lt=L.isActive=!!nt&&nt<1,Dt=!!Ft&&Ft<1,At=Lt!==Dt,xn=At||!!nt!=!!Ft,L.direction=nt>Ft?1:-1,L.progress=nt,xn&&!yn&&(yt=nt&&!Ft?0:nt===1?1:Ft===1?2:3,F&&(_t=!At&&I[yt+1]!=="none"&&I[yt+1]||I[yt],jn=r&&(_t==="complete"||_t==="reset"||_t in r))),w&&(At||jn)&&(jn||h||!r)&&(Cn(w)?w(L):L.getTrailing(w).forEach(function($i){return $i.endAnimation()})),F||(_e&&!yn&&!pl?(_e._dp._time-_e._start!==_e._time&&_e.render(_e._dp._time-_e._start),_e.resetTo?_e.resetTo("totalProgress",nt,r._tTime/r._tDur):(_e.vars.totalProgress=nt,_e.invalidate().restart())):r&&r.totalProgress(nt,!!(yn&&(Pe||ie)))),f){if(ie&&_&&(Ze.style[_+R.os2]=he),!P)V(Ya(Z+ee*nt));else if(xn){if(cn=!ie&&nt>Ft&&Ie+1>He&&He+1>=zi(N,R),A)if(!ie&&(Lt||cn)){var Zt=rr(f,!0),rn=He-Ee;Xf(f,gt,Zt.top+(R===an?rn:0)+sn,Zt.left+(R===an?0:rn)+sn)}else Xf(f,Ze);da(Lt||cn?ot:me),Q&&nt<1&&Lt||V(Z+(nt===1&&!cn?ee:0))}}S&&!re.tween&&!yn&&!pl&&O.restart(!0),o&&(At||y&&nt&&(nt<1||!ac))&&wo(o.targets).forEach(function($i){return $i.classList[Lt||y?"add":"remove"](o.className)}),a&&!F&&!ie&&a(L),xn&&!yn?(F&&(jn&&(_t==="complete"?r.pause().totalProgress(1):_t==="reset"?r.restart(!0).pause():_t==="restart"?r.restart(!0):r[_t]()),a&&a(L)),(At||!ac)&&(u&&At&&js(L,u),U[yt]&&js(L,U[yt]),y&&(nt===1?L.kill(!1,1):U[yt]=0),At||(yt=nt===1?1:3,U[yt]&&js(L,U[yt]))),v&&!Lt&&Math.abs(L.getVelocity())>(ja(v)?v:2500)&&(Va(L.callbackAnimation),_e?_e.progress(1):Va(r,_t==="reverse"?1:!nt,1))):F&&a&&!yn&&a(L)}if(ge){var dn=M?He/M.duration()*(M._caScrollDist||0):He;$(dn+(X._isFlipped?1:0)),ge(dn)}xe&&xe(-He/M.duration()*(M._caScrollDist||0))}},L.enable=function(ie,Ve){L.enabled||(L.enabled=!0,mn(N,"resize",$a),T||mn(N,"scroll",Ks),ae&&mn(i,"refreshInit",ae),ie!==!1&&(L.progress=K=0,Ce=Ye=Oe=le()),Ve!==!1&&L.refresh())},L.getTween=function(ie){return ie&&re?re.tween:_e},L.setPositions=function(ie,Ve,Ae,He){if(M){var Kt=M.scrollTrigger,nt=M.duration(),Ft=Kt.end-Kt.start;ie=Kt.start+Ft*ie/nt,Ve=Kt.start+Ft*Ve/nt}L.refresh(!1,!1,{start:Uf(ie,Ae&&!!L._startClamp),end:Uf(Ve,Ae&&!!L._endClamp)},He),L.update()},L.adjustPinSpacing=function(ie){if(ne&&ie){var Ve=ne.indexOf(R.d)+1;ne[Ve]=parseFloat(ne[Ve])+ie+sn,ne[1]=parseFloat(ne[1])+ie+sn,da(ne)}},L.disable=function(ie,Ve){if(ie!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Ve||_e&&_e.pause(),oe=0,Me&&(Me.uncache=1),ae&&pn(i,"refreshInit",ae),O&&(O.pause(),re.tween&&re.tween.kill()&&(re.tween=0)),!T)){for(var Ae=et.length;Ae--;)if(et[Ae].scroller===N&&et[Ae]!==L)return;pn(N,"resize",$a),T||pn(N,"scroll",Ks)}},L.kill=function(ie,Ve){L.disable(ie,Ve),_e&&!Ve&&_e.kill(),l&&delete Hc[l];var Ae=et.indexOf(L);Ae>=0&&et.splice(Ae,1),Ae===Ln&&Fl>0&&Ln--,Ae=0,et.forEach(function(He){return He.scroller===L.scroller&&(Ae=1)}),Ae||In||(L.scroll.rec=0),r&&(r.scrollTrigger=null,ie&&r.revert({kill:!1}),Ve||r.kill()),Re&&[Re,Be,X,st].forEach(function(He){return He.parentNode&&He.parentNode.removeChild(He)}),oo===L&&(oo=0),f&&(Me&&(Me.uncache=1),Ae=0,et.forEach(function(He){return He.pin===f&&Ae++}),Ae||(Me.spacer=0)),n.onKill&&n.onKill(L)},et.push(L),L.enable(!1,!1),ce&&ce(L),r&&r.add&&!$e){var ke=L.update;L.update=function(){L.update=ke,rt.cache++,Ee||Ie||L.refresh()},De.delayedCall(.01,L.update),$e=.01,Ee=Ie=0}else L.refresh();f&&RT()},i.register=function(n){return Zs||(De=n||R_(),P_()&&window.document&&i.enable(),Zs=qa),Zs},i.defaults=function(n){if(n)for(var r in n)vl[r]=n[r];return vl},i.disable=function(n,r){qa=0,et.forEach(function(a){return a[r?"kill":"disable"](n)}),pn(it,"wheel",Ks),pn(xt,"scroll",Ks),clearInterval(fl),pn(xt,"touchcancel",Ui),pn(gt,"touchstart",Ui),_l(pn,xt,"pointerdown,touchstart,mousedown",Of),_l(pn,xt,"pointerup,touchend,mouseup",Bf),Zl.kill(),ml(pn);for(var s=0;s<rt.length;s+=3)gl(pn,rt[s],rt[s+1]),gl(pn,rt[s],rt[s+2])},i.enable=function(){if(it=window,xt=document,ti=xt.documentElement,gt=xt.body,De){if(wo=De.utils.toArray,to=De.utils.clamp,zc=De.core.context||Ui,sc=De.core.suppressOverwrites||Ui,Gd=it.history.scrollRestoration||"auto",Wc=it.pageYOffset||0,De.core.globals("ScrollTrigger",i),gt){qa=1,ca=document.createElement("div"),ca.style.height="100vh",ca.style.position="absolute",z_(),wT(),$t.register(De),i.isTouch=$t.isTouch,Ar=$t.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Vc=$t.isTouch===1,mn(it,"wheel",Ks),zd=[it,xt,ti,gt],De.matchMedia?(i.matchMedia=function(c){var h=De.matchMedia(),d;for(d in c)h.add(d,c[d]);return h},De.addEventListener("matchMediaInit",function(){k_(),jd()}),De.addEventListener("matchMediaRevert",function(){return B_()}),De.addEventListener("matchMedia",function(){os(0,1),ys("matchMedia")}),De.matchMedia().add("(orientation: portrait)",function(){return lc(),lc})):console.warn("Requires GSAP 3.11.0 or later"),lc(),mn(xt,"scroll",Ks);var n=gt.hasAttribute("style"),r=gt.style,s=r.borderTopStyle,a=De.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=rr(gt),an.m=Math.round(o.top+an.sc())||0,Nn.m=Math.round(o.left+Nn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(gt.setAttribute("style",""),gt.removeAttribute("style")),fl=setInterval(zf,250),De.delayedCall(.5,function(){return pl=0}),mn(xt,"touchcancel",Ui),mn(gt,"touchstart",Ui),_l(mn,xt,"pointerdown,touchstart,mousedown",Of),_l(mn,xt,"pointerup,touchend,mouseup",Bf),kc=De.utils.checkPrefix("transform"),Ll.push(kc),Zs=wn(),Zl=De.delayedCall(.2,os).pause(),Js=[xt,"visibilitychange",function(){var c=it.innerWidth,h=it.innerHeight;xt.hidden?(Lf=c,If=h):(Lf!==c||If!==h)&&$a()},xt,"DOMContentLoaded",os,it,"load",os,it,"resize",$a],ml(mn),et.forEach(function(c){return c.enable(0,1)}),l=0;l<rt.length;l+=3)gl(pn,rt[l],rt[l+1]),gl(pn,rt[l],rt[l+2])}else if(xt){var u=function c(){i.enable(),xt.removeEventListener("DOMContentLoaded",c)};xt.addEventListener("DOMContentLoaded",u)}}},i.config=function(n){"limitCallbacks"in n&&(ac=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(fl)||(fl=r)&&setInterval(zf,r),"ignoreMobileResize"in n&&(Vc=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ml(pn)||ml(mn,n.autoRefreshEvents||"none"),T_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=kn(n),a=rt.indexOf(s),o=Ss(s);~a&&rt.splice(a,o?6:2),r&&(o?Wi.unshift(it,r,gt,r,ti,r):Wi.unshift(s,r))},i.clearMatchMedia=function(n){et.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var a=(Qn(n)?kn(n):n).getBoundingClientRect(),o=a[s?ps:ms]*r||0;return s?a.right-o>0&&a.left+o<it.innerWidth:a.bottom-o>0&&a.top+o<it.innerHeight},i.positionInViewport=function(n,r,s){Qn(n)&&(n=kn(n));var a=n.getBoundingClientRect(),o=a[s?ps:ms],l=r==null?o/2:r in Ql?Ql[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/it.innerWidth:(a.top+l)/it.innerHeight},i.killAll=function(n){if(et.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Es.killAll||[];Es={},r.forEach(function(s){return s()})}},i})();at.version="3.15.0";at.saveStyles=function(i){return i?wo(i).forEach(function(e){if(e&&e.style){var t=Jn.indexOf(e);t>=0&&Jn.splice(t,5),Jn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),De.core.getCache(e),zc())}}):Jn};at.revert=function(i,e){return jd(!i,e)};at.create=function(i,e){return new at(i,e)};at.refresh=function(i){return i?$a(!0):(Zs||at.register())&&os(!0)};at.update=function(i){return++rt.cache&&cr(i===!0?2:0)};at.clearScrollMemory=V_;at.maxScroll=function(i,e){return zi(i,e?Nn:an)};at.getScrollFunc=function(i,e){return qr(kn(i),e?Nn:an)};at.getById=function(i){return Hc[i]};at.getAll=function(){return et.filter(function(i){return i.vars.id!=="ScrollSmoother"})};at.isScrolling=function(){return!!yi};at.snapDirectional=Yd;at.addEventListener=function(i,e){var t=Es[i]||(Es[i]=[]);~t.indexOf(e)||t.push(e)};at.removeEventListener=function(i,e){var t=Es[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};at.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,a=function(u,c){var h=[],d=[],f=De.delayedCall(r,function(){c(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),s<=h.length&&f.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Cn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Cn(s)&&(s=s(),mn(at,"refresh",function(){return s=e.batchMax()})),wo(i).forEach(function(l){var u={};for(o in n)u[o]=n[o];u.trigger=l,t.push(at.create(u))}),t};var Yf=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},cc=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+($t.isTouch?" pinch-zoom":""):"none",e===ti&&i(gt,t)},El={auto:1,scroll:1},UT=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||De.core.getCache(s),o=wn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==gt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(El[(l=xi(s)).overflowY]||El[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Ss(s)&&(El[(l=xi(s)).overflowY]||El[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},H_=function(e,t,n,r){return $t.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&UT,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&mn(xt,$t.eventTypes[0],$f,!1,!0)},onDisable:function(){return pn(xt,$t.eventTypes[0],$f,!0)}})},OT=/(input|label|select|textarea)/i,jf,$f=function(e){var t=OT.test(e.target.tagName);(t||jf)&&(e._gsapAllow=!0,jf=t)},BT=function(e){rs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,u=kn(e.target)||ti,c=De.core.globals().ScrollSmoother,h=c&&c.get(),d=Ar&&(e.content&&kn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=qr(u,an),_=qr(u,Nn),g=1,p=($t.isTouch&&it.visualViewport?it.visualViewport.scale*it.visualViewport.width:it.outerWidth)/it.innerWidth,m=0,b=Cn(r)?function(){return r(o)}:function(){return r||2.8},y,S,A=H_(u,e.type,!0,s),C=function(){return S=!1},M=Ui,v=Ui,w=function(){l=zi(u,an),v=to(Ar?1:0,l),n&&(M=to(0,zi(u,Nn))),y=_s},R=function(){d._gsap.y=Ya(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},F=function(){if(S){requestAnimationFrame(C);var z=Ya(o.deltaY/2),j=v(f.v-z);if(d&&j!==f.v+f.offset){f.offset=j-f.v;var L=Ya((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=rt.cache,cr()}return!0}f.offset&&R(),S=!0},N,H,T,P,U=function(){w(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return d&&De.set(d,{y:"+=0"}),e.ignoreCheck=function(I){return Ar&&I.type==="touchmove"&&F()||g>1.05&&I.type!=="touchstart"||o.isGesturing||I.touches&&I.touches.length>1},e.onPress=function(){S=!1;var I=g;g=Ya((it.visualViewport&&it.visualViewport.scale||1)/p),N.pause(),I!==g&&cc(u,g>1.01?!0:n?!1:"x"),H=_(),T=f(),w(),y=_s},e.onRelease=e.onGestureStart=function(I,z){if(f.offset&&R(),!z)P.restart(!0);else{rt.cache++;var j=b(),L,ae;n&&(L=_(),ae=L+j*.05*-I.velocityX/.227,j*=Yf(_,L,ae,zi(u,Nn)),N.vars.scrollX=M(ae)),L=f(),ae=L+j*.05*-I.velocityY/.227,j*=Yf(f,L,ae,zi(u,an)),N.vars.scrollY=v(ae),N.invalidate().duration(j).play(.01),(Ar&&N.vars.scrollY>=l||L>=l-1)&&De.to({},{onUpdate:U,duration:j})}a&&a(I)},e.onWheel=function(){N._ts&&N.pause(),wn()-m>1e3&&(y=0,m=wn())},e.onChange=function(I,z,j,L,ae){if(_s!==y&&w(),z&&n&&_(M(L[2]===z?H+(I.startX-I.x):_()+z-L[1])),j){f.offset&&R();var pe=ae[2]===j,Ge=pe?T+I.startY-I.y:f()+j-ae[1],Oe=v(Ge);pe&&Ge!==Oe&&(T+=Oe-Ge),f(Oe)}(j||z)&&cr()},e.onEnable=function(){cc(u,n?!1:"x"),at.addEventListener("refresh",U),mn(it,"resize",U),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),A.enable()},e.onDisable=function(){cc(u,!0),pn(it,"resize",U),at.removeEventListener("refresh",U),A.kill()},e.lockAxis=e.lockAxis!==!1,o=new $t(e),o.iOS=Ar,Ar&&!f()&&f(1),Ar&&De.ticker.add(Ui),P=o._dc,N=De.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:G_(f,f(),function(){return N.pause()})},onUpdate:cr,onComplete:P.vars.onComplete}),o};at.sort=function(i){if(Cn(i))return et.sort(i);var e=it.pageYOffset||0;return at.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+it.innerHeight}),et.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};at.observe=function(i){return new $t(i)};at.normalizeScroll=function(i){if(typeof i>"u")return Fn;if(i===!0&&Fn)return Fn.enable();if(i===!1){Fn&&Fn.kill(),Fn=i;return}var e=i instanceof $t?i:BT(i);return Fn&&Fn.target===e.target&&Fn.kill(),Ss(e.target)&&(Fn=e),e};at.core={_getVelocityProp:Bc,_inputObserver:H_,_scrollers:rt,_proxies:Wi,bridge:{ss:function(){yi||ys("scrollStart"),yi=wn()},ref:function(){return yn}}};R_()&&De.registerPlugin(at);/*!
 * strings: 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var kT=/(?:^\s+|\s+$)/g,VT=/([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;function $d(i){var e=i.nodeType,t="";if(e===1||e===9||e===11){if(typeof i.textContent=="string")return i.textContent;for(i=i.firstChild;i;i=i.nextSibling)t+=$d(i)}else if(e===3||e===4)return i.nodeValue;return t}function Ii(i,e,t,n,r){if(i+="",t&&(i=i.trim?i.trim():i.replace(kT,"")),e&&e!=="")return i.replace(/>/g,"&gt;").replace(/</g,"&lt;").split(e);for(var s=[],a=i.length,o=0,l,u;o<a;o++)u=i.charAt(o),(u.charCodeAt(0)>=55296&&u.charCodeAt(0)<=56319||i.charCodeAt(o+1)>=65024&&i.charCodeAt(o+1)<=65039)&&(l=((i.substr(o,12).split(VT)||[])[1]||"").length||2,u=i.substr(o,l),s.emoji=1,o+=l-1),s.push(r?u:u===">"?"&gt;":u==="<"?"&lt;":n&&u===" "&&(i.charAt(o-1)===" "||i.charAt(o+1)===" ")?"&nbsp;":u);return s}/*!
 * ScrambleTextPlugin 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nl=(function(){function i(t){this.chars=Ii(t),this.sets=[],this.length=50;for(var n=0;n<20;n++)this.sets[n]=Zf(80,this.chars)}var e=i.prototype;return e.grow=function(n){for(var r=0;r<20;r++)this.sets[r]+=Zf(n-this.length,this.chars);this.length=n},i})(),ls,W_,X_=function(){return ls||typeof window<"u"&&(ls=window.gsap)&&ls.registerPlugin&&ls},zT=1,Kf=/\s+/g,Zf=function(e,t){for(var n=t.length,r="";--e>-1;)r+=t[~~(Math.random()*n)];return r},qc="ABCDEFGHIJKLMNOPQRSTUVWXYZ",Jf=qc.toLowerCase(),GT={upperCase:new Nl(qc),lowerCase:new Nl(Jf),upperAndLowerCase:new Nl(qc+Jf)},Qf=function(){W_=ls=X_()},du={version:"3.15.0",name:"scrambleText",register:function(e,t,n){ls=e,Qf()},init:function(e,t,n,r,s){if(W_||Qf(),this.prop="innerHTML"in e?"innerHTML":"textContent"in e?"textContent":0,!!this.prop){this.target=e,typeof t!="object"&&(t={text:t});var a=t.text||t.value||"",o=t.trim!==!1,l=this,u,c,h,d;return l.delimiter=u=t.delimiter||"",l.original=Ii($d(e).replace(Kf," ").split("&nbsp;").join(""),u,o),(a==="{original}"||a===!0||a==null)&&(a=l.original.join(u)),l.text=Ii((a||"").replace(Kf," "),u,o),l.hasClass=!!(t.newClass||t.oldClass),l.newClass=t.newClass,l.oldClass=t.oldClass,d=u==="",l.textHasEmoji=d&&!!l.text.emoji,l.charsHaveEmoji=!!t.chars&&!!Ii(t.chars).emoji,l.length=d?l.original.length:l.original.join(u).length,l.lengthDif=(d?l.text.length:l.text.join(u).length)-l.length,l.fillChar=t.fillChar||t.chars&&~t.chars.indexOf(" ")?"&nbsp;":"",l.charSet=h=GT[t.chars||"upperCase"]||new Nl(t.chars),l.speed=.05/(t.speed||1),l.prevScrambleTime=0,l.setIndex=Math.random()*20|0,c=l.length+Math.max(l.lengthDif,0),c>h.length&&h.grow(c),l.chars=h.sets[l.setIndex],l.revealDelay=t.revealDelay||0,l.tweenLength=t.tweenLength!==!1,l.tween=n,l.rightToLeft=!!t.rightToLeft,l._props.push("scrambleText","text"),zT}},render:function(e,t){var n=t.target,r=t.prop,s=t.text,a=t.delimiter,o=t.tween,l=t.prevScrambleTime,u=t.revealDelay,c=t.setIndex,h=t.chars,d=t.charSet,f=t.length,_=t.textHasEmoji,g=t.charsHaveEmoji,p=t.lengthDif,m=t.tweenLength,b=t.oldClass,y=t.newClass,S=t.rightToLeft,A=t.fillChar,C=t.speed,M=t.original,v=t.hasClass,w=s.length,R=o._time,F=R-l,N,H,T,P,U,I,z,j,L,ae,pe;u&&(o._from&&(R=o._dur-R),e=R===0?0:R<u?1e-6:R===o._dur?1:o._ease((R-u)/(o._dur-u))),e<0?e=0:e>1&&(e=1),S&&(e=1-e),N=~~(e*w+.5),e?((F>C||F<-C)&&(t.setIndex=c=(c+(Math.random()*19|0))%20,t.chars=d.sets[c],t.prevScrambleTime+=F),P=h):P=M.join(a),pe=o._from?e:1-e,ae=f+(m?o._from?pe*pe*pe:1-pe*pe*pe:1)*p,S?e===1&&(o._from||o.data==="isFromStart")?(T="",P=M.join(a)):(z=s.slice(N).join(a),g?T=Ii(P).slice(0,ae-(_?Ii(z):z).length+.5|0).join(""):T=P.substr(0,ae-(_?Ii(z):z).length+.5|0),P=z):(T=s.slice(0,N).join(a),H=(_?Ii(T):T).length,g?P=Ii(P).slice(H,ae+.5|0).join(""):P=P.substr(H,ae-H+.5|0)),v?(j=S?b:y,L=S?y:b,U=j&&N!==0,I=L&&N!==w,z=(U?"<span class='"+j+"'>":"")+T+(U?"</span>":"")+(I?"<span class='"+L+"'>":"")+a+P+(I?"</span>":"")):z=T+a+P,n[r]=A==="&nbsp;"&&~z.indexOf("  ")?z.split("  ").join("&nbsp;&nbsp;"):z}};du.emojiSafeSplit=Ii;du.getText=$d;X_()&&ls.registerPlugin(du);function HT(i){return new URL(i.replace(/^\/+/,""),"https://dominicnikolai.github.io/project-558/").toString()}Pr.registerPlugin(at,du);const q_=document.createElement("style");q_.textContent=`
.image-slider, [data-image-slider-init] {
  opacity: 0;
  transition: opacity 1.5s ease-in;
  pointer-events: none;
}

.image-slider.loaded, [data-image-slider-init].loaded {
  opacity: 1;
  pointer-events: auto;
}
`;document.head.appendChild(q_);function za(i){if(i.startsWith("#"))return[Number.parseInt(i.slice(1,3),16),Number.parseInt(i.slice(3,5),16),Number.parseInt(i.slice(5,7),16)];const e=i.match(/\d+/g);return e?[Number.parseInt(e[0]),Number.parseInt(e[1]),Number.parseInt(e[2])]:[255,255,255]}class WT{constructor(){this.overlay=null,this.canvas=null,this.ctx=null,this.animationId=null,this.startTime=null,this.duration=3e3,this.createLoadingScreen()}createLoadingScreen(){this.overlay=document.createElement("div"),this.overlay.style.cssText=`
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #000000;
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
    `,this.canvas=document.createElement("canvas"),this.canvas.width=300,this.canvas.height=300,this.ctx=this.canvas.getContext("2d"),this.overlay.appendChild(this.canvas),document.body.appendChild(this.overlay),this.startAnimation()}startAnimation(){const e=this.canvas.width/2,t=this.canvas.height/2;let n=0,r=0;const s=[{radius:20,count:8},{radius:35,count:12},{radius:50,count:16},{radius:65,count:20},{radius:80,count:24}],a={primary:"#ff0000",accent:"#ff6666"},o=l=>{this.startTime||(this.startTime=l),r||(r=l);const u=l-r;r=l,n+=u*.001,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.ctx.beginPath(),this.ctx.arc(e,t,3,0,Math.PI*2);const c=za(a.primary);if(this.ctx.fillStyle=`rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.9)`,this.ctx.fill(),s.forEach((h,d)=>{for(let f=0;f<h.count;f++){const _=f/h.count*Math.PI*2,g=Math.sin(n*2-d*.4)*3,p=e+Math.cos(_)*(h.radius+g),m=t+Math.sin(_)*(h.radius+g),b=.4+Math.sin(n*2-d*.4+f*.2)*.6,y=Math.sin(n*2-d*.4+f*.2)>.6;if(this.ctx.beginPath(),this.ctx.moveTo(e,t),this.ctx.lineTo(p,m),this.ctx.lineWidth=.8,y){const S=za(a.accent);this.ctx.strokeStyle=`rgba(${S[0]}, ${S[1]}, ${S[2]}, ${b*.7})`}else{const S=za(a.primary);this.ctx.strokeStyle=`rgba(${S[0]}, ${S[1]}, ${S[2]}, ${b*.5})`}if(this.ctx.stroke(),this.ctx.beginPath(),this.ctx.arc(p,m,2.5,0,Math.PI*2),y){const S=za(a.accent);this.ctx.fillStyle=`rgba(${S[0]}, ${S[1]}, ${S[2]}, ${b})`}else{const S=za(a.primary);this.ctx.fillStyle=`rgba(${S[0]}, ${S[1]}, ${S[2]}, ${b})`}this.ctx.fill()}}),l-this.startTime>=this.duration){this.complete();return}this.animationId=requestAnimationFrame(o)};this.animationId=requestAnimationFrame(o)}complete(){this.animationId&&cancelAnimationFrame(this.animationId),this.overlay&&(this.overlay.style.opacity="0",this.overlay.style.transition="opacity 0.8s ease",setTimeout(()=>{this.overlay?.remove(),qT(),setTimeout(()=>{document.querySelectorAll("[data-image-slider-init]").forEach(t=>{t.classList.add("loaded")})},500)},800))}}let ep=!1;function XT(){if(ep)return;ep=!0,document.querySelectorAll("[data-image-slider-init]").forEach(e=>{const t=Array.from({length:5},(T,P)=>HT(`/assets/${P+1}.avif`)),n=[{title:"Awakening Abyss",description:"Eldritch Emergence",number:"∅1",paragraphLines:["Archived VHS documentary footage captures the moment","an ancient cosmic entity ruptures frozen silence."],prompt:"Extreme footage of icy Cthulhu-like horror rising out of a shattering ice sinkhole. VHS dystopian documentary style, eerie retro science fiction, dark future photography fused with 3D Zdzislaw Beksinski surrealism. Downward vertigo angle, madness, haunted atmosphere, static, glitches, and digital noise. Saturated, vibrant colors with cold blue highlights and fractured light.",caption:"Eldritch emergence in cracked ice"},{title:"Fractured Signal",description:"Glitch Documentary",number:"∅2",paragraphLines:["The broadcast distorts as forbidden knowledge leaks","through corrupted frames and spectral interference."],prompt:"Glitch-heavy VHS transmission of a forbidden signal, blending cosmic horror iconography with retro-futuristic decay. Strange symbols bleeding through static, warped depths suggesting an otherworldly intelligence. Heavy digital noise, color aberrations, and surreal background shapes borrowing from Beksinski's dreamlike textures. Sense of paranoia and collapsing reality.",caption:"Corrupted broadcast of the unknown"},{title:"Echoes of the Deep",description:"Haunted Vision",number:"∅3",paragraphLines:["Submerged memories resurface in spectral echoes,","reminding viewers that the abyss remembers."],prompt:"Eerie underwater surrealism showing the slow emergence of a drowned cosmic entity, lit by dying neon and flickering VHS artifacts. Documentary-style overlay with timestamps, phantom reflections, and faint, impossible geometry. Atmospheric fog, subtle demonic undertones, and a sense that the depths are watching back.",caption:"Submerged cosmic remembrance"},{title:"Glitching Sanctum",description:"Digital Cultifacts",number:"∅4",paragraphLines:["A sacred data temple collapses into noise,","its ritual code leaking forbidden patterns."],prompt:"Dark future interior of a collapsing digital shrine, where eldritch runes are rendered as corrupted code. Mixed media: 3D Beksinski-inspired architecture dissolving into pixel shards, VHS tracking errors tearing the scene, and occult imagery flickering in neon. Vertigo-inducing perspective, heavy contrast between shadow and glitch-lit form.",caption:"Ritual code corruption"},{title:"Frozen Leviathan",description:"Apocalyptic Witness",number:"∅5",paragraphLines:["The last frame holds the frozen titan—half-buried,","its silence a prophecy of an unraveling world."],prompt:"Dystopian aftermath shot of a gigantic eldritch leviathan encased in fractured ice, seen through a damaged documentary lens. Grainy VHS overlay, color bleeding, and subtle animation glitches hinting at latent motion. Sky warped with surreal auroras; the scene balances frozen stillness with impending doom.",caption:"Stilled titanic omen"}],r={totalImages:t.length,transitionDuration:1.8,scrollThrottleDelay:1e3,touchThreshold:10,currentEffect:"datamosh",currentEffectPreset:"Default",globalIntensity:1,speedMultiplier:1,colorShiftAmount:.3,distortionStrength:1,noiseLevel:.5,datamoshBlockSize:1,datamoshCorruptionFreq:1,datamoshQuantization:1,datamoshDisplacement:1,datamoshTemporal:1,pixelSortDirection:.5,pixelSortThreshold:1,pixelSortBandWidth:1,pixelSortSeparation:1,pixelSortSensitivity:1,staticDensity:1,staticWaveSpeed:1,staticAnalogNoise:1,staticChannelShift:1,staticFlicker:1,sweepWidth:1,sweepLayers:1,sweepChromaticAberration:1,sweepEdgeGlow:1,sweepFadeTiming:1,wipeAngle:0,wipeAberrationStrength:1,wipeEdgeWidth:1,wipeColorBleeding:1,wipeTransitionCurve:1,analogGrain:1,analogBleeding:1,analogVSync:1,analogScanlines:1,analogVignette:1,analogJitter:1,analogChroma:1},s={datamosh:{Subtle:{datamoshBlockSize:1.5,datamoshCorruptionFreq:.6,datamoshQuantization:.4,datamoshDisplacement:.3,datamoshTemporal:.8},Default:{datamoshBlockSize:1,datamoshCorruptionFreq:1,datamoshQuantization:1,datamoshDisplacement:1,datamoshTemporal:1},Intense:{datamoshBlockSize:.5,datamoshCorruptionFreq:1.8,datamoshQuantization:1.6,datamoshDisplacement:2,datamoshTemporal:1.4},Minimal:{datamoshBlockSize:2,datamoshCorruptionFreq:.3,datamoshQuantization:.2,datamoshDisplacement:.1,datamoshTemporal:.5}},pixelSort:{Gentle:{pixelSortDirection:.2,pixelSortThreshold:.6,pixelSortBandWidth:1.4,pixelSortSeparation:.5,pixelSortSensitivity:.7},Default:{pixelSortDirection:.5,pixelSortThreshold:1,pixelSortBandWidth:1,pixelSortSeparation:1,pixelSortSensitivity:1},Chaos:{pixelSortDirection:.8,pixelSortThreshold:1.5,pixelSortBandWidth:.6,pixelSortSeparation:1.8,pixelSortSensitivity:1.4},Ordered:{pixelSortDirection:0,pixelSortThreshold:.8,pixelSortBandWidth:1.8,pixelSortSeparation:.3,pixelSortSensitivity:.9}},digitalStatic:{Soft:{staticDensity:.6,staticWaveSpeed:.7,staticAnalogNoise:.5,staticChannelShift:.4,staticFlicker:.3},Default:{staticDensity:1,staticWaveSpeed:1,staticAnalogNoise:1,staticChannelShift:1,staticFlicker:1},Storm:{staticDensity:1.7,staticWaveSpeed:2,staticAnalogNoise:1.6,staticChannelShift:1.8,staticFlicker:1.5},Vintage:{staticDensity:.8,staticWaveSpeed:.4,staticAnalogNoise:1.3,staticChannelShift:.2,staticFlicker:.8}},staticSweep:{Clean:{sweepWidth:1.2,sweepLayers:.7,sweepChromaticAberration:.6,sweepEdgeGlow:1.1,sweepFadeTiming:.8},Default:{sweepWidth:1,sweepLayers:1,sweepChromaticAberration:1,sweepEdgeGlow:1,sweepFadeTiming:1},Brutal:{sweepWidth:.7,sweepLayers:1.8,sweepChromaticAberration:1.7,sweepEdgeGlow:.9,sweepFadeTiming:1.5},Smooth:{sweepWidth:1.5,sweepLayers:.5,sweepChromaticAberration:.4,sweepEdgeGlow:1.3,sweepFadeTiming:.6}},glitchWipe:{Smooth:{wipeAngle:15,wipeAberrationStrength:.6,wipeEdgeWidth:1.3,wipeColorBleeding:.5,wipeTransitionCurve:.8},Default:{wipeAngle:0,wipeAberrationStrength:1,wipeEdgeWidth:1,wipeColorBleeding:1,wipeTransitionCurve:1},Aggressive:{wipeAngle:-25,wipeAberrationStrength:1.8,wipeEdgeWidth:.7,wipeColorBleeding:1.6,wipeTransitionCurve:1.4},Diagonal:{wipeAngle:35,wipeAberrationStrength:1.2,wipeEdgeWidth:.9,wipeColorBleeding:1.1,wipeTransitionCurve:1.1}},analogDecay:{Vintage:{analogGrain:.7,analogBleeding:.5,analogVSync:.3,analogScanlines:.8,analogVignette:1.2,analogJitter:.4,analogChroma:.6},Default:{analogGrain:1,analogBleeding:1,analogVSync:1,analogScanlines:1,analogVignette:1,analogJitter:1,analogChroma:1},Corrupted:{analogGrain:1.8,analogBleeding:1.6,analogVSync:2,analogScanlines:1.4,analogVignette:.8,analogJitter:1.8,analogChroma:1.5},Minimal:{analogGrain:.3,analogBleeding:.2,analogVSync:.1,analogScanlines:.5,analogVignette:1.5,analogJitter:.2,analogChroma:.3}}};let a={currentImageIndex:0,isTransitioning:!1,scrollingEnabled:!0,lastScrollTimestamp:0,touchStartPosition:0,isTouchActive:!1,renderer:null,scene:null,camera:null,shaderMaterial:null,slideTextures:[],texturesLoaded:!1,startTime:Date.now()},o=null,l={},u=!1;const c=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,h=`
      uniform sampler2D uTexture1;
      uniform sampler2D uTexture2;
      uniform float uProgress;
      uniform vec2 uResolution;
      uniform vec2 uTexture1Size;
      uniform vec2 uTexture2Size;
      uniform float uTime;
      uniform int uEffectType;
      
      // Enhanced settings uniforms
      uniform float uGlobalIntensity;
      uniform float uSpeedMultiplier;
      uniform float uColorShiftAmount;
      uniform float uDistortionStrength;
      uniform float uNoiseLevel;
      
      // Datamosh uniforms
      uniform float uDatamoshBlockSize;
      uniform float uDatamoshCorruptionFreq;
      uniform float uDatamoshQuantization;
      uniform float uDatamoshDisplacement;
      uniform float uDatamoshTemporal;
      
      // Pixel Sort uniforms
      uniform float uPixelSortDirection;
      uniform float uPixelSortThreshold;
      uniform float uPixelSortBandWidth;
      uniform float uPixelSortSeparation;
      uniform float uPixelSortSensitivity;
      
      // Digital Static uniforms
      uniform float uStaticDensity;
      uniform float uStaticWaveSpeed;
      uniform float uStaticAnalogNoise;
      uniform float uStaticChannelShift;
      uniform float uStaticFlicker;
      
      // Static Sweep uniforms
      uniform float uSweepWidth;
      uniform float uSweepLayers;
      uniform float uSweepChromaticAberration;
      uniform float uSweepEdgeGlow;
      uniform float uSweepFadeTiming;
      
      // Glitch Wipe uniforms
      uniform float uWipeAngle;
      uniform float uWipeAberrationStrength;
      uniform float uWipeEdgeWidth;
      uniform float uWipeColorBleeding;
      uniform float uWipeTransitionCurve;
      
      // Analog Decay uniforms
      uniform float uAnalogGrain;
      uniform float uAnalogBleeding;
      uniform float uAnalogVSync;
      uniform float uAnalogDropout;
      uniform float uAnalogScanlines;
      uniform float uAnalogVignette;
      uniform float uAnalogJitter;
      uniform float uAnalogChroma;
      
      varying vec2 vUv;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      float random(float x) {
        return fract(sin(x) * 43758.5453123);
      }

      vec2 getCoverUV(vec2 uv, vec2 textureSize) {
        vec2 s = uResolution / textureSize;
        float scale = max(s.x, s.y);
        vec2 scaledSize = textureSize * scale;
        vec2 offset = (uResolution - scaledSize) * 0.5;
        return (uv * uResolution - offset) / scaledSize;
      }

      vec4 sampleTexture(sampler2D tex, vec2 uv, vec2 texSize) {
        vec2 coverUV = getCoverUV(uv, texSize);
        coverUV = clamp(coverUV, 0.0, 1.0);
        return texture2D(tex, coverUV);
      }

      vec4 applyWhiteGlitchOverlay(vec4 color, vec2 uv, float intensity, float effectType) {
        float time = uTime * uSpeedMultiplier * 2.0;
        
        float glitchSize = 1500.0;
        vec2 glitchUV = floor(uv * glitchSize) / glitchSize;
        float glitchRandom = random(glitchUV + floor(time * 12.0));
        
        float whiteGlitch = step(0.98, glitchRandom) * uNoiseLevel;
        
        float fineNoise = random(uv * 3000.0 + time * 0.5);
        float whiteNoise = step(0.995, fineNoise) * uNoiseLevel;
        
        float scanlineGlitch = 0.0;
        float scanY = floor(uv.y * 800.0);
        float scanRandom = random(vec2(scanY, floor(time * 8.0)));
        if (scanRandom > 0.99) {
          float scanlineNoise = random(uv * vec2(2000.0, 1.0) + time);
          scanlineGlitch = step(0.7, scanlineNoise) * 0.3 * uNoiseLevel;
        }
        
        float glitchIntensity = 0.4 * uGlobalIntensity;
        
        float totalWhiteGlitch = (whiteGlitch + whiteNoise + scanlineGlitch) * glitchIntensity * intensity;
        
        vec3 result = color.rgb;
        result = mix(result, vec3(1.0), totalWhiteGlitch * 0.6);
        
        float grain = (random(uv * 2500.0 + time * 0.1) - 0.5) * 0.03 * uNoiseLevel;
        result += vec3(grain) * glitchIntensity * intensity;
        
        return vec4(result, color.a);
      }

      // Enhanced Datamosh Effect
      vec4 datamoshEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        float time = uTime * uSpeedMultiplier * 2.0 * uDatamoshTemporal;
        
        float corruptionIntensity;
        if (progress < 0.3) {
          corruptionIntensity = smoothstep(0.0, 0.3, progress);
        } else if (progress < 0.7) {
          corruptionIntensity = 1.0;
        } else {
          corruptionIntensity = 1.0 - smoothstep(0.7, 1.0, progress);
        }
        
        vec2 blockSize = vec2(32.0, 24.0) * uDatamoshBlockSize;
        vec2 blockUV = floor(uv * blockSize) / blockSize;
        float blockRand = random(blockUV);
        
        float corruptionThreshold = 1.0 - corruptionIntensity * 1.4 * uDatamoshCorruptionFreq;
        float isCorrupted = step(corruptionThreshold, blockRand) * corruptionIntensity;
        
        vec2 distortion = vec2(
          sin(blockRand * 6.28 + time * 3.0) * 0.075,
          cos(blockRand * 4.71 + time * 2.5) * 0.06
        ) * isCorrupted * uDatamoshDisplacement * uDistortionStrength;
        
        vec4 sourceImg = mix(img2, img1, step(progress, 0.5));
        vec4 corruptedImg;
        if (progress < 0.5) {
          corruptedImg = sampleTexture(uTexture1, uv + distortion, uTexture1Size);
        } else {
          corruptedImg = sampleTexture(uTexture2, uv + distortion, uTexture2Size);
        }
        
        if (isCorrupted > 0.1) {
          float colorCorrupt = random(blockUV.x + time * 0.1) * uColorShiftAmount;
          if (colorCorrupt < 0.3) {
            corruptedImg.rgb = corruptedImg.gbr;
          } else if (colorCorrupt < 0.6) {
            corruptedImg.rgb = corruptedImg.brg;
          }
          
          float quantLevels = 6.0 / uDatamoshQuantization;
          corruptedImg.rgb = floor(corruptedImg.rgb * quantLevels) / quantLevels;
        }
        
        vec4 result = mix(sourceImg, corruptedImg, isCorrupted);
        
        float finalBlend = smoothstep(0.0, 1.0, progress);
        if (corruptionIntensity < 0.1) {
          result = mix(img1, img2, finalBlend);
        }
        
        result = applyWhiteGlitchOverlay(result, uv, corruptionIntensity * 0.8 * uGlobalIntensity, 0.0);
        
        return result;
      }

      // Enhanced Pixel Sort Effect
      vec4 pixelSortEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        float time = uTime * uSpeedMultiplier * 1.5;
        
        float sortIntensity;
        if (progress < 0.2) {
          sortIntensity = smoothstep(0.0, 0.2, progress);
        } else if (progress < 0.8) {
          sortIntensity = 1.0;
        } else {
          sortIntensity = 1.0 - smoothstep(0.8, 1.0, progress);
        }
        
        float bandHeight = 0.08 * uPixelSortBandWidth;
        float bandIndex = floor(uv.y / bandHeight);
        float bandRandom = random(bandIndex + floor(time * 0.5));
        
        float sortThreshold = 1.0 - sortIntensity * uPixelSortThreshold;
        float shouldSort = step(sortThreshold, bandRandom);
        
        float imageMorphProgress = smoothstep(0.0, 1.0, progress);
        vec4 baseImg = mix(img1, img2, imageMorphProgress);
        
        vec2 sortedUV = uv;
        vec4 result = baseImg;
        
        if (shouldSort > 0.5 && sortIntensity > 0.1) {
          vec4 sortingSample1 = sampleTexture(uTexture1, uv, uTexture1Size);
          vec4 sortingSample2 = sampleTexture(uTexture2, uv, uTexture2Size);
          vec4 sortingSample = mix(sortingSample1, sortingSample2, imageMorphProgress);
          
          float brightness = dot(sortingSample.rgb, vec3(0.299, 0.587, 0.114)) * uPixelSortSensitivity;
          
          float sortDirection = mix(-1.0, 1.0, uPixelSortDirection);
          float sortOffset = (brightness - 0.5) * 0.25 * sortIntensity * sortDirection * uDistortionStrength;
          sortOffset += sin(uv.y * 15.0 + time * 2.0) * 0.08 * sortIntensity;
          
          sortedUV.x += sortOffset;
          
          vec4 sortedImg1 = sampleTexture(uTexture1, sortedUV, uTexture1Size);
          vec4 sortedImg2 = sampleTexture(uTexture2, sortedUV, uTexture2Size);
          vec4 sortedImg = mix(sortedImg1, sortedImg2, imageMorphProgress);
          
          float separation = 0.015 * sortIntensity * uPixelSortSeparation;
          
          vec4 sample1_r = sampleTexture(uTexture1, sortedUV + vec2(separation, 0.0), uTexture1Size);
          vec4 sample2_r = sampleTexture(uTexture2, sortedUV + vec2(separation, 0.0), uTexture2Size);
          float r = mix(sample1_r.r, sample2_r.r, imageMorphProgress);
          
          vec4 sample1_g = sampleTexture(uTexture1, sortedUV, uTexture1Size);
          vec4 sample2_g = sampleTexture(uTexture2, sortedUV, uTexture2Size);
          float g = mix(sample1_g.g, sample2_g.g, imageMorphProgress);
          
          vec4 sample1_b = sampleTexture(uTexture1, sortedUV - vec2(separation, 0.0), uTexture1Size);
          vec4 sample2_b = sampleTexture(uTexture2, sortedUV - vec2(separation, 0.0), uTexture2Size);
          float b = mix(sample1_b.b, sample2_b.b, imageMorphProgress);
          
          sortedImg = vec4(r, g, b, 1.0);
          
          result = sortedImg;
        }
        
        if (sortIntensity < 0.1) {
          result = mix(img1, img2, imageMorphProgress);
        }
        
        result = applyWhiteGlitchOverlay(result, uv, sortIntensity * 0.6 * uGlobalIntensity, 1.0);
        
        return result;
      }

      // Enhanced Digital Static Effect
      vec4 digitalStaticEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        float time = uTime * uSpeedMultiplier * 3.0 * uStaticWaveSpeed;
        
        float wavePos = progress * 1.4 - 0.2;
        float waveWidth = 0.3;
        float distanceFromWave = abs(uv.y - wavePos);
        float staticIntensity = 1.0 - smoothstep(0.0, waveWidth, distanceFromWave);
        
        float noise = random(uv * uResolution.xy + time * 0.1) * uStaticDensity;
        float staticMask = step(0.3, noise) * staticIntensity;
        
        float analogNoise = random(uv * 500.0 + time * 0.05) - 0.5;
        analogNoise *= staticIntensity * uStaticAnalogNoise;
        
        vec4 staticImg = img2;
        if (staticIntensity > 0.1) {
          staticImg.rgb = mix(staticImg.rgb, vec3(noise), staticMask * 0.8);
          staticImg.rgb += analogNoise * 0.3;
          
          float shift = sin(time + uv.y * 10.0) * 0.02 * staticIntensity * uStaticChannelShift;
          float r = sampleTexture(uTexture2, uv + vec2(shift, 0.0), uTexture2Size).r;
          float g = sampleTexture(uTexture2, uv, uTexture2Size).g;
          float b = sampleTexture(uTexture2, uv - vec2(shift, 0.0), uTexture2Size).b;
          staticImg = vec4(r, g, b, 1.0);
          
          // Gradually fade flicker based on wave position and intensity
          float flickerFade = staticIntensity * smoothstep(0.8, 0.2, progress);
          float flicker = sin(time * 30.0) * 0.1 * uStaticFlicker * flickerFade;
          staticImg.rgb *= (1.0 + flicker);
        }
        
        float reveal = step(uv.y, wavePos + waveWidth * 0.5);
        vec4 result = mix(img1, staticImg, reveal);
        
        result = applyWhiteGlitchOverlay(result, uv, staticIntensity * uGlobalIntensity, 2.0);
        
        return result;
      }

      // Enhanced Static Sweep Effect
      vec4 staticSweepEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        if (progress < 0.01 || progress > 0.99) {
          return mix(img1, img2, smoothstep(0.0, 1.0, progress));
        }
        
        float time = uTime * uSpeedMultiplier * 2.5;
        
        float sweepPos = progress * 1.4 - 0.2;
        float isRevealed = step(uv.x, sweepPos);
        
        float distanceFromSweep = abs(uv.x - sweepPos);
        float effectZoneWidth = 0.25 * uSweepWidth;
        
        float adjustedProgress = pow(progress, uSweepFadeTiming);
        
        float masterIntensity;
        if (adjustedProgress < 0.15) {
          masterIntensity = smoothstep(0.0, 0.15, adjustedProgress) * 0.4;
        } else if (adjustedProgress < 0.35) {
          masterIntensity = 0.4 + smoothstep(0.15, 0.35, adjustedProgress) * 0.5;
        } else if (adjustedProgress < 0.65) {
          masterIntensity = 0.9 + sin(adjustedProgress * 20.0) * 0.1 * uSweepLayers;
        } else if (adjustedProgress < 0.85) {
          masterIntensity = 0.9 - smoothstep(0.65, 0.85, adjustedProgress) * 0.6;
        } else {
          masterIntensity = 0.3 - smoothstep(0.85, 1.0, adjustedProgress) * 0.25;
        }
        
        float baseEffectStrength = (1.0 - smoothstep(0.0, effectZoneWidth, distanceFromSweep)) * masterIntensity * uGlobalIntensity;
        
        float staticNoise1 = random(uv * 120.0 * uSweepLayers + time * 0.8);
        float staticNoise2 = random(uv * 200.0 + time * 1.3);
        float staticNoise3 = random(uv * 80.0 + time * 0.5);
        float combinedStatic = mix(mix(staticNoise1, staticNoise2, 0.6), staticNoise3, 0.3);
        
        float staticMask = step(0.3, combinedStatic) * baseEffectStrength;
        
        float analogNoise = (random(uv * 300.0 + time * 0.1) - 0.5) * 2.0;
        analogNoise *= random(vec2(time * 0.02)) * baseEffectStrength;
        
        float rgbSeparationAmount = 0.04 * baseEffectStrength * uSweepChromaticAberration;
        float rgbTimeOffset = time * 3.0 + uv.y * 12.0;
        
        vec2 rgbOffset1 = vec2(sin(rgbTimeOffset) * rgbSeparationAmount, 0.0);
        vec2 rgbOffset2 = vec2(-sin(rgbTimeOffset * 1.3) * rgbSeparationAmount * 0.7, 0.0);
        vec2 rgbOffset3 = vec2(cos(rgbTimeOffset * 0.8) * rgbSeparationAmount * 0.5, 0.0);
        
        vec4 currentImg = mix(img1, img2, isRevealed);
        
        if (baseEffectStrength > 0.05) {
          float r, g, b;
          
          if (isRevealed > 0.5) {
            r = sampleTexture(uTexture2, uv + rgbOffset1, uTexture2Size).r;
            g = sampleTexture(uTexture2, uv + rgbOffset2, uTexture2Size).g;
            b = sampleTexture(uTexture2, uv + rgbOffset3, uTexture2Size).b;
          } else {
            r = sampleTexture(uTexture1, uv + rgbOffset1, uTexture1Size).r;
            g = sampleTexture(uTexture1, uv + rgbOffset2, uTexture1Size).g;
            b = sampleTexture(uTexture1, uv + rgbOffset3, uTexture1Size).b;
          }
          
          vec4 glitchedImg = vec4(r, g, b, 1.0);
          
          glitchedImg.rgb = mix(glitchedImg.rgb, vec3(combinedStatic), staticMask * 0.7);
          glitchedImg.rgb += vec3(analogNoise) * 0.25;
          
          float edgeGlow = 1.0 - smoothstep(0.0, 0.02, distanceFromSweep);
          glitchedImg.rgb += vec3(0.8, 0.4, 1.0) * edgeGlow * 0.5 * masterIntensity * uSweepEdgeGlow;
          
          currentImg = mix(currentImg, glitchedImg, baseEffectStrength);
        }
        
        currentImg = applyWhiteGlitchOverlay(currentImg, uv, masterIntensity * 1.2 * uGlobalIntensity, 3.0);
        
        return currentImg;
      }

      // Enhanced Glitch Wipe Effect
      vec4 glitchWipeEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        if (progress < 0.01 || progress > 0.99) {
          return mix(img1, img2, smoothstep(0.0, 1.0, progress));
        }
        
        float time = uTime * uSpeedMultiplier * 2.0;
        
        vec2 wipeUV = uv;
        float angleRad = radians(uWipeAngle);
        mat2 rotation = mat2(cos(angleRad), -sin(angleRad), sin(angleRad), cos(angleRad));
        wipeUV = rotation * (wipeUV - 0.5) + 0.5;
        
        float curvedProgress = pow(progress, uWipeTransitionCurve);
        
        float wipePos = curvedProgress * 1.2 - 0.1;
        float wipeEdge = wipePos + sin(wipeUV.y * 20.0 + time) * 0.02;
        float isRevealed = step(wipeUV.x, wipeEdge);
        
        float distanceFromWipe = abs(wipeUV.x - wipeEdge);
        
        float caIntensity;
        if (curvedProgress < 0.2) {
          caIntensity = smoothstep(0.0, 0.2, curvedProgress);
        } else if (curvedProgress < 0.75) {
          caIntensity = 1.0;
        } else {
          caIntensity = 1.0 - smoothstep(0.75, 0.95, curvedProgress);
        }
        
        float caZone = (1.0 - smoothstep(0.0, 0.12 * uWipeEdgeWidth, distanceFromWipe)) * caIntensity * uGlobalIntensity;
        
        vec4 currentImg = mix(img1, img2, isRevealed);
        
        if (caZone > 0.05) {
          float baseShift = sin(time * 3.0 + wipeUV.y * 15.0) * 0.035 * caZone * uWipeAberrationStrength;
          float secondaryShift = cos(time * 2.0 + wipeUV.x * 10.0) * 0.02 * caZone;
          
          float totalShift = baseShift + secondaryShift;
          
          float bleeding = uWipeColorBleeding;
          
          float r, g, b;
          if (isRevealed > 0.5) {
            r = sampleTexture(uTexture2, uv + vec2(totalShift * 2.5 * bleeding, totalShift * 0.5), uTexture2Size).r;
            g = sampleTexture(uTexture2, uv + vec2(totalShift * 0.5, -totalShift * 0.3), uTexture2Size).g;
            b = sampleTexture(uTexture2, uv - vec2(totalShift * 2.0 * bleeding, totalShift * 0.7), uTexture2Size).b;
          } else {
            r = sampleTexture(uTexture1, uv + vec2(totalShift * 2.5 * bleeding, totalShift * 0.5), uTexture1Size).r;
            g = sampleTexture(uTexture1, uv + vec2(totalShift * 0.5, -totalShift * 0.3), uTexture1Size).g;
            b = sampleTexture(uTexture1, uv - vec2(totalShift * 2.0 * bleeding, totalShift * 0.7), uTexture1Size).b;
          }
          
          vec4 chromaticImg = vec4(r, g, b, 1.0);
          
          float edgeGlow = 1.0 - smoothstep(0.0, 0.015, distanceFromWipe);
          chromaticImg.rgb += vec3(1.0, 0.6, 0.9) * edgeGlow * 0.4 * caIntensity;
          
          float digitalNoise = random(uv * 200.0 + time * 0.1) * uNoiseLevel;
          chromaticImg.rgb += vec3(digitalNoise - 0.5) * 0.1 * caZone;
          
          currentImg = mix(currentImg, chromaticImg, caZone);
        }
        
        currentImg = applyWhiteGlitchOverlay(currentImg, uv, caIntensity * 0.9 * uGlobalIntensity, 4.0);
        
        return currentImg;
      }

      // NEW: Analog Decay Effect
      vec4 analogDecayEffect(vec2 uv, float progress) {
        vec4 img1 = sampleTexture(uTexture1, uv, uTexture1Size);
        vec4 img2 = sampleTexture(uTexture2, uv, uTexture2Size);
        
        float time = uTime * uSpeedMultiplier * 1.8;
        
        // Basic image transition
        float transitionMask = smoothstep(0.4, 0.6, progress + sin(uv.y * 8.0 + time) * 0.1);
        vec4 baseImg = mix(img1, img2, transitionMask);
        
        // Analog Jitter - temporal instability
        vec2 jitteredUV = uv;
        if (uAnalogJitter > 0.1) {
          float jitterAmount = (random(vec2(floor(time * 60.0))) - 0.5) * 0.003 * uAnalogJitter;
          jitteredUV.x += jitterAmount;
          jitteredUV.y += (random(vec2(floor(time * 30.0) + 1.0)) - 0.5) * 0.001 * uAnalogJitter;
        }
        
        // VHS-style vertical sync roll
        if (uAnalogVSync > 0.1) {
          float vsyncRoll = sin(time * 2.0 + uv.y * 100.0) * 0.02 * uAnalogVSync;
          float vsyncChance = step(0.95, random(vec2(floor(time * 4.0))));
          jitteredUV.y += vsyncRoll * vsyncChance;
        }
        
        vec4 currentImg = mix(baseImg, mix(
          sampleTexture(uTexture1, jitteredUV, uTexture1Size),
          sampleTexture(uTexture2, jitteredUV, uTexture2Size),
          transitionMask
        ), 0.8);
        
        // Film grain
        if (uAnalogGrain > 0.1) {
          float grain = (random(uv * 1500.0 + time * 0.1) - 0.5) * 0.15 * uAnalogGrain;
          currentImg.rgb += vec3(grain);
        }
        
        // Color bleeding/channel separation
        if (uAnalogBleeding > 0.1) {
          float bleedAmount = 0.008 * uAnalogBleeding;
          float offsetPhase = time * 1.5 + uv.y * 20.0;
          
          vec2 redOffset = vec2(sin(offsetPhase) * bleedAmount, 0.0);
          vec2 blueOffset = vec2(-sin(offsetPhase * 1.1) * bleedAmount * 0.8, 0.0);
          
          float r = mix(
            sampleTexture(uTexture1, jitteredUV + redOffset, uTexture1Size).r,
            sampleTexture(uTexture2, jitteredUV + redOffset, uTexture2Size).r,
            transitionMask
          );
          float g = currentImg.g;
          float b = mix(
            sampleTexture(uTexture1, jitteredUV + blueOffset, uTexture1Size).b,
            sampleTexture(uTexture2, jitteredUV + blueOffset, uTexture2Size).b,
            transitionMask
          );
          
          currentImg = vec4(r, g, b, 1.0);
        }
        
        // Scanlines
        if (uAnalogScanlines > 0.1) {
          float scanlinePattern = sin(uv.y * 800.0) * 0.5 + 0.5;
          float scanlineIntensity = 0.05 * uAnalogScanlines;
          currentImg.rgb *= (1.0 - scanlinePattern * scanlineIntensity);
        }
        
        // Random dropouts (signal loss areas)
        if (uAnalogDropout > 0.1) {
          float dropoutSize = 100.0;
          vec2 dropoutUV = floor(uv * dropoutSize) / dropoutSize;
          float dropoutRandom = random(dropoutUV + floor(time * 8.0));
          
          float dropoutThreshold = 1.0 - uAnalogDropout * 0.02;
          float isDropout = step(dropoutThreshold, dropoutRandom);
          
          if (isDropout > 0.5) {
            float dropoutNoise = random(uv * 500.0 + time);
            currentImg.rgb = mix(currentImg.rgb, vec3(dropoutNoise * 0.3), 0.8);
          }
        }
        
        // Chromatic aberration
        if (uAnalogChroma > 0.1) {
          float chromaAmount = 0.01 * uAnalogChroma;
          float chromaPhase = time * 0.5 + uv.x * 5.0;
          
          vec2 chromaOffset = vec2(cos(chromaPhase) * chromaAmount, sin(chromaPhase) * chromaAmount * 0.5);
          
          float r = mix(
            sampleTexture(uTexture1, jitteredUV + chromaOffset, uTexture1Size).r,
            sampleTexture(uTexture2, jitteredUV + chromaOffset, uTexture2Size).r,
            transitionMask
          );
          float g = currentImg.g;
          float b = mix(
            sampleTexture(uTexture1, jitteredUV - chromaOffset, uTexture1Size).b,
            sampleTexture(uTexture2, jitteredUV - chromaOffset, uTexture2Size).b,
            transitionMask
          );
          
          currentImg = vec4(r, g, b, 1.0);
        }
        
        // Vignetting
        if (uAnalogVignette > 0.1) {
          vec2 vignetteUV = (uv - 0.5) * 2.0;
          float vignette = 1.0 - dot(vignetteUV, vignetteUV) * 0.3 * uAnalogVignette;
          currentImg.rgb *= vignette;
        }
        
        // Final analog-style overlay
        currentImg = applyWhiteGlitchOverlay(currentImg, uv, 0.3 * uGlobalIntensity, 5.0);
        
        return currentImg;
      }

      void main() {
        if (uEffectType == 0) {
          gl_FragColor = datamoshEffect(vUv, uProgress);
        } else if (uEffectType == 1) {
          gl_FragColor = pixelSortEffect(vUv, uProgress);
        } else if (uEffectType == 2) {
          gl_FragColor = digitalStaticEffect(vUv, uProgress);
        } else if (uEffectType == 3) {
          gl_FragColor = staticSweepEffect(vUv, uProgress);
        } else if (uEffectType == 4) {
          gl_FragColor = glitchWipeEffect(vUv, uProgress);
        } else {
          gl_FragColor = analogDecayEffect(vUv, uProgress);
        }
      }
    `;function d(T){return{datamosh:0,pixelSort:1,digitalStatic:2,staticSweep:3,glitchWipe:4,analogDecay:5}[T]||0}function f(){o=new eC({title:"Glitch Slider Controls"});const T=o.addFolder({title:"General Settings"});T.addBinding(r,"globalIntensity",{label:"Global Intensity",min:.1,max:2,step:.1}),T.addBinding(r,"speedMultiplier",{label:"Speed Multiplier",min:.1,max:3,step:.1}),T.addBinding(r,"colorShiftAmount",{label:"Color Shift",min:0,max:2,step:.1}),T.addBinding(r,"distortionStrength",{label:"Distortion",min:.1,max:3,step:.1}),T.addBinding(r,"noiseLevel",{label:"Noise Level",min:0,max:2,step:.1}),o.addFolder({title:"Timing"}).addBinding(r,"transitionDuration",{label:"Transition Duration",min:.5,max:5,step:.1}),o.addFolder({title:"Effect Selection"}).addBinding(r,"currentEffect",{label:"Effect Type",options:{Datamosh:"datamosh","Pixel Sort":"pixelSort","Digital Static":"digitalStatic","Static Sweep":"staticSweep","Glitch Wipe":"glitchWipe","Analog Decay":"analogDecay"}}),o.addFolder({title:"Effect Presets"}).addBinding(r,"currentEffectPreset",{label:"Preset",options:_(r.currentEffect)}),g(),p(r.currentEffect),o.on("change",z=>{u||(z.target.key==="currentEffect"?m(r.currentEffect):z.target.key==="currentEffectPreset"?b(r.currentEffect,r.currentEffectPreset):(!u&&!z.target.key.includes("currentEffect")&&!z.target.key.includes("global")&&!z.target.key.includes("Duration")&&(r.currentEffectPreset="Custom",o.refresh()),y()))}),setTimeout(()=>{const z=document.querySelector(".tp-dfwv");z&&(z.style.position="fixed",z.style.top="20px",z.style.right="20px",z.style.zIndex="99999",z.style.visibility="hidden",z.style.opacity="0")},100)}function _(T){if(s[T]){const P=s[T],U={};return Object.keys(P).forEach(I=>{U[I]=I}),U.Custom="Custom",U}return{Default:"Default",Custom:"Custom"}}function g(){l.datamosh=o.addFolder({title:"Datamosh Settings"}),l.datamosh.addBinding(r,"datamoshBlockSize",{label:"Block Size",min:.1,max:3,step:.1}),l.datamosh.addBinding(r,"datamoshCorruptionFreq",{label:"Corruption Freq",min:.1,max:3,step:.1}),l.datamosh.addBinding(r,"datamoshQuantization",{label:"Quantization",min:.1,max:2,step:.1}),l.datamosh.addBinding(r,"datamoshDisplacement",{label:"Displacement",min:.1,max:3,step:.1}),l.datamosh.addBinding(r,"datamoshTemporal",{label:"Temporal",min:.1,max:2,step:.1}),l.pixelSort=o.addFolder({title:"Pixel Sort Settings"}),l.pixelSort.addBinding(r,"pixelSortDirection",{label:"Direction",min:0,max:1,step:.1}),l.pixelSort.addBinding(r,"pixelSortThreshold",{label:"Threshold",min:.1,max:2,step:.1}),l.pixelSort.addBinding(r,"pixelSortBandWidth",{label:"Band Width",min:.1,max:3,step:.1}),l.pixelSort.addBinding(r,"pixelSortSeparation",{label:"Separation",min:.1,max:3,step:.1}),l.pixelSort.addBinding(r,"pixelSortSensitivity",{label:"Sensitivity",min:.1,max:2,step:.1}),l.digitalStatic=o.addFolder({title:"Digital Static Settings"}),l.digitalStatic.addBinding(r,"staticDensity",{label:"Density",min:.1,max:3,step:.1}),l.digitalStatic.addBinding(r,"staticWaveSpeed",{label:"Wave Speed",min:.1,max:3,step:.1}),l.digitalStatic.addBinding(r,"staticAnalogNoise",{label:"Analog Noise",min:.1,max:2,step:.1}),l.digitalStatic.addBinding(r,"staticChannelShift",{label:"Channel Shift",min:.1,max:2,step:.1}),l.digitalStatic.addBinding(r,"staticFlicker",{label:"Flicker",min:0,max:2,step:.1}),l.staticSweep=o.addFolder({title:"Static Sweep Settings"}),l.staticSweep.addBinding(r,"sweepWidth",{label:"Width",min:.1,max:3,step:.1}),l.staticSweep.addBinding(r,"sweepLayers",{label:"Layers",min:.1,max:3,step:.1}),l.staticSweep.addBinding(r,"sweepChromaticAberration",{label:"Chromatic Aberration",min:.1,max:3,step:.1}),l.staticSweep.addBinding(r,"sweepEdgeGlow",{label:"Edge Glow",min:0,max:2,step:.1}),l.staticSweep.addBinding(r,"sweepFadeTiming",{label:"Fade Timing",min:.1,max:3,step:.1}),l.glitchWipe=o.addFolder({title:"Glitch Wipe Settings"}),l.glitchWipe.addBinding(r,"wipeAngle",{label:"Angle",min:-45,max:45,step:1}),l.glitchWipe.addBinding(r,"wipeAberrationStrength",{label:"Aberration Strength",min:.1,max:3,step:.1}),l.glitchWipe.addBinding(r,"wipeEdgeWidth",{label:"Edge Width",min:.1,max:3,step:.1}),l.glitchWipe.addBinding(r,"wipeColorBleeding",{label:"Color Bleeding",min:.1,max:3,step:.1}),l.glitchWipe.addBinding(r,"wipeTransitionCurve",{label:"Transition Curve",min:.1,max:3,step:.1}),l.analogDecay=o.addFolder({title:"Analog Decay Settings"}),l.analogDecay.addBinding(r,"analogGrain",{label:"Film Grain",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogBleeding",{label:"Color Bleeding",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogVSync",{label:"VSync Roll",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogScanlines",{label:"Scanlines",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogVignette",{label:"Vignetting",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogJitter",{label:"Temporal Jitter",min:0,max:3,step:.1}),l.analogDecay.addBinding(r,"analogChroma",{label:"Chromatic Aberration",min:0,max:3,step:.1})}function p(T){Object.keys(l).forEach(P=>{l[P]&&(l[P].hidden=P!==T)})}function m(T){a.shaderMaterial&&(a.shaderMaterial.uniforms.uEffectType.value=d(T)),p(T);const P=o.children.find(U=>U.title==="Effect Presets");if(P){const U=P.children.find(I=>I.key==="currentEffectPreset");U&&P.remove(U),P.addBinding(r,"currentEffectPreset",{label:"Preset",options:_(T)})}r.currentEffectPreset="Default",b(T,"Default"),o.refresh()}function b(T,P){s[T]&&s[T][P]&&(u=!0,Object.assign(r,s[T][P]),y(),o.refresh(),setTimeout(()=>{u=!1},100))}function y(){if(!a.shaderMaterial)return;const T=a.shaderMaterial.uniforms;T.uGlobalIntensity&&(T.uGlobalIntensity.value=r.globalIntensity),T.uSpeedMultiplier&&(T.uSpeedMultiplier.value=r.speedMultiplier),T.uColorShiftAmount&&(T.uColorShiftAmount.value=r.colorShiftAmount),T.uDistortionStrength&&(T.uDistortionStrength.value=r.distortionStrength),T.uNoiseLevel&&(T.uNoiseLevel.value=r.noiseLevel),T.uDatamoshBlockSize&&(T.uDatamoshBlockSize.value=r.datamoshBlockSize),T.uDatamoshCorruptionFreq&&(T.uDatamoshCorruptionFreq.value=r.datamoshCorruptionFreq),T.uDatamoshQuantization&&(T.uDatamoshQuantization.value=r.datamoshQuantization),T.uDatamoshDisplacement&&(T.uDatamoshDisplacement.value=r.datamoshDisplacement),T.uDatamoshTemporal&&(T.uDatamoshTemporal.value=r.datamoshTemporal),T.uPixelSortDirection&&(T.uPixelSortDirection.value=r.pixelSortDirection),T.uPixelSortThreshold&&(T.uPixelSortThreshold.value=r.pixelSortThreshold),T.uPixelSortBandWidth&&(T.uPixelSortBandWidth.value=r.pixelSortBandWidth),T.uPixelSortSeparation&&(T.uPixelSortSeparation.value=r.pixelSortSeparation),T.uPixelSortSensitivity&&(T.uPixelSortSensitivity.value=r.pixelSortSensitivity),T.uStaticDensity&&(T.uStaticDensity.value=r.staticDensity),T.uStaticWaveSpeed&&(T.uStaticWaveSpeed.value=r.staticWaveSpeed),T.uStaticAnalogNoise&&(T.uStaticAnalogNoise.value=r.staticAnalogNoise),T.uStaticChannelShift&&(T.uStaticChannelShift.value=r.staticChannelShift),T.uStaticFlicker&&(T.uStaticFlicker.value=r.staticFlicker),T.uSweepWidth&&(T.uSweepWidth.value=r.sweepWidth),T.uSweepLayers&&(T.uSweepLayers.value=r.sweepLayers),T.uSweepChromaticAberration&&(T.uSweepChromaticAberration.value=r.sweepChromaticAberration),T.uSweepEdgeGlow&&(T.uSweepEdgeGlow.value=r.sweepEdgeGlow),T.uSweepFadeTiming&&(T.uSweepFadeTiming.value=r.sweepFadeTiming),T.uWipeAngle&&(T.uWipeAngle.value=r.wipeAngle),T.uWipeAberrationStrength&&(T.uWipeAberrationStrength.value=r.wipeAberrationStrength),T.uWipeEdgeWidth&&(T.uWipeEdgeWidth.value=r.wipeEdgeWidth),T.uWipeColorBleeding&&(T.uWipeColorBleeding.value=r.wipeColorBleeding),T.uWipeTransitionCurve&&(T.uWipeTransitionCurve.value=r.wipeTransitionCurve),T.uAnalogGrain&&(T.uAnalogGrain.value=r.analogGrain),T.uAnalogBleeding&&(T.uAnalogBleeding.value=r.analogBleeding),T.uAnalogVSync&&(T.uAnalogVSync.value=r.analogVSync),T.uAnalogDropout&&T.uAnalogScanlines&&(T.uAnalogScanlines.value=r.analogScanlines),T.uAnalogVignette&&(T.uAnalogVignette.value=r.analogVignette),T.uAnalogJitter&&(T.uAnalogJitter.value=r.analogJitter),T.uAnalogChroma&&(T.uAnalogChroma.value=r.analogChroma)}function S(T){return new Promise((P,U)=>{const I=new Lg,z=setTimeout(()=>U(new Error("Timeout")),1e4);I.load(T,j=>{clearTimeout(z),j.minFilter=j.magFilter=1006,j.userData={size:new pt(j.image.width,j.image.height)},P(j)},void 0,j=>{clearTimeout(z),U(j)})})}function A(T,P){const U=document.createElement("div");U.className="featured-image-wrapper",U.setAttribute("data-featured-wrapper","");const I=document.createElement("img");I.src=t[T],I.alt=`Featured fashion portrait ${T+1}`,U.appendChild(I);const z=P==="down"?"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)":"polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)";return U.style.clipPath=z,U}function C(T,P){const U=document.createElement("span");U.textContent=n[T].number,Pr.set(U,{y:P==="down"?20:-20});const I=document.createElement("h1");I.textContent=n[T].title,Pr.set(I,{y:P==="down"?60:-60});const z=document.createElement("p");z.textContent=n[T].description,Pr.set(z,{y:P==="down"?24:-24});const j=n[T].paragraphLines.map((L,ae)=>{const pe=document.createElement("span");return pe.textContent=L,Pr.set(pe,{y:P==="down"?35:-35}),pe});return{newNumber:U,newTitle:I,newDescription:z,newParagraphLines:j}}function M(T){return T==="down"?a.currentImageIndex===r.totalImages-1?0:a.currentImageIndex+1:a.currentImageIndex===0?r.totalImages-1:a.currentImageIndex-1}function v(T){if(a.isTransitioning||!a.scrollingEnabled||!a.texturesLoaded)return;a.isTransitioning=!0,a.scrollingEnabled=!1;const P=M(T),U=a.slideTextures[a.currentImageIndex],I=a.slideTextures[P];if(!U||!I)return;const z=e.querySelector("[data-featured-image]"),j=z.querySelector("[data-featured-wrapper]"),L=e.querySelector("[data-slide-number]"),ae=e.querySelector("[data-slide-title]"),pe=e.querySelector("[data-slide-description]"),Ge=e.querySelector("[data-paragraph-line-1]"),Oe=e.querySelector("[data-paragraph-line-2]"),Pe=L.querySelector("span"),K=ae.querySelector("h1"),le=pe.querySelector("p"),re=Ge.querySelector("span"),Me=Oe.querySelector("span"),Le=A(P,T),{newNumber:Ce,newTitle:Ye,newDescription:Ee,newParagraphLines:Ie}=C(P,T);z.appendChild(Le),L.appendChild(Ce),ae.appendChild(Ye),pe.appendChild(Ee),Ge.appendChild(Ie[0]),Oe.appendChild(Ie[1]),Pr.set(Le.querySelector("img"),{y:T==="down"?"-50%":"50%"}),a.shaderMaterial.uniforms.uTexture1.value=U,a.shaderMaterial.uniforms.uTexture2.value=I,a.shaderMaterial.uniforms.uTexture1Size.value=U.userData.size,a.shaderMaterial.uniforms.uTexture2Size.value=I.userData.size,a.currentImageIndex=P;const Re=Pr.timeline({onComplete:()=>{[j,Pe,K,le,re,Me].forEach(X=>{X&&X.parentNode&&X.parentNode.removeChild(X)}),a.shaderMaterial.uniforms.uProgress.value=0,a.shaderMaterial.uniforms.uTexture1.value=I,a.shaderMaterial.uniforms.uTexture1Size.value=I.userData.size,a.isTransitioning=!1,setTimeout(()=>{a.scrollingEnabled=!0,a.lastScrollTimestamp=Date.now()},100)}}),Be=T==="down"?"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)":"polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)";Re.fromTo(a.shaderMaterial.uniforms.uProgress,{value:0},{value:1,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(Le,{clipPath:Be,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(j.querySelector("img"),{y:T==="down"?"50%":"-50%",duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(Le.querySelector("img"),{y:"0%",duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(Pe,{y:T==="down"?-20:20,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(Ce,{y:0,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},0),Re.to(Ce,{duration:.8,scrambleText:{text:n[P].number,chars:"∅øΩ§∆◊¶†‡0123456789",revealDelay:.3,speed:.4}},.2),Re.to(K,{y:T==="down"?-60:60,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.02),Re.to(Ye,{y:0,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.02),Re.to(Ye,{duration:1.2,scrambleText:{text:n[P].title,chars:"!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ",revealDelay:.4,speed:.3}},.3),Re.to(le,{y:T==="down"?-24:24,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.04),Re.to(Ee,{y:0,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.04),Re.to(Ee,{duration:1,scrambleText:{text:n[P].description,chars:"!<>-_\\/[]{}—=+*^?#abcdefghijklmnopqrstuvwxyz",revealDelay:.5,speed:.35}},.4),Re.to(re,{y:T==="down"?-35:35,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.06),Re.to(Ie[0],{y:0,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.06),Re.to(Ie[0],{duration:1.4,scrambleText:{text:n[P].paragraphLines[0],chars:"01!<>-_\\/[]{}—=+*^?#________",revealDelay:.6,speed:.25}},.5),Re.to(Me,{y:T==="down"?-35:35,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.08),Re.to(Ie[1],{y:0,duration:r.transitionDuration,ease:"cubic-bezier(0.77,0,0.18,1)"},.08),Re.to(Ie[1],{duration:1.4,scrambleText:{text:n[P].paragraphLines[1],chars:"01!<>-_\\/[]{}—=+*^?#________",revealDelay:.7,speed:.25}},.6)}function w(T){const P=Date.now();a.isTransitioning||!a.scrollingEnabled||P-a.lastScrollTimestamp<r.scrollThrottleDelay||(a.lastScrollTimestamp=P,v(T))}async function R(){const T=e.querySelector("[data-webgl-canvas]");if(!T)return;a.scene=new dg,a.camera=new Kc(-1,1,1,-1,0,1),a.renderer=new RS({canvas:T,antialias:!1,alpha:!1}),a.renderer.setSize(window.innerWidth,window.innerHeight),a.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.shaderMaterial=new Pi({uniforms:{uTexture1:{value:null},uTexture2:{value:null},uProgress:{value:0},uTime:{value:0},uResolution:{value:new pt(window.innerWidth,window.innerHeight)},uTexture1Size:{value:new pt(1,1)},uTexture2Size:{value:new pt(1,1)},uEffectType:{value:d(r.currentEffect)},uGlobalIntensity:{value:r.globalIntensity},uSpeedMultiplier:{value:r.speedMultiplier},uColorShiftAmount:{value:r.colorShiftAmount},uDistortionStrength:{value:r.distortionStrength},uNoiseLevel:{value:r.noiseLevel},uDatamoshBlockSize:{value:r.datamoshBlockSize},uDatamoshCorruptionFreq:{value:r.datamoshCorruptionFreq},uDatamoshQuantization:{value:r.datamoshQuantization},uDatamoshDisplacement:{value:r.datamoshDisplacement},uDatamoshTemporal:{value:r.datamoshTemporal},uPixelSortDirection:{value:r.pixelSortDirection},uPixelSortThreshold:{value:r.pixelSortThreshold},uPixelSortBandWidth:{value:r.pixelSortBandWidth},uPixelSortSeparation:{value:r.pixelSortSeparation},uPixelSortSensitivity:{value:r.pixelSortSensitivity},uStaticDensity:{value:r.staticDensity},uStaticWaveSpeed:{value:r.staticWaveSpeed},uStaticAnalogNoise:{value:r.staticAnalogNoise},uStaticChannelShift:{value:r.staticChannelShift},uStaticFlicker:{value:r.staticFlicker},uSweepWidth:{value:r.sweepWidth},uSweepLayers:{value:r.sweepLayers},uSweepChromaticAberration:{value:r.sweepChromaticAberration},uSweepEdgeGlow:{value:r.sweepEdgeGlow},uSweepFadeTiming:{value:r.sweepFadeTiming},uWipeAngle:{value:r.wipeAngle},uWipeAberrationStrength:{value:r.wipeAberrationStrength},uWipeEdgeWidth:{value:r.wipeEdgeWidth},uWipeColorBleeding:{value:r.wipeColorBleeding},uWipeTransitionCurve:{value:r.wipeTransitionCurve},uAnalogGrain:{value:r.analogGrain},uAnalogBleeding:{value:r.analogBleeding},uAnalogVSync:{value:r.analogVSync},uAnalogScanlines:{value:r.analogScanlines},uAnalogVignette:{value:r.analogVignette},uAnalogJitter:{value:r.analogJitter},uAnalogChroma:{value:r.analogChroma}},vertexShader:c,fragmentShader:h});const P=new Ao(2,2),U=new Xi(P,a.shaderMaterial);a.scene.add(U);for(let z=0;z<t.length;z++)try{const j=await S(t[z]);a.slideTextures.push(j)}catch(j){console.warn(`Failed to load image ${z}:`,j)}a.slideTextures.length>=2&&(a.shaderMaterial.uniforms.uTexture1.value=a.slideTextures[0],a.shaderMaterial.uniforms.uTexture2.value=a.slideTextures[1],a.shaderMaterial.uniforms.uTexture1Size.value=a.slideTextures[0].userData.size,a.shaderMaterial.uniforms.uTexture2Size.value=a.slideTextures[1].userData.size,a.texturesLoaded=!0,a.scrollingEnabled=!0);const I=()=>{requestAnimationFrame(I),a.shaderMaterial.uniforms.uTime.value=(Date.now()-a.startTime)*.001,a.renderer.render(a.scene,a.camera)};I()}function F(){window.addEventListener("wheel",T=>{T.preventDefault();const P=T.deltaY>0?"down":"up";w(P)},{passive:!1}),window.addEventListener("touchstart",T=>{a.touchStartPosition=T.touches[0].clientY,a.isTouchActive=!0},{passive:!1}),window.addEventListener("touchmove",T=>{if(T.preventDefault(),!a.isTouchActive||a.isTransitioning||!a.scrollingEnabled)return;const P=T.touches[0].clientY,U=a.touchStartPosition-P;if(Math.abs(U)>r.touchThreshold){a.isTouchActive=!1;const I=U>0?"down":"up";w(I)}},{passive:!1}),window.addEventListener("touchend",()=>{a.isTouchActive=!1}),document.addEventListener("keydown",T=>{switch(T.preventDefault(),T.code){case"KeyH":const P=document.querySelector(".tp-dfwv");if(P){const U=P.style.visibility==="hidden";U?(P.style.visibility="visible",P.style.opacity="1"):(P.style.visibility="hidden",P.style.opacity="0"),console.log(U?"Settings opened":"Settings closed")}break;case"Digit1":r.currentEffect="datamosh",m(r.currentEffect),console.log("Switched to: Datamosh");break;case"Digit2":r.currentEffect="pixelSort",m(r.currentEffect),console.log("Switched to: Pixel Sort");break;case"Digit3":r.currentEffect="digitalStatic",m(r.currentEffect),console.log("Switched to: Digital Static");break;case"Digit4":r.currentEffect="staticSweep",m(r.currentEffect),console.log("Switched to: Static Sweep");break;case"Digit5":r.currentEffect="glitchWipe",m(r.currentEffect),console.log("Switched to: Glitch Wipe");break;case"Digit6":r.currentEffect="analogDecay",m(r.currentEffect),console.log("Switched to: Analog Decay");break;case"KeyP":N();break;case"Equal":case"NumpadAdd":r.globalIntensity=Math.min(2,r.globalIntensity+.1),y(),o&&o.refresh(),console.log(`Intensity: ${r.globalIntensity.toFixed(1)}`);break;case"Minus":case"NumpadSubtract":r.globalIntensity=Math.max(.1,r.globalIntensity-.1),y(),o&&o.refresh(),console.log(`Intensity: ${r.globalIntensity.toFixed(1)}`);break;case"BracketRight":r.speedMultiplier=Math.min(3,r.speedMultiplier+.1),y(),o&&o.refresh(),console.log(`Speed: ${r.speedMultiplier.toFixed(1)}`);break;case"BracketLeft":r.speedMultiplier=Math.max(.1,r.speedMultiplier-.1),y(),o&&o.refresh(),console.log(`Speed: ${r.speedMultiplier.toFixed(1)}`);break;case"KeyR":H();break}}),window.addEventListener("resize",()=>{a.renderer&&a.shaderMaterial&&(a.renderer.setSize(window.innerWidth,window.innerHeight),a.shaderMaterial.uniforms.uResolution.value.set(window.innerWidth,window.innerHeight))})}function N(){const T=Object.keys(s[r.currentEffect]||{});if(T.length===0)return;const U=(T.indexOf(r.currentEffectPreset)+1)%T.length,I=T[U];r.currentEffectPreset=I,b(r.currentEffect,I),console.log(`Preset: ${r.currentEffect} - ${I}`)}function H(){r.globalIntensity=1,r.speedMultiplier=1,r.colorShiftAmount=.3,r.distortionStrength=1,r.noiseLevel=.5,r.transitionDuration=1.8,r.currentEffectPreset="Default",b(r.currentEffect,"Default"),console.log("Reset to defaults")}f(),R(),F()})}function qT(){setTimeout(()=>{XT()},100)}document.addEventListener("DOMContentLoaded",function(){new WT});
