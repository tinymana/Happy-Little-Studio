import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{C as vi,D as hu,E as gu,M as i,O as a,S as o,T as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,j as _,k as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,t as E,v as D,w as O,x as k,y as A}from"./preload-helper-BtFZOuVx.js";import{r as j}from"./gl-zAL-dv2D.js";import{r as M,t as N}from"./engine-DLVrkZ2P.js";import{a as ee,c as te,n as ne,o as re,t as ie}from"./world-Cci8gThf.js";import{i as ae,n as oe,r as se,t as P}from"./lessons-DLqVCY9m.js";var F={},ce=1e3,le=1001,ue=1002,de=1003,fe=1004,pe=1005,me=1006,he=1007,ge=1008,_e=1009,ve=1010,ye=1011,be=1012,xe=1013,Se=1014,Ce=1015,we=1016,Te=1017,Ee=1018,et=1020,tt=35902,nt=35899,rt=1021,it=1022,at=1023,I=1026,ot=1027,st=1028,ct=1029,lt=1030,ut=1031,dt=1033,ft=33776,L=33777,pt=33778,mt=33779,ht=35840,gt=35841,_t=35842,vt=35843,yt=36196,bt=37492,xt=37496,St=37488,Ct=37489,wt=37490,Tt=37491,Et=37808,en=37809,tn=37810,nn=37811,rn=37812,an=37813,on=37814,sn=37815,cn=37816,ln=37817,un=37818,dn=37819,fn=37820,pn=37821,mn=36492,hn=36494,gn=36495,_n=36283,vn=36284,yn=36285,bn=36286,xn=2300,Sn=2301,Cn=2302,wn=2303,Tn=2400,En=2401,er=2402,tr=3200,nr=`srgb`,rr=`srgb-linear`,ir=`linear`,ar=`srgb`,or=7680,sr=35044,cr=2e3;function lr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ur={};function dr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=fr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=fr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function pr(...e){let t=e.join(` `);t in ur||(ur[t]=!0,R(...e))}var mr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_r=Math.PI/180,vr=180/Math.PI;function yr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gr[e&255]+gr[e>>8&255]+gr[e>>16&255]+gr[e>>24&255]+`-`+gr[t&255]+gr[t>>8&255]+`-`+gr[t>>16&15|64]+gr[t>>24&255]+`-`+gr[n&63|128]+gr[n>>8&255]+`-`+gr[n>>16&255]+gr[n>>24&255]+gr[r&255]+gr[r>>8&255]+gr[r>>16&255]+gr[r>>24&255]).toLowerCase()}function br(e,t,n){return Math.max(t,Math.min(n,e))}function xr(e,t,n){return(1-n)*e+n*t}function Sr(e){return 2**Math.floor(Math.log2(e))}function Cr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=br(this.x,e.x,t.x),this.y=br(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=br(this.x,e,t),this.y=br(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(br(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(br(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Er.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Er.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=br(this.x,e.x,t.x),this.y=br(this.y,e.y,t.y),this.z=br(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=br(this.x,e,t),this.y=br(this.y,e,t),this.z=br(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tr.copy(this).projectOnVector(e),this.sub(Tr)}reflect(e){return this.sub(Tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(br(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tr=new V,Er=new wr,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return pr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ei.makeScale(e,t)),this}rotate(e){return pr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ei.makeRotation(-e)),this}translate(e,t){return pr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ei.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ei=new H,ti=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ni=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ri=function(){let e={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ii(e.r),e.g=ii(e.g),e.b=ii(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ai(e.r),e.g=ai(e.g),e.b=ai(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ir:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rr]:{primaries:t,whitePoint:r,transfer:ir,toXYZ:ti,fromXYZ:ni,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nr},outputColorSpaceConfig:{drawingBufferColorSpace:nr}},[nr]:{primaries:t,whitePoint:r,transfer:ar,toXYZ:ti,fromXYZ:ni,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nr}}}),e}();function ii(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ai(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var oi,si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oi===void 0&&(oi=lr(`canvas`)),oi.width=e.width,oi.height=e.height;let t=oi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ii(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ii(t[e]/255)*255):t[e]=ii(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ci=0,li=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ci++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ui(r[t].image)):e.push(ui(r[t]))}else e=ui(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ui(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var di=0,fi=new V,pi=class e extends hr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=le,i=le,a=me,o=ge,s=at,c=_e,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=yr(),this.name=``,this.source=new li(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fi).x}get height(){return this.source.getSize(fi).y}get depth(){return this.source.getSize(fi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ce:e.x-=Math.floor(e.x);break;case le:e.x=e.x<0?0:1;break;case ue:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ce:e.y-=Math.floor(e.y);break;case le:e.y=e.y<0?0:1;break;case ue:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null,pi.DEFAULT_MAPPING=300,pi.DEFAULT_ANISOTROPY=1;var mi=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=br(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=br(this.x,e.x,t.x),this.y=br(this.y,e.y,t.y),this.z=br(this.z,e.z,t.z),this.w=br(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=br(this.x,e,t),this.y=br(this.y,e,t),this.z=br(this.z,e,t),this.w=br(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(br(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hi=class extends hr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mi(0,0,e,t),this.scissorTest=!1,this.viewport=new mi(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:me,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new li(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gi=class extends hi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_i=class extends pi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends pi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yi=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/bi.setFromMatrixColumn(e,0).length(),i=1/bi.setFromMatrixColumn(e,1).length(),a=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Si,e,Ci)}lookAt(e,t,n){let r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),wi.crossVectors(n,Ei),wi.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),wi.crossVectors(n,Ei)),wi.normalize(),Ti.crossVectors(Ei,wi),r[0]=wi.x,r[4]=Ti.x,r[8]=Ei.x,r[1]=wi.y,r[5]=Ti.y,r[9]=Ei.y,r[2]=wi.z,r[6]=Ti.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=bi.set(r[0],r[1],r[2]).length(),o=bi.set(r[4],r[5],r[6]).length(),s=bi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xi.copy(this);let c=1/a,l=1/o,u=1/s;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=l,xi.elements[5]*=l,xi.elements[6]*=l,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=cr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=cr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bi=new V,xi=new yi,Si=new V(0,0,0),Ci=new V(1,1,1),wi=new V,Ti=new V,Ei=new V,ea=new yi,ta=new wr,na=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(br(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-br(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(br(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-br(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(br(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-br(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ta.setFromEuler(this),this.setFromQuaternion(ta,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};na.DEFAULT_ORDER=`XYZ`;var ra=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ia=0,aa=new V,oa=new wr,sa=new yi,ca=new V,la=new V,ua=new V,da=new wr,fa=new V(1,0,0),pa=new V(0,1,0),ma=new V(0,0,1),ha={type:`added`},ga={type:`removed`},_a={type:`childadded`,child:null},va={type:`childremoved`,child:null},ya=!0,ba=!0,xa=class e extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ia++}),this.uuid=yr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new na,r=new wr,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yi},normalMatrix:{value:new H}}),this.matrix=new yi,this.matrixWorld=new yi,this.matrixAutoUpdate=ya,this.matrixWorldAutoUpdate=ba,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(fa,e)}rotateY(e){return this.rotateOnAxis(pa,e)}rotateZ(e){return this.rotateOnAxis(ma,e)}translateOnAxis(e,t){return aa.copy(e).applyQuaternion(this.quaternion),this.position.add(aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fa,e)}translateY(e){return this.translateOnAxis(pa,e)}translateZ(e){return this.translateOnAxis(ma,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(la,ca,this.up):sa.lookAt(ca,la,this.up),this.quaternion.setFromRotationMatrix(sa),r&&(sa.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(sa),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ga),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ha),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,e,ua),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,da,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ya}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ya=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ba}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ba=e}};xa.DEFAULT_UP=new V(0,1,0);var Sa=class extends xa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ca={type:`move`},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ca)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ta={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ea={h:0,s:0,l:0},eo={h:0,s:0,l:0};function to(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var no=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ri.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ri.workingColorSpace){return this.r=e,this.g=t,this.b=n,ri.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ri.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=br(t,0,1),n=br(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=to(i,r,e+1/3),this.g=to(i,r,e),this.b=to(i,r,e-1/3)}return ri.colorSpaceToWorking(this,r),this}setStyle(e,t=nr){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nr){let n=Ta[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nr){return ri.workingToColorSpace(ro.copy(this),e),Math.round(br(ro.r*255,0,255))*65536+Math.round(br(ro.g*255,0,255))*256+Math.round(br(ro.b*255,0,255))}getHexString(e=nr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ri.workingColorSpace){ri.workingToColorSpace(ro.copy(this),t);let n=ro.r,r=ro.g,i=ro.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ri.workingColorSpace){return ri.workingToColorSpace(ro.copy(this),t),e.r=ro.r,e.g=ro.g,e.b=ro.b,e}getStyle(e=nr){ri.workingToColorSpace(ro.copy(this),e);let t=ro.r,n=ro.g,r=ro.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ea),this.setHSL(Ea.h+e,Ea.s+t,Ea.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ea),e.getHSL(eo),Ea.s===0&&(Ea.h=eo.h),eo.s===0&&(eo.h=Ea.h);let n=xr(Ea.h,eo.h,t),r=xr(Ea.s,eo.s,t),i=xr(Ea.l,eo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ro=new no;no.NAMES=Ta;var io=class extends xa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new na,this.environmentIntensity=1,this.environmentRotation=new na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ao=new V,oo=new V,so=new V,co=new V,lo=new V,uo=new V,fo=new V,po=new V,mo=new V,ho=new V,go=new mi,_o=new mi,vo=new mi,yo=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ao.subVectors(e,t),r.cross(ao);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ao.subVectors(r,t),oo.subVectors(n,t),so.subVectors(e,t);let a=ao.dot(ao),o=ao.dot(oo),s=ao.dot(so),c=oo.dot(oo),l=oo.dot(so),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,co)!==null&&co.x>=0&&co.y>=0&&co.x+co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,co.x),s.addScaledVector(a,co.y),s.addScaledVector(o,co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return go.setScalar(0),_o.setScalar(0),vo.setScalar(0),go.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),vo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(go,i.x),a.addScaledVector(_o,i.y),a.addScaledVector(vo,i.z),a}static isFrontFacing(e,t,n,r){return ao.subVectors(n,t),oo.subVectors(e,t),ao.cross(oo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ao.subVectors(this.c,this.b),oo.subVectors(this.a,this.b),ao.cross(oo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;lo.subVectors(r,n),uo.subVectors(i,n),po.subVectors(e,n);let s=lo.dot(po),c=uo.dot(po);if(s<=0&&c<=0)return t.copy(n);mo.subVectors(e,r);let l=lo.dot(mo),u=uo.dot(mo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(lo,a);ho.subVectors(e,i);let f=lo.dot(ho),p=uo.dot(ho);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(uo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(lo,a).addScaledVector(uo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bo=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(So.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(So.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=So.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,So):So.fromBufferAttribute(r,t),So.applyMatrix4(e.matrixWorld),this.expandByPoint(So);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,So),So.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rs),is.subVectors(this.max,rs),wo.subVectors(e.a,rs),To.subVectors(e.b,rs),Eo.subVectors(e.c,rs),!cs(ss,wo,To,Eo,is)))return!1;es.subVectors(To,wo),ts.subVectors(Eo,To),ns.subVectors(wo,Eo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ns.z,ns.y,es.z,0,-es.x,ts.z,0,-ts.x,ns.z,0,-ns.x,-es.y,es.x,0,-ts.y,ts.x,0,-ns.y,ns.x,0];return cs(t,wo,To,Eo,is)?(as.crossVectors(es,ts),t=[as.x,as.y,as.z],cs(t,wo,To,Eo,is)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,So).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(So).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xo=[new V,new V,new V,new V,new V,new V,new V,new V],So=new V,Co=new bo,wo=new V,To=new V,Eo=new V,es=new V,ts=new V,ns=new V,rs=new V,is=new V,as=new V,os=new V,ss=[1,0,0,0,1,0,0,0,1];function cs(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){os.fromArray(e,a);let o=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),s=t.dot(os),c=n.dot(os),l=r.dot(os);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ls=new V,us=new B,ds=0,fs=class extends hr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ds++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sr,this.updateRanges=[],this.gpuType=Ce,this.version=0,this._normalizationScale=e===void 0?void 0:Cr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix3(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyMatrix4(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.applyNormalMatrix(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ls.fromBufferAttribute(this,t),ls.transformDirection(e),this.setXYZ(t,ls.x,ls.y,ls.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ps=class extends fs{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ms=class extends fs{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hs=class extends fs{constructor(e,t,n){super(new Float32Array(e),t,n)}},gs=new bo,_s=new V,vs=new V,ys=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_s,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(vs)),this.expandByPoint(_s.copy(e.center).sub(vs)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bs=0,xs=new yi,Ss=new xa,Cs=new V,ws=new bo,Ts=new bo,Es=new V,ec=new V,tc=new V,nc=class e extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bs++}),this.uuid=yr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ms:ps)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xs.makeRotationFromQuaternion(e),this.applyMatrix4(xs),this}rotateX(e){return xs.makeRotationX(e),this.applyMatrix4(xs),this}rotateY(e){return xs.makeRotationY(e),this.applyMatrix4(xs),this}rotateZ(e){return xs.makeRotationZ(e),this.applyMatrix4(xs),this}translate(e,t,n){return xs.makeTranslation(e,t,n),this.applyMatrix4(xs),this}scale(e,t,n){return xs.makeScale(e,t,n),this.applyMatrix4(xs),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hs(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ws.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,ws.min),tc.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(tc)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ts.setFromBufferAttribute(n),this.morphTargetsRelative?(ec.addVectors(ws.min,Ts.min),tc.addVectors(ws.max,Ts.max),ws.expandByPoint(ec),ws.expandByPoint(tc)):(ws.expandByPoint(Ts.min),ws.expandByPoint(Ts.max))}ws.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Es.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Es));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Es.fromBufferAttribute(a,t),o&&(Cs.fromBufferAttribute(e,t),Es.add(Cs)),r=Math.max(r,n.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fs(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fs(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Es.fromBufferAttribute(e,t),Es.normalize(),e.setXYZ(t,Es.x,Es.y,Es.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fs(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rc=new V,ic=new V,ac=new H,oc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rc.subVectors(n,t).cross(ic.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ac.getNormalMatrix(e),r=this.coplanarPoint(rc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sc=0,cc=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=yr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new no(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new no().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new oc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},lc=new V,uc=new V,dc=new V,fc=new V,pc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lc.copy(this.origin).addScaledVector(this.direction,t),lc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(uc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=fc.dot(this.direction),s=-fc.dot(dc),c=fc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uc).addScaledVector(dc,d),f}intersectSphere(e,t){if(e.radius<0)return null;lc.subVectors(e.center,this.origin);let n=lc.dot(this.direction),r=lc.dot(lc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,P=M-te*N,F=se*oe-P*ae,ce=re*P-ie*se,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let ue=F+ce+le;if(ue===0)return null;let de=ne*(F*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mc=class extends cc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new no(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=new yi,gc=new pc,_c=new ys,vc=new V,yc=new V,bc=new V,xc=new V,Sc=new V,Cc=new V,wc=new V,Tc=new B,Ec=new B,el=new B,tl=new mi,nl=new mi,rl=new V,il=new V,U=class extends xa{constructor(e=new nc,t=new mc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tl.fromBufferAttribute(a[e],t),o?nl.addScaledVector(tl,r):nl.addScaledVector(tl.sub(n),r))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),gc.copy(e.ray).recast(e.near),_c.containsPoint(gc.origin)===!1&&(gc.intersectSphere(_c,vc)===null||gc.origin.distanceToSquared(vc)>(e.far-e.near)**2)||(hc.copy(i).invert(),gc.copy(e.ray).applyMatrix4(hc),(n.boundingBox===null||gc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=al(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=al(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=al(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=al(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function al(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yc),e.getVertexAttribute(`position`,c,bc),e.getVertexAttribute(`position`,l,xc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;il.copy(s),il.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(il);return c<n.near||c>n.far?null:{distance:c,point:il.clone(),object:e}}(e,t,n,r,yc,bc,xc,rl);if(u){let t=new V;yo.getBarycoord(rl,yc,bc,xc,t),i&&(e.getVertexAttribute(`uv`,s,Tc),e.getVertexAttribute(`uv`,c,Ec),e.getVertexAttribute(`uv`,l,el),u.uv=new B().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Tc),e.getVertexAttribute(`uv1`,c,Ec),e.getVertexAttribute(`uv1`,l,el),u.uv1=new B().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),o&&(e.getVertexAttribute(`normal`,s,Sc),e.getVertexAttribute(`normal`,c,Cc),e.getVertexAttribute(`normal`,l,wc),u.normal=new V().addScaledVector(Sc,t.x).addScaledVector(Cc,t.y).addScaledVector(wc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};yo.getNormal(yc,bc,xc,n.normal),u.face=n,u.barycoord=t}return u}var ol=class extends pi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=de,l=de,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sl=class extends fs{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cl=new yi,ll=new yi,ul=[],dl=new bo,fl=new yi,pl=new U,ml=new ys,hl=class extends U{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),dl.copy(e.boundingBox).applyMatrix4(cl),this.boundingBox.union(dl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cl),ml.copy(e.boundingSphere).applyMatrix4(cl),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cl),ll.multiplyMatrices(n,cl),pl.matrixWorld=ll,pl.raycast(e,ul);for(let e=0,n=ul.length;e<n;e++){let n=ul[e];n.instanceId=i,n.object=this,t.push(n)}ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(r*this.count),r,this.count,st,Ce));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gl=new ys,_l=new B(.5,.5),vl=new V,yl=class{constructor(e=new oc,t=new oc,n=new oc,r=new oc,i=new oc,a=new oc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gl)}intersectsSprite(e){return gl.center.set(0,0,0),gl.radius=.7071067811865476+_l.distanceTo(e.center),gl.applyMatrix4(e.matrixWorld),this.intersectsSphere(gl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bl=new yi,xl=class e{constructor(){this.coordinateSystem=cr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yl),n[e].setFromProjectionMatrix(bl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sl=class extends cc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new no(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cl=new yi,wl=new pc,Tl=new ys,El=new V,eu=class extends xa{constructor(e=new nc,t=new Sl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=i,e.ray.intersectsSphere(Tl)===!1)return;Cl.copy(r).invert(),wl.copy(e.ray).applyMatrix4(Cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);El.fromBufferAttribute(l,n),tu(El,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)El.fromBufferAttribute(l,a),tu(El,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tu(e,t,n,r,i,a,o){let s=wl.distanceSqToPoint(e);if(s<n){let n=new V;wl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nu=class extends pi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends pi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends pi{constructor(e,t,n=Se,r,i,a,o=de,s=de,c,l=I,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new li(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=Se,n=301,r,i,a=de,o=de,s,c=I){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends nc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hs(c,3)),this.setAttribute(`normal`,new hs(l,3)),this.setAttribute(`uv`,new hs(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends nc{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new hs(o,3)),this.setAttribute(`normal`,new hs(s,3)),this.setAttribute(`uv`,new hs(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lu=class e extends nc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hs(a,3)),this.setAttribute(`normal`,new hs(o,3)),this.setAttribute(`uv`,new hs(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uu=class e extends nc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new hs(u,3)),this.setAttribute(`normal`,new hs(d,3)),this.setAttribute(`uv`,new hs(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends uu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class e extends nc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new hs(i,3)),this.setAttribute(`normal`,new hs(i.slice(),3)),this.setAttribute(`uv`,new hs(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new yi;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(br(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(br(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new V,vu=new V,yu=new r,bu=new r,xu=new r,Su=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(vu.subVectors(n[0],n[1]).add(n[0]),s=vu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(_u.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),bu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),xu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),bu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),xu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(yu.calc(o),bu.calc(o),xu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Eu=class extends pu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Tu(e,n.x,r.x,i.x,a.x),Tu(e,n.y,r.y,i.y,a.y),Tu(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(wu(e,n.x,r.x,i.x),wu(e,n.y,r.y,i.y),wu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Cu(a,o.x,s.x,c.x,l.x),Cu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},od=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:ad}),sd=class extends pu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new od[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new od[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cd=class extends sd{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new td(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rd(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Eu(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ad([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ld=class extends cd{constructor(e){super(e),this.uuid=yr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cd().fromJSON(n))}return this}};function ud(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Sd(o))}i.sort(vd);for(let e=0;e<i.length;e++)n=yd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pd(a,o,n,s,c,l,0),o}function dd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sf(i/r|0,e[i],e[i+1],a);return a&&ef(a,a.next)&&(cf(a),a=a.next),a}function fd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ef(n,n.next)||Ed(n.prev,n,n.next)===0)){if(cf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=xd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hd(e,r,i,a):md(e))t.push(c.i,e.i,l.i),cf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gd(fd(e),t),pd(e,t,n,r,i,a,2)):o===2&&_d(e,t,n,r,i,a):pd(fd(e),t,n,r,i,a,1);break}}}function md(e){let t=e.prev,n=e.next;if(Ed(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&wd(r,o,i,s,a,c,p.x,p.y)&&Ed(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hd(e,t,n,r){let i=e.prev,a=e.next;if(Ed(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=xd(f,p,t,n,r),_=xd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&wd(o,l,s,u,c,d,v.x,v.y)&&Ed(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&wd(o,l,s,u,c,d,y.x,y.y)&&Ed(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ef(r,i)&&tf(r,n,n.next,i)&&af(r,i)&&af(i,r)&&(t.push(r.i,n.i,i.i),cf(n),cf(n.next),n=e=i),n=n.next}while(n!==e);return fd(n)}function _d(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Td(o,e)){let s=of(o,e);o=fd(o,o.next),s=fd(s,s.next),pd(o,t,n,r,i,a,0),pd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function yd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ef(e,n))return n;do{if(ef(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Cd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);af(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=of(n,e);return fd(r,r.next),fd(n,n.next)}function bd(e,t){return Ed(e.prev,e,t.prev)<0&&Ed(t.next,e,e.next)<0}function xd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Sd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Cd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function wd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Cd(e,t,n,r,i,a,o,s)}function Td(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(af(e,t)&&af(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Ed(e.prev,e,t.prev)||Ed(e,t.prev,t))||ef(e,t)&&Ed(e.prev,e,e.next)>0&&Ed(t.prev,t,t.next)>0)}function Ed(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ef(e,t){return e.x===t.x&&e.y===t.y}function tf(e,t,n,r){let i=rf(Ed(e,t,n)),a=rf(Ed(e,t,r)),o=rf(Ed(n,r,e)),s=rf(Ed(n,r,t));return!!(i!==a&&o!==s||i===0&&nf(e,n,t)||a===0&&nf(e,r,t)||o===0&&nf(n,e,r)||s===0&&nf(n,t,r))}function nf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rf(e){return e>0?1:e<0?-1:0}function af(e,t){return Ed(e.prev,e,e.next)<0?Ed(e,t,e.next)>=0&&Ed(e,e.prev,t)>=0:Ed(e,t,e.prev)<0||Ed(e,e.next,t)<0}function of(e,t){let n=lf(e.i,e.x,e.y),r=lf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sf(e,t,n,r){let i=lf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uf=class{static triangulate(e,t,n=2){return ud(e,t,n)}},df=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ff(e),pf(n,e);let a=e.length;t.forEach(ff);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pf(n,t[e]);let o=uf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ff(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mf=class e extends nc{constructor(e=new ld([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new hs(r,3)),this.setAttribute(`uv`,new hs(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?hf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;df.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];df.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=df.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=df.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new od[i.type]().fromJSON(i)),new e(r,t.options)}},hf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},gf=class e extends fu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_f=class e extends fu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vf=class e extends nc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yf=class e extends nc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hs(p,3)),this.setAttribute(`normal`,new hs(m,3)),this.setAttribute(`uv`,new hs(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bf=class e extends nc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new hs(c,3)),this.setAttribute(`normal`,new hs(l,3)),this.setAttribute(`uv`,new hs(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cf(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Sf(e){let t={};for(let n=0;n<e.length;n++){let r=xf(e[n]);for(let e in r)t[e]=r[e]}return t}function Cf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ri.workingColorSpace}var Tf={clone:xf,merge:Sf},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tp=class extends cc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new no().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mi().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yi().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},np=class extends tp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rp=class extends cc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new no(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new no(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ip=class extends cc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ap=class extends cc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function op(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lp=class extends cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tn,endingEnd:Tn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case En:i=e,o=2*t-n;break;case er:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case En:a=e,s=2*n-t;break;case er:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},up=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fp=class extends cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hp(n,t,g,y,r);i[p]=pp(x,o,_,b,m)}return i}};function pp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=op(t,this.TimeBufferType),this.values=op(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:op(e.times,Array),values:op(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sp(e.settings)&&(n.settings={inTangents:op(e.settings.inTangents,Array),outTangents:op(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xn:t=this.InterpolantFactoryMethodDiscrete;break;case Sn:t=this.InterpolantFactoryMethodLinear;break;case Cn:t=this.InterpolantFactoryMethodSmooth;break;case wn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return Sn;case this.InterpolantFactoryMethodSmooth:return Cn;case this.InterpolantFactoryMethodBezier:return wn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sp(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sp(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gp.prototype.ValueTypeName=``,gp.prototype.TimeBufferType=Float32Array,gp.prototype.ValueBufferType=Float32Array,gp.prototype.DefaultInterpolation=Sn;var yp=class extends gp{constructor(e,t,n){super(e,t,n)}};yp.prototype.ValueTypeName=`bool`,yp.prototype.ValueBufferType=Array,yp.prototype.DefaultInterpolation=xn,yp.prototype.InterpolantFactoryMethodLinear=void 0,yp.prototype.InterpolantFactoryMethodSmooth=void 0;var bp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`color`;var xp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};xp.prototype.ValueTypeName=`number`;var Sp=class extends cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sp(this.times,this.values,this.getValueSize(),e)}};Cp.prototype.ValueTypeName=`quaternion`,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends gp{constructor(e,t,n){super(e,t,n)}};wp.prototype.ValueTypeName=`string`,wp.prototype.ValueBufferType=Array,wp.prototype.DefaultInterpolation=xn,wp.prototype.InterpolantFactoryMethodLinear=void 0,wp.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends gp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`vector`;var Ep=class extends xa{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new no(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},em=class extends Ep{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(xa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new no(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tm=new yi,nm=new V,rm=new V,im=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=_e,this.map=null,this.mapPass=null,this.matrix=new yi,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(nm),rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},am=new V,om=new wr,sm=new V,cm=class extends xa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yi,this.projectionMatrix=new yi,this.projectionMatrixInverse=new yi,this.coordinateSystem=cr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(am,om,sm),sm.x===1&&sm.y===1&&sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(am,om,sm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(am,om,sm),sm.x===1&&sm.y===1&&sm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(am,om,sm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lm=new V,um=new B,dm=new B,fm=class extends cm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lm.x,lm.y).multiplyScalar(-e/lm.z),lm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lm.x,lm.y).multiplyScalar(-e/lm.z)}getViewSize(e,t){return this.getViewBounds(e,um,dm),t.subVectors(dm,um)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pm=class extends im{constructor(){super(new fm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mm=class extends Ep{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(xa.DEFAULT_UP),this.updateMatrix(),this.target=new xa,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new pm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hm=class extends im{constructor(){super(new fm(90,1,.5,500)),this.isPointLightShadow=!0}},gm=class extends Ep{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_m=class extends cm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vm=-90,ym=1,bm=class extends xa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fm(vm,ym,e,t);r.layers=this.layers,this.add(r);let i=new fm(vm,ym,e,t);i.layers=this.layers,this.add(i);let a=new fm(vm,ym,e,t);a.layers=this.layers,this.add(a);let o=new fm(vm,ym,e,t);o.layers=this.layers,this.add(o);let s=new fm(vm,ym,e,t);s.layers=this.layers,this.add(s);let c=new fm(vm,ym,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xm=class extends fm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cm=`[^\\[\\]\\.:\\/]`,wm=`((?:WC+[\\/:])*)`.replace(`WC`,Cm),Tm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cm),Em=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cm),eh=RegExp(`^`+wm+`([^\\[\\]:\\/]+)?`+Tm+Em+`$`),th=[`material`,`materials`,`bones`,`map`],nh=[`__proto__`,`constructor`,`prototype`],rh=class{constructor(e,t,n){let r=n||ih.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ih=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sm,``)}static parseTrackName(e){let t=eh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);th.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nh.includes(r)||nh.includes(n.objectIndex)||nh.includes(i)||nh.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ih.Composite=rh,ih.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ih.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ih.prototype.GetterByBindingType=[ih.prototype._getValue_direct,ih.prototype._getValue_array,ih.prototype._getValue_arrayElement,ih.prototype._getValue_toArray],ih.prototype.SetterByBindingTypeAndVersioning=[[ih.prototype._setValue_direct,ih.prototype._setValue_direct_setNeedsUpdate,ih.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_array,ih.prototype._setValue_array_setNeedsUpdate,ih.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_arrayElement,ih.prototype._setValue_arrayElement_setNeedsUpdate,ih.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_fromArray,ih.prototype._setValue_fromArray_setNeedsUpdate,ih.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=new yi,oh=class{constructor(e,t,n=0,r=1/0){this.ray=new pc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(e,t=!0,n=[]){return ch(e,this,n,t),n.sort(sh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ch(e[r],this,n,t);return n.sort(sh),n}};function sh(e,t){return e.distance-t.distance}function ch(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ch(r[e],t,n,!0)}}function lh(e,t,n,r){let i=function(e){switch(e){case _e:case ve:return{byteLength:1,components:1};case be:case ye:case we:return{byteLength:2,components:1};case Te:case Ee:return{byteLength:2,components:4};case Se:case xe:case Ce:return{byteLength:4,components:1};case tt:case nt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case rt:return e*t;case st:case ct:return e*t/i.components*i.byteLength;case lt:case ut:return e*t*2/i.components*i.byteLength;case it:return e*t*3/i.components*i.byteLength;case at:case dt:return e*t*4/i.components*i.byteLength;case ft:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gt:case vt:return Math.max(e,16)*Math.max(t,8)/4;case ht:case _t:return Math.max(e,8)*Math.max(t,8)/2;case yt:case bt:case St:case Ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xt:case wt:case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case en:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case tn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case nn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case on:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case sn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case fn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mn:case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yn:case bn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ph=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new tp({name:`CubemapFromEquirect`,uniforms:xf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=me),new bm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bm(1,10,null),this._boxMesh=new U(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(e,t,n){return new ph(e,{minFilter:ge,generateMipmaps:t,type:we,colorSpace:rr,depthBuffer:n})}function gh(e,t,n){return new tp({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _h(e){return gh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vh(e){return gh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yh=256,bh=256,xh=512,Sh=class{constructor(e){this._cubeMapGenerator=new mh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sr(6/i),16),yh),o=Math.min(2*a,bh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hh(a,!1,!1),n.texture.minFilter=me);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sr(n),bh),xh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new no(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new no(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new no(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new no(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Ch={basic:{uniforms:Sf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:Sf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new no(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:Sf([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new no(0)},specular:{value:new no(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:Sf([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new no(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:Sf([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new no(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:Sf([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:Sf([W.points,W.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:Sf([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:Sf([W.common,W.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:Sf([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:Sf([W.sprite,W.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:Sf([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:Sf([W.lights,W.fog,{color:{value:new no(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};Ch.physical={uniforms:Sf([Ch.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new no(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new no(0)},specularColor:{value:new no(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};var wh={r:0,b:0,g:0},Th=new yi,Eh=new H;Eh.set(-1,0,0,0,1,0,0,0,1);function eg(e,t,n,r,i,a){let o=new no(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wh,wf(e)),n.buffers.color.setClear(wh.r,wh.g,wh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new U(new su(1,1,1),new tp({name:`BackgroundCubeMaterial`,uniforms:xf(Ch.backgroundCube.uniforms),vertexShader:Ch.backgroundCube.vertexShader,fragmentShader:Ch.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Th.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Eh),l.material.toneMapped=ri.getTransfer(i.colorSpace)!==ar,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new vf(2,2),new tp({name:`BackgroundMaterial`,uniforms:xf(Ch.background.uniforms),vertexShader:Ch.background.vertexShader,fragmentShader:Ch.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ri.getTransfer(i.colorSpace)!==ar,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function tg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ng(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ig(e){let t=this,n=null,r=0,i=!1,a=!1,o=new oc,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ag=256,og=3,sg=20,cg=256,lg=16,ug=3,dg=new V,fg=new no,pg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fg));let h=new bm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,Sr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-og;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=gh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/lg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ug)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function mg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ph(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ms:ps)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _g(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yg(e,t,n){let r=new WeakMap,i=new mi;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _i(h,p,m,u);g.type=Ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sg(e,t,n,r,i,a){let o=new gi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nc;u.setAttribute(`position`,new hs([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hs([0,2,0,0,2,0],2));let d=new np({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new U(u,d),p=new _m(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gi(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}),c=new gi(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=ot,l.type=et)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ri.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cg=new pi,wg=new iu(1,1),Tg=new au(1),Eg=new _i,e_=new t,t_=new nu,n_=[],r_=[],i_=new Float32Array(16),a_=new Float32Array(9),o_=new Float32Array(4);function s_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=n_[i];if(a===void 0&&(a=new Float32Array(i),n_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function c_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function l_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function u_(e,t){let n=r_[t];n===void 0&&(n=new Int32Array(t),r_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function d_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2fv(this.addr,t),l_(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(c_(n,t))return;e.uniform3fv(this.addr,t),l_(n,t)}}function m_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4fv(this.addr,t),l_(n,t)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;o_.set(r),e.uniformMatrix2fv(this.addr,!1,o_),l_(n,r)}}function g_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;a_.set(r),e.uniformMatrix3fv(this.addr,!1,a_),l_(n,r)}}function __(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(c_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),l_(n,t)}else{if(c_(n,r))return;i_.set(r),e.uniformMatrix4fv(this.addr,!1,i_),l_(n,r)}}function v_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2iv(this.addr,t),l_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3iv(this.addr,t),l_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4iv(this.addr,t),l_(n,t)}}function S_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(c_(n,t))return;e.uniform2uiv(this.addr,t),l_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(c_(n,t))return;e.uniform3uiv(this.addr,t),l_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(c_(n,t))return;e.uniform4uiv(this.addr,t),l_(n,t)}}function E_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg,n.setTexture2D(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||e_,i)}function n1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_,n.setTextureCube(t||a,i)}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eg,i)}function i1(e,t){e.uniform1fv(this.addr,t)}function a1(e,t){let n=s_(t,this.size,2);e.uniform2fv(this.addr,n)}function o1(e,t){let n=s_(t,this.size,3);e.uniform3fv(this.addr,n)}function s1(e,t){let n=s_(t,this.size,4);e.uniform4fv(this.addr,n)}function c1(e,t){let n=s_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function l1(e,t){let n=s_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function u1(e,t){let n=s_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function d1(e,t){e.uniform1iv(this.addr,t)}function f1(e,t){e.uniform2iv(this.addr,t)}function p1(e,t){e.uniform3iv(this.addr,t)}function m1(e,t){e.uniform4iv(this.addr,t)}function h1(e,t){e.uniform1uiv(this.addr,t)}function g1(e,t){e.uniform2uiv(this.addr,t)}function _1(e,t){e.uniform3uiv(this.addr,t)}function v1(e,t){e.uniform4uiv(this.addr,t)}function y1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?E_(wg):Cg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||e_,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i),o;c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?E_(Tg):t_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function S1(e,t,n){let r=this.cache,i=t.length,a=u_(n,i);c_(r,a)||(e.uniform1iv(this.addr,a),l_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eg,a[e])}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return h_;case 35675:return g_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return x_;case 5125:return S_;case 36294:return C_;case 36295:return w_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return r1}}(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return i1;case 35664:return a1;case 35665:return o1;case 35666:return s1;case 35674:return c1;case 35675:return l1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return h1;case 36294:return g1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return S1}}(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0,o0=new H;function s0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var c0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l0=new V;function u0(e){return e!==``}function d0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(e){return e.replace(p0,h0)}function h0(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return m0(n)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(e){return e.replace(g0,v0)}function v0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function y0(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var b0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},x0={302:`ENVMAP_MODE_REFRACTION`},S0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function C0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return b0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:x0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:S0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(u0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(u0).join(`
`)).length>0&&(g+=`
`)):(h=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(u0).join(`
`),g=[y0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c0[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=function(e){ri._getMatrix(o0,ri.workingColorSpace,e);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(ri.getTransfer(e)){case ir:return[t,`LinearTransferOETF`];case ar:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ri.getLuminanceCoefficients(l0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l0.x.toFixed(4)}, ${l0.y.toFixed(4)}, ${l0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(u0).join(`
`)),o=m0(o),o=d0(o,n),o=f0(o,n),s=m0(s),s=d0(s,n),s=f0(s,n),o=_0(o),s=_0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s0(i,b,`vertex`),n=s0(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var w0=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new E0(e),t.set(e,n)),n}},E0=class{constructor(e){this.id=w0++,this.code=e,this.usedTimes=0}};function ev(e,t,n,r,i,a){let o=new ra,s=new T0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ch[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,I=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ri.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:I,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ri.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&ri.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ch[t];n=Tf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new C0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function tv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function nv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||nv),r.length>1&&r.sort(t||rv),i.length>1&&i.sort(t||rv)}}}function av(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new iv,e.set(t,[i])):n>=r.length?(i=new iv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ov(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new no};break;case`SpotLight`:n={position:new V,direction:new V,color:new no,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new no,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new no,groundColor:new no};break;case`RectAreaLight`:n={color:new no,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var sv=0;function cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lv(e){let t=new ov,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new yi,o=new yi;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(cv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=sv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function uv(e){let t=new lv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function dv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uv(e),t.set(n,[a])):r>=i.length?(a=new uv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],gv=new yi,_v=new V,vv=new V;function yv(e,t,n){let r=new yl,i=new B,a=new B,o=new mi,s=new ip,c=new ap,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new tp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nc;m.setAttribute(`position`,new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new U(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new gi(i.x,i.y,{format:lt,type:we,minFilter:me,magFilter:me,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new iu(i.x,i.y,Ce),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=I,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de}else l.isPointLight?(d.map=new ph(i.x),d.map.depthTexture=new au(i.x,Se)):(d.map=new gi(i.x,i.y),d.map.depthTexture=new iu(i.x,i.y,Se)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=I,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_v.setFromMatrixPosition(l.matrixWorld),e.position.copy(_v),vv.copy(e.position),vv.add(mv[t]),e.up.copy(hv[t]),e.lookAt(vv),e.updateMatrixWorld(),n.makeTranslation(-_v.x,-_v.y,-_v.z),gv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(gv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new gi(i.x,i.y,{format:lt,type:we}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function bv(e,t){let n=new function(){let t=!1,n=new mi,r=null,i=new mi(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new no(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new mi().fromArray(te),ie=new mi().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),le(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new no(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function xv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):lr(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ir:ri.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ri.getPrimaries(ri.workingColorSpace),r=o.colorSpace===``?null:ri.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ot,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[ce]:e.REPEAT,[le]:e.CLAMP_TO_EDGE,[ue]:e.MIRRORED_REPEAT},ne={[de]:e.NEAREST,[fe]:e.NEAREST_MIPMAP_NEAREST,[pe]:e.NEAREST_MIPMAP_LINEAR,[me]:e.LINEAR,[he]:e.LINEAR_MIPMAP_NEAREST,[ge]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&pr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=de,s=s!==1003&&s!==1006&&a.mipmaps.length>0?fe:de),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ri.getPrimaries(ri.workingColorSpace),r=o.colorSpace===``?null:ri.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ot,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=lh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=lh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ri.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=P,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Sv(e,t){return{convert:function(n,r=``){let i,a=ri.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,Tv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tp({vertexShader:Cv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new vf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ev=class extends hr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Tv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new fm;T.viewport=new mi;let E=new fm;E.viewport=new mi;let D=[T,E],O=new xm,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new wa,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ot:I,a=_.stencil?et:Se);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:at,type:_e,depthTexture:new iu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:at,type:_e,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new uh;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new fm,o.layers.enable(n),o.viewport=new mi,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ou,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},ey=new yi,ty=new H;ty.set(-1,0,0,0,1,0,0,0,1);function ny(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ty),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function ry(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ay=null,oy=class{constructor(e={}){let{canvas:t=function(){let e=lr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_e}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([dt,ut,ct]),g=new Set([_e,Se,be,et,Te,Ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=nr;let j=0,M=0,N=null,ee=-1,te=null,ne=new mi,re=new mi,ie=null,ae=new no(0),oe=0,se=t.width,P=t.height,F=1,ce=null,ue=null,de=new mi(0,0,se,P),fe=new mi(0,0,se,P),pe=!1,he=new yl,ve=new xl,ye=!1,xe=!1,Ce=new yi,tt=new V,nt=new mi,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return N===null?F:1}let I=n;function ot(e,n){return t.getContext(e,n)}let st,ft,L,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){st=new hg(I),st.init(),rn=new Sv(I,st),ft=new rg(I,st,e,rn),L=new bv(I,st),ft.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),pt=new vg(I),mt=new tv,ht=new xv(I,st,L,mt,ft,rn,pt),gt=new mg(T),_t=new dh(I),an=new tg(I,_t),vt=new gg(I,_t,pt,an),yt=new bg(I,vt,_t,an,pt),en=new yg(I,ft,ht),wt=new ig(mt),bt=new ev(T,gt,st,ft,an,wt),xt=new ny(T,mt),St=new av,Ct=new dv(st),Et=new eg(T,gt,L,yt,p,s),Tt=new yv(T,yt,ft),on=new ry(I,pt,ft,L),tn=new ng(I,st,pt),nn=new _g(I,st,pt),pt.programs=bt.programs,T.capabilities=ft,T.extensions=st,T.properties=mt,T.renderLists=St,T.shadowMap=Tt,T.state=L,T.info=pt}m!==1009&&(w=new Sg(m,t.width,t.height,o,r,i));let cn=new Ev(T,I);function ln(e){e.preventDefault(),dr(`WebGLRenderer: Context Lost.`),E=!0}function un(){dr(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),pt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ye===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&e!==F&&(F=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(ne.copy(de).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.scissor(re.copy(fe).multiplyScalar(at()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){L.setScissorTest(pe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=rt),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ri.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=mt.get(r),b=x.state.lights;if(ye===!0&&(xe===!0||e!==te)){let t=e===te&&r.id===ee;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,tt.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,ht),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,ht),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,ht),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,ht)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,ht),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,ht),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,ht));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ay===null&&(ay=new ol(iy,16,16,lt,we),ay.name=`DFG_LUT`,ay.minFilter=me,ay.magFilter=me,ay.wrapS=le,ay.wrapT=le,ay.generateMipmaps=!1,ay.needsUpdate=!0),ay)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,F,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}n0.upload(I,Tn(v),j,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(I,Tn(v),j,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=_t.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*at()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*at()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),xe=this.localClippingEnabled,(ye=wt.init(this.clippingPlanes,xe))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new uh;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=yt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,nt.z,s,t)}}else a.visible&&b.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&L.viewport(ne.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new gi(1,1,{generateMipmaps:!0,type:e?we:_e,minFilter:ge,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ri.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),it&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=rt);let r=mt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=bt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ct.get(e,C.length),x.init(t),x.state.textureUnits=ht.getTextureUnits(),C.push(x),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):he.setFromProjectionMatrix(Ce,cr,t.reversedDepth),xe=this.localClippingEnabled,ye=wt.init(this.clippingPlanes,xe),b=St.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,ue),(it=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),ye===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);it&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),it&&Et.render(e),yn(b,e,t)}N!==null&&M===0&&(ht.updateMultisampleRenderTarget(N),ht.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],ht.setTextureUnits(x.state.textureUnits),ye===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,L.viewport(ne),L.scissor(re),L.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(de).multiplyScalar(F).round(),re.copy(fe).multiplyScalar(F).round(),ie=pe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(ne),L.scissor(re),L.setScissorTest(ie),i){let r=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=mt.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=mt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ri._getDrawingBufferColorSpace(e),t.unpackColorSpace=ri._getUnpackColorSpace()}},sy=`happy-little-studio`,cy=1,ly=null,uy=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)});async function dy(e,t,n){let r=(await(ly??=new Promise((e,t)=>{let n=indexedDB.open(sy,cy);n.onupgradeneeded=()=>{let e=n.result;e.createObjectStore(`kv`),e.createObjectStore(`paintings`,{keyPath:`id`}),e.createObjectStore(`paintdata`,{keyPath:`id`}),e.createObjectStore(`episodes`,{keyPath:`id`}),e.createObjectStore(`chunks`,{keyPath:[`ep`,`track`,`seq`]}).createIndex(`ep`,`ep`)},n.onsuccess=()=>{n.result.onversionchange=()=>n.result.close(),e(n.result)},n.onerror=()=>{ly=null,t(n.error)}}))).transaction(e,t),i=n(r.objectStore(e));return t===`readonly`?uy(i):new Promise((e,t)=>{r.oncomplete=()=>e(i.result),r.onerror=()=>t(r.error),r.onabort=()=>t(r.error??Error(`Storage write was aborted`))})}var G={get:(e,t)=>dy(e,`readonly`,e=>e.get(t)),put:(e,t,n)=>dy(e,`readwrite`,e=>n===void 0?e.put(t):e.put(t,n)),del:(e,t)=>dy(e,`readwrite`,e=>e.delete(t)),all:e=>dy(e,`readonly`,e=>e.getAll()),chunks:async(e,t)=>(await dy(`chunks`,`readonly`,n=>n.getAll(IDBKeyRange.bound([e,t,-1],[e,t,1e12])))).map(e=>e.data),delChunks:e=>dy(`chunks`,`readwrite`,t=>t.delete(IDBKeyRange.bound([e,``,-1],[e,`￿`,1e12])))};async function fy(){try{let e=await navigator.storage.estimate(),t=e.usage??0,n=e.quota??0;return{used:t,quota:n,free:Math.max(0,n-t),persisted:await navigator.storage.persisted?.()??!1}}catch{return{used:0,quota:0,free:0,persisted:!1}}}var py=()=>navigator.storage?.persist?.().catch(()=>!1),my,hy=0,gy=new Map;function _y(){if(my!==void 0)return my;if(typeof Worker>`u`||typeof CompressionStream>`u`)return my=null;try{my=new Worker(new URL(new URL(`zip.worker-b3i1Pcsp.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),my.onmessage=e=>{let t=gy.get(e.data.id);gy.delete(e.data.id),e.data.error?t?.no(Error(e.data.error)):t?.ok(e.data)},my.onerror=()=>{gy.forEach(e=>e.no(Error(`worker`))),gy.clear(),my=null}}catch{my=null}return my}var vy=(e,t=[])=>new Promise((n,r)=>{let i=++hy;gy.set(i,{ok:n,no:r}),_y().postMessage({id:i,...e},t)});async function yy(e){let t=()=>new Blob(e,{type:`application/octet-stream`});if(typeof CompressionStream>`u`)return t();if(_y())try{let t=new TextEncoder;return(await vy({op:`zip`,parts:e.map(e=>typeof e==`string`?t.encode(e):e)})).blob}catch{}return new Response(t().stream().pipeThrough(new CompressionStream(`gzip`))).blob().then(e=>new Blob([e],{type:`application/gzip`}))}async function by(e){if(e.type!==`application/gzip`)return new Uint8Array(await e.arrayBuffer());if(_y())try{return new Uint8Array((await vy({op:`unzip`,blob:e})).buf)}catch{}return new Uint8Array(await new Response(e.stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer())}async function xy(e){let t=new Uint32Array(1+e.length);return t[0]=e.length,e.forEach((e,n)=>t[n+1]=e.byteLength),yy([new Uint8Array(t.buffer),...e])}async function Sy(e){let t=await by(e),n=new DataView(t.buffer).getUint32(0,!0),r=[],i=4+n*4;for(let e=0;e<n;e++){let n=new DataView(t.buffer).getUint32(4+e*4,!0);r.push(t.slice(i,i+n)),i+=n}return r}var Cy={undo:`ctrl+z`,redo:`ctrl+shift+z`,brushes:`b`,knife:`k`,palette:`p`,clean:`c`,record:`r`,fit:`f`,hide:`h`,dry:`d`,sizeUp:`]`,sizeDown:`[`,pause:`escape`},wy={vol:{mic:1,painting:.7,environment:.45,music:.3,ui:.5,broadcast:1},micDevice:``,camDevice:``,noise:!0,echo:!0,micOn:!0,asmr:!1,quality:`auto`,easyColors:!1,pencilAngle:!1,palmReject:!0,mousePressure:!0,penOnly:!1,keys:{...Cy},show:{show:`Happy Little Studio`,host:``,season:1,episode:1,intro:`brush`,graphics:`wood`,credits:`Painted and presented by {host}
Filmed at Happy Little Studio
Thank you for painting with us`,filter:`broadcast`,quality:`720p`,fps:30,aspect:`16:9`,bitrate:`good`,lowerThirds:!0,bug:!0,autoDirector:!0,webcam:`off`,narrationTrack:!0},avatar:{skin:`#c98d64`,hair:`short`,hairColor:`#3a2418`,beard:`none`,shirt:`#2f6f73`,glasses:!1},reducedMotion:!1,bigText:!1,leftHanded:!1,cursor:`brush`,customMixes:[],studio:{env:`classic`,slots:{},time:`auto`,weather:`auto`},tutorialDone:!1,audience:!1,camerasMotion:!0},K=structuredClone(wy),Ty=new p;function Ey(e,t){for(let n in t)t[n]&&typeof t[n]==`object`&&!Array.isArray(t[n])&&e[n]&&typeof e[n]==`object`?Ey(e[n],t[n]):t[n]!==void 0&&(e[n]=t[n])}async function e2(){try{let e=await G.get(`kv`,`settings`);e&&Ey(K,e)}catch{}matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(K.reducedMotion=!0)}var t2=0;function n2(){Ty.emit(`change`,K),clearTimeout(t2),t2=window.setTimeout(()=>G.put(`kv`,JSON.parse(JSON.stringify(K)),`settings`).catch(()=>{}),250)}var r2=[{id:`classic`,name:`Classic 1980s Television Studio`,blurb:`Green curtain, warm lamps, one very loyal camera.`,level:1,cost:0,wall:`curtain`,floor:`oak`,window:`small`,light:`warm`,scene:`hills`,weather:`clear`,time:`sunset`,amb:{room:.6},curtain:`#17452f`,key:`#ffd9a0`,fill:`#4b6a55`},{id:`cabin`,name:`Mountain Cabin`,blurb:`Log walls, a real fire, and a peak in the window.`,level:2,cost:1800,wall:`logs`,floor:`plank`,window:`wide`,light:`warm`,scene:`mountain`,weather:`snow`,time:`day`,amb:{fire:.8,wind:.25},fire:!0,key:`#ffd3a0`,fill:`#6b7f9c`},{id:`lake`,name:`Lakeside Retreat`,blurb:`Pine boards and a dock you can see from the easel.`,level:2,cost:2200,wall:`pine`,floor:`plank`,window:`wide`,light:`soft`,scene:`lake`,weather:`clear`,time:`morning`,amb:{birds:.7,ocean:.12,wind:.1},key:`#fff0d2`,fill:`#7fa6b8`},{id:`forest`,name:`Forest Cottage`,blurb:`Leaf shadows, ferns, somebody singing in the trees.`,level:3,cost:3600,wall:`plaster`,floor:`oak`,window:`pair`,light:`soft`,scene:`forest`,weather:`clear`,time:`day`,amb:{birds:1,wind:.2},key:`#fff3cf`,fill:`#7d9c6c`},{id:`beach`,name:`Beachfront Studio`,blurb:`White boards, salt air, sand in everything.`,level:3,cost:4200,wall:`white`,floor:`bleached`,window:`wide`,light:`bright`,scene:`beach`,weather:`clear`,time:`day`,amb:{ocean:.9,birds:.15},key:`#fff8e6`,fill:`#9cc7d6`},{id:`loft`,name:`Downtown Art Loft`,blurb:`Brick, tall windows, a city that never asks what you do.`,level:4,cost:6500,wall:`brick`,floor:`concrete`,window:`grid`,light:`neutral`,scene:`city`,weather:`clear`,time:`sunset`,amb:{room:.8},key:`#ffe2b8`,fill:`#7a86a5`},{id:`rain`,name:`Midnight Rain Studio`,blurb:`Lamp on, rain down, everyone else asleep.`,level:4,cost:6500,wall:`dark`,floor:`walnut`,window:`grid`,light:`lamp`,scene:`city`,weather:`rain`,time:`night`,amb:{rain:.9,thunder:.4},key:`#ffc27a`,fill:`#3c4f78`},{id:`xmas`,name:`Christmas Cabin`,blurb:`String lights, snow, cocoa within reach.`,level:5,cost:9e3,wall:`logs`,floor:`plank`,window:`pair`,light:`warm`,scene:`forest`,weather:`snow`,time:`night`,amb:{fire:.9,wind:.15},fire:!0,xmas:!0,key:`#ffcf93`,fill:`#5a6b96`},{id:`modern`,name:`Modern Broadcasting Studio`,blurb:`Quiet floors, big lights, a coffee machine with a manual.`,level:6,cost:16e3,wall:`panel`,floor:`dark`,window:`none`,light:`bright`,scene:`none`,weather:`clear`,time:`day`,amb:{room:.5},key:`#fff4e2`,fill:`#8fa3b8`}],q=(e,t,n,r)=>({id:e,name:t,cost:n,level:r}),i2={easel:{name:`Easel`,items:[q(`secondhand`,`Secondhand pine`,0,1),q(`oak`,`Oak studio easel`,260,2),q(`walnut`,`Carved walnut`,900,4),q(`white`,`Painted white`,420,3)]},floor:{name:`Flooring`,items:[q(`oak`,`Honey oak`,0,1),q(`plank`,`Wide cabin plank`,300,2),q(`walnut`,`Dark walnut`,650,3),q(`bleached`,`Bleached boards`,500,3),q(`concrete`,`Polished concrete`,800,4),q(`dark`,`Studio black`,900,5),q(`check`,`Checkerboard`,550,3)]},wall:{name:`Walls`,items:[q(`curtain`,`Studio curtain`,0,1),q(`pine`,`Pine boards`,320,2),q(`logs`,`Log cabin`,700,2),q(`plaster`,`Cream plaster`,260,2),q(`white`,`White boards`,380,3),q(`brick`,`Old brick`,800,4),q(`dark`,`Midnight blue`,420,3),q(`panel`,`Acoustic panels`,1200,5),q(`floral`,`Vintage wallpaper`,350,2)]},window:{name:`Windows`,items:[q(`none`,`No window`,0,1),q(`small`,`Small sash`,0,1),q(`pair`,`Pair of sashes`,400,2),q(`wide`,`Picture window`,900,3),q(`grid`,`Loft window`,1300,4)]},furniture:{name:`Furniture`,items:[q(`stool`,`Paint-splashed stool`,0,1),q(`armchair`,`Reading chair`,340,2),q(`shelf`,`Bookshelf`,420,3),q(`sofa`,`Guest sofa`,760,4)]},lighting:{name:`Lighting`,items:[q(`warm`,`Warm tungsten`,0,1),q(`soft`,`Soft daylight`,300,2),q(`lamp`,`Lamplight`,240,2),q(`neutral`,`Gallery neutral`,500,3),q(`bright`,`Bright broadcast`,1100,5)]},camera:{name:`Cameras`,items:[q(`one`,`One camera`,0,1),q(`two`,`Two cameras`,1400,2),q(`three`,`Three-camera setup`,3200,4)]},microphone:{name:`Microphone`,items:[q(`lapel`,`Hidden lapel mic`,0,1),q(`boom`,`Boom mic`,380,2),q(`ribbon`,`Vintage ribbon mic`,900,4)]},plants:{name:`Plants`,items:[q(`fern`,`One brave fern`,0,1),q(`ivy`,`Hanging ivy`,120,1),q(`jungle`,`Small jungle`,480,3),q(`none`,`No plants`,0,1),q(`cactus`,`Cactus shelf`,180,2)]},clock:{name:`Clock`,items:[q(`station`,`Station clock`,0,1),q(`wood`,`Wooden clock`,160,2),q(`sunburst`,`Sunburst clock`,320,3),q(`none`,`No clock`,0,1)]},rug:{name:`Rug`,items:[q(`none`,`Bare floor`,0,1),q(`braided`,`Braided rug`,180,1),q(`woven`,`Woven stripe`,260,2),q(`persian`,`Old red rug`,700,4)]},decor:{name:`Decorations`,items:[q(`none`,`Keep it simple`,0,1),q(`books`,`Books and mugs`,90,1),q(`lights`,`String lights`,150,2),q(`canoe`,`Paddle and snowshoes`,340,3),q(`awards`,`Award shelf`,0,5)]},art:{name:`Wall paintings`,items:[q(`mine`,`My own paintings`,0,1),q(`lessons`,`Lesson paintings`,0,1),q(`none`,`Bare walls`,0,1)]},sign:{name:`ON AIR sign`,items:[q(`box`,`Red light box`,0,1),q(`neon`,`Neon script`,420,3),q(`amber`,`Amber glass`,260,2)]}},a2=e=>r2.find(t=>t.id===e)??r2[0],o2={easel:`secondhand`,floor:``,wall:``,window:``,furniture:`stool`,lighting:``,camera:`one`,microphone:`lapel`,plants:`fern`,clock:`station`,rug:`braided`,decor:`books`,art:`mine`,sign:`box`},s2=(e,t)=>{let n=e.slots[t];if(n)return n;let r=a2(e.env);return t===`floor`?r.floor:t===`wall`?r.wall:t===`window`?r.window:t===`lighting`?r.light:t===`decor`&&r.xmas?`lights`:o2[t]};function c2(e,t=new Date){return e.time===`auto`?a2(e.env).time??(t.getHours()<10?`morning`:`day`):e.time}var l2=e=>e.weather===`auto`?a2(e.env).weather:e.weather,u2=new Map;function d2(e,t,n,r,i){let a=e+(i??``),o=u2.get(a);if(o)return o;let s=document.createElement(`canvas`);s.width=t,s.height=n,r(s.getContext(`2d`),t,n);let c=new ru(s);return c.colorSpace=nr,c.anisotropy=4,i&&(c.wrapS=c.wrapT=ce,c.repeat.set(...i)),u2.set(a,c),c}var f2=(e,t,n)=>{let r=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),i=r(e),a=r(t);return`rgb(${i.map((e,t)=>Math.round(e+(a[t]-e)*n)).join(`,`)})`};function p2(e,t,n,r,i,a,s=!1,c=`rgba(20,10,4,.55)`,l=5){let u=o(l);e.save(),s&&(e.translate(t,0),e.rotate(Math.PI/2),[t,n]=[n,t]);let d=n/a;for(let n=0;n<a;n++){let a=-u()*t*.5;for(;a<t;){let o=t*(.45+u()*.5);e.fillStyle=f2(r,i,u()),e.fillRect(a,n*d,o,d);for(let t=0;t<26;t++){let t=n*d+u()*d;e.strokeStyle=u()<.6?`rgba(40,18,6,${.05+u()*.12})`:`rgba(255,225,170,${.03+u()*.06})`,e.lineWidth=.6+u()*1.6,e.beginPath(),e.moveTo(a,t),e.bezierCurveTo(a+o*.3,t+(u()-.5)*8,a+o*.6,t+(u()-.5)*8,a+o,t+(u()-.5)*4),e.stroke()}if(u()<.4){let t=a+o*u(),r=n*d+d*(.3+u()*.4);for(let n=5;n>0;n--)e.strokeStyle=`rgba(40,16,4,${.35-n*.05})`,e.beginPath(),e.ellipse(t,r,n*3.2,n*1.7,0,0,7),e.stroke()}e.fillStyle=c,e.fillRect(a+o-1.5,n*d,2,d),a+=o}e.fillStyle=c,e.fillRect(0,(n+1)*d-2,t,2.4)}e.restore()}var m2={oak:()=>d2(`oak`,1024,1024,(e,t,n)=>p2(e,t,n,`#85623c`,`#a37c4d`,10),[2,2]),plank:()=>d2(`plank`,1024,1024,(e,t,n)=>p2(e,t,n,`#664730`,`#866140`,6),[2,2]),walnut:()=>d2(`walnut`,1024,1024,(e,t,n)=>p2(e,t,n,`#3a2214`,`#573521`,9),[2,2]),bleached:()=>d2(`bleached`,1024,1024,(e,t,n)=>p2(e,t,n,`#cbb99a`,`#e2d5bb`,9,!1,`rgba(90,70,40,.35)`),[2,2]),dark:()=>d2(`darkfloor`,256,256,(e,t,n)=>{e.fillStyle=`#1b1c1f`,e.fillRect(0,0,t,n);let r=o(3);for(let i=0;i<900;i++)e.fillStyle=`rgba(255,255,255,${r()*.05})`,e.fillRect(r()*t,r()*n,2,1)},[6,6]),concrete:()=>d2(`concrete`,512,512,(e,t,n)=>{e.fillStyle=`#8c8982`,e.fillRect(0,0,t,n);let r=o(8);for(let i=0;i<260;i++)e.fillStyle=`rgba(${r()<.5?`40,38,34`:`230,225,214`},${r()*.06})`,e.beginPath(),e.ellipse(r()*t,r()*n,r()*60,r()*40,r()*3,0,7),e.fill()},[3,3]),check:()=>d2(`check`,256,256,(e,t,n)=>{e.fillStyle=`#e9dcc0`,e.fillRect(0,0,t,n),e.fillStyle=`#22423a`,e.fillRect(0,0,t/2,n/2),e.fillRect(t/2,n/2,t/2,n/2)},[6,6]),pine:()=>d2(`pine`,1024,1024,(e,t,n)=>p2(e,t,n,`#96724a`,`#b38c5e`,12,!0),[2,1]),whiteb:()=>d2(`whiteb`,1024,1024,(e,t,n)=>p2(e,t,n,`#ddd8ca`,`#efeadd`,12,!1,`rgba(80,80,70,.4)`),[1,1]),easel:()=>d2(`easelw`,512,512,(e,t,n)=>{let r=o(33);e.fillStyle=`#b8925f`,e.fillRect(0,0,t,n);for(let i=0;i<240;i++){let i=r()*n;e.strokeStyle=r()<.6?`rgba(84,48,18,${.05+r()*.14})`:`rgba(255,228,180,${.05+r()*.1})`,e.lineWidth=.6+r()*2.2,e.beginPath(),e.moveTo(0,i),e.bezierCurveTo(t*.3,i+(r()-.5)*16,t*.7,i+(r()-.5)*16,t,i+(r()-.5)*6),e.stroke()}let i=[`#d9552f`,`#f3b52c`,`#2c7f86`,`#f4ecd8`,`#3c6b3a`];for(let a=0;a<26;a++)e.globalAlpha=.5,e.fillStyle=i[Math.floor(r()*5)],e.beginPath(),e.ellipse(r()*t,r()*n,1+r()*5,1+r()*3,r()*3,0,7),e.fill();e.globalAlpha=1}),table:()=>d2(`tablew`,1024,512,(e,t,n)=>{p2(e,t,n,`#583b25`,`#745234`,5);let r=o(21),i=[`#d9552f`,`#f3b52c`,`#2c7f86`,`#f4ecd8`,`#3c6b3a`,`#7a2b4d`];for(let a=0;a<90;a++)e.globalAlpha=.65,e.fillStyle=i[Math.floor(r()*6)],e.beginPath(),e.ellipse(r()*t,r()*n,1+r()*7,1+r()*4,r()*3,0,7),e.fill();e.globalAlpha=1}),plaster:()=>d2(`plaster`,512,512,(e,t,n)=>{e.fillStyle=`#e8d8b6`,e.fillRect(0,0,t,n);let r=o(4);for(let i=0;i<500;i++)e.fillStyle=`rgba(${r()<.5?`160,130,80`:`255,250,235`},${r()*.07})`,e.beginPath(),e.ellipse(r()*t,r()*n,r()*34,r()*12,r()*3,0,7),e.fill()},[2,1]),brick:()=>d2(`brick`,1024,1024,(e,t,n)=>{e.fillStyle=`#9b8c7c`,e.fillRect(0,0,t,n);let r=o(6);for(let i=0,a=0;i<n;i+=42,a++)for(let n=-(a%2)*116*.5;n<t;n+=116){e.fillStyle=f2(`#7d3a28`,`#a9583c`,r()),e.fillRect(n+3,i+3,110,36);for(let t=0;t<9;t++)e.fillStyle=`rgba(${r()<.6?`30,10,4`:`255,220,190`},${r()*.14})`,e.fillRect(n+3+r()*100,i+3+r()*30,4+r()*18,2+r()*5)}},[1.5,1]),midnight:()=>d2(`midnight`,256,256,(e,t,n)=>{e.fillStyle=`#2a3650`,e.fillRect(0,0,t,n);let r=o(14);for(let i=0;i<300;i++)e.fillStyle=`rgba(255,255,255,${r()*.03})`,e.fillRect(r()*t,r()*n,r()*30,1)},[3,2]),panel:()=>d2(`panel`,512,512,(e,t,n)=>{e.fillStyle=`#3b3f46`,e.fillRect(0,0,t,n);let r=t/4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let i=e.createLinearGradient(n*r,t*r,(n+1)*r,(t+1)*r);i.addColorStop(0,`#5a606a`),i.addColorStop(1,`#2c2f35`),e.fillStyle=i,e.fillRect(n*r+4,t*r+4,r-8,r-8)}},[3,1.4]),floral:()=>d2(`floral`,512,512,(e,t,n)=>{e.fillStyle=`#e7d9b4`,e.fillRect(0,0,t,n);for(let r=0;r<5;r++)for(let i=0;i<5;i++){let a=(i+r%2*.5)*t/4,o=r*n/4;e.save(),e.translate(a,o);for(let t=0;t<5;t++)e.rotate(1.256),e.fillStyle=`#b8603e`,e.beginPath(),e.ellipse(0,-13,7,13,0,0,7),e.fill();e.fillStyle=`#e0a53a`,e.beginPath(),e.arc(0,0,6,0,7),e.fill(),e.strokeStyle=`#4e6b42`,e.lineWidth=3,e.beginPath(),e.moveTo(0,24),e.quadraticCurveTo(14,44,4,62),e.stroke(),e.fillStyle=`#5d7d4c`,e.beginPath(),e.ellipse(15,42,12,5,.7,0,7),e.fill(),e.restore()}},[3,1.6])},h2=1.62,g2=.05,J=e=>new rp({roughness:.82,metalness:0,...e}),Y=(e,t,n,r,i=0,a=0,o=0,s)=>{let c=new U(new su(e,t,n),r);return c.position.set(i,a,o),c.castShadow=c.receiveShadow=!0,s?.add(c),c},_2=(e,t,n,r,i=0,a=0,o=0,s,c=18)=>{let l=new U(new uu(e,t,n,c),r);return l.position.set(i,a,o),l.castShadow=l.receiveShadow=!0,s?.add(l),l},v2=`uniform float t,uTime,uScene,uW; varying vec2 vUv;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n2(p)*.55+n2(p*2.1)*.28+n2(p*4.3)*.17;}
void main(){ vec2 u=vUv; vec3 a,b,g; float night=step(2.5,uTime);
 if(uTime<.5){a=vec3(.45,.66,.86);b=vec3(1.,.86,.72);g=vec3(.42,.52,.38);} else if(uTime<1.5){a=vec3(.33,.58,.88);b=vec3(.82,.92,.97);g=vec3(.34,.5,.27);} else if(uTime<2.5){a=vec3(.34,.3,.55);b=vec3(1.,.6,.34);g=vec3(.2,.2,.22);} else {a=vec3(.02,.04,.11);b=vec3(.08,.13,.27);g=vec3(.03,.05,.07);}
 float over=step(.5,uW); vec3 grey=mix(vec3(.62,.66,.7),vec3(.1,.12,.17),night); a=mix(a,grey*.8,over*.75); b=mix(b,grey,over*.75);
 vec3 c=mix(b,a,smoothstep(.32,1.,u.y)); float cl=smoothstep(.48,.78,fb(vec2(u.x*3.+t*.006,u.y*5.))); c=mix(c,mix(vec3(1.),grey,over)*mix(1.,.25,night),cl*.55*(1.-night*.5));
 if(night>.5&&over<.5){ float s=step(.996,h1(floor(u*vec2(160.,120.)))); c+=s*(.6+.4*sin(t*2.+u.x*90.)); float m=length((u-vec2(.72,.78))*vec2(1.5,1.)); c+=vec3(.9,.92,.85)*smoothstep(.055,.045,m)+vec3(.2,.25,.35)*exp(-m*7.); }
 if(uTime>1.5&&uTime<2.5&&over<.5){ float m=length((u-vec2(.62,.42))*vec2(1.5,1.)); c+=vec3(1.,.7,.35)*exp(-m*5.)*.7; }
 float hz=.36; vec3 far=mix(b,g,.45);
 if(uScene<.5){ float r=hz+.06*sin(u.x*5.)+.03*sin(u.x*11.+1.); c=mix(c,far,smoothstep(.004,-.004,u.y-r)); float r2=hz-.08+.05*sin(u.x*4.+2.); c=mix(c,g,smoothstep(.004,-.004,u.y-r2)); }
 else if(uScene<1.5){ float r=hz+.36*(1.-abs(u.x*2.-1.1))*.9+.05*n2(vec2(u.x*16.,1.)); float in1=smoothstep(.004,-.004,u.y-r); vec3 rock=mix(vec3(.36,.38,.48),vec3(.95),smoothstep(.45,.6,n2(u*vec2(30.,18.))+(u.y-.45)*1.2)); c=mix(c,rock*mix(1.,.25,night),in1); float r2=hz-.02+.09*abs(fract(u.x*17.)-.5)+.04*n2(vec2(u.x*9.,3.)); c=mix(c,g*.7,smoothstep(.004,-.004,u.y-r2)); }
 else if(uScene<2.5){ float r=hz+.08+.05*sin(u.x*6.+1.)+.02*abs(fract(u.x*30.)-.5); c=mix(c,far*.8,smoothstep(.004,-.004,u.y-r)); if(u.y<hz){ vec3 w=mix(b,a,.45)*.85; w+=.08*sin(u.y*240.+sin(u.x*20.+t)*2.+t*1.4)*smoothstep(0.,hz,u.y); c=w; } }
 else if(uScene<3.5){ for(int i=0;i<3;i++){ float f=float(i); float k=u.x*(9.-f*2.)+f*3.7; float tr=abs(fract(k)-.5)*2.; float r=.78-f*.08-tr*(.5-.06*f)*(.7+.6*h1(vec2(floor(k),f))); c=mix(c,mix(far,g*.55,f*.5),smoothstep(.01,-.01,u.y-r)); } }
 else if(uScene<4.5){ if(u.y<hz+.08){ vec3 w=mix(vec3(.05,.42,.52),vec3(.35,.75,.75),1.-u.y/(hz+.08))*mix(1.,.2,night); w+=.12*smoothstep(.6,1.,sin(u.y*150.+sin(u.x*9.+t*.6)*3.-t*1.2)); c=mix(w,vec3(.93,.84,.66)*mix(1.,.2,night),smoothstep(.12,.07,u.y+.02*sin(u.x*8.+t*.7))); } }
 else { for(int i=0;i<3;i++){ float f=float(i); float k=floor(u.x*(11.+f*4.)+f*7.); float r=.34+.34*h1(vec2(k,f*3.+1.))-f*.07; float in1=step(u.y,r); vec3 bl=mix(far*.55,vec3(.07,.08,.11),.35+f*.3); vec2 wv=fract(vec2(u.x*(11.+f*4.)*4.,u.y*46.)); float lit=step(.55,h1(floor(vec2(u.x*(11.+f*4.)*4.,u.y*46.))+f))*step(.25,wv.x)*step(.3,wv.y)*(uTime>1.5?1.:.15); bl+=vec3(1.,.78,.42)*lit*.7; c=mix(c,bl,in1); } }
 if(uW>.5&&uW<1.5||uW>2.5&&uW<3.5){ float k=uW>2.?1.6:1.; for(int i=0;i<2;i++){ float f=float(i); vec2 p=vec2(u.x*(46.+f*30.)+u.y*5.,u.y*(3.+f)+t*(2.6+f)); c+=vec3(.5,.56,.62)*step(.93,h1(floor(p)))*smoothstep(.5,.0,abs(fract(p.x)-.5))*.35*k; } vec2 d=u*vec2(26.,18.); float dr=h1(floor(d+vec2(0.,t*.12*h1(vec2(floor(d.x),2.))))); c+=.10*step(.86,dr)*smoothstep(.45,.1,length(fract(d+vec2(0.,t*.12*h1(vec2(floor(d.x),2.))))-.5)); if(uW>2.5) c+=vec3(.7,.75,.9)*step(.992,h1(vec2(floor(t*3.),4.)))*.8; }
 if(uW>1.5&&uW<2.5){ for(int i=0;i<4;i++){ float f=float(i),s=14.+f*8.; vec2 p=vec2(u.x*s+sin(t*.5+u.y*5.+f)*.5,u.y*s*.8+t*(1.1-f*.12)); vec2 q=fract(p)-.5; float z=h1(floor(p)+f*7.); c=mix(c,vec3(.97),step(.8,z)*smoothstep(.2,.05,length(q+(z-.85)*.8))*.85*mix(1.,.6,night)); } }
 if(uW>3.5) c=mix(c,grey*1.15,.35+.4*fb(vec2(u.x*2.+t*.02,u.y*3.)));
 gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
 #include <colorspace_fragment>
}`,y2=`varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,b2=`uniform float t; varying vec2 vUv; float h(vec2 p){return fract(sin(dot(p,vec2(41.,289.)))*45758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} void main(){ vec2 u=vUv; float x=(u.x-.5)*2.; float f=n(vec2(x*3.,u.y*3.-t*2.2))*.6+n(vec2(x*7.,u.y*7.-t*3.8))*.4; float s=(1.-abs(x)*1.05)*1.15-u.y*1.35+f*.62-.22; float a=smoothstep(0.,.32,s); vec3 c=mix(vec3(.9,.16,.02),vec3(1.,.62,.12),smoothstep(.1,.5,s)); c=mix(c,vec3(1.,.95,.7),smoothstep(.5,.9,s)); gl_FragColor=vec4(c,a); }`;function x2(e,t){return d2(`sign-${e}-${t}`,512,200,(n,r,i)=>{let a=e===`amber`,o=e===`neon`;if(n.fillStyle=o?`#17120e`:t?a?`#ff9d1e`:`#e3240f`:a?`#5a3a10`:`#4a120c`,n.fillRect(0,0,r,i),!o){let e=n.createRadialGradient(r/2,i/2,10,r/2,i/2,r*.55);e.addColorStop(0,t?`rgba(255,220,170,.55)`:`rgba(0,0,0,0)`),e.addColorStop(1,`rgba(0,0,0,.25)`),n.fillStyle=e,n.fillRect(0,0,r,i)}n.textAlign=`center`,n.textBaseline=`middle`,n.font=o?`italic 112px Caprasimo, Georgia`:`700 118px Cabin, Arial`,o&&t&&(n.shadowColor=`#ff4a3a`,n.shadowBlur=34),n.fillStyle=t?`#fff6e2`:o?`#553330`:`#a4746a`,n.fillText(o?`On Air`:`ON AIR`,r/2,i/2+6),n.shadowBlur=0})}var S2=(e,t,n)=>{e.map=x2(t,n),e.needsUpdate=!0};function C2(e,t,n,r,i){let a=new Sa,o=J({color:`#1c1b1d`,roughness:.55}),s=J({color:`#c9bda4`,roughness:.6}),c=J({color:`#77757a`,roughness:.35,metalness:.5}),l=new Sa;l.position.y=1.42,a.add(l),Y(.26,.32,.5,s,0,0,0,l),Y(.27,.05,.3,o,0,.05,.02,l),Y(.2,.2,.18,o,-.02,.24,.12,l);let u=_2(.085,.085,.24,o,0,.02,-.36,l);u.rotation.x=Math.PI/2,Y(.27,.2,.12,o,0,.02,-.52,l);let d=_2(.066,.066,.01,J({color:`#23324d`,roughness:.1}),0,.02,-.585,l);d.rotation.x=Math.PI/2;let f=new mc({color:`#3a0906`});t.push(f),Y(.1,.045,.05,f,0,.36,.02,l),_2(.045,.045,.9,c,0,.92,0,a);let p=new U(new bf(.24,.018,8,28),o);p.rotation.x=Math.PI/2,p.position.y=.98,a.add(p),_2(.1,.13,.12,o,0,.5,0,a);for(let e=0;e<3;e++){let t=e/3*6.283,n=Y(.06,.05,.52,o,Math.sin(t)*.24,.14,Math.cos(t)*.24,a);n.rotation.y=t;let r=_2(.06,.06,.04,o,Math.sin(t)*.48,.06,Math.cos(t)*.48,a);r.rotation.z=Math.PI/2}a.position.set(n,0,r);let m=i.clone().sub(a.position);return a.rotation.y=Math.atan2(-m.x,-m.z),e.add(a),a}function w2(e,t,n,r,i,a){let o=new Sa,s=J({color:`#141416`,roughness:.5}),c=_2(.13,.16,.28,s,0,0,0,o);c.rotation.x=Math.PI/2;let l=new U(new lu(.13,24),new mc({color:a}));l.position.z=.142,o.add(l);for(let[e,t,n]of[[0,0,.17],[0,0,-.17],[1,.17,0],[1,-.17,0]]){let r=Y(e?.012:.3,e?.3:.012,.2,s,t*1.25,n*1.25,.23,o);e?r.rotation.y=Math.sign(t)*.55:r.rotation.x=-Math.sign(n)*.55}return o.position.set(t,n,r),o.lookAt(i),e.add(o),_2(.012,.012,.6,s,t,n+.42,r,e),o}function T2(e,t,n,r,i=1,a=!0){let s=o(Math.floor(t*99+r*7)+3),c=new Sa,l=new vf(.07,.42,1,6),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=u.getY(e)+.21,n=t/.42;u.setXYZ(e,u.getX(e)*Math.sin(Math.min(1,n*1.15+.12)*Math.PI)*1.1,t*(1-n*.35),n*n*.2)}l.computeVertexNormals();let d=[`#4f8a3a`,`#6da548`,`#3b7032`].map(e=>J({color:e,side:2}));for(let e=0;e<30;e++){let t=new U(l,d[e%3]);t.rotation.set(.15+s()*.95,s()*6.28,0,`YXZ`),t.scale.setScalar(.75+s()*.6),t.castShadow=!0,c.add(t)}return a&&(_2(.13,.095,.18,J({color:`#a4532f`}),0,-.08,0,c),_2(.142,.142,.03,J({color:`#b35d36`}),0,.01,0,c)),c.scale.setScalar(i),c.position.set(t,n,r),e.add(c),c}function E2(e,t,n,r,i=1.2){let a=o(Math.floor(t*31)+9),s=new lu(.05,5),c=[`#3f7a36`,`#5b9443`].map(e=>J({color:e,side:2}));for(let o=0;o<5;o++){let l=t+(a()-.5)*.5,u=i*(.5+a()*.6);for(let t=0;t<u*15;t++){let i=new U(s,c[t%2]);i.position.set(l+Math.sin(t*.6+o)*.05,n-t/15,r+.05+a()*.05),i.rotation.set(a()-.5,a()-.5,a()*6),i.scale.setScalar(.7+a()*.7),e.add(i)}}}var e4=(e,t=.8)=>new rp({color:e,roughness:t}),t4=class{group=new Sa;head=new Sa;mouth;smile;lids=[];arm=new Sa;blink=2;t=0;talk=0;constructor(e){this.build(e)}build(e){this.group.clear(),this.head=new Sa,this.arm=new Sa,this.lids=[];let t=e4(e.skin,.6),n=e4(e.hairColor,.95),r=e4(e.shirt,.9),i=e4(`#2d3a52`,.9),a=this.group,o=(e,t,n,r,i,a,o)=>{let s=new U(e,t);return s.position.set(n,r,i),o&&s.scale.set(...o),s.castShadow=!0,a.add(s),s};for(let e of[-.09,.09])o(new cu(.075,.66,4,12),i,e,.45,0,a),o(new yf(.09,14,10),e4(`#4a2f1e`),e,.05,.05,a,[.9,.6,1.5]);o(new cu(.17,.34,6,18),r,0,1.12,0,a,[1.05,1,.74]),o(new uu(.05,.06,.1,14),t,0,1.42,.005,a);for(let e of[-.045,.045])o(new su(.085,.03,.07),r,e,1.385,.075,a).rotation.set(.5,0,-Math.sign(e)*.5);for(let e=0;e<4;e++)o(new yf(.008,8,6),e4(`#f0e6cf`),0,1.3-e*.09,.128,a);let s=new Sa;s.position.set(-.2,1.31,0);let c=(e,n)=>{o(new cu(.052,.2,4,12),r,0,-.13,0,e);let i=new Sa;return i.position.y=-.27,i.rotation.x=n,o(new cu(.043,.18,4,12),r,0,-.1,0,i),o(new yf(.05,14,10),t,0,-.24,0,i,[.9,1.1,.75]),e.add(i),i},l=c(s,-1.35);s.rotation.z=-.12,a.add(s);let u=o(new uu(.19,.19,.012,28),e4(`#8a5a30`),-.02,-.27,-.09,l,[1,1,.72]);u.rotation.x=1.3,[`#f5f1e6`,`#e9b52c`,`#c2331f`,`#2b57a8`,`#2f6b3a`].forEach((e,t)=>o(new yf(.02,8,6),e4(e,.3),Math.cos(t*.6+2.4)*.13,.012,Math.sin(t*.6+2.4)*.12,u,[1,.5,1])),this.arm.position.set(.2,1.31,0);let d=c(this.arm,-1.2);this.arm.rotation.z=.14;let f=o(new uu(.006,.008,.3,8),e4(`#a5662e`),0,-.26,-.08,d);f.rotation.x=1.1,a.add(this.arm);let p=this.head;p.position.set(0,1.6,.01),o(new yf(.145,28,22),t,0,0,0,p,[.9,1.08,.95]),o(new yf(.022,12,10),t,0,-.012,.142,p,[.9,1.1,1]);for(let e of[-1,1]){o(new yf(.03,10,8),t,e*.13,-.005,0,p,[.45,1,.8]),o(new yf(.02,14,10),e4(`#fbf8f0`,.3),e*.048,.03,.117,p,[1.1,1,.6]),o(new yf(.0135,12,10),e4(`#2b1b12`,.15),e*.047,.03,.129,p,[1,1,.5]);let r=o(new yf(.0225,14,10),t,e*.048,.03,.118,p,[1.15,1.05,.66]);r.visible=!1,this.lids.push(r);let i=o(new su(.044,.009,.012),n,e*.05,.068,.126,p);i.rotation.z=-e*.12}if(this.mouth=o(new yf(.03,16,10),e4(`#7a2b26`,.5),0,-.062,.122,p,[1,.16,.4]),this.smile=o(new bf(.034,.0048,8,20,2),e4(`#7a2b26`,.5),0,-.036,.131,p,[1,.72,1]),this.smile.rotation.z=Math.PI+.57,e.glasses)for(let e of[-.05,.05]){let t=o(new bf(.034,.0042,8,24),e4(`#2a211a`,.3),e,.03,.137,p);t.rotation.y=0}if(e.glasses&&o(new su(.034,.005,.005),e4(`#2a211a`),0,.034,.142,p),e.hair!==`bald`){let e=o(new yf(.153,28,16,0,6.3,0,1.5),n,0,.022,-.012,p,[.93,1.08,1]);e.rotation.x=-.32}if(e.hair===`curly`)for(let e=0;e<34;e++){let t=e*2.4,r=.02+e/34*.16,i=Math.sqrt(Math.max(0,.165**2-(r-.03)**2)),a=Math.cos(t)*i,s=Math.sin(t)*i-.02;s>.07&&r<.09||o(new gf(.045,1),n,a,r,s,p)}if(e.hair===`long`&&o(new yf(.15,20,16),n,0,-.07,-.055,p,[1.08,1.35,.72]),e.hair===`bun`&&o(new yf(.06,16,12),n,0,.18,-.06,p),e.hair===`cap`){o(new yf(.16,24,12,0,6.3,0,1.45),e4(e.shirt),0,.035,0,p,[.95,1,1]);let t=o(new uu(.1,.1,.012,24,1,!1,-1.57,3.14),e4(e.shirt),0,.058,.1,p,[1,1,1.05]);t.rotation.y=0}if(e.beard===`full`&&o(new yf(.125,22,14,0,6.3,1.75,1.4),n,0,0,.018,p,[1.02,1.12,1.06]),e.beard===`short`&&o(new yf(.133,22,12,0,6.3,2.05,1.1),n,0,.006,.012,p,[.97,1.08,1]),e.beard===`moustache`||e.beard===`full`)for(let e of[-1,1]){let t=o(new cu(.0095,.032,4,8),n,e*.022,-.042,.137,p);t.rotation.z=e*1.25}a.add(p)}update(e,t,n,r){this.t+=e,this.talk+=(t-this.talk)*Math.min(1,e*18),this.blink-=e;let i=this.blink<.12;this.blink<0&&(this.blink=1.8+Math.random()*3.5),this.lids.forEach(e=>e.visible=i);let a=Math.max(.16,Math.min(1,this.talk*1.5)),o=this.talk>.12;this.mouth.visible=o,this.smile.visible=!o,this.mouth.scale.set(1.05-a*.25,a*.8,.4),this.head.rotation.set(Math.sin(this.t*.7)*.025+this.talk*.05,r+Math.sin(this.t*.43)*.06,Math.sin(this.t*.31)*.03),this.group.position.y=Math.sin(this.t*1.1)*.003,this.arm.rotation.x=-.25+(n?Math.sin(this.t*5)*.07:Math.sin(this.t*.9)*.03)-this.talk*.12}},n4=`varying vec2 vUv; void main(){vUv=vec2(uv.x,1.-uv.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,r4=`uniform sampler2D map; uniform vec3 tint; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(map,vUv).rgb*tint,1.); }`,i4=`uniform sampler2D map; uniform vec3 tint; varying vec2 vUv; void main(){ vec2 p=(vUv-.5)*2.; if(pow(abs(p.x),2.7)+pow(abs(p.y),2.7)>1.) discard; if(length((vUv-vec2(.5,.93))*vec2(1.5*.62,1.))<.055) discard; gl_FragColor=vec4(texture2D(map,vUv).rgb*tint,1.); }`,a4=class{canvas;scene=new io;renderer;room;cam=new fm(38,1,.05,40);avatar=new t4(K.avatar);art;artSides;ledges=[];pal;artMat;palMat;brush=new Sa;brushKind=``;brushOn=!1;frame=new Sa;drops;dropV=[];dust;t=0;world;cw=1.2;ch=.9;onAir=!1;choice=``;crtTex;crtT=0;crtSource;detail={x:0,y:0,z:2.6};focus={x:.5,y:.5};palFocus={x:0,y:0};shadowsDirty=!0;masterT=0;testCard;brushClean=0;lastShot=1;artTex=new ou(null);palTex=new ou(null);quality=1;constructor(e,t){this.canvas=e,this.renderer=new oy({canvas:e,context:t,antialias:!0,alpha:!1});let n=this.renderer;n.setPixelRatio(1),n.autoClear=!1,n.toneMapping=7,n.toneMappingExposure=1.2,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1;let r=(e,t)=>new tp({vertexShader:n4,fragmentShader:e,uniforms:{map:{value:t},tint:{value:new no(1,1,1)}},toneMapped:!1});this.artMat=r(r4,this.artTex),this.palMat=r(i4,this.palTex),this.pal=new U(new vf(.72,.48),this.palMat),this.pal.rotation.x=-Math.PI/2,this.scene.add(this.pal);let i=new U(new vf(.735,.495),new tp({vertexShader:n4,fragmentShader:`varying vec2 vUv; void main(){ vec2 p=(vUv-.5)*2.; if(pow(abs(p.x),2.7)+pow(abs(p.y),2.7)>1.) discard; gl_FragColor=vec4(.2,.1,.04,1.); }`}));i.position.z=-.008,this.pal.add(i),this.art=new U(new vf(1,1),this.artMat),this.artSides=new U(new su(1,1,.045),new rp({color:`#e7dfcb`,roughness:.9})),this.artSides.castShadow=!0,this.scene.add(this.art,this.artSides,this.brush,this.frame),this.avatar.group.position.set(1,0,-.92),this.avatar.group.rotation.y=-.3,this.scene.add(this.avatar.group),this.drops=new hl(new yf(.006,6,5),new rp({color:`#dbe6e2`,roughness:.1}),90),this.drops.count=0,this.drops.frustumCulled=!1,this.scene.add(this.drops);let a=new Float32Array(390);for(let e=0;e<130;e++)a[e*3]=(Math.random()-.5)*5,a[e*3+1]=.6+Math.random()*2.6,a[e*3+2]=-2+Math.random()*4;let o=new nc;o.setAttribute(`position`,new fs(a,3)),this.dust=new eu(o,new Sl({color:`#ffe2b0`,size:.012,transparent:!0,opacity:.38,depthWrite:!1})),this.scene.add(this.dust),this.setBrush(`two`)}async setChoice(e,t){this.room&&(this.scene.remove(this.room.group),this.room.group.traverse(e=>{e.geometry?.dispose()}));let n=t.map(e=>{let t=new pi(e);return t.colorSpace=nr,t.needsUpdate=!0,t});this.room=function(e,t){let n=a2(e.env),r=new Sa,i=o(12),a=-2.7,s=t=>s2(e,t),c=c2(e),l=l2(e),u=c===`night`,d=s(`wall`),f=s(`floor`),p=J({map:f===`plank`?m2.plank():f===`walnut`?m2.walnut():f===`bleached`?m2.bleached():f===`concrete`?m2.concrete():f===`dark`?m2.dark():f===`check`?m2.check():m2.oak(),roughness:f===`concrete`||f===`dark`?.45:.7}),m=new U(new vf(9,8.4),p);m.rotation.x=-Math.PI/2,m.position.set(0,0,1.5),m.receiveShadow=!0,r.add(m);let h=J({map:d===`pine`||d===`curtain`?m2.pine():d===`plaster`?m2.plaster():d===`white`?m2.whiteb():d===`brick`?m2.brick():d===`dark`?m2.midnight():d===`panel`?m2.panel():d===`floral`?m2.floral():m2.pine()});d===`curtain`&&h.color.set(`#93806a`);let g=(e,t,n,i)=>{let a=new U(new vf(e,3.7),h);a.position.set(t,1.85,n),a.rotation.y=i,a.receiveShadow=!0,r.add(a)};g(9,0,a,0),g(8.4,-4.5,1.5,Math.PI/2),g(8.4,4.5,1.5,-Math.PI/2),g(9,0,5.7,Math.PI);let _=new U(new vf(9,8.4),J({color:d===`white`||d===`plaster`?`#cfc4ac`:`#2a1e16`}));if(_.rotation.x=Math.PI/2,_.position.set(0,3.7,1.5),r.add(_),d===`logs`){let e=J({map:m2.plank(),color:`#c99a66`});for(let t=.13;t<3.7;t+=.265)for(let[n,i,a,o]of[[9,0,-2.6700000000000004,0],[8.4,-4.47,1.5,Math.PI/2],[8.4,4.47,1.5,Math.PI/2]]){let s=_2(.14,.14,n,e,i,t,a,r,10);s.rotation.set(0,o,Math.PI/2,`YXZ`),s.castShadow=!1}}let v=J({color:d===`white`?`#e8e0cc`:`#4a2d18`});for(let[e,t,n,i]of[[9,0,-2.68,0],[8.4,-4.48,1.5,Math.PI/2],[8.4,4.48,1.5,Math.PI/2]]){let a=Y(e,.14,.04,v,t,.07,n,r);a.rotation.y=i}if([`pine`,`plaster`,`logs`].includes(d))for(let e of[-3,0,3])Y(.2,.22,8.4,J({map:m2.walnut(),color:`#8f6a4a`}),e,3.58,1.5,r);if(d===`curtain`){let e=new vf(6.4,3.6,220,1),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e);t.setZ(e,Math.sin(n*14)*.075+Math.sin(n*5.3+1)*.05+Math.sin(n*29)*.014)}e.computeVertexNormals();let i=new U(e,J({color:n.curtain??`#17452f`,roughness:.95,side:2}));i.position.set(-1.35,1.85,-2.46),i.receiveShadow=!0,r.add(i);let a=_2(.03,.03,6.7,J({color:`#b08a45`,metalness:.4,roughness:.4}),-1.35,3.62,-2.46,r);a.rotation.z=Math.PI/2}let y,b=s(`window`);if(b!==`none`){y=new tp({vertexShader:y2,fragmentShader:v2,uniforms:{t:{value:0},uTime:{value:[`morning`,`day`,`sunset`,`night`].indexOf(c)},uScene:{value:Math.max(0,[`hills`,`mountain`,`lake`,`forest`,`beach`,`city`].indexOf(n.scene))},uW:{value:[`clear`,`rain`,`snow`,`storm`,`fog`].indexOf(l)}}});let e=(e,t,n,i,o,s,c=!1)=>{let l=new Sa,u=J({color:d===`white`||d===`plaster`?`#f2ebda`:b===`grid`?`#22211f`:`#5a3820`}),f=new U(new vf(n,i),y);l.add(f);let p=b===`grid`?.045:.08;Y(n+p*2,p,.12,u,0,i/2+p/2,.04,l),Y(n+p*3,p*1.3,.2,u,0,-i/2-p/2,.08,l),Y(p,i,.12,u,-n/2-p/2,0,.04,l),Y(p,i,.12,u,n/2+p/2,0,.04,l);for(let e=1;e<o;e++)Y(.03,i,.05,u,-n/2+n*e/o,0,.03,l);for(let e=1;e<s;e++)Y(n,.03,.05,u,0,-i/2+i*e/s,.03,l);c?(l.position.set(-4.33,t,e),l.rotation.y=Math.PI/2):l.position.set(e,t,a+(d===`logs`?.17:.03)),r.add(l)};b===`small`?e(3.05,1.95,1.1,1.35,2,3):b===`pair`?(e(2.35,1.95,1,1.4,2,3),e(3.65,1.95,1,1.4,2,3),e(1.2,1.95,1.4,1.4,3,3,!0)):b===`wide`?(e(2.75,1.95,2.5,1.6,3,1),e(1.4,1.95,2.2,1.5,3,1,!0)):(e(2.55,2,3,2.5,5,5),e(1.4,2,3.6,2.5,6,5,!0));let t=new gm(u?`#5c78b8`:c===`sunset`?`#ff9f5e`:l===`clear`?`#dcecff`:`#a9b8c8`,u?1.4:5,6,1.6);t.position.set(2.7,2,-2),r.add(t)}let x=new Sa,C=s(`easel`),w=J({map:C===`white`?void 0:m2.easel(),color:C===`white`?`#e9e2d0`:C===`walnut`?`#7a5236`:C===`oak`?`#e6b77c`:`#d8b483`}),T=J({color:`#222`,roughness:.4});x.position.set(0,0,-1);for(let e of[-.42,.42]){let t=Y(.075,1.75,.05,w,e*1.25,.86,.02,x);t.rotation.z=-Math.sign(e)*.1}let E=Y(.07,1.9,.05,w,0,.92,-.42,x);E.rotation.x=.36,Y(.11,2.5,.05,w,0,1.5,-.05,x).name=`mast`,Y(1,.08,.05,w,0,.42,.03,x),r.add(x),x.userData.mat=w,x.userData.knob=T;let D=new Sa;D.position.set(.72,0,.16);let O=J({map:m2.table(),roughness:.6});Y(1.5,.055,.78,O,0,.86,0,D);for(let[e,t]of[[-.68,-.32],[.68,-.32],[-.68,.32],[.68,.32]])Y(.06,.84,.06,O,e,.42,t,D);Y(1.36,.1,.03,O,0,.78,.36,D),r.add(D);let k=new xa;k.position.set(-.28,.905,.08),D.add(k),S.forEach((e,t)=>{let n=new Sa,r=_2(.02,.028,.12,J({color:`#e9e2d2`,roughness:.45}),0,0,0,n,10);r.scale.z=.55,_2(.0215,.0265,.035,J({color:e.hex,roughness:.5}),0,.012,0,n,10).scale.z=.6,_2(.012,.012,.02,J({color:`#c8c4ba`}),0,.07,0,n,8),n.rotation.set(Math.PI/2,0,.25+i()*.5-t%2*.6,`YXZ`),n.rotation.y=2.2+i()*.8,n.position.set(.2+t%5*.105+i()*.02,.905,-.29+Math.floor(t/5)*.1+i()*.02),D.add(n)});let A=(e,t,n)=>{let r=new Sa;return _2(.055,.05,.15,new rp({color:n,roughness:.15,transparent:!0,opacity:.75}),0,.075,0,r),r.position.set(e,.888,t),D.add(r),r},j=A(.6,.02,`#a9bba6`);for(let e=0;e<8;e++){let t=new Sa;_2(.006,.004,.22,J({color:[`#8a4b22`,`#1f3f4e`,`#7a2c22`,`#b98644`][e%4],roughness:.35}),0,.11,0,t,6),_2(.008,.007,.03,J({color:`#c9c6bf`,metalness:.6,roughness:.3}),0,.235,0,t,8);let n=_2(e%3?.003:.016,.008,.045,J({color:`#dcc08c`}),0,.27,0,t,6);e%3==0&&(n.scale.z=.35),t.rotation.set((i()-.5)*.5,i()*6,(i()-.5)*.5),j.add(t)}A(.44,.24,`#c9b88a`),A(.57,.27,`#d7dcd6`),_2(.07,.07,.24,J({color:`#f5f0e4`}),.64,1.01,-.26,D),_2(.018,.018,.3,J({color:`#8f6a45`}),.64,1.03,-.26,D);let M=new Sa;M.position.set(1.85,0,.42);let N=J({color:`#9aa3a6`,metalness:.45,roughness:.42,side:2}),ee=new U(new uu(.2,.155,.32,28,1,!0),N);ee.position.y=.6,ee.castShadow=!0,M.add(ee),_2(.155,.155,.02,N,0,.45,0,M,28);let te=new U(new bf(.2,.01,8,32),N);te.rotation.x=Math.PI/2,te.position.y=.76,M.add(te);let ne=J({color:`#b9cfcc`,roughness:.12,transparent:!0,opacity:.88}),re=new U(new lu(.187,32),ne);re.rotation.x=-Math.PI/2,re.position.y=.69,re.name=`water`,M.add(re);let ie=new U(new bf(.1,.006,6,24),N);ie.rotation.x=Math.PI/2,ie.position.y=.6,M.add(ie);let ae=J({map:m2.easel()});Y(.62,.05,.4,ae,.02,.41,0,M);for(let[e,t]of[[-.26,-.16],[.3,-.16],[-.26,.16],[.3,.16]])Y(.045,.42,.045,ae,e,.2,t,M);let oe=Y(.045,.62,.045,ae,.31,.7,0,M);oe.name=`rack`,Y(.2,.03,.045,ae,.24,1,0,M),r.add(M);let se=[],P=new V(0,1.4,-1),F=s(`camera`);C2(r,se,-2.15,1.75,P),F!==`one`&&C2(r,se,3.1,1.9,P),F===`three`&&C2(r,se,-3.2,-.5,P);let ce=s(`lighting`),le={warm:`#ffe3bd`,soft:`#fff1da`,lamp:`#ffb868`,neutral:`#fff7ec`,bright:`#ffffff`}[ce]??n.key,ue=new mm(le,{warm:34,soft:30,lamp:22,neutral:32,bright:48}[ce]??34,11,.62,.65,1.5);ue.position.set(-2.2,3.2,1.6),ue.target.position.set(.1,1.2,-1),ue.castShadow=!0,ue.shadow.mapSize.set(1024,1024),ue.shadow.bias=-6e-4,ue.shadow.normalBias=.02,ue.shadow.radius=5,r.add(ue,ue.target),w2(r,-2.2,3.12,1.6,P,le),w2(r,2.4,3.15,1.2,P,le);let de=new mm(le,ce===`lamp`?5:13,9,.8,.9,1.5);de.position.set(2.4,3.1,1.2),de.target.position.set(.3,.9,-.6),r.add(de,de.target),r.add(new em(u?`#6f7fae`:`#fff1dc`,`#6b513a`,ce===`lamp`||u?.7:ce===`bright`?1.7:1.25));let fe=new U(new du(.9,3.4,28,1,!0),new tp({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{c:{value:new no(le)}},vertexShader:y2,fragmentShader:`uniform vec3 c; varying vec2 vUv; void main(){ gl_FragColor=vec4(c*pow(vUv.y,2.6)*.13,1.); }`}));fe.geometry.translate(0,-1.7,0),fe.position.set(-2.1,3.1,1.5),fe.quaternion.setFromUnitVectors(new V(0,-1,0),P.clone().sub(fe.position).normalize()),r.add(fe);let pe=s(`sign`),me=new mc({map:x2(pe,!1),toneMapped:!1});Y(.86,.36,.12,J({color:`#1a1614`}),-1,3.12,-2.2,r);let he=new U(new vf(.78,.29),me);he.position.set(-1,3.12,-2.1350000000000002),r.add(he);let ge=new gm(pe===`amber`?`#ff9d1e`:`#ff3a20`,0,3.2,1.6);ge.position.set(-1,2.95,-1.7000000000000002),r.add(ge);let _e=new mc({color:`#ffffff`,toneMapped:!1});{let e=new Sa;Y(.62,.52,.46,J({map:m2.walnut(),roughness:.5}),0,0,0,e),Y(.58,.46,.02,J({color:`#26221d`,roughness:.4}),0,0,.235,e);let t=new U(new vf(.4,.3),_e);t.position.set(-.06,.02,.249),e.add(t);for(let t of[.12,.02]){let n=_2(.028,.028,.03,J({color:`#b9a06a`,metalness:.4,roughness:.4}),.215,t,.25,e);n.rotation.x=Math.PI/2}Y(.08,.1,.01,J({color:`#141210`}),.215,-.11,.246,e);for(let t of[-1,1]){let n=_2(.004,.004,.5,J({color:`#c8c8c8`,metalness:.7,roughness:.3}),t*.13,.48,-.05,e,5);n.rotation.z=-t*.55}Y(.7,.62,.5,O,0,-.57,0,e),e.position.set(-2.55,.88,-1.85),e.rotation.y=.5,r.add(e)}let ve=[],ye=s(`clock`);if(ye!==`none`){let e=new Sa,t=new U(new lu(.19,40),J({map:d2(`clock-`+ye,256,256,e=>{e.fillStyle=`#f6edd6`,e.fillRect(0,0,256,256),e.fillStyle=`#26201a`,e.font=`700 26px Cabin, Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=1;t<=12;t++){let n=t/12*6.283;e.fillText(String(t),128+Math.sin(n)*96,128-Math.cos(n)*96)}for(let t=0;t<60;t++){let n=t/60*6.283;e.fillRect(127+Math.sin(n)*119,127-Math.cos(n)*119,2,2)}})}));t.position.z=.03,e.add(t);let n=new U(new bf(.2,.026,10,40),J({color:ye===`wood`?`#7a4a26`:ye===`sunburst`?`#d5a23c`:`#1d1c1c`,roughness:.4}));if(n.position.z=.02,e.add(n),ye===`sunburst`)for(let t=0;t<16;t++){let n=t/16*6.283,r=Y(.02,t%2?.16:.24,.015,J({color:`#d5a23c`}),Math.sin(n)*.33,Math.cos(n)*.33,0,e);r.rotation.z=-n}for(let[t,n,r]of[[.014,.1,`#1b1714`],[.009,.15,`#1b1714`],[.004,.16,`#c3331f`]]){let i=new xa;i.position.z=.045+ve.length*.004;let a=new U(new vf(t,n),new mc({color:r}));a.position.y=n/2-.02,i.add(a),e.add(i),ve.push(i)}e.position.set(.66,2.92,a+(d===`curtain`?.42:d===`logs`?.19:.04)),r.add(e)}let be=[];if(s(`art`)!==`none`){let e=[[-4.5+(d===`logs`?.2:.05),2.05,-1.35,Math.PI/2,.95],[-4.5+(d===`logs`?.2:.05),2.1,3.2,Math.PI/2,.8],[4.5-(d===`logs`?.2:.05),2,-1.1,-Math.PI/2,.9],[4.5-(d===`logs`?.2:.05),1.95,.35,-Math.PI/2,.8],[-3.98,2.1,a+(d===`curtain`?.36:d===`logs`?.2:.05),0,.8]],n=J({color:`#a9772f`,metalness:.35,roughness:.45});e.forEach(([e,i,a,o,s],c)=>{let l=t[c%Math.max(1,t.length)];if(!l)return;let d=new Sa,f=s*.75;Y(s+.12,f+.12,.04,n,0,0,0,d);let p=new mc({map:l,color:u||ce===`lamp`?`#a89c8c`:`#e4dccd`}),m=new U(new vf(s,f),p);m.position.z=.024,d.add(m),be.push(p),d.position.set(e,i,a),d.rotation.y=o,r.add(d)})}let xe=s(`furniture`),Se=J({color:`#8a3f2b`,roughness:.95});if(xe===`stool`){let e=new Sa;_2(.17,.17,.04,O,0,.62,0,e);for(let t=0;t<4;t++){let n=t*1.571+.78;_2(.016,.02,.62,w,Math.cos(n)*.14,.31,Math.sin(n)*.14,e,8).rotation.set(Math.sin(n)*.12,0,-Math.cos(n)*.12)}e.position.set(-1.25,0,-.5),r.add(e)}else if(xe===`shelf`){let e=new Sa;Y(1.2,1.7,.03,O,0,.85,-.14,e);for(let t of[-.6,.6])Y(.04,1.7,.3,O,t,.85,0,e);for(let t=.04;t<1.75;t+=.41)if(Y(1.2,.035,.3,O,0,t,0,e),t<1.5)for(let n=-.54;n<.5;){let r=.03+i()*.035,a=.2+i()*.13;i()<.86&&Y(r,a,.2,J({color:[`#7a2c22`,`#2b4d43`,`#c48b3a`,`#33415c`,`#d9c9a3`,`#5b3a2a`][Math.floor(i()*6)]}),n,t+a/2+.02,0,e),n+=r+.004}e.position.set(-3.6,0,-2.1500000000000004),r.add(e)}else{let e=xe===`sofa`?1.8:.85,t=new Sa;Y(e,.24,.75,Se,0,.32,0,t),Y(e,.6,.2,Se,0,.66,-.32,t);for(let n of[-e/2-.08,e/2+.08])Y(.17,.5,.78,Se,n,.4,0,t);t.position.set(3.2,0,-.9),t.rotation.y=-.7,r.add(t)}let Ce=s(`plants`);if(Ce!==`none`){if(Ce===`cactus`){for(let e=0;e<4;e++){let t=_2(.045,.05,.16+e*.03,J({color:`#4d7a45`}),2.3+e*.22,1.2+e*.015,-2.5300000000000002,r,9);t.name=`c`,_2(.06,.045,.09,J({color:`#b35d36`}),2.3+e*.22,1.09,-2.5300000000000002,r)}Y(1.1,.03,.2,O,2.63,1.03,-2.54,r)}else Y(.4,.03,.32,O,1.62,1.12,-2.46,r),T2(r,1.62,1.3,-2.4000000000000004,1.05),Ce!==`fern`&&E2(r,1.6,3.2,-2.56,1.4),Ce===`jungle`&&(T2(r,3.9,.35,-2,2.1),T2(r,-3.9,.35,.9,1.9),E2(r,4.1,3.3,-2.56,1.6),T2(r,2.6,.3,-2.2,1.5))}let we=s(`rug`);if(we!==`none`){let e=J({map:d2(`rug-`+we,512,512,(e,t)=>{if(we===`braided`){let t=[`#8c3b2a`,`#e0c48c`,`#2f5a4a`,`#c98a3a`,`#e8dcc0`,`#49363a`];for(let n=0;n<24;n++)e.fillStyle=t[n%6],e.beginPath(),e.arc(256,256,256-n*10.6,0,7),e.fill()}else if(we===`woven`){let n=[`#e3d3ab`,`#2f5a4a`,`#e3d3ab`,`#c8662f`,`#e3d3ab`,`#d79a34`];for(let r=0;r<24;r++)e.fillStyle=n[r%6],e.fillRect(0,r*t/24,t,t/24+1)}else{e.fillStyle=`#7a1f1c`,e.fillRect(0,0,t,t);for(let n=0;n<4;n++)e.strokeStyle=[`#d9b36a`,`#23324d`,`#e4cf9f`,`#4a1512`][n],e.lineWidth=12,e.strokeRect(20+n*20,20+n*20,t-40-n*40,t-40-n*40);for(let t=0;t<5;t++)for(let n=0;n<5;n++)e.save(),e.translate(130+n*63,130+t*63),e.rotate(.785),e.fillStyle=(n+t)%2?`#d9b36a`:`#23324d`,e.fillRect(-13,-13,26,26),e.restore()}}),roughness:1}),t=new U(we===`braided`?new lu(1.5,48):new vf(3.4,2.3),e);t.rotation.x=-Math.PI/2,t.position.set(.2,.006,.45),t.receiveShadow=!0,r.add(t)}let Te=s(`microphone`);if(Te!==`lapel`){let e=J({color:`#1a1a1c`,roughness:.4});if(Te===`boom`){let t=_2(.014,.014,2.6,e,-1.2,2.75,-.05,r);t.rotation.z=1.2;let n=_2(.045,.045,.26,J({color:`#3b3b3e`,roughness:1}),-.05,2.35,-.05,r);n.rotation.z=.9}else{_2(.012,.012,1.2,e,-1,.7,-.3,r),_2(.13,.15,.03,e,-1,.02,-.3,r);let t=_2(.05,.05,.17,J({color:`#c9c3b4`,metalness:.7,roughness:.28}),-1,1.4,-.3,r);t.scale.z=.7}}let Ee=[],et=s(`decor`),tt,nt;if(et===`lights`||n.xmas){let e=[`#ff5a3c`,`#ffd15a`,`#58c777`,`#5aa6ff`,`#ff9ad0`];for(let t=0;t<5;t++)Ee.push(new mc({color:e[t],toneMapped:!1}));let t=new yf(.026,8,6);for(let e=0;e<64;e++){let n=e/63,i=new U(t,Ee[e%5]);i.position.set(-4.2+n*8.4,3.42-Math.abs(Math.sin(n*Math.PI*5))*.26,-2.3000000000000003),r.add(i)}}if(n.xmas){let e=new Sa;for(let t=0;t<6;t++){let n=new U(new du(.62-t*.09,.5,14),J({color:t%2?`#1f5a35`:`#256a3e`}));n.position.y=.55+t*.27,n.castShadow=!0,e.add(n)}for(let t=0;t<40;t++){let n=i(),r=i()*6.28,a=(.6-n*.5)*.92,o=new U(new yf(.03,8,6),Ee[t%5]);o.position.set(Math.cos(r)*a,.4+n*1.6,Math.sin(r)*a),e.add(o)}let t=new U(new _f(.09),new mc({color:`#ffe08a`}));t.position.y=2.32,e.add(t),e.position.set(3.55,0,-1.8000000000000003),r.add(e)}if(et===`books`){for(let e=0;e<4;e++)Y(.24-e*.015,.04,.17,J({color:[`#7a2c22`,`#2b4d43`,`#c48b3a`,`#33415c`][e]}),-2.55+.02*e,1.17+e*.041,-1.7500000000000002,r).rotation.y=.4+e*.12;_2(.04,.036,.09,J({color:`#2f6f73`}),1.15,.93,.42,r)}if(et===`canoe`){let e=Y(.04,1.5,.03,O,4.38,2.2,2,r);e.rotation.x=.6;let t=Y(.02,.42,.2,O,4.38,1.55,1.55,r);t.rotation.x=.6}if(et===`awards`){Y(1.2,.03,.2,O,-3.7,1.35,-2.3000000000000003,r);for(let e=0;e<4;e++){let t=J({color:`#d6a63d`,metalness:.6,roughness:.3});_2(.05,.06,.04,J({color:`#2a1c12`}),-4.1+e*.27,1.385,-2.3000000000000003,r),_2(.045,.012,.14,t,-4.1+e*.27,1.47,-2.3000000000000003,r)}}if(n.fire){let e=new Sa,t=J({map:m2.brick(),color:`#b9a898`});Y(1.7,1.25,.5,t,0,.62,0,e),Y(1.95,.1,.62,O,0,1.3,.02,e),Y(1.1,2.5,.4,t,0,2.5,-.02,e);let n=new U(new vf(.95,.75),new mc({color:`#0d0705`}));n.position.set(0,.48,.252),e.add(n),tt=new tp({transparent:!0,depthWrite:!1,vertexShader:y2,fragmentShader:b2,uniforms:{t:{value:0}},toneMapped:!1});let i=new U(new vf(.8,.7),tt);i.position.set(0,.47,.262),e.add(i);for(let[t,n]of[[-.12,.2],[.14,-.25]]){let r=_2(.05,.05,.6,J({color:`#2f1b10`}),t,.17,.28,e,9);r.rotation.z=Math.PI/2+n}(nt=new gm(`#ff8a3a`,6,6,1.7)).position.set(0,.6,.8),e.add(nt),e.position.set(-4.2,0,.75),e.rotation.y=Math.PI/2,r.add(e)}return{group:r,onAir:me,onAirLight:ge,tallies:se,crt:_e,hands:ve,sky:y,fire:tt,fireLight:nt,frames:be,bucket:M,water:ne,easel:x,twinkles:Ee,key:ue,paletteAnchor:k,lampCone:fe}}(e,n),this.scene.add(this.room.group),this.room.paletteAnchor.updateWorldMatrix(!0,!1),this.room.paletteAnchor.getWorldPosition(this.pal.position);let r=this.room.sky?.uniforms.uTime.value===3||s2(e,`lighting`)===`lamp`;this.artMat.uniforms.tint.value.setScalar(r?.9:1),this.choice=JSON.stringify(e),this.setOnAir(this.onAir),this.layoutEasel(),this.shadowsDirty=!0;let i=this.room.crt;this.testCard??=this.makeTestCard(),i.map=this.crtTex??this.testCard,i.needsUpdate=!0}makeTestCard(){let e=document.createElement(`canvas`);e.width=256,e.height=192;let t=e.getContext(`2d`);[`#c0c0c0`,`#c0c000`,`#00c0c0`,`#00c000`,`#c000c0`,`#c00000`,`#0000c0`].forEach((e,n)=>{t.fillStyle=e,t.fillRect(n*256/7,0,38,130)}),t.fillStyle=`#1a1a1a`,t.fillRect(0,130,256,62),t.fillStyle=`#f6e7c1`,t.font=`26px Caprasimo, Georgia`,t.textAlign=`center`,t.fillText(`Stand By`,128,170);let n=new ru(e);return n.colorSpace=nr,n}setWorld(e){this.world=e,this.artTex.sourceTexture=e.canvas.display.t,this.palTex.sourceTexture=e.palette.display.t,this.artTex.needsUpdate=this.palTex.needsUpdate=!0;let t=this.renderer.properties;for(let[n,r]of[[this.artTex,e.canvas.display],[this.palTex,e.palette.display]]){let e=t.get(n);e.__webglTexture=r.t,e.__webglInit=!0}this.cw=e.w/64*g2,this.ch=e.h/64*g2,this.layoutEasel()}layoutEasel(){if(!this.room)return;this.art.scale.set(this.cw,this.ch,1),this.art.position.set(0,h2,-.925),this.artSides.scale.set(this.cw,this.ch,1),this.artSides.position.set(0,h2,-.9490000000000001),this.ledges.forEach(e=>this.scene.remove(e));let e=this.room.easel.userData.mat,t=this.room.easel.userData.knob,n=(t,n,r,i,a,o=e)=>{let s=new U(new su(t,n,r),o);return s.position.set(0,i,a),s.castShadow=s.receiveShadow=!0,this.scene.add(s),this.ledges.push(s),s};this.ledges=[];let r=h2-this.ch/2,i=h2+this.ch/2;n(1.3,.05,.13,r-.027,-.935),n(.7,.1,.05,r-.1,-.9450000000000001),n(.32,.045,.1,i+.024,-.9450000000000001),n(.2,.08,.06,i+.08,-.925-.03);let a=n(.05,.05,.05,r-.1,-.905,t);a.rotation.z=.78,this.shadowsDirty=!0}setOnAir(e){if(this.onAir=e,!this.room)return;let t=s2(K.studio,`sign`);S2(this.room.onAir,t,e),this.room.onAirLight.intensity=e?7:0}setFramed(e){if(this.frame.clear(),!e)return;let t=new rp({color:`#b07a2e`,metalness:.35,roughness:.42}),n=.075,r=this.art.position.z+.012;for(let[e,i,a,o]of[[this.cw+n*2,n,0,this.ch/2+n/2],[this.cw+n*2,n,0,-this.ch/2-n/2],[n,this.ch,-this.cw/2-n/2,0],[n,this.ch,this.cw/2+n/2,0]]){let n=new U(new su(e,i,.07),t);n.position.set(a,h2+o,r),this.frame.add(n)}this.shadowsDirty=!0}setBrush(e,t=`#cbb28a`){if(this.brushKind!==e){this.brushKind=e,this.brush.clear();let n=(e,t=.4,n=0)=>new rp({color:e,roughness:t,metalness:n}),r=n(`#a5632c`),i=n(`#c9c6bf`,.28,.7),a=n(t,.95);a.name=`tip`;let o=(e,t,n,r=[1,1,1])=>{let i=new U(e,t);i.position.y=n,i.scale.set(...r),this.brush.add(i)};if(e===`knife`){let e=new ld;e.moveTo(-.028,.1),e.lineTo(.028,.1),e.quadraticCurveTo(.03,.03,0,0),e.quadraticCurveTo(-.03,.03,-.028,.1),o(new mf(e,{depth:.002,bevelEnabled:!1}),i,0),o(new uu(.004,.004,.06,8),i,.125),o(new uu(.011,.009,.13,12),r,.215)}else if(e===`sponge`)o(new gf(.045,2),n(`#d9b264`,1),.03,[1.1,.75,.9]);else{let t={two:.055,one:.028,fan:.034,filbert:.013,liner:.004,blender:.045}[e]??.02,n={two:.06,one:.05,fan:.045,filbert:.03,liner:.03,blender:.045}[e]??.04,s=e===`two`||e===`one`||e===`fan`||e===`blender`;o(new uu(e===`fan`?t*.3:t,e===`liner`?.001:t*(e===`fan`?1.15:.96),n,16),a,n/2,[1,1,s?.28:1]),o(new uu(e===`fan`?.006:t*(s?.98:.8),e===`fan`?.012:t*1.02,.03,16),i,n+.015,[1,1,s?.32:1]);let c=s&&e!==`fan`?.013:.0055;o(new uu(c*.7,c,.2,10),r,n+.13)}}this.brush.traverse(e=>{let n=e.material;n?.name===`tip`&&n.color.set(t).lerp(new no(`#cbb28a`),.12)})}brushAt(e,t,n,r,i){let a=this.brush;e===0?(a.position.set((t-.5)*this.cw,h2+(.5-n)*this.ch,this.art.position.z+.004+i*.09),a.rotation.set(.95,0,0),a.rotation.order=`ZXY`,a.rotation.z=-r*.55-.35,this.focus.x=t,this.focus.y=n):(a.position.set(this.pal.position.x+(t-.5)*.72,this.pal.position.y+.004+i*.06,this.pal.position.z+(n-.5)*.48),a.rotation.set(.5,0,-.45))}bucketPoint(e,t,n){let r=this.room.bucket.position;this.brush.position.set(r.x+e*.13,.72-n*.12,r.z+t*.13),this.brush.rotation.set(.12+t*.12,0,-e*.18)}rackPoint(e){let t=this.room.bucket.position;this.brush.position.set(t.x+.31-.1-e*.12,.86,t.z+.03),this.brush.rotation.set(.35,0,-1.2-e*.5)}setWater(e){this.room.water.color.set(e)}splash(e,t,n=`#dbe6e2`){let r=this.room.bucket.position;this.drops.material.color.set(n);for(let n=0;n<t;n++){this.dropV.length>=90&&this.dropV.shift();let t=e===`rack`?new V(r.x+.28,.84+Math.random()*.06,r.z+.03):new V(r.x+(Math.random()-.5)*.2,.72,r.z+(Math.random()-.5)*.2);this.dropV.push({p:t,v:new V((Math.random()-(e===`rack`?.2:.5))*1.9,.6+Math.random()*1.5,(Math.random()-.35)*1.8),life:1.2})}}get choiceKey(){return this.choice}update(e,t){this.t+=e;let n=this.room;if(!n)return;let r=!K.reducedMotion;if(n.sky&&r&&(n.sky.uniforms.t.value+=e),n.fire&&(n.fire.uniforms.t.value+=e),n.fireLight&&(n.fireLight.intensity=5+Math.sin(this.t*9)*.6+Math.sin(this.t*23)*.5),n.hands.length){let e=new Date,t=e.getSeconds()+e.getMilliseconds()/1e3,r=e.getMinutes()+t/60,i=e.getHours()%12+r/60;n.hands[0].rotation.z=-(i/12)*6.2832,n.hands[1].rotation.z=-(r/60)*6.2832,n.hands[2].rotation.z=-(Math.floor(t)/60)*6.2832}if(n.tallies.forEach((e,t)=>e.color.set(this.onAir&&(t===0||t===this.lastShot%n.tallies.length)?`#ff2a1a`:`#3a0906`)),n.twinkles.forEach((e,t)=>{e.userData.c??=e.color.clone(),e.color.copy(e.userData.c).multiplyScalar(.55+.45*Math.sin(this.t*1.6+t*1.3))}),this.avatar.update(e,t.mic,t.painting,.05+(t.painting?-.75:0)),r){let t=this.dust.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getY(n)-e*.02,i=t.getX(n)+Math.sin(this.t*.4+n)*e*.02;r<.4&&(r=3.2),t.setXY(n,i,r)}t.needsUpdate=!0}if(this.dropV.length){let t=new yi;this.dropV=this.dropV.filter(t=>(t.life-=e)>0&&t.p.y>.01),this.dropV.forEach((n,r)=>{n.v.y-=6*e,n.p.addScaledVector(n.v,e),t.makeTranslation(n.p.x,n.p.y,n.p.z),this.drops.setMatrixAt(r,t)}),this.drops.instanceMatrix.needsUpdate=!0}if(this.drops.count=this.dropV.length,this.brush.visible=this.brushOn,this.crtT+=e,this.crtSource&&this.crtT>.2){if(this.crtT=0,this.crtTex||(this.crtTex=new ru(this.crtSource),this.crtTex.colorSpace=nr,this.crtTex.generateMipmaps=!1,this.crtTex.minFilter=me),this.crtTex.image!==this.crtSource){this.crtTex.dispose(),this.crtTex=void 0;return}this.crtTex.needsUpdate=!0,n.crt.map!==this.crtTex&&(n.crt.map=this.crtTex,n.crt.needsUpdate=!0)}else!this.crtSource&&n.crt.map!==this.testCard&&(n.crt.map=this.testCard,n.crt.needsUpdate=!0)}easelCam(e,t,n){let r=this.cam;r.fov=34,r.aspect=e/t;let i=this.cw/n.w,a=t*i/2/Math.tan(r.fov*Math.PI/360);return r.position.set((e/2-(n.x+n.w/2))*i,h2-(t/2-(n.y+n.h/2))*i,this.art.position.z+a),r.rotation.set(0,0,0),r.near=.03,r.updateProjectionMatrix(),r}aim(e,t,n,r,i,a,o,s){let c=this.cam;return c.fov=o,c.aspect=s,c.near=.03,c.position.set(e,t,n),c.lookAt(r,i,a),c.updateProjectionMatrix(),c}shotCam(e,t,n){this.lastShot=e;let r=this.art.position.z,i=Math.tan(30*Math.PI/360),a=K.camerasMotion&&!K.reducedMotion?1:0,o=this.t,c=(e,n)=>Math.max(n/2/i,e/2/i/t);if(e===1){let e=c(this.cw,this.ch)*1.1;return this.aim(Math.sin(o*.11)*.02*a,h2+.004,r+e,0,h2,r,30,t)}if(e===2){let e=1-Math.exp(-n*1.7);this.detail.x=D(this.detail.x,(this.focus.x-.5)*this.cw,e),this.detail.y=D(this.detail.y,(.5-this.focus.y)*this.ch,e);let a=c(this.cw,this.ch)*.46,o=Math.max(0,this.cw/2-a*i*t*.94),s=Math.max(0,this.ch/2-a*i*.94),l=C(this.detail.x,-o,o),u=h2+C(this.detail.y,-s,s);return this.aim(l+.1,u-.03,r+a,l,u,r,30,t)}if(e===3){let e=this.pal.position,n=c(.78,.52)*1.02;return this.aim(e.x+Math.sin(o*.2)*.02*a,e.y+n*.9,e.z+n*.42,e.x,e.y,e.z+.01,30,t)}if(e===4){let e=Math.sin(o*.07)*.5*a,n=t<1?1.25:1;return this.brushClean>0?this.aim(2.9,1.9,2.3,1.55,.78,.2,34,t):this.aim(2+e,1.75,3.5*n,-.1+e*.2,1.42,-1,t<1?50:42,t)}if(e===5){let e=this.avatar.group.position,n=t<1?1.75:1.35;return this.aim(e.x-.42*n+Math.sin(o*.13)*.02*a,1.58,e.z+.95*n,e.x-.02,1.49,e.z,27,t)}let l=s(0,6.5,this.masterT),u=c(this.cw+.2,this.ch+.2)*D(.62,1.16,l);return this.aim(D(-.42,0,l),h2+D(-.1,.02,l),r+u,D(-.22,0,l),h2+D(.12,0,l),r,30,t)}titleCam(e){let t=K.reducedMotion?0:Math.sin(this.t*.09)*.35;return this.aim(-1.2+t,1.65,3.4,.1,1.4,-1,e<1?58:42,e)}roomCam(e,t,n){return this.aim(0,1.62,2.5,0+Math.sin(t),1.62+n,2.5-Math.cos(t),e<1?66:50,e)}bucketCam(e){let t=this.room.bucket.position;return this.aim(t.x-.25,1.52,t.z+(e<1?1.35:.98),t.x+.06,.74,t.z,e<1?46:40,e)}showHost(e){this.avatar.group.visible=e}render(e,t,n,r,i){this.brush.visible=this.brushOn;let a=this.renderer;a.resetState(),a.setRenderTarget(null),this.shadowsDirty&&=(a.shadowMap.needsUpdate=!0,!1),a.setViewport(t,n,r,i),a.setScissor(t,n,r,i),a.setScissorTest(!0),a.setClearColor(`#120c08`,1),a.clear(!0,!0,!1),a.render(this.scene,e),a.setScissorTest(!1)}pick(e,t){let n=new oh;n.setFromCamera(new B(e,t),this.cam);let r=n.intersectObjects([this.artSides,this.pal,this.avatar.group,this.room.bucket],!0)[0];if(!r)return null;if(r.object===this.artSides||r.object===this.art)return`canvas`;if(r.object===this.pal||r.object.parent===this.pal)return`palette`;let i=r.object;for(;i;){if(i===this.avatar.group)return`host`;if(i===this.room.bucket)return`bucket`;i=i.parent}return null}get surface(){return this.world?.canvas}},o4={rain:0,wind:0,birds:0,fire:0,ocean:0,thunder:0,crickets:0,room:.4},X=new class{ctx;bus={};speakers;dest;white;brown;brushG;brushF;brushF2;brushPan;grit;gritF;loops={};amb={...o4};timer=0;musicOn=!1;nextBar=0;bar=0;r=o(77);micIn;swirlG;swirlF;async start(){if(this.ctx){this.ctx.state!==`running`&&await this.ctx.resume().catch(()=>{});return}let e=this.ctx=new AudioContext({latencyHint:`interactive`});this.white=this.noise(2,0),this.brown=this.noise(4,1),this.speakers=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-8,t.ratio.value=6,this.speakers.connect(t).connect(e.destination);for(let t of[`mic`,`painting`,`environment`,`music`,`ui`,`broadcast`])this.bus[t]=e.createGain();for(let e of[`painting`,`environment`,`music`])this.bus[e].connect(this.speakers),this.bus[e].connect(this.bus.broadcast);this.bus.ui.connect(this.speakers),this.bus.mic.connect(this.bus.broadcast);let n=e.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=4,this.bus.broadcast.connect(n),this.dest=e.createMediaStreamDestination(),n.connect(this.dest),this.micIn=this.bus.mic,this.applyVolumes(),Ty.on(`change`,()=>this.applyVolumes());let r=this.loop(this.white);this.brushF=this.filter(`bandpass`,1800,.8),this.brushF2=this.filter(`highpass`,300,.3),this.brushG=e.createGain(),this.brushG.gain.value=0,this.brushPan=e.createStereoPanner(),r.connect(this.brushF).connect(this.brushF2).connect(this.brushG).connect(this.brushPan).connect(this.bus.painting);let i=this.loop(this.white,.31);this.gritF=this.filter(`bandpass`,420,2.2),this.grit=e.createGain(),this.grit.gain.value=0,i.connect(this.gritF).connect(this.grit).connect(this.brushPan);let a=this.loop(this.brown);this.swirlF=this.filter(`bandpass`,500,1.4),this.swirlG=e.createGain(),this.swirlG.gain.value=0,a.connect(this.swirlF).connect(this.swirlG).connect(this.bus.painting),this.buildAmbience(),this.timer=window.setInterval(()=>this.tick(),250),this.setAmbience(this.amb),await e.resume().catch(()=>{}),document.addEventListener(`visibilitychange`,()=>{document.hidden||e.resume().catch(()=>{})})}applyVolumes(){if(!this.ctx)return;let e=K.vol,t=this.ctx.currentTime,n=K.asmr,r={...e,painting:e.painting*(n?2.1:1),environment:e.environment*(n?.45:1),music:e.music*+!n};for(let e in r)this.bus[e].gain.setTargetAtTime(e===`mic`&&!K.micOn?0:r[e]**1.5,t,.05)}noise(e,t){let n=this.ctx,r=Math.floor(e*n.sampleRate),i=n.createBuffer(1,r,n.sampleRate),a=i.getChannelData(0),o=0;for(let e=0;e<r;e++){let n=Math.random()*2-1;t?(o=(o+.02*n)/1.02,a[e]=o*3.5):a[e]=n}if(t)for(let e=0;e<2e3;e++){let t=e/2e3;a[e]=a[e]*t+a[r-2e3+e]*(1-t)}return i}loop(e,t=1){let n=this.ctx.createBufferSource();return n.buffer=e,n.loop=!0,n.playbackRate.value=t,n.start(),n}filter(e,t,n){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}brush(e,t,n,r,i=0){if(!this.ctx)return;let a=this.ctx.currentTime,o=hu[e].sound,s=C(t/1800),c=1-C(r),l=s**.6*(.35+n*.8),u={bristle:[1500,2600,.13,.05],knife:[3200,3800,.075,.12],soft:[900,900,.05,0],sponge:[700,700,.12,.03],fine:[2600,2400,.05,.01]}[o];this.brushF.frequency.setTargetAtTime(u[0]+u[1]*s+c*900,a,.03),this.brushF.Q.setTargetAtTime(o===`knife`?2.4:.7,a,.05),this.brushG.gain.setTargetAtTime(l*u[2]*(.7+c*.7),a,.025),this.gritF.frequency.setTargetAtTime(o===`knife`?900+1500*s:260+500*s,a,.03),this.grit.gain.setTargetAtTime(l*u[3]*(.5+c),a,.02),this.brushPan.pan.setTargetAtTime(K.asmr?C(i,-1,1)*.8:C(i,-1,1)*.25,a,.05)}brushStop(){if(!this.ctx)return;let e=this.ctx.currentTime;this.brushG.gain.setTargetAtTime(0,e,.04),this.grit.gain.setTargetAtTime(0,e,.03)}burst(e){if(!this.ctx)return;let t=this.ctx,n=(e.when??t.currentTime)+.001,r=t.createBufferSource();r.buffer=e.buf??this.white;let i=this.filter(e.type??`bandpass`,e.f,e.q??1),a=t.createGain();e.to&&i.frequency.exponentialRampToValueAtTime(e.to,n+e.d),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(e.g,n+(e.a??.004)),a.gain.exponentialRampToValueAtTime(1e-4,n+e.d),r.connect(i).connect(a).connect(this.bus[e.bus??`painting`]),r.start(n,Math.random()),r.stop(n+e.d+.05)}tone(e){if(!this.ctx)return;let t=this.ctx,n=(e.when??t.currentTime)+.001,r=t.createOscillator(),i=t.createGain();r.type=e.type??`sine`,r.frequency.setValueAtTime(e.f,n),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,n+e.d),i.gain.setValueAtTime(1e-4,n),i.gain.linearRampToValueAtTime(e.g,n+(e.a??.005)),i.gain.exponentialRampToValueAtTime(1e-4,n+e.d);let a=r.connect(i);if(e.pan!==void 0){let n=t.createStereoPanner();n.pan.value=e.pan,a=a.connect(n)}a.connect(this.bus[e.bus??`ui`]),r.start(n),r.stop(n+e.d+.05)}tap(e,t=.5){let n=hu[e].sound;n===`knife`?this.burst({f:3600,q:3,g:.06,d:.05}):this.burst({f:n===`fine`?2e3:700,q:.8,g:.16*(.5+t),d:.075,to:300})}squeeze(){this.burst({f:320,to:900,q:5,g:.22,d:.34,a:.08}),this.burst({f:700,to:240,q:3,g:.12,d:.4,a:.15}),this.tone({f:150,to:240,g:.05,d:.1,bus:`painting`})}cap(){this.burst({f:2600,q:4,g:.08,d:.03})}dip(){this.burst({f:500,to:1500,q:1.5,g:.2,d:.28,a:.02});for(let e=0;e<4;e++)this.tone({f:500+Math.random()*700,to:1200+Math.random()*900,g:.04,d:.07,when:this.now+.05+Math.random()*.25,bus:`painting`})}swirl(e){if(!this.ctx)return;let t=C(e),n=this.ctx.currentTime;this.swirlG.gain.setTargetAtTime(t*.8,n,.06),this.swirlF.frequency.setTargetAtTime(350+t*900,n,.06),Math.random()<t*.12&&this.tone({f:400+Math.random()*600,to:1300,g:.025,d:.06,bus:`painting`})}beat(e=1){this.tone({f:210,to:120,g:.25*e,d:.08,type:`triangle`,bus:`painting`}),this.burst({f:1400,q:.8,g:.2*e,d:.05});for(let t=0;t<6;t++)this.burst({f:3e3+Math.random()*3e3,q:6,g:.03*e,d:.03,when:this.now+.03+Math.random()*.16})}towel(){this.burst({f:1500,q:.6,g:.12,d:.22,a:.05})}easel(){this.tone({f:190,to:150,g:.05,d:.18,type:`sawtooth`,bus:`painting`}),this.burst({f:500,q:4,g:.08,d:.14})}click(){this.burst({f:1900,q:2,g:.12,d:.025,bus:`ui`}),this.tone({f:320,to:240,g:.05,d:.04,bus:`ui`})}page(){this.burst({f:2400,to:900,q:.7,g:.08,d:.16,a:.04,bus:`ui`})}chime(e=!0){[0,4,7].forEach((t,n)=>this.tone({f:523.25*2**((e?t:7-t)/12),g:.09,d:.7,when:this.now+n*.09}))}coin(){this.tone({f:988,g:.07,d:.1}),this.tone({f:1319,g:.08,d:.45,when:this.now+.08})}beep(e=!1){this.tone({f:e?1320:880,g:.12,d:e?.5:.12,bus:`ui`})}relay(){this.burst({f:1200,q:1.5,g:.2,d:.03,bus:`ui`}),this.tone({f:120,g:.08,d:.12,bus:`ui`})}theme(e){if(!this.ctx)return;let t=e===`open`?[0,4,7,11,12,16,14,11,12]:e===`close`?[12,11,7,9,7,4,5,2,0]:[0,7,12],n=this.now+.1;t.forEach((t,r)=>{let i=n+r*(e===`ident`?.22:.42);this.key(293.66*2**(t/12),i,.12,2),r%2==0&&this.key(146.83*2**(t%12/12),i,.09,2.6)})}get now(){return this.ctx?.currentTime??0}buildAmbience(){let e=(e,t,...n)=>{let r=this.ctx.createGain();r.gain.value=0;let i=t;for(let e of n)i=i.connect(e);return i.connect(r).connect(this.bus.environment),this.loops[e]=r,r},t=(e,t,n)=>{let r=this.ctx.createOscillator(),i=this.ctx.createGain();r.frequency.value=t,i.gain.value=n,r.connect(i).connect(e),r.start()};e(`rain`,this.loop(this.white,.7),this.filter(`highpass`,900,.3),this.filter(`lowpass`,6500,.3));let n=this.filter(`bandpass`,380,.9);t(n.frequency,.07,190),t(n.frequency,.19,80),e(`wind`,this.loop(this.brown,1.3),n);let r=this.filter(`lowpass`,700,.4),i=this.ctx.createGain();i.gain.value=.55,t(i.gain,.09,.42),t(r.frequency,.09,420),e(`ocean`,this.loop(this.white,.5),r,i),e(`fire`,this.loop(this.brown,.8),this.filter(`lowpass`,420,.6)),e(`room`,this.loop(this.brown,.5),this.filter(`lowpass`,180,.5));let a=this.ctx.createOscillator();a.frequency.value=120;let o=this.ctx.createGain();o.gain.value=.012,a.connect(o).connect(this.loops.room),a.start()}setAmbience(e){if(this.amb={...o4,...e},!this.ctx)return;let t=this.ctx.currentTime,n={rain:.16,wind:.5,ocean:.55,fire:.35,room:.35};for(let e in n)this.loops[e].gain.setTargetAtTime(this.amb[e]*n[e],t,1.2)}tick(){if(!this.ctx||this.ctx.state!==`running`)return;let e=this.amb,t=Math.random,n=this.now;if(t()<e.birds*.12){let r=2200+t()*2200,i=2+Math.floor(t()*5),a=t()*1.6-.8;for(let o=0;o<i;o++)this.tone({f:r*(.9+t()*.25),to:r*(.8+t()*.6),g:.028*e.birds,d:.07+t()*.09,when:n+o*(.09+t()*.06),bus:`environment`,pan:a})}if(e.fire&&t()<e.fire*.75)for(let r=0;r<3;r++)this.burst({f:900+t()*2600,q:3,g:.05+t()*.12*e.fire,d:.02+t()*.03,when:n+t()*.25,bus:`environment`});if(e.rain)for(let r=0;r<3;r++)t()<e.rain*.7&&this.burst({f:2e3+t()*3500,q:8,g:.03*e.rain,d:.03,when:n+t()*.25,bus:`environment`});if(t()<e.crickets*.3){let r=t()*1.4-.7;for(let t=0;t<4;t++)this.tone({f:4300,g:.012*e.crickets,d:.03,when:n+t*.05,bus:`environment`,pan:r})}t()<e.thunder*.008&&this.thunder(),this.musicOn&&this.music()}thunder(e=0){let t=this.now+e;this.burst({f:200,to:45,type:`lowpass`,q:.4,g:.9,d:3.6,a:.2,when:t,bus:`environment`,buf:this.brown}),this.burst({f:110,to:40,type:`lowpass`,g:.6,d:4.5,a:1,when:t+.7,bus:`environment`,buf:this.brown})}setMusic(e){this.musicOn=e,e&&this.ctx&&(this.nextBar=Math.max(this.nextBar,this.now+.4))}key(e,t,n,r,i=`music`){if(!this.ctx)return;let a=this.ctx,o=a.createOscillator(),s=a.createOscillator(),c=a.createGain(),l=a.createGain();o.frequency.value=e,s.frequency.value=e*2.001,c.gain.setValueAtTime(e*.9,t),c.gain.exponentialRampToValueAtTime(e*.04,t+r*.5),s.connect(c).connect(o.frequency),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(n,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(l).connect(this.bus[i]),o.start(t),s.start(t),o.stop(t+r+.05),s.stop(t+r+.05)}music(){if(this.nextBar>this.now+.6)return;this.nextBar<this.now&&(this.nextBar=this.now+.1);let e=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17],[4,7,11,14],[9,12,16,19],[2,5,9,12],[7,10,14,17]],t=e[this.bar%e.length],n=this.nextBar,r=146.83;t.forEach((e,t)=>this.key(r*2**(e/12),n+t*.05+this.r()*.02,.055,4.2)),this.key(r/2*2**(t[0]%12/12),n,.09,4);let i=[0,2,4,7,9,12,14,16];for(let e=0;e<4;e++)this.r()<.55&&this.key(r*2*2**(i[Math.floor(this.r()*i.length)]/12),n+(e+(this.r()<.3?.5:0))*.85,.04,2.4);this.bar++,this.nextBar+=3.4}},s4=new class{stream;state=`off`;src;an;buf=new Float32Array(1024);error=``;peak=0;get supported(){return!!navigator.mediaDevices?.getUserMedia}async start(){if(!this.supported)return this.state=`unsupported`,this.error=`This browser cannot reach a microphone here. Recording will be silent.`,!1;this.stop(),this.state=`asking`,await X.start();try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{deviceId:K.micDevice?{ideal:K.micDevice}:void 0,noiseSuppression:K.noise,echoCancellation:K.echo,autoGainControl:!1}});let e=X.ctx;this.src=e.createMediaStreamSource(this.stream),this.an=e.createAnalyser(),this.an.fftSize=1024,this.src.connect(X.micIn),X.micIn.connect(this.an);let t=this.stream.getAudioTracks()[0];return t.onended=()=>{this.state=`missing`,this.error=`The microphone was unplugged. The picture is still recording.`},this.state=`on`,this.error=``,!0}catch(e){let t=e.name;return this.state=t===`NotFoundError`||t===`OverconstrainedError`?`missing`:`denied`,this.error=this.state===`missing`?`No microphone was found. You can still record a silent episode.`:`Microphone permission is off. You can still record a silent episode, or allow the microphone in your browser settings.`,!1}}stop(){if(this.stream?.getTracks().forEach(e=>e.stop()),this.src?.disconnect(),this.an)try{X.micIn.disconnect(this.an)}catch{}this.stream=void 0,this.src=void 0,this.an=void 0,this.state===`on`&&(this.state=`off`)}level(){if(!this.an||this.state!==`on`)return 0;this.an.getFloatTimeDomainData(this.buf);let e=0;for(let t of this.buf)e+=t*t;let t=20*Math.log10(Math.sqrt(e/this.buf.length)+1e-6),n=Math.min(1,Math.max(0,(t+55)/50));return this.peak=Math.max(n,this.peak*.97),n}setMuted(e){K.micOn=!e,n2()}async devices(e){try{return(await navigator.mediaDevices.enumerateDevices()).filter(t=>t.kind===e)}catch{return[]}}},c4=new class{stream;video;error=``;async start(){try{this.stop(),this.stream=await navigator.mediaDevices.getUserMedia({video:{deviceId:K.camDevice?{ideal:K.camDevice}:void 0,width:{ideal:1280},height:{ideal:720},facingMode:`user`}});let e=document.createElement(`video`);return e.muted=!0,e.playsInline=!0,e.srcObject=this.stream,await e.play(),this.video=e,this.error=``,!0}catch{return this.error=`The camera is not available. Your avatar will host instead.`,!1}}stop(){this.stream?.getTracks().forEach(e=>e.stop()),this.stream=void 0,this.video=void 0}get on(){return!!this.video&&this.video.readyState>=2}},l4=class{canvas;host;eng;studio;error=``;mode=`idle`;session;world;W=1;H=1;dpr=1;back={w:1,h:1};view={x:0,y:0,w:1,h:1};inset={t:0,r:0,b:0,l:0};pal=null;backdrop=null;bdKey=``;bdT=0;look={yaw:.12,pitch:-.06};bus=new p;minBack=null;last=0;fps=60;pts=new Map;drawing=null;gesture=null;pan=null;space=!1;penSeen=!1;anim=null;frozen=!1;hover=null;fly=null;mixT=0;paused=!1;extra;broadcast;replayWorld;aimStroke=0;lifted=1;constructor(e,t){this.canvas=e,this.host=t}init(){let e=j(this.canvas);if(`error`in e)return this.error=e.error,!1;try{this.eng=new N(e.gl),this.studio=new a4(this.canvas,e.gl)}catch(e){return this.error=`The paint engine could not start on this graphics chip. `+e.message.slice(0,160),!1}return this.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.frozen=!0,this.error=`lost`}),this.canvas.addEventListener(`webglcontextrestored`,()=>location.reload()),new ResizeObserver(()=>this.resize()).observe(this.host),this.resize(),this.input(),requestAnimationFrame(e=>{this.last=e,this.loop(e)}),!0}resize(){this.W=this.host.clientWidth||1,this.H=this.host.clientHeight||1;let e=K.quality===`light`?1.5:2;this.dpr=Math.min(window.devicePixelRatio||1,e);let t=Math.max(Math.round(this.W*this.dpr),this.minBack?.w??1),n=Math.max(Math.round(this.H*this.dpr),this.minBack?.h??1);(this.back.w!==t||this.back.h!==n)&&(this.back={w:t,h:n},this.canvas.width=t,this.canvas.height=n,this.studio.renderer.setSize(t,n,!1)),this.canvas.style.width=t/this.dpr+`px`,this.canvas.style.height=n/this.dpr+`px`,this.bdKey=``,this.world&&this.fit(!1)}setMode(e){this.mode=e,this.bdKey=``,e===`bucket`?this.studio.brushClean=1:this.studio.brushClean=0}attach(e){this.session=e,this.show(e.world),this.studio.setFramed(!1),this.fit(!1)}show(e){this.world=e,this.studio.setWorld(e),this.bdKey=``}fitRect(){let e=this.world,t=this.inset,n=Math.max(60,this.W-t.l-t.r),r=Math.max(60,this.H-t.t-t.b),i=Math.min(n/e.w,r/e.h)*.965;return{w:e.w*i,h:e.h*i,x:t.l+(n-e.w*i)/2,y:t.t+(r-e.h*i)/2}}fit(e=!0){if(!this.world)return;let t=this.fitRect();e&&!K.reducedMotion?this.anim={from:{...this.view},to:t,t:0,d:.35}:(this.view=t,this.anim=null),this.bdKey=``}get zoom(){return this.world?this.view.w/this.fitRect().w:1}zoomAt(e,t,n){if(!this.world)return;this.anim=null;let r=this.view,i=this.fitRect(),a=C(r.w*e,i.w*.6,this.world.w*5),o=a/r.w;this.view={w:a,h:r.h*o,x:t-(t-r.x)*o,y:n-(n-r.y)*o},this.clampView()}clampView(){let e=this.view;e.x=C(e.x,70-e.w,this.W-70),e.y=C(e.y,70-e.h,this.H-70),this.bdKey=``,this.bus.emit(`pan`,void 0)}loop=e=>{if(requestAnimationFrame(this.loop),this.frozen)return;let t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,t>0&&(this.fps=D(this.fps,1/t,.05)),document.hidden)return;if(this.anim){let e=this.anim;e.t+=t/e.d;let n=e.t>=1?1:1-(1-e.t)**3;for(let t of[`x`,`y`,`w`,`h`])this.view[t]=D(e.from[t],e.to[t],n);this.bdKey=``,e.t>=1&&(this.anim=null)}this.extra?.(t);let n=this.world;n&&(n.tick(48),this.eng.begin(),this.eng.refresh(n.canvas),this.eng.refresh(n.palette)),this.broadcast&&this.broadcast(t),this.mode!==`idle`&&(this.studio.update(t,{mic:s4.level(),painting:!!this.drawing}),this.draw(t)),this.bus.emit(`frame`,t)};shot(e,t,n,r,i){let a=this.studio.shotCam(t,n/r,i);this.world&&(this.eng.begin(),this.eng.mips(this.world.canvas),this.eng.mips(this.world.palette)),this.studio.brushOn=this.lifted<1,this.studio.showHost(t>=4&&t!==6),this.studio.render(a,0,this.back.h-r,n,r),e.drawImage(this.canvas,0,0,n,r,0,0,n,r)}draw(e){let{W:t,H:n,dpr:r}=this,i=Math.round(t*r),a=Math.round(n*r),o=this.back.h-a,s=this.studio,c=this.eng.gl;if(s.showHost(this.mode===`custom`),this.mode===`easel`&&this.world&&!this.fly){let l=this.view,u=l.x<=0&&l.y<=0&&l.x+l.w>=t&&l.y+l.h>=n;this.bdT+=e;let d=[l.x|0,l.y|0,l.w|0,t,n,s.choiceKey.length,s.onAir].join(),f=this.bdT>(this.drawing?1e9:.12)&&!!s.room?.sky;u?(this.eng.begin(),c.bindFramebuffer(c.FRAMEBUFFER,null)):d!==this.bdKey||f||!this.backdrop?(this.bdT=0,s.brushOn=!1,this.eng.begin(),this.eng.mips(this.world.canvas),this.eng.mips(this.world.palette),s.render(s.easelCam(t,n,l),0,o,i,a),this.eng.begin(),this.backdrop=this.eng.grabScreen(this.backdrop,i,a,o),this.bdKey=d):(this.eng.begin(),this.eng.blit(this.backdrop,{x0:0,y0:o,x1:i,y1:o+a},[this.back.w,this.back.h]));let p=e=>({x0:e.x*r,x1:(e.x+e.w)*r,y0:this.back.h-(e.y+e.h)*r,y1:this.back.h-e.y*r});this.eng.begin(),this.eng.view(this.world.canvas,p(l),[this.back.w,this.back.h]),this.pal&&this.eng.view(this.world.palette,p(this.pal),[this.back.w,this.back.h],1)}else{this.world&&(this.eng.begin(),this.eng.mips(this.world.canvas),this.eng.mips(this.world.palette));let e=t/n,r=this.mode===`title`?s.titleCam(e):this.mode===`bucket`?s.bucketCam(e):s.roomCam(e,this.look.yaw,this.look.pitch);s.brushOn=this.mode===`bucket`;let c=this.mode===`custom`&&n>t;s.render(c?s.roomCam(t/(n*.5),this.look.yaw,this.look.pitch-.04):r,0,c?o+Math.round(a*.5):o,i,c?Math.round(a*.5):a)}}local(e){let t=this.host.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}hit(e,t){if(this.pal&&e>this.pal.x&&e<this.pal.x+this.pal.w&&t>this.pal.y&&t<this.pal.y+this.pal.h){let n=this.pal,r=Math.abs(((e-n.x)/n.w-.5)*2),i=Math.abs(((t-n.y)/n.h-.5)*2);return r**2.7+i**2.7<1?1:-1}return 0}toUnits(e,t,n){if(e===1){let e=this.pal;return[(t-e.x)/e.w*840,(n-e.y)/e.h*560]}let r=this.view;return[(t-r.x)/r.w*this.world.w,(n-r.y)/r.h*this.world.h]}press(e,t){return e.pointerType===`pen`&&e.pressure>0?C(e.pressure*1.05,.03,1):e.pointerType===`touch`&&e.pressure>0&&e.pressure!==.5&&e.pressure!==1?C(e.pressure,.15,1):K.mousePressure?C(.6-t*13e-5,.3,.6):.5}azimuth(e){if(!K.pencilAngle||e.pointerType!==`pen`)return;let t=e.azimuthAngle;if(t!==void 0&&e.altitudeAngle<1.45)return t+Math.PI/2;if(e.tiltX||e.tiltY)return Math.atan2(Math.tan(e.tiltY*Math.PI/180),Math.tan(e.tiltX*Math.PI/180))+Math.PI/2}input(){let e=this.canvas;e.style.touchAction=`none`,e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,e=>this.down(e)),e.addEventListener(`pointermove`,e=>this.move(e));for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>this.up(e,t===`pointercancel`));e.addEventListener(`pointerleave`,()=>{this.hover=null}),e.addEventListener(`wheel`,e=>{if(e.preventDefault(),this.mode!==`easel`)return;let t=this.local(e);if(e.shiftKey){let t=this.session?.set,n=this.session&&hu[this.session.tool];t&&n&&(t.size=C(t.size*(1-(e.deltaY||e.deltaX)*.0012),n.minSize,n.maxSize),this.session.bus.emit(`tool`,this.session.tool))}else e.ctrlKey||Math.abs(e.deltaY)>=Math.abs(e.deltaX)?this.zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),t.x,t.y):(this.view.x-=e.deltaX,this.clampView())},{passive:!1})}down(e){X.start();let t=this.local(e);e.pointerType===`pen`&&(this.penSeen=!0);try{this.canvas.setPointerCapture(e.pointerId)}catch{}if(this.pts.set(e.pointerId,{x:t.x,y:t.y,type:e.pointerType,t0:performance.now(),x0:t.x,y0:t.y,moved:0}),this.mode===`bucket`){this.bus.emit(`bucket`,{x:t.x/this.W,y:t.y/this.H,dx:0,dy:0,down:!0});return}if(this.mode!==`easel`||!this.world||this.paused)return;let n=[...this.pts.values()].filter(e=>e.type===`touch`).length,r=e.pointerType===`touch`&&(K.palmReject&&this.penSeen&&this.drawing||K.penOnly||K.palmReject&&this.penSeen&&(e.width>50||e.height>50));if(n>=2&&e.pointerType===`touch`){if(this.drawing&&performance.now()-(this.pts.get(this.drawing.id)?.t0??0)<260)this.world.strokeCancel(),this.finishDraw(!0);else if(this.drawing)return;this.startGesture(n);return}if(e.button===2||e.button===1||this.space||r&&!this.drawing){this.pan={x:t.x,y:t.y,id:e.pointerId};return}if(r||this.drawing||e.button!==0)return;let i=this.hit(t.x,t.y);if(i===-1||!this.session||this.world!==this.session.world)return;this.world.strokeStart(i,this.session.tool,this.session.set);let[a,o]=this.toUnits(i,t.x,t.y),s=this.press(e,0);this.drawing={id:e.pointerId,surf:i,t:e.timeStamp,p:s,x:a,y:o,hist:{x:a,y:o,p:s}},this.world.strokePoint({dt:0,x:a,y:o,p:s,a:this.azimuth(e)}),this.lifted=0,this.track(i,a,o),hu[this.session.tool].tap&&X.tap(this.session.tool,s),this.bus.emit(`stroke`,`start`)}track(e,t,n){let r=this.world;this.studio.brushAt(e,C(e?t/840:t/r.w),C(e?n/560:n/r.h),this.session?.set.angle??0,this.lifted),e===1&&(this.mixT=performance.now())}move(e){let t=this.local(e),n=this.pts.get(e.pointerId);if(e.pointerType!==`touch`&&(this.hover={...t,surf:+(this.hit(t.x,t.y)===1)}),!n)return;let r=t.x-n.x,i=t.y-n.y;if(n.moved+=Math.hypot(r,i),n.x=t.x,n.y=t.y,this.mode===`bucket`){this.bus.emit(`bucket`,{x:t.x/this.W,y:t.y/this.H,dx:r,dy:i,down:!0});return}if(this.mode===`room`||this.mode===`custom`){this.look.yaw=C(this.look.yaw-r*.0032,-1.35,1.35),this.look.pitch=C(this.look.pitch+i*.0032,-.6,.5);return}if(this.mode!==`easel`)return;if(this.gesture){this.moveGesture();return}if(this.pan?.id===e.pointerId){this.view.x+=r,this.view.y+=i,this.anim=null,this.clampView();return}let a=this.drawing;if(!a||a.id!==e.pointerId||!this.world||!this.session)return;let o=e.getCoalescedEvents?.()??[];for(let t of o.length?o:[e]){let e=this.local(t),[n,r]=this.toUnits(a.surf,e.x,e.y),i=Math.max(1,t.timeStamp-a.t),o=Math.hypot(n-a.x,r-a.y);if(o<.35)continue;let s=o/i*1e3,c=D(a.p,this.press(t,s),.35);a.p=c,this.world.strokePoint({dt:i,x:n,y:r,p:c,a:this.azimuth(t)}),a.t=t.timeStamp,a.x=n,a.y=r}this.track(a.surf,a.x,a.y);let s=this.world.runner;X.brush(this.session.tool,s?.currentSpeed??0,a.p,this.session.brushFill,a.surf?.4:a.x/this.world.w*2-1),this.bus.emit(`stroke`,`move`)}finishDraw(e=!1){if(!this.drawing)return;let t=this.drawing;this.drawing=null,e||this.world?.strokeEnd(),X.brushStop(),this.lifted=.5,this.world&&this.track(t.surf,t.x,t.y),setTimeout(()=>{this.drawing||(this.lifted=1)},900),this.bus.emit(`stroke`,`end`)}up(e,t=!1){let n=this.pts.get(e.pointerId);if(n){if(this.pts.delete(e.pointerId),this.mode===`bucket`)this.bus.emit(`bucket`,{x:n.x/this.W,y:n.y/this.H,dx:0,dy:0,down:!1});else if(this.mode===`room`&&n.moved<8&&!t){let e=this.studio.pick(n.x/this.W*2-1,1-n.y/this.H*2);e&&this.bus.emit(`pick`,e)}else if(this.pan?.id===e.pointerId&&(this.pan=null),this.gesture){let e=this.gesture;[...this.pts.values()].filter(e=>e.type===`touch`).length===0&&(!e.moved&&performance.now()-e.t<300&&this.bus.emit(e.n>=3?`tap3`:`tap2`,void 0),this.gesture=null)}else this.drawing?.id===e.pointerId&&this.finishDraw()}}startGesture(e){let t=[...this.pts.values()].filter(e=>e.type===`touch`).slice(0,2),n=(t[0].x+t[1].x)/2,r=(t[0].y+t[1].y)/2,i=this.gesture;this.anim=null,this.gesture={d:Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y)||1,cx:n,cy:r,v:{...this.view},n:Math.max(e,i?.n??0),t:i?.t??performance.now(),moved:i?.moved??!1}}moveGesture(){let e=this.gesture,t=[...this.pts.values()].filter(e=>e.type===`touch`).slice(0,2);if(t.length<2||!this.world)return;let n=(t[0].x+t[1].x)/2,r=(t[0].y+t[1].y)/2,i=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);if(!e.moved&&Math.abs(i-e.d)<9&&Math.hypot(n-e.cx,r-e.cy)<9)return;e.moved=!0;let a=this.fitRect(),o=C(e.v.w*i/e.d,a.w*.6,this.world.w*5),s=o/e.v.w;this.view={w:o,h:e.v.h*s,x:n-(e.cx-e.v.x)*s,y:r-(e.cy-e.v.y)*s},this.clampView()}get isDrawing(){return!!this.drawing}};function u4(e){if(e.k!==`stroke`)return 0;let t=0;for(let n=0;n<e.pts.length;n+=5)t+=e.pts[n];return t}function d4(e,t,n=700){let r=[],i=0,a=0;for(let o of e){let e=u4(o),s=Math.max(0,o.t-a),c=t?i+Math.min(s,n):Math.max(i,o.t);r.push({op:o,start:c,end:c+e,real:o.t}),i=c+e,a=Math.max(a,o.t+e)}return{items:r,duration:i+500}}var f4=e=>({canvas:e.slice(0,5),palette:e.slice(5,8),brush:e.slice(8)}),p4=[.25,.5,1,2,5,10,25,50,100],m4=class{doc;squeeze;world;time=0;speed=1;playing=!1;items=[];duration=0;idx=0;cur;busy=!1;focus={x:0,y:0};lastTool=`two`;onEnd;seeking=!1;seekTo=-1;constructor(e,t,n){this.doc=t,this.squeeze=n,this.world=new ee(e,t.w,t.h,t.unit,6e7,60),this.retime(n),this.focus={x:t.w/2,y:t.h/2}}retime(e){this.squeeze=e;let t=d4(this.doc.ops,e);this.items=t.items,this.duration=t.duration}get realTime(){if(!this.squeeze)return this.time;let e=this.items[Math.min(this.idx,this.items.length-1)];return e?e.real+Math.max(0,this.time-e.start):0}get opIndex(){return this.idx}play(){this.time>=this.duration-10?this.seek(0).then(()=>this.playing=!0):this.playing=!0}pause(){this.playing=!1}toggle(){this.playing?this.pause():this.play()}tick(e,t=700){if(!this.playing||this.busy)return;let n=Math.min(this.duration,this.time+Math.min(e,100)*this.speed),r=this.world.eng.dabs;for(;this.world.eng.dabs-r<t;){if(this.cur){if(!this.feed(n)){this.time=n;break}continue}let e=this.items[this.idx];if(!e||e.start>n){this.time=n;break}this.begin(e)}(this.cur||this.items[this.idx])&&(this.time=Math.max(this.time,this.cur?Math.min(n,this.cur.at):Math.min(n,this.items[this.idx].start))),this.time>=this.duration-1&&(this.playing=!1,this.time=this.duration,this.onEnd?.())}begin(e){let t=e.op;t.k===`stroke`?(this.lastTool=t.tool,this.cur={it:e,r:this.world.makeRunner(t),p:0,at:e.start}):(this.world.apply(t),this.idx++)}feed(e){let t=this.cur,n=t.it.op;for(this.world.eng.begin();t.p<n.pts.length;){let r=t.at+n.pts[t.p];if(r>e)return t.r.flush(),!1;t.at=r;let i=re(n.pts,t.p);t.r.add(i),n.surf===0&&(this.focus.x=i.x,this.focus.y=i.y),t.p+=5}return this.world.finishRunner(n,t.r),this.cur=void 0,this.idx++,!0}async seek(e){if(this.seekTo=Math.max(0,Math.min(this.duration,e)),!this.busy){this.busy=!0,this.seeking=!0;try{for(;this.seekTo>=0;){let e=this.seekTo;this.seekTo=-1,this.cur=void 0;let t=this.idx,n=e<this.time||(this.items[this.idx-1]?.end??0)>e,r=this.doc.cps.filter(t=>(this.items[t.i-1]?.end??0)<=e&&te(this.doc.ops,t.i)).sort((e,t)=>t.i-e.i)[0];(n||r&&r.i>this.idx+20)&&(r?(this.world.restore(f4(await Sy(r.blob))),t=r.i):(this.world.clearHistory(),this.world.eng.begin(),this.world.apply({k:`wipePalette`,t:0}),this.world.apply({k:`rinse`,t:0,keep:0}),t=0),this.idx=t,n=!1);let i=this.world.eng.dabs;for(;this.idx<this.items.length&&this.items[this.idx].end<=e&&(this.world.apply(this.items[this.idx].op),this.idx++,!(this.world.eng.dabs-i>1500&&(i=this.world.eng.dabs,await new Promise(e=>setTimeout(e)),this.seekTo>=0))););this.time=e}}finally{this.busy=!1,this.seeking=!1}}}opsSoFar(){return this.doc.ops.slice(0,this.idx)}dispose(){this.playing=!1,this.world.dispose()}},h4=e({Session:()=>y4}),g4=S.map((e,t)=>{let n=Math.PI*(.9+t/(S.length-1)*1.2);return{id:e.id,x:420+Math.cos(n)*840*.41,y:280+Math.sin(n)*560*.375}}),_4=(e,t,n)=>{let r=document.createElement(`canvas`);return r.width=t,r.height=n,r.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(e.buffer,e.byteOffset,e.byteLength),t,n),0,0),r},v4=(e,t=`image/jpeg`,n=.88)=>new Promise((r,i)=>e.toBlob(e=>e?r(e):i(Error(`Could not encode the picture`)),t,n)),y4=class e{eng;world;meta;tool=`two`;sets=Object.fromEntries(Object.keys(hu).map(e=>[e,v(e)]));region=`all`;cps=[];cpAt=0;cpBusy=!1;dirty=!1;saving;lastSave=0;lastEdit=0;bus=new p;brushFill=0;brushHex=`#cbb28a`;bucketDirt=0;bucketHex=`#b9cfcc`;limited=!1;squeezed=new Set;onPaintUse;constructor(e){this.eng=e}get set(){return this.sets[this.tool]}static unitFor(){let e=K.quality;if(e===`light`)return .6667;if(e===`standard`)return 1;if(e===`high`)return 1.5;let t=matchMedia(`(pointer: coarse)`).matches,n=Math.min(screen.width,screen.height)<500;return(navigator.deviceMemory??8)<=3?.6667:t&&n?.8333:1}bind(){this.world.onOp=e=>{this.dirty=!0,this.lastEdit=performance.now(),e.k===`stroke`&&e.surf===0&&(this.meta.strokes++,this.meta.tools[e.tool]=(this.meta.tools[e.tool]??0)+1),e.k!==`load`&&e.k!==`squeeze`||this.meta.colors.includes(e.name)||this.meta.colors.push(e.name),this.bus.emit(`op`,e)}}create(t){this.dispose();let n=e.unitFor();this.world=new ee(this.eng,t.format.w,t.format.h,n,n>1?38e7:n<1?9e7:2e8),this.meta={id:gu(`p`),name:t.name||`Untitled`,created:Date.now(),updated:Date.now(),w:t.format.w,h:t.format.h,unit:n,ms:0,strokes:0,colors:[],tools:{},status:`wip`,signed:!1,frame:`gold`,mode:t.mode,lesson:t.lesson,theme:t.theme,tag:t.tag,daily:t.daily},this.bind(),this.cps=[];let r=ne.find(e=>e.id===t.ground)??ne[0],i=t.coat?y(t.coat):null;this.world.prep(r.rgb,r.name,i?{mix:i.mix,amount:i.id===`liquidClear`?.22:.32,name:i.name}:void 0),this.world.clearHistory(),this.setOut(),this.lastSave=performance.now(),this.meta.colors=[],this.dirty=!1}setOut(e=S.map(e=>e.id)){for(let t of e)this.squeeze(t,!0)}squeeze(e,t=!1){let n=g4.find(t=>t.id===e),r=y(e),i=l.findIndex(t=>t.id===e),a=n?.x??840*(.36+i*.09),o=n?.y??280;this.world.squeeze(a,o,e===`white`?44:34,r.mix,r.name,r.kind===`medium`?2:5.5),t||this.squeezed.add(e)}async open(e){let t=await G.get(`paintings`,e),n=await G.get(`paintdata`,e);if(!t||!n)return!1;let r=JSON.parse(new TextDecoder().decode(await by(n.ops))),i=f4(await Sy(n.snap));return this.load({...t},r,n.cps,i),!0}load(e,t,n,r){this.dispose(),this.world=new ee(this.eng,e.w,e.h,e.unit,e.unit>1?38e7:e.unit<1?9e7:2e8),this.world.restore(r),this.world.ops=t,this.world.time=e.ms,this.meta=e,this.cps=n,this.bind(),this.dirty=!1,this.lastSave=performance.now(),this.cpAt=t.length}async branch(e,t,n,r,i){let a=await t.snapshot(),o={...e,id:gu(`p`),name:`${e.name} (branch)`,created:Date.now(),updated:Date.now(),ms:i,strokes:n.filter(e=>e.k===`stroke`&&e.surf===0).length,status:`wip`,signed:!1,sold:void 0,episode:void 0,thumb:void 0};this.load(o,structuredClone(n),r.filter(e=>e.i<=n.length),a),this.dirty=!0,await this.save()}pick(e){e!==this.tool&&(this.world.strokeEnd(),this.tool=e,this.world.rinse(0),this.brushFill=0,this.bus.emit(`tool`,e))}loadColor(e,t){let n=this.set,r=hu[this.tool];if(this.onPaintUse&&!this.onPaintUse(.35))return;let i=e;n.thinner>0&&(i={k:e.k.map(e=>e*(1-n.thinner*.35)),s:e.s*(1-n.thinner*.35),fluid:Math.min(1,e.fluid+n.thinner*.7)}),i={...i,fluid:C(i.fluid+(n.wetness-.5)*.6)},this.world.load(i,t,this.tool,n.load*r.cap,0,this.region===`left`?[0,.5]:this.region===`right`?[.5,1]:[0,1])}rinse(e){this.world.rinse(e),this.bucketDirt=Math.min(1,this.bucketDirt+(1-e)*this.brushFill*.08)}async brushMix(){let e=(await this.eng.packReservoir(this.world.brush)).map(e=>new Uint16Array(e.buffer,e.byteOffset,e.byteLength/2)),t=0,n=0,r=0,i=0,a=0,o=0;for(let s=0;s<e[0].length;s+=2)t+=M(e[0][s]),n+=M(e[0][s+1]),r+=M(e[1][s]),i+=M(e[1][s+1]),a+=M(e[2][s]),o+=M(e[2][s+1]);let s=e[0].length/2;if(a/s<.04)return null;let c={k:[t/a,n/a,r/a],s:i/a,fluid:o/a};return{mix:c,hex:f(d(c)),amount:a/s}}async readBrush(){let e=await this.eng.brushPreview(this.world.brush,hu[this.tool].cap),t=0,n=0,r=0,i=0,a=0;for(let o=0;o<e.length;o+=4){let s=e[o+3];t+=s,n+=e[o]*s,r+=e[o+1]*s,i+=e[o+2]*s,a+=s}return this.brushFill=t/(e.length/4)/255,a>0&&(this.brushHex=f([n/a,r/a,i/a].map(Math.round))),e}tick(e){this.world&&!this.world.runner&&(this.dirty&&e-this.lastSave>22e3&&e-this.lastEdit>1800&&this.save(),this.world.ops.length-this.cpAt>60&&e-this.lastEdit>700&&!this.cpBusy&&!this.saving&&this.checkpoint())}async checkpoint(){this.cpBusy=!0;try{let e=this.world,t=e.ops.length,n=e.time,r=await e.snapshot();if(this.cpAt=t,e!==this.world)return;this.cps.push({i:t,t:n,blob:await xy([...r.canvas,...r.palette,...r.brush])}),this.cps.length>14&&(this.cps=this.cps.filter((e,t)=>t%2==1||t>11))}finally{this.cpBusy=!1}}thumbCanvas(e=640){let t=this.eng.thumb(this.world.canvas,e);return _4(t.d,t.w,t.h)}save(){if(this.saving)return this.saving.then(()=>this.dirty?this.save():void 0);let e=this.world,t=this.meta;return!e||!t?Promise.resolve():this.saving=(async()=>{try{e.strokeEnd(),this.dirty=!1,t.updated=Date.now(),t.ms=e.time;let n=this.thumbCanvas(),r=await e.snapshot(),i=JSON.stringify(e.ops);t.thumb=await v4(n);let a={id:t.id,snap:await xy([...r.canvas,...r.palette,...r.brush]),ops:await yy([i]),cps:this.cps};await G.put(`paintdata`,a),await G.put(`paintings`,t),await G.put(`kv`,t.id,`last`),this.lastSave=performance.now(),this.bus.emit(`saved`,t)}catch(e){this.dirty=!0,this.lastSave=performance.now(),this.bus.emit(`error`,e?.name===`QuotaExceededError`?`Your device is out of storage. Export or delete something to keep saving.`:`This painting could not be saved just now. It will try again.`)}finally{this.saving=void 0}})()}fullCanvas(){return _4(this.eng.pixels(this.world.canvas),this.world.canvas.w,this.world.canvas.h)}dispose(){this.world?.dispose(),this.world=void 0}},b4={wood:{a:`#4a2c17`,b:`#f6e7c1`,c:`#f2a21b`},forest:{a:`#12382a`,b:`#f6e7c1`,c:`#e3b34a`},sunset:{a:`#7c2f35`,b:`#fff0d2`,c:`#f7a83b`},minimal:{a:`#17130f`,b:`#fff8e8`,c:`#d9c9a4`}},x4=6.5,S4=class{cfg;w;h;src;canvas=document.createElement(`canvas`);ctx;phase=`standby`;phaseT=0;t=0;last;prev=document.createElement(`canvas`);fade=1;grain=[];lt;title=``;dedication=``;lines;vig;onPhase;constructor(e,t,n,r){this.cfg=e,this.w=t,this.h=n,this.src=r,this.canvas.width=this.prev.width=t,this.canvas.height=this.prev.height=n,this.ctx=this.canvas.getContext(`2d`,{alpha:!1}),this.makeGrain(),this.ctx.fillStyle=`#000`,this.ctx.fillRect(0,0,t,n)}setPhase(e){this.phase=e,this.phaseT=0,this.onPhase?.(e)}lowerThird(e,t,n=6){this.lt={a:e,b:t,t:0,d:n}}get S(){return Math.min(this.w,this.h)/720}frame(e,t){let{ctx:n,w:r,h:i}=this;this.t+=e,this.phaseT+=e,n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.globalCompositeOperation=`source-over`,this.phase===`black`||this.phase===`standby`?(n.fillStyle=`#0c0907`,n.fillRect(0,0,r,i),this.phase===`standby`&&this.standby()):this.phase===`titles`?(this.titles(this.phaseT),this.phaseT>6.5&&(this.snap(),this.setPhase(`show`),this.last=void 0,this.cfg.lowerThirds&&this.lowerThird(this.cfg.host||`Your host`,this.title,6.5))):this.phase===`credits`?this.credits(this.phaseT):(this.last!==t&&(this.last!==void 0&&this.snap(),this.last=t,this.fade=0),this.src.shot(n,t,r,i,this.t),n.setTransform(1,0,0,1,0,0),this.fade=Math.min(1,this.fade+e/.55),this.fade<1&&(n.globalAlpha=1-s(0,1,this.fade),n.drawImage(this.prev,0,0),n.globalAlpha=1),this.cfg.webcam===`pip`&&c4.on&&t!==5&&this.pip(),this.overlays(e)),this.filter()}snap(){this.prev.getContext(`2d`).drawImage(this.canvas,0,0)}font(e,t=!0){this.ctx.font=t?`400 ${e}px Caprasimo, Georgia, serif`:`600 ${e}px Cabin, system-ui, sans-serif`}cover(e,t,n,r,i,a=1,o=.5,s=.5){let c=e.naturalWidth||e.videoWidth||e.width,l=e.naturalHeight||e.videoHeight||e.height;if(!c)return;let u=Math.max(r/c,i/l)*a,d=r/u,f=i/u;this.ctx.drawImage(e,(c-d)*o,(l-f)*s,d,f,t,n,r,i)}drawHost(e){this.cover(e,0,0,this.w,this.h)}pip(){let{ctx:e,S:t}=this,n=78*t,r=this.w-n-34*t,i=this.h-n-34*t;e.save(),e.beginPath(),e.arc(r,i,n,0,7),e.clip(),this.cover(c4.video,r-n,i-n,n*2,n*2),e.restore(),e.lineWidth=5*t,e.strokeStyle=b4[this.cfg.graphics].b,e.beginPath(),e.arc(r,i,n,0,7),e.stroke()}fit(e,t,n,r=!0){this.font(n,r);let i=this.ctx.measureText(e).width;i>t&&this.font(n*t/i,r)}wrap(e,t){let n=[];for(let r of e.split(`
`)){let e=``;for(let i of r.split(` `)){let r=e?e+` `+i:i;this.ctx.measureText(r).width>t&&e?(n.push(e),e=i):e=r}n.push(e)}return n}overlays(e){let{ctx:t,S:n,w:r,h:i}=this,a=b4[this.cfg.graphics];if(this.lt){let o=this.lt;o.t+=e;let c=s(0,.5,o.t)*(1-s(o.d-.5,o.d,o.t));if(o.t>o.d)this.lt=void 0;else if(c>0){t.save();let e=36*n,s=22*n;this.font(e);let l=t.measureText(o.a).width;this.font(s,!1);let u=Math.min(r-80*n,Math.max(l,t.measureText(o.b).width)+56*n),d=44*n-(1-c)*(u+60*n),f=o.b?92*n:62*n,p=i-f-46*n;t.fillStyle=a.a,this.brushBar(d,p,u,f),t.fillStyle=a.c,this.brushBar(d,p+f-7*n,u*c,7*n),t.fillStyle=a.b,t.textBaseline=`alphabetic`,this.fit(o.a,u-44*n,e),t.fillText(o.a,d+24*n,p+43*n),o.b&&(this.fit(o.b,u-44*n,s,!1),t.fillText(o.b,d+25*n,p+72*n)),t.restore()}}if(this.cfg.bug&&this.src.logo){t.globalAlpha=.55;let e=104*n;t.drawImage(this.src.logo,r-e-26*n,22*n,e,e*.667),t.globalAlpha=1}}brushBar(e,t,n,r){let i=this.ctx;i.beginPath(),i.moveTo(e,t),i.lineTo(e+n,t);for(let a=0;a<=8;a++)i.lineTo(e+n+(Math.sin(a*12.9)*.5+.5)*r*.18,t+r*a/8);i.lineTo(e,t+r);for(let n=8;n>=0;n--)i.lineTo(e-(Math.sin(n*7.7)*.5+.5)*r*.08,t+r*n/8);i.closePath(),i.fill()}showName(e,t,n,r){let{ctx:i,S:a}=this,o=b4[this.cfg.graphics];if(/^happy little studio$/i.test(this.cfg.show.trim())&&this.src.logo){let o=Math.min(r,560*a),s=o*.667;return i.globalAlpha=n,i.drawImage(this.src.logo,e-o/2,t-s/2,o,s),i.globalAlpha=1,s/2}i.globalAlpha=n,this.font(78*a);let s=this.wrap(this.cfg.show||`My Painting Show`,r);return i.textAlign=`center`,i.fillStyle=o.b,i.shadowColor=`rgba(0,0,0,.55)`,i.shadowOffsetY=4*a,i.shadowBlur=0,s.forEach((n,o)=>{this.fit(n,r,78*a),i.fillText(n,e,t+(o-(s.length-1)/2)*82*a+24*a)}),i.shadowColor=`transparent`,i.globalAlpha=1,s.length*44*a}subtitle(e,t){let{ctx:n,S:r,w:i}=this,a=b4[this.cfg.graphics];n.globalAlpha=t,n.textAlign=`center`,n.fillStyle=a.b,this.font(30*r,!1),this.cfg.host&&n.fillText(`With ${this.cfg.host}`,i/2,e),this.font(23*r,!1),n.fillStyle=a.c,n.fillText(`Season ${this.cfg.season}, Episode ${this.cfg.episode}`,i/2,e+38*r),n.fillStyle=a.b,this.fit(`“${this.title}”`,i*.86,36*r),n.fillText(`“${this.title}”`,i/2,e+84*r),this.dedication&&(this.font(20*r,!1),n.fillText(this.dedication,i/2,e+120*r)),n.globalAlpha=1,n.textAlign=`left`}titles(e){let{ctx:t,w:n,h:r,S:i}=this,a=b4[this.cfg.graphics],o=1-s(6,x4,e);if(t.fillStyle=`#0c0907`,t.fillRect(0,0,n,r),this.cfg.intro===`tape`&&e<1){[`#c0c0c0`,`#c0c000`,`#00c0c0`,`#00c000`,`#c000c0`,`#c00000`,`#0000c0`].forEach((e,i)=>{t.fillStyle=e,t.fillRect(n*i/7,0,n/7+1,r)}),t.fillStyle=`#101010`,t.fillRect(n*.3,r*.44,n*.4,r*.12),t.fillStyle=`#eee`,t.textAlign=`center`,this.font(26*i,!1),t.fillText(`PLEASE STAND BY`,n/2,r*.5+9*i),t.textAlign=`left`;return}if(this.cfg.intro===`sunrise`){let a=t.createLinearGradient(0,0,0,r);a.addColorStop(0,`#31436e`),a.addColorStop(.55,`#d9775b`),a.addColorStop(1,`#f5c46a`),t.fillStyle=a,t.fillRect(0,0,n,r);let o=D(r*.95,r*.5,s(0,4,e)),c=t.createRadialGradient(n/2,o,10,n/2,o,420*i);c.addColorStop(0,`rgba(255,240,190,1)`),c.addColorStop(.18,`rgba(255,214,130,.75)`),c.addColorStop(1,`rgba(255,180,90,0)`),t.fillStyle=c,t.fillRect(0,0,n,r),[`#5b4a72`,`#3b3f58`,`#1c3a31`,`#0f2219`].forEach((a,o)=>{t.fillStyle=a,t.beginPath(),t.moveTo(0,r);for(let a=0;a<=n;a+=14)t.lineTo(a,r*(.66+o*.075)-Math.sin(a/(150*i+o*40)+o*2+e*.03*o)*(46-o*6)*i-Math.abs(Math.sin(a/(47*i)+o))*(o===0?46:12)*i);t.lineTo(n,r),t.fill()})}else this.cfg.intro===`card`?(t.fillStyle=a.a,t.fillRect(0,0,n,r),t.strokeStyle=a.c,t.lineWidth=6*i,t.strokeRect(34*i,34*i,n-68*i,r-68*i),t.lineWidth=2*i,t.strokeRect(48*i,48*i,n-96*i,r-96*i)):this.src.art&&(this.cover(this.src.art,0,0,n,r,1.04+e*.012,.62,.5),t.fillStyle=`rgba(16,10,5,.52)`,t.fillRect(0,0,n,r));if(this.cfg.intro===`brush`){let o=[a.a,`#2d7f86`,`#e6694f`,a.c,a.a];t.save(),t.translate(n/2,r*.44),t.rotate(-.05),o.forEach((r,a)=>{let o=s(.1+a*.16,1+a*.16,e),c=n*1.3,l=(a-2)*74*i;t.fillStyle=r,t.globalAlpha=a===0||a===4?.95:.88,o>0&&this.brushBar(a%2?c/2-c*o:-c/2,l-40*i,c*o,82*i)}),t.restore(),t.globalAlpha=1}let c=s(.7,1.7,e)*o;this.showName(n/2,r*.4,c,n*.84),this.subtitle(r*.72,s(1.6,2.5,e)*o),o<1&&(t.globalAlpha=1-o,t.fillStyle=`#0c0907`,t.fillRect(0,0,n,r),t.globalAlpha=1),e<.4&&(t.globalAlpha=1-e/.4,t.fillStyle=`#0c0907`,t.fillRect(0,0,n,r),t.globalAlpha=1)}credits(e){let{ctx:t,w:n,h:r,S:i}=this,a=b4[this.cfg.graphics],o=this.src.painting?.();t.fillStyle=`#0c0907`,t.fillRect(0,0,n,r),o&&(t.globalAlpha=s(0,1,e),this.cover(o,0,0,n,r,1.1-e*.008),t.globalAlpha=1),t.fillStyle=`rgba(14,9,5,${.66*s(0,1.2,e)})`,t.fillRect(0,0,n,r),t.textAlign=`center`,t.fillStyle=a.b;let c=this.cfg.credits.replaceAll(`{host}`,this.cfg.host||`your host`).replaceAll(`{title}`,this.title).replaceAll(`{show}`,this.cfg.show);this.font(30*i,!1);let l=[this.cfg.show,`“${this.title}”`,``,...this.wrap(c,n*.8),...this.dedication?[``,this.dedication]:[]],u=48*i,d=D(r*.92,r*.5-l.length*u/2,s(0,9*.6,e));l.forEach((r,o)=>{o<2?(t.fillStyle=o?a.b:a.c,this.fit(r,n*.84,(o?34:46)*i)):(t.fillStyle=a.b,this.font(26*i,!1)),t.globalAlpha=s(.4+o*.12,1.2+o*.12,e),t.fillText(r,n/2,d+o*u)}),t.globalAlpha=1,t.textAlign=`left`;let f=s(8,9,e);f>0&&(t.fillStyle=`rgba(0,0,0,${f})`,t.fillRect(0,0,n,r))}standby(){let{ctx:e,w:t,h:n,S:r}=this;this.src.art&&(this.cover(this.src.art,0,0,t,n,1.05,.62),e.fillStyle=`rgba(12,8,4,.6)`,e.fillRect(0,0,t,n)),e.fillStyle=`#f6e7c1`,e.textAlign=`center`,this.font(44*r),e.fillText(`Coming up next`,t/2,n/2),e.textAlign=`left`}makeGrain(){for(let e=0;e<4;e++){let e=document.createElement(`canvas`);e.width=e.height=192;let t=e.getContext(`2d`),n=t.createImageData(192,192);for(let e=0;e<n.data.length;e+=4){let t=128+(Math.random()-.5)*120;n.data[e]=n.data[e+1]=n.data[e+2]=t,n.data[e+3]=70}t.putImageData(n,0,0),this.grain.push(e)}}filter(){let e=this.cfg.filter,{ctx:t,w:n,h:r}=this;if(e!==`none`){if(e===`mono`&&(t.globalCompositeOperation=`saturation`,t.fillStyle=`#808080`,t.fillRect(0,0,n,r),t.globalCompositeOperation=`source-over`),(e===`kodak`||e===`broadcast`||e===`vhs`)&&(t.globalCompositeOperation=`soft-light`,t.fillStyle=e===`kodak`?`rgba(255,176,84,.34)`:e===`vhs`?`rgba(120,150,255,.16)`:`rgba(255,196,130,.2)`,t.fillRect(0,0,n,r),t.globalCompositeOperation=`source-over`),e===`vhs`||e===`broadcast`){if(!this.lines){this.lines=document.createElement(`canvas`),this.lines.width=4,this.lines.height=4;let e=this.lines.getContext(`2d`);e.fillStyle=`rgba(0,0,0,.16)`,e.fillRect(0,0,4,2)}if(t.globalAlpha=e===`vhs`?.9:.28,t.fillStyle=t.createPattern(this.lines,`repeat`),t.fillRect(0,0,n,r),t.globalAlpha=1,e===`vhs`){let e=this.t*60%(r*1.6);t.globalAlpha=.5,t.drawImage(this.canvas,0,e,n,8,7,e,n,8),t.fillStyle=`rgba(255,255,255,.05)`,t.fillRect(0,e-20,n,34),t.globalAlpha=1}}t.globalCompositeOperation=`overlay`,t.globalAlpha=e===`vhs`?.9:.55,t.fillStyle=t.createPattern(this.grain[Math.floor(this.t*12)%4],`repeat`),t.save(),t.scale(1.6,1.6),t.fillRect(0,0,n/1.6,r/1.6),t.restore(),t.globalAlpha=1,t.globalCompositeOperation=`source-over`,this.vig||(this.vig=t.createRadialGradient(n/2,r/2,Math.min(n,r)*.45,n/2,r/2,Math.hypot(n,r)*.56),this.vig.addColorStop(0,`rgba(0,0,0,0)`),this.vig.addColorStop(1,`rgba(20,8,0,.42)`)),t.fillStyle=this.vig,t.fillRect(0,0,n,r)}}},C4={1:`Main canvas`,2:`Detail`,3:`Palette`,4:`Studio`,5:`Host`,6:`Masterpiece`},w4={1:7,2:7,3:4,4:5,5:6,6:6},T4={1:48,2:26,3:14,4:7,5:10,6:999},E4=class{opts;shot=1;since=0;auto=!0;want=null;lastWide=0;lastHost=0;fine=0;broad=0;cuts=0;lastStroke=-99;hold=0;locked=!1;onCut;now=0;constructor(e={host:!0}){this.opts=e}reset(e){this.now=e,this.shot=1,this.since=e,this.want=null,this.lastWide=e,this.lastHost=e,this.fine=this.broad=0,this.locked=!1,this.cuts=0}manual(e,t){this.now=t,this.cut(e,`manual`),this.hold=t+20}cut(e,t){e!==this.shot&&(this.shot=e,this.since=this.now,this.want=null,this.cuts++,e===4&&(this.lastWide=this.now),e===5&&(this.lastHost=this.now),this.onCut?.(e,t))}ask(e,t){(!this.want||t>=this.want.w)&&(this.want={s:e,at:this.now,w:t})}notify(e,t){if(this.now=t,!this.locked)switch(e.kind){case`finish`:this.locked=!0,this.cut(6,`finish`);return;case`sign`:this.auto&&(this.want={s:2,at:t,w:5});break;case`palette`:this.ask(3,3);break;case`clean`:t-this.lastWide>25&&this.ask(4,2);break;case`stroke`:this.lastStroke=t,e.tool===`liner`||e.tool===`filbert`||e.tool===`knife`&&e.size<.7||e.tool===`fan`&&e.size<.6?(this.fine+=1,this.broad=Math.max(0,this.broad-1)):(this.broad+=1,this.fine=Math.max(0,this.fine-1)),this.shot===3||this.shot===4||this.shot===5?this.ask(this.fine>3?2:1,4):this.fine>=5&&this.shot!==2?this.ask(2,1):this.broad>=3&&this.shot===2&&this.ask(1,1);break;case`talk`:this.opts.host&&t-this.lastStroke>5&&t-this.lastHost>40&&this.ask(5,2)}}tick(e){if(this.now=e,this.locked||!this.auto||e<this.hold)return;let t=e-this.since;this.want&&e-this.want.at>12&&(this.want=null),this.want&&this.want.s===this.shot&&(this.want=null),this.want&&t>=w4[this.shot]*(this.want.w>=4?.6:1)?this.cut(this.want.s,`activity`):t>T4[this.shot]&&(this.shot===1?e-this.lastWide>90?this.cut(4,`variety`):e-this.lastStroke<6?this.cut(2,`variety`):this.opts.host&&e-this.lastHost>70&&this.cut(5,`variety`):this.cut(1,`return`))}},e3={EBML:440786851,Segment:408125543,SeekHead:290298740,Info:357149030,Tracks:374648427,Cluster:524531317,Cues:475249515,Timecode:231,SimpleBlock:163,BlockGroup:160,Duration:17545,Scale:2807729,Tags:307544935,Void:236},t3=-1;function n3(e,t,n){let r=e[t];if(!r)return[NaN,0];let i=Math.clz32(r)-23,a=n?r:r&(1<<8-i)-1,o=!n&&a===(1<<8-i)-1;for(let n=1;n<i;n++)a=a*256+e[t+n],e[t+n]!==255&&(o=!1);return[o?t3:a,i]}var r3=e=>{let t=[];for(;e;)t.unshift(e&255),e=Math.floor(e/256);return t},i3=e=>[1,...a3(e,7)],a3=(e,t)=>{let n=Array(t).fill(0);for(let r=t-1;r>=0;r--)n[r]=e%256,e=Math.floor(e/256);return n},o3=(e,t)=>[...r3(e),...i3(t.length),...Array.from(t)],s3=(e,t)=>[...r3(e),136,...a3(t,8)],c3=(e,t)=>{let n=new Uint8Array(8);return new DataView(n.buffer).setFloat64(0,t),[...r3(e),136,...n]};async function l3(e){let t=new Uint8Array,n=0,r=async(r,i)=>((r<n||r+i>n+t.length)&&(n=r,t=new Uint8Array(await e.slice(r,r+Math.max(1048576,i)).arrayBuffer())),r-n),i={clusters:[],firstCluster:0,lastTime:0,scale:1e6,end:e.size},a=0,o=0,s=!1;for(;a<e.size-4;){let n=await r(a,16),[c,l]=n3(t,n,!0);if(!l||Number.isNaN(c))break;let[u,d]=n3(t,n+l,!1);if(!d)break;let f=a+l+d;if(c===e3.Segment)a=f;else if(c===e3.Cluster)i.clusters.length||(i.firstCluster=a),i.clusters.push({pos:a,time:0,body:f,sized:u!==t3}),s=!0,a=f;else{if(u===t3||f+u>e.size){i.end=a;break}if(s&&c===e3.Timecode){let e=await r(f,u);o=0;for(let n=0;n<u;n++)o=o*256+t[e+n];i.clusters[i.clusters.length-1].time=o}else if(s&&c===e3.SimpleBlock){let e=await r(f,4),[,n]=n3(t,e,!1),a=(t[e+n]<<8|t[e+n+1])<<16>>16;i.lastTime=Math.max(i.lastTime,o+a)}else if(c===e3.EBML||c===e3.Info||c===e3.Tracks){let e=await r(a,l+d+u),n=t.slice(e,e+l+d+u);c===e3.EBML?i.ebml=n:c===e3.Info?i.info=n.slice(l+d):i.tracks=n}a=f+u}}return i}async function u3(e){let t=await l3(e);if(!t.ebml||!t.info||!t.tracks||!t.clusters.length)return e;let n=[],r=0,i=t.info;for(;r<i.length;){let[e,t]=n3(i,r,!0),[a,o]=n3(i,r+t,!1);if(!t||!o)break;e!==e3.Duration&&e!==e3.Void&&n.push(...i.subarray(r,r+t+o+a)),r+=t+o+a}n.push(...c3(e3.Duration,t.lastTime+33));let a=o3(e3.Info,n),o=Array.from(t.tracks),s=(e,t,n)=>o3(e3.SeekHead,[[e3.Info,e],[e3.Tracks,t],[e3.Cues,n]].flatMap(([e,t])=>o3(19899,[...o3(21419,r3(e)),...s3(21420,t)]))),c=s(0,0,0).length,l=c+a.length+o.length,u=l-t.firstCluster,d=[];t.clusters.forEach((n,r)=>{let i=t.clusters[r+1]?.pos??t.end;n.sized||n.body-n.pos!==12?d.push(e.slice(n.pos,i)):d.push(new Blob([new Uint8Array([...r3(e3.Cluster),...i3(i-n.body)])]),e.slice(n.body,i))});let f=l+(t.end-t.firstCluster),p=o3(e3.Cues,t.clusters.flatMap(e=>o3(187,[...s3(179,e.time),...o3(183,[...s3(247,1),...s3(241,e.pos+u)])]))),m=f+p.length,h=new Uint8Array([...t.ebml,...r3(e3.Segment),...i3(m),...s(c,c+a.length,f),...a,...o]);return new Blob([h,...d,new Uint8Array(p)],{type:e.type||`video/webm`})}var d3=[`video/mp4;codecs=avc1.42E01F,mp4a.40.2`,`video/mp4;codecs=avc1,mp4a.40.2`,`video/webm;codecs=vp9,opus`,`video/webm;codecs=vp8,opus`,`video/webm`,`video/mp4`],f3=[`audio/mp4;codecs=mp4a.40.2`,`audio/webm;codecs=opus`,`audio/webm`,`audio/mp4`],p3=e=>typeof MediaRecorder<`u`&&MediaRecorder.isTypeSupported(e),m3=()=>typeof MediaRecorder<`u`&&`captureStream`in HTMLCanvasElement.prototype&&d3.some(p3);function h3(){let e=[],t=d3.find(e=>e.startsWith(`video/mp4;codecs=avc1`)&&p3(e)),n=d3.find(e=>e.startsWith(`video/webm`)&&p3(e));return t&&e.push({mime:t,label:`MP4`}),n&&e.push({mime:n,label:`WebM`}),!e.length&&p3(`video/mp4`)&&e.push({mime:`video/mp4`,label:`MP4`}),e}var g3=e=>e.includes(`mp4`)?e.startsWith(`audio`)?`m4a`:`mp4`:`webm`,_3=e=>Math.round((e.quality===`1080p`?9e6:5e6)*{small:.5,good:1,best:1.7}[e.bitrate]),v3=e=>{let t=e.quality===`1080p`?1080:720;return e.aspect===`16:9`?[t/9*16,t]:e.aspect===`4:3`?[t/3*4,t]:e.aspect===`1:1`?[t,t]:[t,t/9*16]},y3=class{state=`idle`;ep;rec;nar;seq=0;nseq=0;t0=0;acc=0;writes=[];failed=``;onError;bytes=0;get elapsed(){return this.acc+(this.state===`recording`?performance.now()-this.t0:0)}async start(e,t,n,r,i=!0){if(this.state!==`idle`)throw Error(`Already recording`);let a=e.captureStream(n.fps);i&&(await X.start(),X.dest?.stream.getAudioTracks().forEach(e=>a.addTrack(e))),this.ep=t,t.mime=r.split(`;`)[0],this.seq=this.nseq=0,this.acc=0,this.failed=``,this.bytes=0,this.writes=[],await G.put(`episodes`,t);let o=this.rec=new MediaRecorder(a,{mimeType:r,videoBitsPerSecond:_3(n),audioBitsPerSecond:16e4});o.ondataavailable=e=>{e.data.size&&this.store(`video`,this.seq++,e.data)},o.onerror=()=>this.fail(`The recorder stopped unexpectedly. Everything up to that moment is saved.`);let s=f3.find(p3);n.narrationTrack&&i&&s4.stream&&s?(this.nar=new MediaRecorder(s4.stream,{mimeType:s}),t.narration=s.split(`;`)[0],this.nar.ondataavailable=e=>{e.data.size&&this.store(`narration`,this.nseq++,e.data)},this.nar.start(4e3)):this.nar=void 0,o.start(2e3),this.t0=performance.now(),this.state=`recording`}store(e,t,n){this.bytes+=n.size;let r=this.ep;r.size=this.bytes,r.duration=this.elapsed/1e3,r.heartbeat=Date.now();let i=G.put(`chunks`,{ep:r.id,track:e,seq:t,data:n}).then(()=>{if(t%5==0)return G.put(`episodes`,r)}).catch(()=>this.fail(`Your device ran out of storage space. The episode is saved up to this point.`));this.writes.push(i),this.writes.length>40&&this.writes.splice(0,20)}fail(e){this.failed||(this.failed=e,this.onError?.(e))}pause(){this.state===`recording`&&(this.acc=this.elapsed,this.state=`paused`,this.rec?.pause(),this.nar?.state===`recording`&&this.nar.pause())}resume(){this.state===`paused`&&(this.rec?.resume(),this.nar?.state===`paused`&&this.nar.resume(),this.t0=performance.now(),this.state=`recording`)}async stop(){let e=this.ep;e.duration=this.elapsed/1e3,this.acc=this.elapsed,this.state=`saving`;let t=e=>new Promise(t=>{if(!e||e.state===`inactive`)return t();e.onstop=()=>t(),e.stop()});return await Promise.all([t(this.rec),t(this.nar)]),await Promise.all(this.writes),await b3(e),this.rec=this.nar=void 0,this.state=`idle`,e}};async function b3(e,t=!1){let n=await G.chunks(e.id,`video`);if(!n.length){await G.del(`episodes`,e.id);return}let r=new Blob(n,{type:e.mime});if(e.mime.includes(`webm`))try{r=await u3(r),e.seekable=!0}catch{}try{await G.put(`chunks`,{ep:e.id,track:`final`,seq:0,data:r}),await G.del(`chunks`,IDBKeyRange.bound([e.id,`video`,-1],[e.id,`video`,1e12]))}catch{}e.size=r.size,e.status=t?`recovered`:`done`,await G.put(`episodes`,e)}async function x3(e){let t=await G.chunks(e.id,`final`);if(t.length)return new Blob(t,{type:e.mime});let n=await G.chunks(e.id,`video`);if(!n.length)return null;let r=new Blob(n,{type:e.mime});return e.mime.includes(`webm`)?u3(r).catch(()=>r):r}async function S3(e){if(!e.narration)return null;let t=await G.chunks(e.id,`narration`);if(!t.length)return null;let n=new Blob(t,{type:e.narration});return e.narration.includes(`webm`)?u3(n).catch(()=>n):n}async function C3(e){await G.delChunks(e),await G.del(`episodes`,e)}async function w3(){let e=await G.all(`episodes`),t=[];for(let n of e)n.status===`recording`&&Date.now()-n.heartbeat>12e3&&(await b3(n,!0),n.size&&t.push(n));return t}async function T3(e){let t=await fy(),n=(_3(e)+16e4)/8;return{...t,perMinute:n*60,minutes:t.quota?t.free/(n*60):1/0}}var E3=class{stage;state=`off`;comp;rec=new y3;director=new E4;bus=new p;acc=0;t=0;session;art;logo;cancel=!1;sid=0;constructor(e){this.stage=e,this.director.onCut=e=>{this.bus.emit(`shot`,e),(e===3||e===1)&&X.relay()},this.rec.onError=e=>{this.bus.emit(`error`,e),this.state===`live`&&this.end(!0)},document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`live`&&(this.pause(),this.bus.emit(`error`,`Recording paused while you were away.`))})}set(e){this.state=e,this.bus.emit(`state`,e)}get active(){return this.state!==`off`}get elapsed(){return this.rec.elapsed/1e3}makeComp(e,t=``){let[n,r]=v3(K.show),i=new S4({...K.show},n,r,{shot:(e,t,n,r)=>{t===5&&K.show.webcam!==`off`&&c4.on?i.drawHost(c4.video):this.stage.shot(e,t,n,r,1/K.show.fps)},art:this.art,logo:this.logo,painting:()=>this.finalArt??null});return i.title=e,i.dedication=t,i}finalArt=null;async start(e,t,n){if(this.active)return;this.session=e,this.finalArt=null;let r=K.show,i=e.meta.name,[a,o]=v3(r);this.comp=this.makeComp(i,n.dedication?`For ${n.dedication}`:``),this.stage.minBack={w:a,h:o},this.stage.resize(),this.stage.studio.crtSource=this.comp.canvas,this.cancel=!1;let s=++this.sid;this.set(`countdown`),await X.start(),await document.fonts?.ready,this.comp.setPhase(`black`);for(let e=5;e>0;e--)if(this.bus.emit(`count`,e),X.beep(e===1),await new Promise(e=>setTimeout(e,1e3)),this.cancel||s!==this.sid){this.teardown();return}this.bus.emit(`count`,0);let c={id:gu(`e`),show:r.show,host:r.host,title:i,season:r.season,episode:r.episode,theme:n.theme,date:Date.now(),duration:0,mime:t,size:0,status:`recording`,paintingId:e.meta.id,favorite:!1,w:a,h:o,fps:r.fps,mic:s4.state===`on`&&K.micOn,dedication:n.dedication,kind:`episode`,heartbeat:Date.now()};try{await this.rec.start(this.comp.canvas,c,r,t)}catch(e){this.bus.emit(`error`,`Recording could not start: `+e.message),this.teardown();return}e.meta.episode=c.id,e.world.mark(`rec-start`,c.id),this.t=0,this.director.auto=r.autoDirector,this.director.opts.host=!0,this.director.reset(x4),this.comp.setPhase(`titles`),X.theme(`open`),this.stage.studio.setOnAir(!0),X.relay(),this.set(`live`)}notify(e){this.state===`live`&&this.director.notify(e,this.t)}shot(e){this.state===`live`&&this.director.manual(e,this.t)}tick(e){let t=this.comp;if(!t||this.state!==`live`&&this.state!==`finale`)return;this.acc+=e;let n=1/K.show.fps;if(this.acc<n*.9)return;let r=Math.min(this.acc,.25);this.acc=0,this.t+=r,s4.level()>.45&&this.director.notify({kind:`talk`},this.t),t.phase===`show`&&this.director.tick(this.t),this.state===`finale`&&(this.stage.studio.masterT+=r),t.frame(r,this.director.shot)}pause(){this.state===`live`&&(this.rec.pause(),this.session?.world.mark(`rec-pause`,this.rec.ep?.id),this.stage.studio.setOnAir(!1),this.set(`paused`))}resume(){this.state===`paused`&&(this.rec.resume(),this.session?.world.mark(`rec-resume`,this.rec.ep?.id),this.stage.studio.setOnAir(!0),this.set(`live`))}abortCountdown(){this.cancel=!0}async end(e=!1){if(this.state===`paused`&&this.resume(),this.state!==`live`||!this.session||!this.comp)return null;let t=this.session;if(t.world.strokeEnd(),t.world.mark(`rec-stop`,this.rec.ep?.id),this.finalArt=t.thumbCanvas(1280),!e){this.set(`finale`);let e=this.stage.studio;e.brushOn=!1,this.stage.lifted=1,e.setFramed(!0),e.masterT=0,this.director.notify({kind:`finish`},this.t),this.comp.setPhase(`finale`),X.theme(`close`),await new Promise(e=>setTimeout(e,7e3)),this.comp.setPhase(`credits`),await new Promise(e=>setTimeout(e,9200))}this.set(`saving`),this.stage.studio.setOnAir(!1);let n=await this.rec.stop();return n.thumb=await v4(t.thumbCanvas(640)).catch(()=>void 0),await G.put(`episodes`,n).catch(()=>{}),this.teardown(),this.bus.emit(`done`,n),n}teardown(){this.stage.minBack=null,this.stage.resize(),this.stage.studio.setOnAir(!1),this.stage.studio.crtSource=void 0,this.stage.studio.setFramed(!1),c4.stop(),this.comp=void 0,this.set(`off`)}};function Z(e,t,...n){let r=document.createElement(e);if(t)for(let e in t){let n=t[e];if(n!=null&&n!==!1){if(e===`class`)r.className=n;else if(e===`style`&&typeof n==`object`)for(let e in n)r.style.setProperty(e,n[e]);else e.startsWith(`on`)?r.addEventListener(e.slice(2).toLowerCase(),n):e===`html`?r.innerHTML=n:e in r&&e!==`list`&&typeof n!=`string`?r[e]=n:r.setAttribute(e,n===!0?``:String(n))}}return e6(r,n),r}function e6(e,t){for(let n of t)n!==!1&&n!=null&&(Array.isArray(n)?e6(e,n):e.append(n instanceof Node?n:String(n)))}var t6=e=>(e.replaceChildren(),e),n6={menu:`M4 7h16M4 12h16M4 17h16`,undo:`M8 5 4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3`,redo:`m16 5 4 4-4 4M20 9H10a6 6 0 0 0 0 12h3`,close:`M6 6l12 12M18 6 6 18`,back:`M14 5l-7 7 7 7`,next:`m10 5 7 7-7 7`,check:`m5 12 5 5L19 7`,plus:`M12 5v14M5 12h14`,eye:`M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z`,fit:`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`,play:`M8 5v14l11-7Z`,pause:`M8 5v14M16 5v14`,stop:`M6 6h12v12H6Z`,mic:`M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3`,micoff:`M9 9v3a3 3 0 0 0 5 2M15 11V6a3 3 0 0 0-6-1M5 11a7 7 0 0 0 11 5M19 11v1M12 18v3M4 4l16 16`,camera:`M3 7h12v10H3ZM15 10l6-3v10l-6-3`,heart:`M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z`,trash:`M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13`,save:`M12 4v11m-4-4 4 4 4-4M5 20h14`,gear:`M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2`,palette:`M12 4c-5 0-9 3.4-9 8s4 7 7 7c1.500 0 2-1 1.500-2.500S13 14 15 14h3c2 0 3-1.200 3-3 0-4-4-7-9-7ZM7.500 11h.01M10.500 8h.01M14.500 8h.01`,bucket:`M5 8h14l-2 12H7ZM5 8a7 3 0 0 1 14 0`,sliders:`M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4`,full:`M4 4h16v16H4Z`,left:`M4 4h8v16H4ZM12 4h8v16h-8`,shuffle:`M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 5l2 2-2 2M18 15l2 2-2 2`,loop:`M5 12a7 7 0 0 1 12-5l2 2M19 5v4h-4M19 12a7 7 0 0 1-12 5l-2-2M5 19v-4h4`,walk:`M12 5h.01M9 21l2-6-2-3 1-4 3 0 2 3 3 1M11 15l3 2 1 4`,layers:`m12 4 9 5-9 5-9-5ZM3 14l9 5 9-5`,pen:`M4 20l1-5L16 4l4 4L9 19Z`,letter:`M3 6h18v12H3ZM3 7l9 6 9-6`,tv:`M4 8h16v11H4ZM8 3l4 5 4-5`};function r6(e,t=22,n=!1){let r=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return r.setAttribute(`viewBox`,`0 0 24 24`),r.setAttribute(`width`,String(t)),r.setAttribute(`height`,String(t)),r.setAttribute(`aria-hidden`,`true`),r.innerHTML=`<path d="${n6[e]??``}" fill="${n?`currentColor`:`none`}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,r}var Q=(e,t,n=``,r={})=>Z(`button`,{type:`button`,class:`btn `+n,onclick:e=>{X.start(),X.click(),t(e)},...r},e),i6=(e,t,n,r=``,i)=>Z(`button`,{type:`button`,class:`ib `+r,"aria-label":t,title:t,onclick:e=>{X.start(),n(e)}},r6(e),i?Z(`span`,null,i):null);function a6(e,t,n,r,i,a,o=e=>String(Math.round(e*100))+`%`,s){let c=Z(`output`,null,o(i)),l=Z(`input`,{type:`range`,min:t,max:n,step:r,"aria-label":e,oninput:()=>{c.textContent=o(+l.value),u(),a(+l.value)},onchange:()=>s?.()});l.value=String(i);let u=()=>l.style.setProperty(`--f`,(+l.value-t)/(n-t)*100+`%`);return u(),Z(`label`,{class:`sl`},Z(`span`,null,e),l,c)}function o6(e,t,n,r){let i=Z(`input`,{type:`checkbox`,role:`switch`,onchange:()=>{X.click(),n(i.checked)}});return i.checked=t,Z(`label`,{class:`tg`},Z(`span`,null,e,r?Z(`small`,null,r):null),i,Z(`i`,null))}function s6(e,t,n,r){let i=Z(`select`,{onchange:()=>r(i.value)},t.map(([e,t])=>Z(`option`,{value:e},t)));return i.value=n,Z(`label`,{class:`fld`},Z(`span`,null,e),i)}function c6(e,t,n,r={}){let i=Z(r.rows?`textarea`:`input`,{...r,oninput:()=>n(i.value)});return i.value=t,Z(`label`,{class:`fld`},Z(`span`,null,e),i)}function l6(e,t,n,r,i=``){let a=Z(`div`,{class:`seg `+i,role:`radiogroup`,"aria-label":e}),o=e=>[...a.children].forEach((n,r)=>n.setAttribute(`aria-checked`,String(t[r][0]===e)));return t.forEach(([e,t])=>a.append(Z(`button`,{type:`button`,role:`radio`,onclick:()=>{X.click(),o(e),r(e)}},t))),o(n),a}var u6=(e,t)=>Z(`div`,{class:`fld`},Z(`span`,null,e),t),d6=()=>document.getElementById(`ui`),f6=[];function p6(e,t,n={}){let r=document.activeElement,i=!1,a=()=>{i||(i=!0,c.classList.add(`out`),setTimeout(()=>c.remove(),180),f6.splice(f6.findIndex(e=>e.el===c),1),n.onClose?.(),r?.focus?.())},o=Z(`header`,null,Z(`h2`,null,e),i6(`close`,`Close`,()=>{X.click(),a()})),s=Z(`div`,{class:`page`},o,Z(`div`,{class:`body`},t),n.actions?Z(`footer`,null,n.actions):null),c=Z(`div`,{class:`sheet ${n.cls??``} ${n.side?`side`:``}`,role:`dialog`,"aria-modal":`true`,"aria-label":e,onpointerdown:e=>{e.target===c&&a()}},s);return d6().append(c),f6.push({el:c,close:a}),X.page(),(s.querySelector(`input:not([type=range]):not([type=checkbox]),.btn.main`)??o.querySelector(`button`))?.focus({preventScroll:!0}),{close:a,el:c,body:s.querySelector(`.body`)}}var m6=()=>f6[f6.length-1],h6=()=>{for(;f6.length;)f6[f6.length-1].close()};function g6(e,t,n,r=`Cancel`){return new Promise(i=>{let a=!1,o=p6(e,Z(`p`,null,t),{cls:`small`,onClose:()=>i(a),actions:[Q(r,()=>o.close()),Q(n,()=>{a=!0,o.close()},`main`)]})})}function $(e,t=3200){let n=Z(`div`,{class:`toast`,role:`status`},e);(document.getElementById(`toasts`)??d6().appendChild(Z(`div`,{id:`toasts`}))).append(n),setTimeout(()=>{n.classList.add(`out`),setTimeout(()=>n.remove(),250)},t)}var _6=new WeakMap,v6=e=>{if(!e)return``;let t=_6.get(e);return t||_6.set(e,t=URL.createObjectURL(e)),t},y6=()=>matchMedia(`(pointer: coarse)`).matches,b6=`Doris,Walt,Marisol,Ines,Clyde,Bernadette,Tomas,Priya,Harold,Yuki,Loretta,Dashiell,Odette,Ramon,Agnes,Kofi,Junie,Mort,Celia,Anders,Pearl,Hector,Winnie,Obadiah,Fatima,Gus,Rosalind,Leif,Nadine,Otis,Mabel,Teodoro,Hazel,Emeka,Sylvie,Bart,Imogen,Ruben,Dottie,Farid,Greta,Alonzo,Vera,Milo,Constance,Jae,Philippa,Earl`.split(`,`),x6=`Pruitt,Okafor,Lindqvist,Maldonado,Teague,Abernathy,Sato,Kowalski,Bright,Fontaine,Hollis,Varga,Nakamura,Delacroix,Quill,Mbeki,Sorensen,Pike,Romero,Whitlock,Gupta,Haverford,Lomax,Beaumont`.split(`,`),S6=`Astoria, Oregon;Duluth, Minnesota;Marfa, Texas;Bangor, Maine;Lubbock, Texas;Ely, Nevada;Paducah, Kentucky;Bozeman, Montana;Galena, Illinois;Sitka, Alaska;Natchez, Mississippi;Taos, New Mexico;Erie, Pennsylvania;Moab, Utah;Beaufort, South Carolina;Salina, Kansas;Marquette, Michigan;Eureka, California;Asheville, North Carolina;Fargo, North Dakota`.split(`;`),C6=[`every Sunday after supper`,`on the kitchen set while baking`,`with a sketchbook in their lap`,`with the sound low, before bed`,`at the barbershop with the regulars`,`on tape, twice a week`,`with their grandkids`,`during the night shift`,`every single week, same chair`],w6={mountain:[`a big snowy mountain`,`one tall mountain with trees at the bottom`],cabin:[`a little cabin with a light in the window`,`a cabin tucked in the trees`],barn:[`a little red barn`,`an old barn that has seen some weather`],lake:[`a quiet lake at sunrise`,`a lake with reflections in it`],boat:[`a small fishing boat on that lake`,`a boat tied to a dock`],ocean:[`some ocean waves`,`the sea at night`],winter:[`a winter scene with a frozen lake`,`fresh snow on evergreens`],waterfall:[`a hidden waterfall`,`a waterfall with mossy rocks`],flowers:[`a meadow full of wildflowers`,`some flowers along a path`],autumn:[`autumn trees in every color`,`fall leaves by a stream`],desert:[`a desert sunset`,`cactus and big red rocks`],night:[`a night sky with a bright moon`,`stars over a quiet valley`],forest:[`a misty forest`,`a path through tall trees`],lighthouse:[`a lighthouse on the rocks`],storm:[`a big dramatic storm`,`clouds before the rain`],sunset:[`a warm sunset`,`the last light of the day`]},T6=[`Prussian blue`,`cadmium yellow`,`sap green`,`crimson`,`soft pink`,`burnt umber`,`turquoise`,`violet`,`gold`,`midnight blue`];function E6(e,t=48){let n=o(e),r=O(n,b6),i=Object.keys(w6);return Array.from({length:t},(e,t)=>{let a=Math.round(k(n,9,88));return{id:`v`+t,name:`${r[t%r.length]} ${u(n,x6)}`,age:a,town:u(n,S6),personality:u(n,[`gentle`,`chatty`,`dry`,`enthusiastic`,`nostalgic`,`curious`]),likes:O(n,i).slice(0,3),color:u(n,T6),loyalty:Math.round(k(n,8,40)),habit:u(n,C6),history:[]}})}var eb={gentle:[`Dear {host},`,`Dear {host}, I hope you are well.`],chatty:[`Hi {host}! It’s me again.`,`{host}! You will not believe the week I’ve had.`],dry:[`{host}.`,`To {host}, at the television station.`],enthusiastic:[`{host}!!`,`Dear {host}, WOW.`],nostalgic:[`Dear {host},`,`My dear {host},`],curious:[`Dear {host}, a question.`,`Hello {host},`]},tb={gentle:[`I would love to see {s} sometime, if it suits you.`,`Could you paint {s}? It would mean a lot.`],chatty:[`Anyway, what I’m really asking for is {s}. Pretty please.`,`My sister says ask for {s}, so I am asking for {s}.`],dry:[`Paint {s}. That is all.`,`I have watched for weeks. No sign of {s}. Please advise.`],enthusiastic:[`PLEASE do {s} next!`,`If you painted {s} I would fall right off the couch!`],nostalgic:[`There used to be {s} near where I grew up. Would you paint it?`,`My late husband loved {s}. I would like to see it once more.`],curious:[`How would you even start {s}?`,`Is it hard to paint {s}? I’d like to watch you try.`]},nb=[`I watch {h}.`,`We have you on {h}.`,`You’re on {h}.`],rb=[`I got out my old paint box because of you. The first one was terrible and I loved every minute.`,`My daughter painted along with you for the first time! It’s on the refrigerator.`,`It has been a loud month. Your show is the quiet part.`,`I like how you leave the mistakes in. More people should.`,`Even the dog lies down when you come on.`,`I finally understand what you mean about a clean brush.`,`Nobody at the barbershop talks until you’ve signed the painting.`],ib=[`I tried your cloud trick on a cake. It worked, sort of.`,`We drove four hours to look at a mountain. It was fine. Yours was better.`,`I used {c} on my whole kitchen. No regrets so far.`,`My painting got second place at the county fair. Out of two, but still.`,`I am {a} years old and I bought my first easel today.`,`Power went out right when you started the trees. I need to know how they turned out.`],ab=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>t[n]??``);function ob(e,t,n,r,i){let a={id:`l${r}-${t.id}-${Math.floor(e()*1e6)}`,from:t.id,week:r,read:!1},o={host:n||`friend`,h:t.habit,c:t.color,a:String(t.age),s:``},s=ab(u(e,eb[t.personality]),o),c=t.history.filter(e=>e.what.startsWith(`painted:`)).pop();if(c&&r-c.week<=3&&!t.history.some(e=>e.what===`thanked`&&e.week>c.week))return t.history.push({week:r,what:`thanked`}),{...a,kind:`callback`,text:`${s} You painted ${c.what.slice(8)} because I asked. I taped it, and I’ve watched it three times. Thank you.`};let l=e();if(l<.58){let n=u(e,t.likes),r=u(e,w6[n]);return{...a,kind:`request`,tag:n,subject:r,text:`${s} ${e()<.5?ab(u(e,nb),o)+` `:``}${ab(u(e,tb[t.personality]),{...o,s:r})}`}}return l<.82?{...a,kind:`thanks`,text:`${s} ${i&&e()<.5?`“${i}” was a good one. `:``}${u(e,rb)}`}:{...a,kind:`story`,text:`${s} ${ab(u(e,ib),o)}`}}var sb={start:[`Shh, it’s starting`,`Got my tea, got my chair`,`We’re here!`,`Evening, {host}`],stroke:[`Look at that color`,`Oh that’s nice`,`Where is this going? I love not knowing`,`I could watch this all day`,`{t} says hello`],knife:[`The knife is out!`,`I’m always nervous for this part`,`That scraping sound though`],fan:[`Fan brush! Trees?`,`Tap tap tap`,`My favorite brush`],liner:[`Steady hand…`,`I’m holding my breath`,`Tiny details, yes`],palette:[`What’s that mix?`,`Ooh, new color`,`I’d wear that color`],clean:[`HERE WE GO`,`Beat that brush!`,`Best part of the show`,`My kid runs in for this`],sign:[`It’s signed!`,`Aw, is it over already?`,`Same time next week`],talk:[`Tell us more`,`Ha!`,`Such a calm voice`],undo:[`We saw nothing`,`It never happened`],idle:[`Take your time`,`No rush, friend`,`The dog fell asleep`]},cb=``,lb=e=>{let t=Z(`div`),n=Z(`i`),r=0,i=()=>{n.style.transform=`scaleX(${s4.level()})`,(t.isConnected||r<3)&&(r++,requestAnimationFrame(i))},a=async()=>{t6(t);let o=s4.state===`on`;if(t.append(Z(`div`,{class:`row`,style:{"margin-bottom":`8px`}},Q(o?`Turn microphone off`:`Turn on microphone`,async()=>{o?s4.stop():await s4.start(),await a(),e()},o?``:`main`),o?Z(`div`,{class:`meter`,style:{flex:`1`,"min-width":`140px`}},n):null)),s4.error&&!o&&t.append(Z(`p`,null,s4.error)),!o){t.append(Z(`p`,null,`Your voice stays on this device. Nothing is uploaded.`));return}let s=await s4.devices(`audioinput`);s.length>1&&t.append(s6(`Microphone`,s.map((e,t)=>[e.deviceId,e.label||`Microphone ${t+1}`]),K.micDevice||s[0].deviceId,async e=>{K.micDevice=e,n2(),await s4.start(),await a()})),t.append(a6(`Input level`,0,2,.01,K.vol.mic,e=>{K.vol.mic=e,n2()}),o6(`Reduce background noise`,K.noise,async e=>{K.noise=e,n2(),await s4.start(),await a()}),o6(`Cancel echo`,K.echo,async e=>{K.echo=e,n2(),await s4.start(),await a()},`Turn off if you wear headphones.`),Z(`p`,null,`Say hello. The bar should reach orange now and then, and never sit in the red.`)),r=0,i()};return a(),t};function ub(){let e=K.show,t=F.session,n=F.plan.dedicate??``,r=()=>{n2(),l()};if(!m3()){p6(`Recording is not available`,[Z(`p`,null,`This browser cannot record video from a canvas. You can still paint, save, and watch every brushstroke back as a replay.`),Z(`p`,null,`Up-to-date Chrome, Edge, Firefox and Safari can all record.`)],{cls:`small`});return}let i=h3();i.some(e=>e.mime===cb)||(cb=i[0].mime);let a=null,o=0,s=0,c=Z(`div`,{style:{background:`#000`,"margin-bottom":`14px`}}),l=()=>{a=F.live.makeComp(t.meta.name,n?`For ${n}`:``),a.setPhase(`titles`),s=0,a.canvas.style.cssText=`display:block;max-width:100%;max-height:230px;margin:0 auto`,t6(c).append(a.canvas)},u=Z(`p`),d=async()=>{let t=await T3(e);u.textContent=t.quota?`About ${h(t.perMinute)} a minute. This device has room for roughly ${t.minutes>600?`ten hours or more`:Math.max(0,Math.floor(t.minutes))+` minutes`}.${t.minutes<15?` Consider the smaller file size, or clear old episodes.`:``}`:`About ${h(t.perMinute)} a minute.`},f=[`The show`,`The look`,`Sound and camera`,`Recording`],p=0,m=Z(`div`,{class:`tabs`,role:`tablist`}),g=Z(`div`),_=()=>{t6(m).append(...f.map((e,t)=>Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(t===p),onclick:()=>{X.click(),p=t,_()}},e))),t6(g),p<2&&g.append(c),p===0?g.append(Z(`div`,{class:`grid2`},c6(`Show name`,e.show,t=>{e.show=t,r()},{maxlength:40}),c6(`Your name`,e.host,t=>{e.host=t,r()},{maxlength:30,placeholder:`Host`}),c6(`Episode title`,t.meta.name,e=>{t.meta.name=e||`Untitled`,t.dirty=!0,l()},{maxlength:60}),c6(`Dedicate it to`,n,e=>{n=e,F.plan.dedicate=e,l()},{maxlength:50,placeholder:`Optional`}),c6(`Season`,String(e.season),t=>{e.season=Math.max(1,parseInt(t)||1),r()},{type:`number`,min:1,inputmode:`numeric`}),c6(`Episode`,String(e.episode),t=>{e.episode=Math.max(1,parseInt(t)||1),r()},{type:`number`,min:1,inputmode:`numeric`})),c6(`Closing credits`,e.credits,t=>{e.credits=t,n2()},{rows:3})):p===1?g.append(u6(`Opening titles`,l6(`Opening titles`,[[`brush`,`Brushstrokes`],[`sunrise`,`Sunrise`],[`tape`,`Color bars`],[`card`,`Title card`]],e.intro,t=>{e.intro=t,r()})),u6(`Graphics`,l6(`Graphics`,[[`wood`,`Walnut`],[`forest`,`Forest`],[`sunset`,`Sunset`],[`minimal`,`Plain`]],e.graphics,t=>{e.graphics=t,r()})),u6(`Picture`,l6(`Picture`,[[`none`,`Clean`],[`broadcast`,`1983 broadcast`],[`kodak`,`Warm film`],[`vhs`,`Home tape`],[`mono`,`Black and white`]],e.filter,t=>{e.filter=t,r()})),o6(`Name graphics`,e.lowerThirds,t=>{e.lowerThirds=t,n2()},`Your name and the title slide in after the opening.`),o6(`Logo in the corner`,e.bug,t=>{e.bug=t,n2()}),o6(`Automatic director`,e.autoDirector,t=>{e.autoDirector=t,n2()},`Cuts between cameras for you. Keys 1 to 5, or the recording desk, work any time.`),o6(`Live audience chatter`,K.audience,e=>{K.audience=e,n2()},`Fictional viewers comment on your screen while you paint. It is never recorded.`)):p===2?g.append(Z(`h3`,null,`Microphone`),lb(()=>{}),Z(`h3`,null,`Host camera`),Z(`p`,null,`Use your webcam, or let your avatar host. You can change how your avatar looks in Studio customization.`),l6(`Host camera`,[[`off`,`My avatar`],[`host`,`Webcam as Camera 5`],[`pip`,`Webcam in the corner`]],e.webcam,async t=>{e.webcam=t,n2(),t===`off`?c4.stop():await c4.start()||(e.webcam=`off`,n2(),$(c4.error),_())}),o6(`Keep a voice-only track`,e.narrationTrack,t=>{e.narrationTrack=t,n2()},`Saved next to the video, so you can export just your narration.`)):(g.append(u6(`Quality`,l6(`Quality`,[[`720p`,`720p`],[`1080p`,`1080p`]],e.quality,t=>{e.quality=t,n2(),d()})),u6(`Shape`,l6(`Shape`,[[`16:9`,`Widescreen`],[`4:3`,`Classic 4:3`],[`9:16`,`Vertical`],[`1:1`,`Square`]],e.aspect,t=>{e.aspect=t,r()})),u6(`Frames per second`,l6(`Frames per second`,[[`24`,`24`],[`30`,`30`]],String(e.fps),t=>{e.fps=+t,n2()})),u6(`File size`,l6(`File size`,[[`small`,`Smaller`],[`good`,`Balanced`],[`best`,`Best picture`]],e.bitrate,t=>{e.bitrate=t,n2(),d()})),i.length>1?u6(`File type`,l6(`File type`,i.map(e=>[e.mime,e.label]),cb,e=>cb=e)):u6(`File type`,Z(`b`,null,i[0].label)),u),d())};l(),_();let v=performance.now(),y=()=>{let e=performance.now();a&&e-v>60&&p<2&&(s+=(e-v)/1e3,a.frame((e-v)/1e3,1),v=e,s>5.4&&(a.setPhase(`titles`),s=0)),o=requestAnimationFrame(y)};y();let b=async()=>{let r=await T3(e);r.quota&&r.free<6e7?$(`Almost no storage left on this device. Delete an episode first.`,5e3):(x.close(),e.webcam!==`off`&&!c4.on&&await c4.start(),await F.live.start(t,cb,{theme:t.meta.theme??`Free painting`,dedication:n||void 0}))},x=p6(`Host a show`,[m,g],{onClose:()=>{cancelAnimationFrame(o),a=null,F.live.active||c4.stop()},actions:[Q(`Not yet`,()=>x.close()),Q(`Go on air`,()=>void b(),`main`)]})}var db=e=>e.split(`+`).map(e=>({ctrl:`Ctrl`,shift:`Shift`,alt:`Alt`,escape:`Esc`," ":`Space`})[e]??e.toUpperCase()).join(` + `),fb={undo:`Undo`,redo:`Redo`,brushes:`Brush settings`,knife:`Palette knife`,palette:`Mixing palette`,clean:`Clean brush`,record:`Recording controls`,fit:`Full canvas view`,hide:`Hide interface`,dry:`Dry the canvas`,sizeUp:`Bigger brush`,sizeDown:`Smaller brush`,pause:`Pause menu`};function pb(){document.body.classList.toggle(`big`,K.bigText),document.body.classList.toggle(`still`,K.reducedMotion)}function mb(){let e=[`Sound`,`Painting`,`Microphone`,`Controls`,`Comfort`,`Storage`],t=0,n=null,r=Z(`div`,{class:`tabs`,role:`tablist`}),i=Z(`div`),a=e=>{e(),n2(),pb()},o=()=>{if(t6(r).append(...e.map((e,r)=>Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(r===t),onclick:()=>{X.click(),t=r,n=null,o()}},e))),t6(i),t===0&&i.append(...[[`painting`,`Brushes and knife`],[`environment`,`Studio and weather`],[`music`,`Music`],[`ui`,`Buttons and chimes`],[`mic`,`Microphone`],[`broadcast`,`Broadcast mix`]].map(([e,t])=>a6(t,0,e===`mic`?2:1,.01,K.vol[e],t=>a(()=>K.vol[e]=t),void 0,()=>{e===`painting`&&X.tap(`two`,.6),e===`ui`&&X.click(),e===`music`&&X.theme(`ident`)})),o6(`ASMR mode`,K.asmr,e=>a(()=>K.asmr=e),`Brings the brush sounds up close, quiets the room and turns the music off.`)),t===1&&i.append(u6(`Canvas detail for new paintings`,l6(`Canvas detail`,[[`auto`,`Automatic`],[`light`,`Light`],[`standard`,`Standard`],[`high`,`High`]],K.quality,e=>a(()=>K.quality=e))),Z(`p`,null,`Light is quickest on older phones. High makes larger exports and needs a strong graphics chip.`),o6(`Mix on the palette`,!K.easyColors,e=>a(()=>K.easyColors=!e),`Start with real paint on a real palette. Off starts with a row of ready-made colors.`),o6(`Mouse and finger pressure`,K.mousePressure,e=>a(()=>K.mousePressure=e),`Slower strokes press harder.`),o6(`Follow pencil tilt`,K.pencilAngle,e=>a(()=>K.pencilAngle=e),`The brush turns with your Apple Pencil or stylus.`),o6(`Ignore my palm`,K.palmReject,e=>a(()=>K.palmReject=e),`Works where the browser reports pen and touch separately.`),o6(`Paint with the pencil only`,K.penOnly,e=>a(()=>K.penOnly=e),`Fingers move the canvas instead.`),o6(`Paint on the right`,K.leftHanded,e=>a(()=>K.leftHanded=e),`Swaps the tool and color sides for left-handed painters.`)),t===2&&(i.append(lb(()=>{})),s4.devices(`videoinput`).then(e=>{t===2&&e.length>1&&e[0].label&&i.append(s6(`Host camera`,e.map((e,t)=>[e.deviceId,e.label||`Camera ${t+1}`]),K.camDevice||e[0].deviceId,e=>a(()=>{K.camDevice=e,c4.on&&c4.start()})))})),t===3&&i.append(Z(`p`,null,`Choose a control, then press the key you want.`),Z(`div`,{class:`grid2`},Object.keys(fb).map(e=>Z(`div`,{class:`row`,style:{"justify-content":`space-between`}},Z(`b`,null,fb[e]),Q(n===e?`Press a key…`:db(K.keys[e]),()=>{n=e,o()},`sm`)))),Z(`p`,{style:{"margin-top":`14px`}},`Fixed: left button or finger paints, right-drag or two fingers move the canvas, wheel or pinch zooms, Shift with the wheel changes brush size, Space and drag moves the canvas. Two-finger tap undoes and three-finger tap redoes. Keys 1 to 5 switch cameras on air and pick tools the rest of the time.`),Q(`Restore the original keys`,()=>{a(()=>K.keys={...Cy}),o()})),t===4&&i.append(o6(`Larger text`,K.bigText,e=>a(()=>K.bigText=e)),o6(`Less movement`,K.reducedMotion,e=>a(()=>K.reducedMotion=e),`Stops drifting cameras, dust and animated pages.`),o6(`Live audience chatter`,K.audience,e=>a(()=>K.audience=e),`Fictional viewers comment while you paint.`),o6(`Moving studio cameras`,K.camerasMotion,e=>a(()=>K.camerasMotion=e),`Gentle drift on the broadcast cameras.`)),t===5){let e=Z(`p`,null,`Checking…`);i.append(e,Z(`p`,null,`Paintings, episodes and your career live only on this device, in this browser. Clearing the browser’s website data erases them, so export what you love.`)),fy().then(t=>{e.textContent=`Using ${h(t.used)} of about ${h(t.quota)}. ${t.persisted?`Protected from automatic cleanup.`:`The browser may clear this if the device runs very low on space.`}`,t.persisted||e.after(Q(`Ask to protect my work`,async()=>{$(await py()?`Protected.`:`The browser said not yet. Adding the game to your home screen usually helps.`,5e3),o()},`sm`))})}},s=e=>{if(!n)return;let t=[`Control`,`Shift`,`Alt`,`Meta`].includes(e.key)?null:[(e.ctrlKey||e.metaKey)&&`ctrl`,e.altKey&&`alt`,e.shiftKey&&`shift`,e.key.toLowerCase()].filter(Boolean).join(`+`);if(!t)return;e.preventDefault(),e.stopPropagation();let r=Object.keys(K.keys).find(e=>e!==n&&K.keys[e]===t);r?$(`${db(t)} is already ${fb[r]}.`):(K.keys[n]=t,n2(),n=null,o())};addEventListener(`keydown`,s,!0),o(),p6(`Settings`,[r,i],{onClose:()=>removeEventListener(`keydown`,s,!0)})}var hb=new class{el;tools;cols;ctl;top;loadCv;loadBar;pal;lesson;cur;air;desk;offs=[];readT=0;hidden=!1;bucketEl;feed;feedT=6;feedEv=`start`;viewers=E6(1983);r=o(Date.now()&65535);sizeSl;curName=``;cleanState={dirt:1,last:0,beat:0};meterEl;reading=!1;strokesSince=0;mount(){let e=F.session,t=F.stage;this.el=Z(`div`,{class:`hud`+(K.leftHanded?` left`:``)}),this.cur=Z(`div`,{class:`cur`,hidden:!0}),this.build(),document.getElementById(`ui`).append(this.el),t.setMode(`easel`),t.paused=!1,this.offs.push(e.bus.on(`tool`,()=>{this.drawTools(),this.syncSize()}),e.bus.on(`op`,e=>{this.undoState(),this.readT=0,e.k===`stroke`&&e.surf===0&&(F.live.notify({kind:`stroke`,tool:e.tool,size:e.set.size}),this.feedEv=e.tool===`knife`?`knife`:e.tool===`fan`?`fan`:e.tool===`liner`?`liner`:`stroke`,this.strokesSince++),(e.k===`load`||e.k===`squeeze`||e.k===`stroke`&&e.surf===1)&&(F.live.notify({kind:`palette`}),this.feedEv=`palette`),e.k===`undo`&&(this.feedEv=`undo`)}),e.bus.on(`error`,e=>$(e,6e3)),t.bus.on(`frame`,e=>this.frame(e)),t.bus.on(`pan`,()=>this.placeGuide()),t.bus.on(`tap2`,()=>this.undo()),t.bus.on(`tap3`,()=>this.redo()),t.bus.on(`bucket`,e=>this.bucketMove(e)),F.live.bus.on(`state`,()=>this.liveState()),F.live.bus.on(`count`,e=>this.count(e)),F.live.bus.on(`error`,e=>$(e,6e3)),F.live.bus.on(`shot`,()=>this.deskCams()),Ty.on(`change`,()=>{this.el.classList.toggle(`left`,K.leftHanded)}));let n=new ResizeObserver(()=>this.layout());n.observe(this.el),this.offs.push(()=>n.disconnect());let r=e=>this.key(e,!0),i=e=>this.key(e,!1);if(addEventListener(`keydown`,r),addEventListener(`keyup`,i),this.offs.push(()=>{removeEventListener(`keydown`,r),removeEventListener(`keyup`,i)}),e.meta.lesson){let t=oe(e.meta.lesson);t&&this.openLesson(t)}!K.easyColors&&e.meta.mode!==`relax`&&!(this.lesson&&innerHeight>innerWidth)&&this.togglePalette(!0,!1),requestAnimationFrame(()=>{this.layout(),t.fit(!1)}),e.meta.mode===`relax`&&this.hide(!0)}unmount(){this.offs.forEach(e=>e()),this.offs=[],this.el.remove(),this.cur.remove(),this.lesson?.guide.remove(),this.bucketEl?.remove(),this.feed?.remove(),F.stage.pal=null,X.brushStop()}build(){this.air=Z(`button`,{type:`button`,class:`ib rec`,onclick:()=>{X.click(),F.live.active?this.toggleDesk():ub()}}),this.top=Z(`div`,{class:`top`},i6(`menu`,`Pause menu`,()=>this.pause()),i6(`undo`,`Undo`,()=>this.undo(),`u`),i6(`redo`,`Redo`,()=>this.redo(),`r`),Z(`div`,{class:`nm`},F.session.meta.name),i6(`fit`,`Fit the whole canvas`,()=>F.stage.fit()),i6(`eye`,`Hide the interface`,()=>this.hide(!0)),this.air),this.tools=Z(`div`,{class:`tools`,role:`radiogroup`,"aria-label":`Tools`}),this.cols=Z(`div`,{class:`cols`,role:`group`,"aria-label":`Colors`}),this.loadCv=Z(`canvas`,{width:24,height:6}),this.loadBar=Z(`b`);let e=Z(`button`,{type:`button`,class:`load`,"aria-label":`Paint left on the brush. Tap to save this mix.`,title:`What is on your brush. Tap to save the mix.`,onclick:()=>this.saveMix()},this.loadCv,this.loadBar),t=a6(`Size`,.35,2.2,.01,1,e=>{F.session.set.size=e,this.cursorPulse=.8});this.sizeSl=t.querySelector(`input`),this.ctl=Z(`div`,{class:`ctl`},e,t,i6(`sliders`,`Brush settings`,()=>this.brushSheet()),this.cleanBtn(),i6(`palette`,`Mixing palette`,()=>this.togglePalette(),`palb`)),this.el.append(this.top,Z(`div`,{class:`tray`},this.ctl,this.cols,this.tools),Z(`button`,{type:`button`,class:`show dot ib`,hidden:!0,"aria-label":`Show the interface`,onclick:()=>this.hide(!1)},r6(`eye`))),this.el.append(this.cur),this.drawTools(),this.drawCols(),this.syncSize(),this.undoState(),this.liveState()}cursorPulse=0;cleanBtn(){let e=0,t=!1,n=i6(`bucket`,`Clean the brush. Hold to use the bucket.`,()=>{t?t=!1:this.quickClean()},``,`Clean`);n.addEventListener(`pointerdown`,()=>{t=!1,e=window.setTimeout(()=>{t=!0,this.openBucket()},480)});for(let t of[`pointerup`,`pointerleave`,`pointercancel`])n.addEventListener(t,()=>clearTimeout(e));return n}drawTools(){let e=F.session;if(this.tools.children.length!==a.length){t6(this.tools);for(let t of a)this.tools.append(Z(`button`,{type:`button`,class:`tool`,"data-t":t,role:`radio`,title:hu[t].name,onclick:()=>{X.click(),e.tool===t?this.brushSheet():this.pick(t)},html:i(t)+`<span>${hu[t].key}</span>`}))}[...this.tools.children].forEach(t=>{let n=t.dataset.t===e.tool;t.classList.toggle(`sel`,n),t.setAttribute(`aria-checked`,String(n)),n||t.style.setProperty(`--fill`,`0`)}),F.stage.studio.setBrush(e.tool,e.brushHex)}pick(e){F.session.pick(e),X.tap(`one`,.3),this.curName=``,this.markCol()}syncSize(){let e=hu[F.session.tool],t=this.sizeSl;t.min=String(e.minSize),t.max=String(e.maxSize),t.value=String(F.session.set.size),t.style.setProperty(`--f`,(F.session.set.size-e.minSize)/(e.maxSize-e.minSize)*100+`%`)}hints(){return this.lesson?Object.keys(this.lesson.l.steps[this.lesson.i].mix.r):F.plan.suggest??[]}drawCols(){t6(this.cols);let e=(e,t,n,r=``)=>Z(`button`,{type:`button`,class:`dab `+r,title:e,"aria-label":`Load `+e,"data-n":e,style:{"--c":t},onclick:()=>{X.start(),n()}},Z(`i`)),t=this.hints(),n=Z(`div`,{class:`row wide`,style:{gap:`0`,"flex-wrap":`nowrap`}},[`all`,`left`,`right`].map(e=>{let t=i6(e===`all`?`full`:`left`,e===`all`?`Load the whole brush`:`Load only the ${e} side`,()=>{F.session.region=e,X.click(),this.drawCols()},`rg`);return t.style.minWidth=`34px`,t.setAttribute(`aria-pressed`,String(F.session.region===e)),e===`right`&&t.firstElementChild.setAttribute(`style`,`transform:scaleX(-1)`),t}));if(this.lesson){let t=this.lesson.l.steps[this.lesson.i].mix;if(Object.keys(t.r)[0]!==`liquidClear`){let n=T(t.r);this.cols.append(e(t.name,f(d(n)),()=>this.load(n,t.name),`hint`))}}for(let n of S)this.cols.append(e(n.name,n.hex,()=>this.load(n.mix,n.name),t.includes(n.id)?`hint`:``));K.customMixes.forEach(t=>this.cols.append(e(t.name,t.hex,()=>this.load(t.mix,t.name))));for(let t of g.slice(S.length))this.cols.append(e(t.name,t.hex,()=>this.load(t.mix,t.name),`med`));this.cols.append(n),this.markCol()}markCol(){[...this.cols.querySelectorAll(`.dab`)].forEach(e=>e.classList.toggle(`sel`,e.dataset.n===this.curName))}load(e,t){F.session.loadColor(e,t),X.tap(`two`,.5),this.curName=t,this.markCol(),this.readT=0,y6()&&this.flash(t)}flashEl;flash(e){let t=this.top.querySelector(`.nm`);t.textContent=e,clearTimeout(this.flashT),this.flashT=window.setTimeout(()=>t.textContent=F.session.meta.name,1400),this.flashEl}flashT=0;undoState(){let e=this.top.querySelector(`.u`),t=this.top.querySelector(`.r`);e.disabled=!F.session.world.canUndo,t.disabled=!F.session.world.canRedo}undo(){F.session.world.undo()&&(X.click(),this.undoState())}redo(){F.session.world.redo()&&(X.click(),this.undoState())}layout(){let e=F.stage,t=e.W,n=e.H,r=t>=n,i=this.hidden,a=this.top.getBoundingClientRect().height,o=this.tools.getBoundingClientRect(),s=this.cols.getBoundingClientRect(),c=this.ctl.getBoundingClientRect(),l=this.lesson&&!i?this.lesson.el.getBoundingClientRect():null;if(i)e.inset={t:6,r:6,b:6,l:6};else if(r){let t=K.leftHanded?s.width:o.width,n=K.leftHanded?o.width:s.width;e.inset={t:a,l:(this.pal&&K.leftHanded?0:t)+8,r:(this.pal&&!K.leftHanded?0:n)+8,b:c.height+6}}else e.inset={t:a+(l?l.height+6:0),l:6,r:6,b:n-c.top+6};if(this.pal&&!i){let i=this.pal.querySelector(`.ptop`).offsetHeight||92,o=r?Math.min(t*.4,640,(n-a-c.height-i-14)*1.5):Math.min(t-12,600,(n-a-(n-c.top)-i)*.85),s=Math.max(200,o),l=s/1.5;r?(e.pal={x:t-e.inset.r-s-4,y:c.top-l-8,w:s,h:l},e.inset.r+=s+8):(e.pal={x:(t-s)/2,y:c.top-l-6,w:s,h:l},e.inset.b+=l+i+6),Object.assign(this.pal.style,{left:e.pal.x+`px`,top:e.pal.y+`px`,width:s+`px`,height:`0`})}else e.pal=null;e.fit(!0),this.placeGuide()}hide(e){this.hidden=e,this.el.classList.toggle(`off`,e),this.el.querySelector(`.show`).hidden=!e,this.lesson&&(this.lesson.el.hidden=e),this.layout(),F.stage.fit(),e&&!y6()&&$(`Interface hidden. Press H to bring it back.`)}togglePalette(e=!this.pal,t=!0){if(t&&K.easyColors===e&&(K.easyColors=!e,n2()),this.el.classList.toggle(`mixing`,e),this.el.querySelector(`.palb`)?.setAttribute(`aria-pressed`,String(e)),!e){this.pal?.remove(),this.pal=void 0,F.stage.pal=null,this.layout();return}if(this.pal)return;this.lesson&&!this.lesson.min&&innerHeight>innerWidth&&(this.lesson.min=!0,this.drawLesson()),this.chip=Z(`i`),this.mixName=Z(`span`,null,`Clean brush`);let n=Z(`div`,{class:`tubes`,role:`group`,"aria-label":`Paint tubes`},g.map(e=>Z(`button`,{type:`button`,class:`tube`,"data-p":e.id,title:`Squeeze ${e.name}`,"aria-label":`Squeeze ${e.name}`,style:{"--c":e.hex},onclick:()=>{(!F.session.onPaintUse||F.session.onPaintUse(1.5))&&(X.cap(),X.squeeze(),F.session.squeeze(e.id),this.flash(e.name))}},Z(`i`))));this.pal=Z(`div`,{class:`pal`},Z(`div`,{class:`ptop`},Z(`div`,{class:`prow`},Z(`div`,{class:`mixof`},this.chip,this.mixName),i6(`save`,`Save the mix on your brush`,()=>this.saveMix(),`st`,`Save mix`),i6(`trash`,`Wipe the palette clean`,()=>{X.towel(),F.session.world.wipePalette()},`st`,`Wipe`),i6(`plus`,`Wipe the palette and set out every color`,()=>{X.towel(),F.session.world.wipePalette(),setTimeout(()=>X.squeeze(),180),F.session.setOut()},`st`,`Fresh set`),i6(`sliders`,`Use quick colors instead`,()=>{X.click(),this.togglePalette(!1)},`st`,`Quick`)),n)),this.el.append(this.pal),this.hintTubes(),F.live.notify({kind:`palette`}),this.layout()}chip;mixName;hintTubes(){let e=this.hints();this.pal?.querySelectorAll(`.tube`).forEach(t=>t.classList.toggle(`hint`,e.includes(t.dataset.p)))}async saveMix(){let e=await F.session.brushMix();if(!e){$(`Your brush is clean. Pick up some paint first, then save the mix.`);return}let t=`Mix ${K.customMixes.length+1}`,n=p6(`Save this mix`,[Z(`div`,{class:`chips`,style:{"margin-bottom":`14px`}},Z(`span`,null,Z(`i`,{style:{background:e.hex,width:`44px`,height:`44px`}}),`On your brush now`)),c6(`Name`,t,e=>t=e,{maxlength:30})],{cls:`small`,actions:[Q(`Save mix`,()=>{K.customMixes.push({name:t.trim()||`My mix`,mix:e.mix,hex:e.hex}),K.customMixes.length>40&&K.customMixes.shift(),n2(),this.drawCols(),n.close(),$(`Mix saved to your colors.`)},`main`)]})}brushSheet(){let e=F.session,t=hu[e.tool],n=Z(`div`),r=()=>{let r=e.set;t6(n),n.append(Z(`p`,null,t.blurb),a6(`Size`,t.minSize,t.maxSize,.01,r.size,e=>{r.size=e,this.syncSize()}),a6(`Pressure`,0,1,.01,r.pressure,e=>r.pressure=e),a6(`Paint load`,.1,1,.01,r.load,e=>r.load=e),a6(`Paint thinner`,0,1,.01,r.thinner,e=>r.thinner=e),a6(`Wetness`,0,1,.01,r.wetness,e=>r.wetness=e),a6(`Blending`,0,1,.01,r.blend,e=>r.blend=e),a6(`Stiffness`,0,1,.01,r.stiffness,e=>r.stiffness=e),a6(`Brush angle`,-90,90,1,r.angle*180/Math.PI,e=>{r.angle=e*Math.PI/180,this.cursorPulse=.9},e=>Math.round(e)+`°`),o6(`Turn with the stroke`,r.follow,e=>r.follow=e,`Off keeps the brush at one angle, which suits tapping trees.`))};r(),p6(t.name,n,{side:!0,actions:[Q(`Reset this brush`,()=>{e.sets[e.tool]=v(e.tool),r(),this.syncSize()}),Q(`Let the canvas dry`,async()=>{await g6(`Let the canvas dry?`,`Everything so far becomes dry paint. New strokes will sit on top instead of mixing. You can undo this.`,`Let it dry`)&&(e.world.dryAll(),X.towel(),$(`Dry. New paint will stay clean on top.`))})]})}quickClean(){X.start();let e=F.session.brushFill;X.dip(),setTimeout(()=>X.beat(.9),260),setTimeout(()=>X.beat(.6),420),F.session.rinse(0),this.curName=``,this.markCol(),this.readT=0,F.live.notify({kind:`clean`}),this.feedEv=`clean`,e>.15&&!K.tutorialDone&&$(`Clean. Press and hold Clean to do it by hand in the bucket.`)}openBucket(){if(this.bucketEl)return;let e=F.stage;F.session.world.strokeEnd();let t=!!this.pal;t&&this.togglePalette(!1,!1),this.reopen=t,this.el.hidden=!0,e.setMode(`bucket`),this.cleanState={dirt:C(F.session.brushFill*1.6+.15),last:0,beat:0};let n=Z(`i`);this.bucketEl=Z(`div`,{class:`bucket`},Z(`div`,{class:`msg`},`Swirl the brush around in the bucket`),Z(`div`,{class:`bar am`},n),Z(`div`,{class:`row`},Q(`Beat it on the rack`,()=>this.beat(),`main`),Q(`Back to the easel`,()=>this.closeBucket()))),document.getElementById(`ui`).append(this.bucketEl),e.studio.bucketPoint(0,0,0),X.dip(),F.live.notify({kind:`clean`}),this.feedEv=`clean`,this.bucketBar()}bucketBar(){let e=this.bucketEl?.querySelector(`.bar i`);e&&(e.style.width=(1-this.cleanState.dirt)*100+`%`)}bucketMove(e){if(!this.bucketEl)return;let t=C((e.x-.5)*3.2,-1,1),n=C((e.y-.48)*3.2,-1,1),r=Math.hypot(e.dx,e.dy);if(F.stage.studio.bucketPoint(t,n,e.down?1:.1),X.swirl(r/26),!e.down){X.swirl(0);return}let i=this.cleanState;if(r>1){let e=Math.min(.045,r*.0011);i.dirt=Math.max(.04,i.dirt-e),F.session.rinse(1-e*1.5),F.stage.studio.setWater(this.tint()),Math.random()<r*.01&&F.stage.studio.splash(`bucket`,2,F.session.brushHex)}this.bucketBar();let a=this.bucketEl.querySelector(`.msg`);i.dirt<.3&&(a.textContent=`Now beat it on the rack`)}tint(){let e=F.session,t=C(e.bucketDirt+(1-this.cleanState.dirt)*.25,0,.75),n=[185,207,204],r=[1,3,5].map(t=>parseInt(e.brushHex.slice(t,t+2),16));return f(n.map((e,n)=>Math.round(e+((r[n]+60)/1.4-e)*t)))}beat(){let e=F.stage.studio,t=this.cleanState,n=0,r=()=>{if(e.rackPoint(n%2?1:0),n%2==1&&(X.beat(1),e.splash(`rack`,14,t.dirt>.35?F.session.brushHex:`#dbe6e2`),navigator.vibrate?.(12)),++n<10&&this.bucketEl)setTimeout(r,85);else{if(t.dirt=Math.max(0,t.dirt-.7),F.session.rinse(t.dirt<.35?0:.2),t.dirt<.35){t.dirt=0,this.curName=``,this.markCol();let e=this.bucketEl?.querySelector(`.msg`);e&&(e.textContent=`Clean as new`)}this.bucketBar(),e.bucketPoint(0,0,0)}};r()}closeBucket(){this.bucketEl?.remove(),this.bucketEl=void 0,this.el.hidden=!1,X.swirl(0),F.stage.setMode(`easel`),this.readT=0,this.reopen&&this.togglePalette(!0,!1),this.layout()}reopen=!1;openLesson(e,t=0){this.lesson?.el.remove(),this.lesson?.guide.remove();let n=Z(`img`,{class:`guide`,alt:``,hidden:!0});document.getElementById(`ui`).prepend(n),this.lesson={l:e,i:t,el:Z(`section`,{class:`lesson`,"aria-label":`Lesson`}),guide:n,on:!1,min:!1},this.el.append(this.lesson.el),this.drawLesson()}drawLesson(){let e=this.lesson,t=e.l.steps[e.i],n=new URL(`../assets/lessons/${e.l.id}-${e.i+1}.webp`,document.baseURI).href;t6(e.el).append(Z(`div`,{class:`hd`},i6(`back`,`Previous step`,()=>{e.i>0&&(e.i--,X.page(),this.drawLesson())}),Z(`h3`,null,`${e.i+1} of ${e.l.steps.length}: ${t.title}`),i6(e.i<e.l.steps.length-1?`next`:`check`,e.i<e.l.steps.length-1?`Next step`:`Finish the painting`,()=>{e.i<e.l.steps.length-1?(e.i++,X.page(),this.drawLesson()):F.finishPainting()}),i6(e.min?`plus`:`close`,e.min?`Show the instructions`:`Shrink this card`,()=>{e.min=!e.min,this.drawLesson()})),Z(`p`,null,Z(`img`,{src:n,alt:`The painting after step ${e.i+1}`,onclick:()=>p6(t.title,Z(`img`,{src:n,alt:``,style:{width:`100%`,display:`block`}}))}),t.how),...t.tip?[Z(`p`,{class:`tip`},t.tip)]:[],Z(`div`,{class:`la`},Q(`Hand me the brush`,()=>{this.pick(t.tool),Object.keys(t.mix.r)[0]===`liquidClear`?(F.session.rinse(0),$(`${hu[t.tool].name}, clean and dry.`)):(this.load(T(t.mix.r),t.mix.name),$(`${hu[t.tool].name} with ${t.mix.name}`))},`main sm`),Q(e.on?`Hide guide`:`Show guide`,()=>{e.on=!e.on,this.drawLesson()},`sm`))),e.el.classList.toggle(`min`,e.min),e.guide.src=n,e.guide.hidden=!e.on,this.placeGuide(),this.drawCols(),this.hintTubes(),requestAnimationFrame(()=>this.layout())}placeGuide(){let e=this.lesson?.guide;if(!e||e.hidden)return;let t=F.stage.view;Object.assign(e.style,{left:t.x+`px`,top:t.y+`px`,width:t.w+`px`,height:t.h+`px`})}liveState(){let e=F.live,t=this.air;t6(t),t.className=`ib`,e.active?(t.className=`air`+(e.state===`paused`?` pz`:``),t.append(Z(`span`,null,e.state===`paused`?`Paused`:`ON AIR`),Z(`span`,{class:`tm`},c(e.elapsed))),t.setAttribute(`aria-label`,`Recording controls`)):(t.classList.add(`rec`),t.append(Z(`span`,null,`Record`)),t.setAttribute(`aria-label`,`Record an episode`),this.desk?.remove(),this.desk=void 0),e.state===`live`&&(this.feedEv=`start`,this.feedT=5),this.desk&&e.active&&this.openDesk(),e.state===`finale`&&this.monitor(),(e.state===`off`||e.state===`saving`)&&this.mon?.remove(),e.state===`saving`&&$(`Saving your episode…`)}mon;monitor(){let e=F.live.comp?.canvas;e&&(this.mon=Z(`div`,{class:`monitor`},e),document.getElementById(`ui`).append(this.mon),this.desk&&this.toggleDesk())}toggleDesk(){this.desk?(this.desk.remove(),this.desk=void 0):this.openDesk()}openDesk(){this.desk?.remove();let e=F.live;if(!e.comp)return;this.meterEl=Z(`i`);let t=[1,2,3,4,5].map(t=>Z(`button`,{type:`button`,"data-s":t,onclick:()=>{X.click(),e.shot(t)}},`${t} ${C4[t]}`));this.desk=Z(`section`,{class:`desk`,"aria-label":`Recording desk`},Z(`div`,{class:`mon`}),Z(`div`,{class:`cams`},t),o6(`Automatic director`,e.director.auto,t=>{e.director.auto=t,K.show.autoDirector=t,n2()}),Z(`div`,{class:`row`},i6(K.micOn?`mic`:`micoff`,K.micOn?`Mute your microphone`:`Unmute your microphone`,()=>{s4.setMuted(K.micOn),this.openDesk()}),Z(`div`,{class:`meter`,style:{flex:`1`}},this.meterEl)),s4.state===`on`?null:Z(`small`,null,`No microphone. The picture and studio sound are recording.`),Z(`div`,{class:`row`},Q(e.state===`paused`?`Resume`:`Pause`,()=>e.state===`paused`?e.resume():e.pause(),`sm`),Q(`Show my name`,()=>e.comp?.lowerThird(K.show.host||`Your host`,K.show.show),`sm`),Q(`End the show`,()=>void this.endShow(),`main sm`))),this.desk.querySelector(`.mon`).replaceWith(e.comp.canvas),e.comp.canvas.style.aspectRatio=`${e.comp.w}/${e.comp.h}`,this.el.append(this.desk),this.deskCams()}deskCams(){this.desk?.querySelectorAll(`.cams button`).forEach(e=>e.setAttribute(`aria-pressed`,String(+e.dataset.s===F.live.director.shot)))}async endShow(){if(!F.session.meta.signed&&!await g6(`Sign off?`,`The show ends with a slow reveal of your painting and the credits. Tip: sign your name in the corner with the liner brush first.`,`End the show`,`Keep painting`))return;F.stage.paused=!0;let e=!!this.pal;e&&this.togglePalette(!1,!1),this.el.hidden=!0,await F.live.end(),this.el.hidden=!1,F.stage.paused=!1,e&&this.togglePalette(!0,!1)}cnt;count(e){if(e<=0){this.cnt?.remove(),this.cnt=void 0;return}this.cnt||(this.cnt=Z(`div`,{class:`count`,role:`timer`},Z(`span`),Q(`Cancel`,()=>{F.live.abortCountdown(),this.cnt?.remove(),this.cnt=void 0})),document.getElementById(`ui`).append(this.cnt));let t=Z(`span`,null,String(e));this.cnt.firstElementChild.replaceWith(t)}pause(){let e=F.session;e.world.strokeEnd();let t=p6(`Take a breather`,[Z(`p`,null,`${e.meta.name}. ${e.meta.strokes} strokes, ${c(e.world.time/1e3)} at the easel.`),Z(`div`,{class:`grid2`},Q(`Keep painting`,()=>t.close(),`main`),Q(`Finish this painting`,()=>{t.close(),F.finishPainting()}),Q(`Save now`,async()=>{e.dirty=!0,await e.save(),$(`Saved.`)}),Q(`Watch it from the start`,async()=>{t.close(),await e.save(),F.replay(e.meta.id)}),Q(`Look around the studio`,()=>{t.close(),this.room()}),Q(`Clean brush in the bucket`,()=>{t.close(),this.openBucket()}),Q(`Save as PNG`,()=>void this.export(`png`)),Q(`Save as JPEG`,()=>void this.export(`jpeg`)),Q(`Rename`,()=>{let t=e.meta.name,n=p6(`Rename`,c6(`Title`,t,e=>t=e,{maxlength:60}),{cls:`small`,actions:[Q(`Rename`,()=>{e.meta.name=t.trim()||`Untitled`,e.dirty=!0,this.top.querySelector(`.nm`).textContent=e.meta.name,n.close()},`main`)]})}),Q(`Settings`,()=>mb()),Q(`Save and leave`,async()=>{F.live.active?$(`End the show before you leave.`):(t.close(),await e.save(),F.title())}))],{onClose:()=>e.world.resumeClock()});e.world.pauseClock()}async export(e){let t=F.session.fullCanvas(),n=await v4(t,`image/`+e,.95);b(n,`${vi(F.session.meta.name)}.${e===`png`?`png`:`jpg`}`),$(`Saved at ${t.width} × ${t.height}.`)}room(){let e=F.stage;this.el.hidden=!0,e.setMode(`room`);let t=Z(`div`,{class:`walk`},Z(`div`,{class:`wall-x`},i6(`back`,`Back to the easel`,()=>r(),``,`Easel`)),Z(`div`,{class:`plate`},Z(`b`,null,`Have a look around`),`Drag to look. Tap the canvas, palette or bucket to use it.`));document.getElementById(`ui`).append(t);let n=e.bus.on(`pick`,e=>{e===`canvas`?r():e===`palette`?(r(),this.pal||this.togglePalette(!0)):e===`bucket`?(r(),this.openBucket()):e===`host`&&X.chime()}),r=()=>{n(),t.remove(),this.el.hidden=!1,e.setMode(`easel`),this.layout()}}frame(e){let t=F.session,n=performance.now();if(!t.world)return;t.tick(n),this.readT-=e,this.readT<=0&&!this.reading&&(this.readT=F.stage.isDrawing?.22:.6,this.reading=!0,t.readBrush().then(e=>{this.reading=!1;let n=this.loadCv.getContext(`2d`),r=n.createImageData(24,6);for(let t=0;t<e.length;t+=4){let n=Math.min(1,e[t+3]/255*2.4);r.data[t]=e[t]*n+60*(1-n),r.data[t+1]=e[t+1]*n+44*(1-n),r.data[t+2]=e[t+2]*n+28*(1-n),r.data[t+3]=255}if(n.putImageData(r,0,0),this.loadBar.style.setProperty(`--v`,String(C(t.brushFill/Math.max(.2,t.set.load)))),this.chip&&this.mixName){let e=t.brushFill>.03;this.chip.style.background=e?t.brushHex:`transparent`,this.mixName.textContent=e?function(e){let[t,n,r]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),i=Math.max(t,n,r),a=Math.min(t,n,r),o=(i+a)/2,s=i-a,c=s?s/(1-Math.abs(2*o-1)+1e-6):0;if(o>.93)return c>.35&&s>.05?`Warm white`:`White`;if(o<.09)return`Near black`;if(s<(o>.7?.035:.07)||c<.1)return o>.75?`Pale grey`:o>.4?`Grey`:`Charcoal`;let l=i===t?(n-r)/s%6:i===n?(r-t)/s+2:(t-n)/s+4;if(((l=(l*60+360)%360)<48||l>345)&&o<.42&&c<.72)return o<.17?`Dark brown`:l<18||l>345?`Russet`:`Brown`;if(l>=48&&l<78&&o<.4)return o<.2?`Dark olive`:`Olive`;let u=l<12||l>=346?o>.62?`pink`:`red`:l<38?o>.72?`peach`:`orange`:l<48?`gold`:l<68?`yellow`:l<95?`yellow-green`:l<155?`green`:l<188?`teal`:l<208?`sky blue`:l<250?`blue`:l<290?`violet`:o>.6?`pink`:`magenta`,d=o>.8?`Pale`:o>.64?`Light`:o<.2?`Very dark`:o<.34?`Deep`:c<.35?`Muted`:``,f=d?d+` `+u:u;return f[0].toUpperCase()+f.slice(1)}(t.brushHex):`Clean brush`}let i=this.tools.querySelector(`.sel`);i?.style.setProperty(`--paint`,t.brushHex),i?.style.setProperty(`--fill`,String(C(t.brushFill*2.2))),F.stage.studio.setBrush(t.tool,t.brushFill>.05?t.brushHex:`#cbb28a`)}).catch(()=>this.reading=!1));let r=F.stage,i=r.hover;this.cursorPulse=Math.max(0,this.cursorPulse-e);let a=i&&!y6()&&i.surf!==void 0&&!r.isDrawing||this.cursorPulse>0;if(this.cur.hidden=!a||this.hidden,a){let e=hu[t.tool],n=r.view.w/t.world.w,a=i&&!y6()&&!this.cursorPulse?i.x:r.view.x+r.view.w/2,o=i&&!y6()&&!this.cursorPulse?i.y:r.view.y+r.view.h/2,s=i?.surf===1&&r.pal?r.pal.w/840*Math.min(1,34/(e.u*t.set.size)):n,c=Math.max(5,e.u*2*t.set.size*s),l=Math.max(4,e.v*2*t.set.size*s);this.cur.className=`cur`+([`liner`,`sponge`,`filbert`,`blender`].includes(t.tool)?` rd`:``),Object.assign(this.cur.style,{width:c+`px`,height:l+`px`,transform:`translate(${a-c/2}px,${o-l/2}px) rotate(${t.set.angle}rad)`})}if(F.live.active){let e=this.air.querySelector(`.tm`);e&&(e.textContent=c(F.live.elapsed)),this.meterEl&&(this.meterEl.style.transform=`scaleX(${s4.level()})`)}if((K.audience||t.meta.mode===`career`)&&K.audience&&!this.hidden){if(this.feedT-=e,this.feedT<0){this.feedT=7+this.r()*12,this.feed||this.el.append(this.feed=Z(`div`,{class:`feed`,"aria-live":`off`}));let e=function(e,t,n,r){let i=t.slice().sort((e,t)=>t.loyalty-e.loyalty).slice(0,24),a=u(e,i.length?i:t);return{name:a.name,text:ab(u(e,sb[n]),{host:r||`friend`,t:a.town.split(`,`)[0]})}}(this.r,F.career?.viewers??this.viewers,this.feedEv,K.show.host);for(this.feed.append(Z(`p`,null,Z(`b`,null,e.name.split(` `)[0]+` `),e.text));this.feed.children.length>3;)this.feed.firstChild.remove();this.feedEv=`idle`}}else this.feed&&=(this.feed.remove(),void 0)}key(e,t){if(e.target.matches?.(`input:not([type=range]):not([type=checkbox]),textarea,select`))return;if(e.code===`Space`){F.stage.space=t,t&&!m6()&&!e.target.matches?.(`button`)&&e.preventDefault();return}if(!t)return;let n=K.keys,r=t=>function(e,t){let n=t.toLowerCase().split(`+`),r=n[n.length-1]||`+`,i=n.includes(`ctrl`),a=n.includes(`shift`),o=n.includes(`alt`);return(e.ctrlKey||e.metaKey)===i&&e.altKey===o&&(a?e.shiftKey:!e.shiftKey||!/^[a-z]$/.test(r))&&e.key.toLowerCase()===r}(e,n[t]);if(m6()){e.key===`Escape`&&(m6().close(),e.preventDefault());return}if(this.bucketEl){e.key===`Escape`&&this.closeBucket();return}if(this.el.hidden)return;let i=F.session,o=e=>{let t=hu[i.tool];i.set.size=C(i.set.size*e,t.minSize,t.maxSize),this.syncSize(),this.cursorPulse=.6};if(r(`redo`))this.redo();else if(r(`undo`))this.undo();else if(r(`brushes`))this.brushSheet();else if(r(`knife`))this.pick(`knife`);else if(r(`palette`))this.togglePalette();else if(r(`clean`))this.quickClean();else if(r(`record`))F.live.active?this.toggleDesk():ub();else if(r(`fit`))F.stage.fit();else if(r(`hide`))this.hide(!this.hidden);else if(r(`sizeUp`))o(1.08);else if(r(`sizeDown`))o(1/1.08);else if(r(`dry`))this.brushSheet();else if(r(`pause`))this.pause();else if(/^[1-6]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey)F.live.active?F.live.shot(+e.key):this.pick(a[e.key-1]);else return;e.preventDefault()}},gb=[{name:`Local Public Access`,rep:0,regular:0},{name:`Community Favorite`,rep:40,regular:110},{name:`Regional Broadcaster`,rep:120,regular:520},{name:`Statewide Celebrity`,rep:280,regular:2600},{name:`National Television Host`,rep:560,regular:14e3},{name:`Internationally Syndicated Artist`,rep:1e3,regular:7e4},{name:`Painting Legend`,rep:1700,regular:3e5}],_b=[`Tuesday, 6:30 AM`,`Thursday, 11:00 PM`,`Saturday, 9:00 AM`,`Sunday, 4:00 PM`,`Weekdays, 7:30 PM`],vb=[{id:`camera`,name:`Camera operator`,wage:45,level:2,perk:`Steadier shots keep people watching (+4 engagement)`},{id:`sound`,name:`Sound engineer`,wage:40,level:2,perk:`Clear sound (+3 engagement)`},{id:`mail`,name:`Mail assistant`,wage:30,level:1,perk:`Two more letters every week`},{id:`producer`,name:`Producer`,wage:140,level:4,perk:`Better contract offers (+15%)`}],yb=[{kind:`prints`,name:`Postcards and prints`,cost:120,level:1,weeks:8,base:26,per:.05},{kind:`workshop`,name:`Weekend painting workshop`,cost:260,level:2,weeks:4,base:95,per:.08},{kind:`book`,name:`Instructional book`,cost:900,level:3,weeks:20,base:90,per:.03},{kind:`supplies`,name:`Branded brushes and paints`,cost:2600,level:4,weeks:26,base:240,per:.02},{kind:`exhibit`,name:`Gallery exhibition`,cost:1500,level:3,weeks:3,base:620,per:.03},{kind:`tour`,name:`Live painting tour`,cost:9e3,level:5,weeks:8,base:2600,per:.02}],bb=[[`KLPA Channel 41`,`WPIN Community TV`,`Channel 8 Mornings`],[`KTRV Regional`,`Valley Public Television`,`WHLO 12`],[`Tri-State Broadcasting`,`Great Lakes Public TV`,`KSUN Network`],[`Statewide Public Media`,`Golden Coast Television`],[`National Arts Television`,`Homestead Network`],[`Meridian International`,`Worldview Broadcasting`],[`Everywhere, Forever Syndication`]],xb=[`Maple Hill Canvas Co.`,`Otter Creek Coffee`,`Pinefeather Brushes`,`Grandview Hardware`,`Bluebell Tea`,`Two Rivers Credit Union`,`Harbor & Sons Frames`];function Sb(e,t,n=Math.floor(Math.random()*1e9)){let r={v:1,seed:n,host:e,show:t,week:1,money:500,lifetime:0,regular:25,totalViewers:0,retention:.62,satisfaction:60,reputation:0,episodes:0,seasons:0,season:1,epInSeason:1,sold:0,paintingIncome:0,merch:0,sponsorIncome:0,donations:0,expenses:0,level:1,slot:_b[0],contracts:[{id:`first`,station:`KLPA Channel 41`,pay:60,episodes:6,done:0}],offers:[],sponsors:[],sponsorOffers:[],ventures:[],staff:[],ads:0,envs:[`classic`],items:Object.values(i2).flatMap(e=>e.items.filter(e=>e.cost===0&&e.level===1).map(e=>e.id)),canvases:4,paint:100,schedule:[],inbox:[],viewers:E6(n),log:[],streak:0,pendingSale:[]};return Cb(r,o(n+1),2),r}function Cb(e,t,n){let r=e.viewers.slice().sort((e,t)=>t.loyalty-e.loyalty);for(let i=0;i<n;i++){let n=t()<.65?u(t,r.slice(0,14)):u(t,r);e.inbox.unshift(ob(t,n,e.host,e.week,e.lastTitle))}e.inbox=e.inbox.slice(0,40)}var wb=e=>[0,25,70,160,420,1200,3600,7e3][e.level],Tb=(e,t,n)=>Math.round((14+Math.min(40,t/12)+Math.min(30,n))*[0,1,1.8,3.4,7,18,45,110][e.level]*(.8+e.satisfaction/250));function Eb(e,t){let n=o(e.seed+e.week*7919),r=[],i=[],a=[],s=(e,t)=>((t=Math.round(t))>0&&r.push({label:e,amount:t}),Math.max(0,t)),c=(e,t)=>{(t=Math.round(t))>0&&i.push({label:e,amount:t})},l={total:0,parts:[]},d=0,f=0,p=!1,m=2+Math.min(4,Math.floor(e.level/2)+ +!!t)+(e.staff.includes(`mail`)?2:0);if(t){l=function(e,t){let n=[],r=(e,t,r,i)=>n.push({label:e,got:Math.round(C(t,0,r)),of:r,note:i});r(`You showed up`,35,35,`Everyone gets this. Turning on the lights is the hard part.`),r(`Finished the show`,(t.finished?8:0)+(t.signed?4:0),12,t.signed?`Painted through to the signature.`:t.finished?`Finished. Sign it next time for the full moment.`:`Ended early, and that’s allowed.`),r(`Time at the easel`,Math.min(1,t.strokes/90)*7+Math.min(1,t.minutes/8)*7,14,`${t.strokes} strokes in ${Math.max(1,Math.round(t.minutes))} min`),r(`Theme`,t.themeTag?5+(t.themeColorsTotal?t.themeColorsUsed/t.themeColorsTotal*6:6):4,11,t.themeTag?t.themeColorsTotal?`Used ${t.themeColorsUsed} of ${t.themeColorsTotal} suggested colors`:`You had a theme and ran with it.`:`Free choice`),r(`Viewer requests`,(t.letterId?8:0)+(t.dedicated?4:0),12,t.letterId?`You painted what somebody asked for.`:t.dedicated?`A dedication goes a long way.`:`Open a letter before the show to answer a request.`),r(`Different tools`,t.tools*1.4,6,`${t.tools} tools used`),r(`On schedule`,Math.min(6,2+e.streak),6,e.streak>1?`${e.streak} weeks in a row`:`Air again next week to build a streak.`),r(`On tape`,(t.recorded?2:0)+(t.narrated?2:0),4,t.narrated?`Recorded with your voice.`:t.recorded?`Recorded.`:`Not recorded.`);let i=(e.staff.includes(`camera`)?4:0)+(e.staff.includes(`sound`)?3:0);return i&&r(`Your crew`,i,7,`Better pictures, better sound.`),{total:C(n.reduce((e,t)=>e+t.got,0),0,100),parts:n}}(e,t);let r=l.total/100;e.streak++;let i=e.regular*k(n,.25,.6)+12*e.level**2+e.ads*.35;d=Math.round(e.regular*(.78+.2*r)+i);let o=gb[Math.min(gb.length-1,e.level)].regular,c=C((o*1.2-e.regular)/(o||1),.12,1);f=Math.round((4+e.regular*(.05+.3*r)*c+i*.12*r)*(1+Math.min(.5,e.ads/900))),e.regular+=f,e.totalViewers+=d,e.retention=C(e.retention*.6+(.45+.5*r)*.4),e.satisfaction=C(e.satisfaction*.7+(40+62*r)*.3,30,100),e.reputation+=Math.round(3+r*7*(1+e.level*.55)),e.episodes++,e.lastTitle=t.title;for(let n of e.contracts)n.done<n.episodes&&(n.done++,s(n.station,n.pay*(n.bonusTag&&n.bonusTag===t.themeTag?1.25:1)),n.done===n.episodes&&a.push(`Your run with ${n.station} is complete. New offers are on the desk.`));e.contracts=e.contracts.filter(e=>e.done<e.episodes),e.donations+=s(`Viewer donations`,(4+Math.sqrt(e.regular)*1.4)*(.5+r));let u=e.inbox.find(e=>e.id===t.letterId);if(u){u.done=!0;let t=e.viewers.find(e=>e.id===u.from);t&&(t.loyalty=Math.min(100,t.loyalty+22),t.history.push({week:e.week,what:`painted:`+(u.subject??`what I asked for`)}),a.push(`${t.name} is telling everyone in ${t.town.split(`,`)[0]}.`))}if(t.dedicated){let n=e.viewers.find(e=>e.name===t.dedicated);n&&(n.loyalty=Math.min(100,n.loyalty+14),n.history.push({week:e.week,what:`dedicated`}))}e.viewers.forEach(e=>{e.loyalty=C(e.loyalty+(t.themeTag&&e.likes.includes(t.themeTag)?3:.6),0,100)}),e.paint=Math.max(0,e.paint-12),++e.epInSeason>13&&(e.epInSeason=1,e.season++,e.seasons++,p=!0,e.reputation+=12,a.push(`Season ${e.season-1} wrapped. Thirteen episodes, all yours.`))}else e.streak=0,e.regular=Math.max(25,Math.round(e.regular*.985)),a.push(`You took the week off. The regulars will wait.`);for(let t of e.sponsors)e.sponsorIncome+=s(t.name,t.weekly),t.weeks--;e.sponsors=e.sponsors.filter(e=>e.weeks>0);for(let t of e.ventures)e.merch+=s(t.name,t.weekly*k(n,.8,1.25)),t.weeks--;e.ventures=e.ventures.filter(e=>e.weeks>0),c(`Studio rent`,wb(e));for(let t of e.staff){let n=vb.find(e=>e.id===t);c(n.name,n.wage*(1+e.level*.3))}c(`Advertising`,e.ads),e.paint<20&&(c(`Paint restock`,18),e.paint=100);let h=r.reduce((e,t)=>e+t.amount,0),g=i.reduce((e,t)=>e+t.amount,0),_=0;e.money+=h-g,e.money<0&&(_=-e.money,e.money=0,a.push(`The station covered what you were short. It happens to everybody.`)),e.lifetime+=h,e.expenses+=g-_,e.schedule=e.schedule.filter(t=>t.week>e.week),e.week++;let v=e.level;for(;e.level<gb.length&&e.reputation>=gb[e.level].rep&&e.regular>=gb[e.level].regular;)e.level++;return Cb(e,n,m),function(e,t){let n=e.staff.includes(`producer`)?1.15:1;if(e.contracts.length<1+Math.floor(e.level/3)&&e.offers.length<3)for(let r=e.offers.length;r<2;r++){let r=[0,65,140,340,900,2800,8200,21e3][e.level];e.offers.push({id:gu(`k`),station:u(t,bb[e.level-1]),pay:Math.round(r*k(t,.85,1.25)*n/5)*5,episodes:Math.round(k(t,4,13)),done:0,bonusTag:t()<.5?u(t,[`mountain`,`lake`,`winter`,`ocean`,`forest`,`cabin`]):void 0})}e.level>=2&&e.sponsors.length<1+Math.floor(e.level/3)&&e.sponsorOffers.length<2&&t()<.6&&e.sponsorOffers.push({id:gu(`s`),name:u(t,xb),weekly:Math.round([0,0,40,95,260,800,2400,6e3][e.level]*k(t,.8,1.2)),weeks:Math.round(k(t,5,12))})}(e,n),e.log.unshift({week:e.week-1,title:t?.title??`Week off`,engagement:l.total,viewers:d,income:h,costs:g}),e.log=e.log.slice(0,60),{engagement:l.total,parts:l.parts,watched:d,gained:f,income:r,costs:i,net:h-g+_,covered:_,levelUp:e.level>v?e.level:void 0,letters:m,seasonDone:p,notes:a}}var e8=(e,t)=>C(.92-t*2.1+e.satisfaction/420+e.level*.02+(e.staff.includes(`producer`)?.12:0),.05,.97);function t8(e,t,n,r=Math.random()){let i=e.offers.find(e=>e.id===t);return!i||i.negotiated?!1:(i.negotiated=!0,r<e8(e,n)&&(i.pay=Math.round(i.pay*(1+n)/5)*5,!0))}function n8(e,t){return e.money<t?!1:(e.money-=t,e.expenses+=t,!0)}function r8(e,t,n,r){return e.items.includes(t)||e.level<r||!n8(e,n)?!1:(e.items.push(t),!0)}var i8=async()=>(await G.all(`paintings`)).sort((e,t)=>t.updated-e.updated),a8=async()=>(await G.all(`episodes`)).filter(e=>e.status!==`recording`).sort((e,t)=>t.date-e.date),o8=e=>Object.entries(e).sort((e,t)=>t[1]-e[1])[0]?.[0];async function s8(e){let t=Z(`div`),n=!1,r=p6(`My gallery`,t,{cls:`wide`,onClose:()=>{n||e()}}),i=e=>{n=!0,r.close(),e()},a=async()=>{let n=await i8();t6(t),n.length?t.append(Z(`div`,{class:`row`,style:{"margin-bottom":`18px`}},Q([r6(`walk`),`Walk through the gallery`],()=>i(()=>F.walk(()=>void s8(e))),`main`),Z(`span`,{class:`mt`},`${n.length} painting${n.length>1?`s`:``}`)),Z(`div`,{class:`pics`},n.map(e=>Z(`button`,{type:`button`,onclick:()=>{X.click(),s(e)}},Z(`img`,{src:v6(e.thumb),alt:e.name,loading:`lazy`}),Z(`b`,null,e.name),Z(`span`,{class:`mt`},e.sold?`Sold to ${e.sold.to}`:e.status===`wip`?`In progress`:m(e.updated)))))):t.append(Z(`div`,{class:`empty`},Z(`b`,null,`Bare walls, for now`),Z(`p`,null,`Everything you paint is hung here, finished or not.`),Q(`Start a painting`,()=>i(()=>F.setupPainting({mode:`free`})),`main`)))},s=e=>{let t=o8(e.tools),n=e.lesson&&oe(e.lesson),r=F.career,s=e.episode,l=e.colors.map(e=>({n:e,hex:g.find(t=>t.name===e)?.hex??K.customMixes.find(t=>t.name===e)?.hex})).filter(e=>e.hex),d=async()=>{await G.put(`paintings`,e),await a()},f=p6(e.name,[Z(`img`,{src:v6(e.thumb),alt:e.name,style:{width:`100%`,display:`block`,"margin-bottom":`14px`}}),Z(`div`,{class:`grid2`},Z(`div`,null,Z(`p`,null,Z(`b`,null,`Painted `),m(e.created)),Z(`p`,null,Z(`b`,null,`Time at the easel `),c(e.ms/1e3)),Z(`p`,null,Z(`b`,null,`Brushstrokes `),e.strokes.toLocaleString())),Z(`div`,null,Z(`p`,null,Z(`b`,null,`Favorite tool `),t?hu[t].name:`None yet`),Z(`p`,null,Z(`b`,null,`Canvas `),`${e.w/64} × ${e.h/64} in`),e.theme?Z(`p`,null,Z(`b`,null,`Theme `),e.theme):n?Z(`p`,null,Z(`b`,null,`Lesson `),n.title):null)),l.length?Z(`div`,{class:`chips`},l.map(e=>Z(`span`,null,Z(`i`,{style:{background:e.hex}}),e.n))):null,Z(`div`,{class:`row`,style:{"margin-top":`18px`}},Q(e.status===`wip`?`Keep painting`:`Reopen for painting`,()=>{f.close(),i(()=>void F.openPainting(e.id))},`main`),Q(`Watch it being painted`,()=>{f.close(),i(()=>void F.replay(e.id))}),s?Q(`Watch the episode`,async()=>{let e=await G.get(`episodes`,s);e?f8([e],0):$(`That episode has been deleted.`)}):null,Q(`PNG`,()=>void c8(e,`png`)),Q(`JPEG`,()=>void c8(e,`jpeg`)),Q(`Rename`,()=>{let t=e.name,n=p6(`Rename`,c6(`Title`,t,e=>t=e,{maxlength:60}),{cls:`small`,actions:[Q(`Rename`,async()=>{e.name=t.trim()||`Untitled`,await d(),n.close(),f.close()},`main`)]})}),r&&!e.sold&&e.status===`done`?Q(`Sell for ${A(Tb(r,e.strokes,e.ms/6e4))}`,async()=>{let t=Tb(r,e.strokes,e.ms/6e4),n=function(e,t){let n=o(e.seed+e.sold*131+e.week);e.money+=t,e.lifetime+=t,e.paintingIncome+=t,e.sold++;let r=u(n,e.viewers);return r.loyalty=Math.min(100,r.loyalty+10),r.history.push({week:e.week,what:`bought a painting`}),r}(r,t);e.sold={price:t,to:n.name,week:r.week},await F.saveCareer(),await d(),f.close(),X.coin(),$(`${n.name} of ${n.town} took it home for ${A(t)}.`,5e3)}):null,Q(`Delete`,async()=>{await g6(`Delete this painting?`,`“${e.name}” and its replay will be gone for good.`,`Delete painting`)&&(await G.del(`paintings`,e.id),await G.del(`paintdata`,e.id),f.close(),await a())},`warn`)),u6(`Frame`,l6(`Frame`,[[`gold`,`Gold`],[`walnut`,`Walnut`],[`white`,`White`],[`black`,`Black`],[`none`,`No frame`]],e.frame,t=>{e.frame=t,G.put(`paintings`,e)})),o6(`Hang in the gallery and studio`,!e.hidden,t=>{e.hidden=!t,G.put(`paintings`,e).then(()=>F.refreshStudio())})])};await a()}async function c8(e,t){$(`Preparing the full-size picture…`);let{Session:n}=await E(async()=>{let{Session:e}=await Promise.resolve().then(()=>h4);return{Session:e}},void 0,import.meta.url),r=new n(F.stage.eng);if(!await r.open(e.id)){$(`This painting could not be read.`);return}let i=r.fullCanvas();r.dispose(),F.stage.world&&F.stage.show(F.stage.world),b(await v4(i,`image/`+t,.95),`${vi(e.name)}.${t===`png`?`png`:`jpg`}`),$(`Saved at ${i.width} × ${i.height}.`)}async function l8(e){let t=Z(`div`),n=`date`,r=!1,i=p6(`Episode archive`,t,{cls:`wide`,onClose:()=>{r||e()}}),a=await G.get(`kv`,`playlists`)??[],o=()=>G.put(`kv`,a,`playlists`),s=async()=>{let e=await a8();if(t6(t),!e.length){t.append(Z(`div`,{class:`empty`},Z(`b`,null,`Nothing on tape yet`),Z(`p`,null,`Tap Record at the easel and your first episode will be listed here, ready to watch and share.`),Q(`Host a show`,()=>{r=!0,i.close(),F.setupPainting({mode:`show`})},`main`)));return}let l=e.slice();n===`show`&&l.sort((e,t)=>e.show.localeCompare(t.show)||e.season-t.season||e.episode-t.episode),n===`theme`&&l.sort((e,t)=>e.theme.localeCompare(t.theme)),n===`length`&&l.sort((e,t)=>t.duration-e.duration);let u=n===`fav`?l.filter(e=>e.favorite):l,d=``;t.append(Z(`div`,{class:`row`,style:{"margin-bottom":`14px`}},Q([r6(`play`,20,!0),`Watch continuously`],()=>f8(e.slice().sort((e,t)=>e.date-t.date),0,!0),`main`),Q(`Playlists`,()=>function(e,t,n){let r=Z(`div`),i=()=>{t6(r),e.length?r.append(Z(`ul`,{class:`list`},e.map(r=>{let a=r.eps.map(e=>t.find(t=>t.id===e)).filter(Boolean);return Z(`li`,{style:{"grid-template-columns":`1fr auto`}},Z(`div`,null,Z(`div`,{class:`ti`},r.name),Z(`div`,{class:`mt`},`${a.length} episode${a.length===1?``:`s`}, ${c(a.reduce((e,t)=>e+t.duration,0))}`)),Z(`div`,{class:`acts`},i6(`play`,`Play ${r.name}`,()=>{a.length?f8(a,0,!0):$(`This playlist is empty.`)}),i6(`trash`,`Delete ${r.name}`,()=>{e.splice(e.indexOf(r),1),n(),i()})))}))):r.append(Z(`div`,{class:`empty`},Z(`b`,null,`No playlists yet`),Z(`p`,null,`Tap the plus sign next to any episode to start one.`)))};i(),p6(`Playlists`,r)}(a,e,o)),Z(`div`,{style:{flex:`1`}}),l6(`Sort`,[[`date`,`Newest`],[`show`,`Season`],[`theme`,`Theme`],[`length`,`Longest`],[`fav`,`Favorites`]],n,e=>{n=e,s()})),u.length?null:Z(`p`,null,`No favorites yet. Tap the heart next to an episode.`));let f=Z(`ul`,{class:`list`});for(let e of u){if(n===`show`){let t=`${e.show}, Season ${e.season}`;t!==d&&(d=t,f.append(Z(`li`,{style:{"grid-template-columns":`1fr`}},Z(`h3`,{style:{margin:`6px 0 0`}},t))))}f.append(Z(`li`,null,e.thumb?Z(`img`,{src:v6(e.thumb),alt:``,loading:`lazy`}):Z(`div`,{class:`noimg`}),Z(`div`,null,Z(`div`,{class:`ti`},e.title),Z(`div`,{class:`mt`},e.kind===`timelapse`?`Time-lapse`:`${e.show}, S${e.season} E${e.episode}`,`, ${m(e.date)}, ${c(e.duration)}, ${h(e.size)}`),e.status===`recovered`?Z(`div`,{class:`mt`},`Recovered after an interruption`):null),Z(`div`,{class:`acts`},i6(`play`,`Watch ${e.title}`,()=>f8([e],0)),(()=>{let t=i6(`heart`,`Favorite`,()=>{e.favorite=!e.favorite,t.setAttribute(`aria-pressed`,String(e.favorite)),G.put(`episodes`,e)});return t.setAttribute(`aria-pressed`,String(e.favorite)),t})(),i6(`save`,`Download`,()=>u8(e)),i6(`plus`,`Add to a playlist`,()=>d8(a,e,o)),i6(`trash`,`Delete`,async()=>{await g6(`Delete this episode?`,`“${e.title}” will be gone for good. The painting stays in your gallery.`,`Delete episode`)&&(await C3(e.id),await s())}))))}t.append(f)};await s()}function u8(e){let t=vi(`${e.show} S${e.season}E${e.episode} ${e.title}`),n=async()=>{let n=await x3(e);if(!n)return;let r=new File([n],`${t}.${g3(e.mime)}`,{type:e.mime});try{await navigator.share({files:[r],title:e.title})}catch{}},r=`canShare`in navigator&&navigator.canShare?.({files:[new File([``],`a.`+g3(e.mime),{type:e.mime})]});p6(`Download`,[Z(`p`,null,`“${e.title}”, ${c(e.duration)}`),Z(`div`,{class:`row`},Q(`Video (${g3(e.mime).toUpperCase()})`,async()=>{let n=await x3(e);n?b(n,`${t}.${g3(e.mime)}`):$(`The video file is missing.`)},`main`),e.narration?Q(`Voice only (${g3(e.narration).toUpperCase()})`,async()=>{let n=await S3(e);n?b(n,`${t} narration.${g3(e.narration)}`):$(`There is no voice track for this episode.`)}):null,r?Q(`Share…`,()=>void n()):null)],{cls:`small`})}function d8(e,t,n){let r=``,i=p6(`Add to a playlist`,[e.map(e=>Q(`${e.name} (${e.eps.length})`,()=>{e.eps.includes(t.id)||e.eps.push(t.id),n(),i.close(),$(`Added to ${e.name}.`)})),c6(`New playlist`,``,e=>r=e,{maxlength:40,placeholder:`Rainy evenings`})],{cls:`small`,actions:[Q(`Create playlist`,()=>{r.trim()&&(e.push({id:gu(`l`),name:r.trim(),eps:[t.id]}),n(),i.close(),$(`Created ${r.trim()}.`))},`main`)]})}function f8(e,t,n=!1){let r=e.slice(),i=t,a=n,s=!1,l=n,u=!1,d=``,f=0,p=!1,m=Z(`video`,{playsinline:!0,preload:`auto`}),h=Z(`canvas`,{width:1280,height:720,hidden:!0}),g=Z(`input`,{type:`range`,min:0,max:1e3,step:1,value:`0`,"aria-label":`Position`}),_=Z(`span`,{style:{"font-variant-numeric":`tabular-nums`}},`0:00`),v=Z(`b`,{style:{font:`400 18px/1.1 var(--display)`,flex:`1`}}),y=i6(`pause`,`Play or pause`,()=>m.paused?void m.play():m.pause()),b=(e,t,n,r)=>{let i=i6(e,t,()=>{r(),i.setAttribute(`aria-pressed`,String(n()))});return i.setAttribute(`aria-pressed`,String(n())),i},x=Z(`select`,{"aria-label":`Speed`,onchange:()=>m.playbackRate=+x.value},[.5,.75,1,1.25,1.5,2,4].map(e=>Z(`option`,{value:e,selected:e===1},e+`×`))),S=Z(`input`,{type:`range`,min:0,max:1,step:.01,value:`1`,"aria-label":`Volume`,style:{width:`90px`,"--f":`100%`},oninput:()=>{m.volume=+S.value,S.style.setProperty(`--f`,S.value*100+`%`)}}),C=i6(`fit`,`Fullscreen`,()=>{document.fullscreenElement?document.exitFullscreen():T.requestFullscreen?T.requestFullscreen():m.webkitEnterFullscreen?.()}),w=Z(`div`,{class:`bar2`},Z(`div`,{class:`row`,style:{"flex-wrap":`nowrap`}},v,_,i6(`close`,`Turn off the television`,()=>M())),g,Z(`div`,{class:`row`},i6(`back`,`Previous`,()=>k(-1)),y,i6(`next`,`Next`,()=>k(1)),x,S,C,i6(`save`,`Download`,()=>u8(r[i])),e.length>1?[b(`shuffle`,`Shuffle`,()=>s,()=>{s=!s;let t=r[i];r=s?O(o(Date.now()),e):e.slice(),i=r.indexOf(t)}),b(`loop`,`Loop`,()=>a,()=>a=!a),b(`tv`,`Station identification between shows`,()=>l,()=>l=!l)]:null,Q(`Clean picture`,()=>{u=!0,w.hidden=!0,$(`Controls hidden for capture. Tap the picture to bring them back.`)},`sm`))),T=Z(`div`,{class:`monitor`,onclick:e=>{w.contains(e.target)||(u=!1,w.hidden=!1,f=0)}},m,h,w);document.getElementById(`ui`).append(T),X.setMusic(!1),X.setAmbience({room:0});let E=async()=>{let e=r[i];v.textContent=e.title,m.pause();let t=await x3(e);p||(t?(d&&URL.revokeObjectURL(d),d=URL.createObjectURL(t),h.hidden=!0,m.hidden=!1,m.src=d,m.playbackRate=+x.value,m.play().catch(()=>{})):$(`“${e.title}” has no video file.`))},D=(e,t)=>{m.hidden=!0,h.hidden=!1,X.theme(`ident`);let n=h.getContext(`2d`),a=performance.now(),o=r[(i+1)%r.length],s=()=>{if(p)return;let e=(performance.now()-a)/1e3,r=n.createLinearGradient(0,0,0,720);r.addColorStop(0,`#15402c`),r.addColorStop(1,`#0b2116`),n.fillStyle=r,n.fillRect(0,0,1280,720);let i=Math.min(1,e*1.4);[`#e8654c`,`#f2a21b`,`#1f8791`].forEach((e,t)=>{n.fillStyle=e,n.fillRect(0,520+t*24,1280*Math.min(1,Math.max(0,i*1.6-t*.2)),18)}),n.globalAlpha=i,n.drawImage(F.logo,440,90,400,267),n.fillStyle=`#f8e9c2`,n.textAlign=`center`,n.font=`400 38px Caprasimo, Georgia`,n.fillText(`Coming up next`,640,420),n.font=`600 30px Cabin, sans-serif`,n.fillText(o.title,640,470),n.globalAlpha=1,e<5?requestAnimationFrame(s):t()};s()},k=e=>{let t=i+e;if(t<0||t>=r.length){if(!a&&!(e<0)){M();return}i=(t+r.length)%r.length}else i=t;E()};m.onended=()=>{r.length===1&&!a?w.hidden=u:i+1>=r.length&&!a?w.hidden=!1:l?D(`ident`,()=>k(1)):k(1)},m.ontimeupdate=()=>{let e=isFinite(m.duration)?m.duration:r[i].duration;g.matches(`:active`)||(g.value=String(m.currentTime/e*1e3),g.style.setProperty(`--f`,m.currentTime/e*100+`%`)),_.textContent=`${c(m.currentTime)} / ${c(e)}`},g.oninput=()=>{let e=isFinite(m.duration)?m.duration:r[i].duration;m.currentTime=g.value/1e3*e,g.style.setProperty(`--f`,g.value/10+`%`)},m.onplay=m.onpause=()=>{y.replaceChildren(r6(m.paused?`play`:`pause`,22,m.paused))};let A=e=>{e.key===`Escape`?(M(),e.stopPropagation()):e.key===` `?(m.paused?m.play():m.pause(),e.preventDefault()):e.key===`ArrowRight`?m.currentTime+=10:e.key===`ArrowLeft`&&(m.currentTime-=10)};addEventListener(`keydown`,A,!0),T.addEventListener(`pointermove`,()=>{f=0,u||(w.hidden=!1)});let j=setInterval(()=>{++f>4&&!m.paused&&!w.contains(document.activeElement)&&(w.hidden=!0)},1e3),M=()=>{p||(p=!0,clearInterval(j),removeEventListener(`keydown`,A,!0),m.pause(),document.fullscreenElement&&document.exitFullscreen(),T.remove(),d&&URL.revokeObjectURL(d),F.ambience())};return E(),M}async function p8(e,t){let n=await G.get(`paintings`,e),r=await G.get(`paintdata`,e);if(!n||!r){$(`This painting has no replay data.`),t();return}let i=JSON.parse(new TextDecoder().decode(await by(r.ops))),a=F.stage,o=n.episode?await G.get(`episodes`,n.episode):void 0,s=o?await x3(o):null,l=new m4(a.eng,{w:n.w,h:n.h,unit:n.unit,ops:i,cps:r.cps},!0);l.speed=10,a.show(l.world),a.setMode(`easel`),a.pal=null,a.paused=!0;let u=s?Z(`video`,{src:URL.createObjectURL(s),preload:`auto`,playsinline:!0}):null,d=!1,f=!1,p=Z(`input`,{type:`range`,min:0,max:1e3,value:`0`,"aria-label":`Replay position`}),m=Z(`span`,{style:{"font-variant-numeric":`tabular-nums`}}),h=i6(`pause`,`Play or pause`,()=>l.toggle()),g=Z(`select`,{"aria-label":`Replay speed`,onchange:()=>{l.speed=+g.value,d&&l.speed>4&&_(!1)}},p4.map(e=>Z(`option`,{value:e,selected:e===10},e+`×`))),_=e=>{d=e;let t=l.realTime;if(l.retime(!e),e){g.value=`1`,l.speed=1;let e=i.find(e=>e.k===`mark`&&e.what===`rec-start`&&e.ref===o.id);l.seek(Math.max(t,e?.t??0))}else u?.pause(),l.seek(Math.min(l.time,l.duration));v?.setAttribute(`aria-pressed`,String(e))},v=u?i6(`mic`,`Play with my narration`,()=>_(!d),``,`Narration`):null,y=Z(`div`,{class:`bar2`},Z(`div`,{class:`row`,style:{"flex-wrap":`nowrap`}},Z(`b`,{style:{font:`400 18px/1.1 var(--display)`,flex:`1`}},n.name),m,i6(`close`,`Close the replay`,()=>w())),p,Z(`div`,{class:`row`},i6(`undo`,`Back to the blank canvas`,()=>{l.seek(0)}),h,g,v,Q(`Paint from here`,async()=>{if(l.pause(),await g6(`Start a new painting from this moment?`,`A copy opens at the easel exactly as it looks now. The original is untouched.`,`Paint from here`)){let e=l.opsSoFar(),t=r.cps;w(!1),await F.session.branch(n,l.world,e,t,l.realTime),l.dispose(),await F.openPainting(F.session.meta.id)}},`main sm`),m3()?Q(`Make a time-lapse`,()=>C(),`sm`):null)),b=Z(`div`,null,y);document.getElementById(`ui`).append(b),requestAnimationFrame(()=>{a.inset={t:12,l:8,r:8,b:y.getBoundingClientRect().height+8},a.fit(!1)});let x=null;a.extra=e=>{if(l.tick(e*1e3,900),a.studio.setBrush(l.lastTool),d&&u&&o){let e=function(e,t,n){let r=null,i=0,a=!1;for(let o of e)o.k!==`mark`||o.ref!==t||o.t>n||(o.what===`rec-start`?(r=o.t,i=0,a=!0):o.what===`rec-pause`&&r!==null?(i+=o.t-r,r=null):o.what===`rec-resume`?r=o.t:o.what===`rec-stop`&&r!==null&&(i+=o.t-r,r=null));return a?(i+(r===null?0:n-r))/1e3:null}(i,o.id,l.realTime);e===null||!l.playing||e>=(u.duration||1e9)?u.paused||u.pause():(u.playbackRate=Math.min(4,Math.max(.25,l.speed)),Math.abs(u.currentTime-e-0)>.35&&(u.currentTime=e),u.paused&&u.play().catch(()=>{}))}x?.()};let S=a.bus.on(`frame`,()=>{p.matches(`:active`)||(p.value=String(l.time/l.duration*1e3),p.style.setProperty(`--f`,l.time/l.duration*100+`%`)),m.textContent=l.seeking?`Finding…`:`${c(l.time/1e3)} / ${c(l.duration/1e3)}`;let e=l.playing?`pause`:`play`;h.dataset.i!==e&&(h.dataset.i=e,h.replaceChildren(r6(e,22,e===`play`)))});p.oninput=()=>{l.seek(p.value/1e3*l.duration),p.style.setProperty(`--f`,p.value/10+`%`)};let C=()=>{let e=h3()[0],t=`20`,r=p6(`Make a time-lapse`,[Z(`p`,null,`Your painting appears from a blank canvas. The video is saved to the episode archive.`),u6(`Length`,l6(`Length`,[[`10`,`10 sec`],[`20`,`20 sec`],[`30`,`30 sec`],[`60`,`1 min`]],t,e=>t=e))],{cls:`small`,actions:[Q(`Record time-lapse`,async()=>{r.close(),await i(+t)},`main`)]}),i=async t=>{l.pause(),d&&_(!1),await l.seek(0);let[r,i]=n.w>=n.h?[1280,Math.round(1280*n.h/n.w/2)*2]:[Math.round(1280*n.w/n.h/2)*2,1280],o=Z(`canvas`,{width:r,height:i}),s=o.getContext(`2d`),c=new y3,u=0,p=()=>{let e=a.eng.thumb(l.world.canvas,r);s.drawImage(_4(e.d,e.w,e.h),0,0,r,i)};p();let m={id:gu(`t`),show:K.show.show,host:K.show.host,title:n.name,season:0,episode:0,theme:n.theme??`Time-lapse`,date:Date.now(),duration:0,mime:e.mime,size:0,status:`recording`,paintingId:n.id,thumb:n.thumb,favorite:!1,w:r,h:i,fps:30,mic:!1,kind:`timelapse`,heartbeat:Date.now()};y.inert=!0,$(`Recording the time-lapse…`,t*1e3),X.setMusic(!0),await c.start(o,m,{...K.show,fps:30,narrationTrack:!1},e.mime,!0),l.speed=l.duration/1e3/t,l.play();let h=performance.now();x=()=>{let e=performance.now();u+=e-h,h=e,u>31&&(u=0,p())},await new Promise(e=>{l.onEnd=()=>e()}),l.onEnd=void 0,p(),await new Promise(e=>setTimeout(e,2200)),x=null;let v=await c.stop();X.setMusic(!1),y.inert=!1,l.speed=+g.value,f||f8([v],0)}},w=(e=!0)=>{f||(f=!0,S(),a.extra=void 0,a.paused=!1,b.remove(),u?.pause(),u&&URL.revokeObjectURL(u.src),e&&(l.dispose(),a.world=void 0,t()))};l.play()}async function m8(e){if(F.career){h8(e);return}let t=K.show.host,n=K.show.show,r=!1,i=p6(`Your first job in television`,[Z(`p`,null,`Channel 41 has a small public-access studio, a secondhand easel, one camera and an empty slot on Tuesday mornings. Twenty-five people are already watching the test pattern.`),Z(`p`,null,`You get $500 and one instruction: paint something.`),c6(`Your name`,t,e=>t=e,{maxlength:30,placeholder:`Host`}),c6(`Show name`,n,e=>n=e,{maxlength:40})],{cls:`small`,onClose:()=>{r||e()},actions:[Q(`Take the job`,async()=>{F.career=Sb(t.trim()||`Friend`,n.trim()||`Happy Little Studio`),K.show.host=F.career.host,K.show.show=F.career.show,n2(),await F.saveCareer(),r=!0,i.close(),X.chime(),h8(e)},`main`)]})}function h8(e,t=0){let n=F.career,r=[`This week`,`Mail`,`Schedule`,`Contracts`,`Business`,`Records`],i=t,a=!1,o=Z(`div`,{class:`tabs`,role:`tablist`}),s=Z(`div`),c=()=>void F.saveCareer(),l=e=>n.viewers.find(t=>t.id===e),u=e=>{a=!0,f.close(),F.setupPainting({mode:`career`,name:e.theme,...e})},d=()=>{t6(o).append(...r.map((e,t)=>{let r=t===1?n.inbox.filter(e=>!e.read).length:t===3?n.offers.length+n.sponsorOffers.length:0;return Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(t===i),onclick:()=>{X.page(),i=t,d()}},e+(r?` (${r})`:``))})),t6(s);let t=function(e){let t=gb[e.level];return t?{name:t.name,rep:C(e.reputation/t.rep),regular:C(e.regular/t.regular),needRep:t.rep,needRegular:t.regular}:null}(n),p=n.schedule.find(e=>e.week===n.week);if(i===0){s.append(Z(`div`,{class:`grid2`},Z(`div`,null,Z(`h3`,null,`Week ${n.week}`),Z(`p`,null,`${n.show}, Season ${n.season} Episode ${n.epInSeason}. ${n.slot}.`),Z(`p`,null,Z(`b`,null,gb[n.level-1].name),t?`. Next: ${t.name}.`:`. There is nothing above this.`),t?[Z(`small`,null,`Reputation ${n.reputation} of ${t.needRep}`),Z(`div`,{class:`bar am`,style:{margin:`3px 0 8px`}},Z(`i`,{style:{width:t.rep*100+`%`}})),Z(`small`,null,`Regular viewers ${n.regular.toLocaleString()} of ${t.needRegular.toLocaleString()}`),Z(`div`,{class:`bar`,style:{margin:`3px 0`}},Z(`i`,{style:{width:t.regular*100+`%`}}))]:null),Z(`div`,null,Z(`h3`,null,A(n.money)),Z(`p`,null,`${n.regular.toLocaleString()} regular viewers. ${Math.round(n.satisfaction)}% happy.`),Z(`p`,null,`${n.canvases} canvas${n.canvases===1?``:`es`}, ${Math.round(n.paint)}% paint.`),Z(`div`,{class:`row`},Q(`Buy 5 canvases, $30`,()=>{n8(n,30)?(n.canvases+=5,X.coin(),c(),d()):$(`Not quite enough in the budget.`)},`sm`),Q(`Restock paint, $18`,()=>{n8(n,18)?(n.paint=100,X.coin(),c(),d()):$(`Not quite enough in the budget.`)},`sm`)))));let e=p?.letter?n.inbox.find(e=>e.id===p.letter):void 0;s.append(Z(`h3`,null,p?`Tonight: ${p.theme}`:`Tonight is wide open`),Z(`p`,null,p?e?`${l(e.from)?.name} asked for this one.`:`Planned on your schedule.`:`Paint anything you like, follow a lesson, or answer a letter.`),Z(`div`,{class:`row`},Q(p?`Start the show`:`Paint anything`,()=>u(p?{theme:p.theme,tag:p.tag,lesson:p.themeId,letter:p.letter,dedicate:p.dedicate}:{}),`main`),Q(`Choose a lesson`,()=>v8(e=>u({theme:e.title,tag:_8(e.tags),lesson:e.id}))),Q(`Take the week off`,async()=>{if(await g6(`Take the week off?`,`The rent is still due, but nobody will hold it against you.`,`Take a week off`)){let e=Eb(n,null);c(),y8(e,null,()=>{}),d()}}))),n.log[0]&&s.append(Z(`h3`,null,`Last week`),Z(`p`,null,`“${n.log[0].title}” drew ${n.log[0].viewers.toLocaleString()} viewers and brought in ${A(n.log[0].income)}.`))}if(i===1&&(n.inbox.length?s.append(Z(`ul`,{class:`list`},n.inbox.map(e=>{let t=l(e.from);return e.read=!0,Z(`li`,{style:{"grid-template-columns":`1fr`}},Z(`div`,null,Z(`p`,{style:{margin:`0 0 4px`}},e.text),Z(`div`,{class:`mt`},`${t.name}, ${t.age}, ${t.town}. ${t.loyalty>75?`Never misses a show.`:t.loyalty>45?`A regular.`:`Watching for a little while.`}`)),e.done?Z(`b`,null,`You painted this.`):Z(`div`,{class:`row`},e.kind===`request`?Q(`Paint this tonight`,()=>u({theme:g8(e.subject),tag:e.tag,letter:e.id,dedicate:t.name}),`main sm`):Q(`Dedicate tonight’s show`,()=>{n.schedule=n.schedule.filter(e=>e.week!==n.week),n.schedule.push({week:n.week,theme:p?.theme??`Free painting`,tag:p?.tag,themeId:p?.themeId,dedicate:t.name}),c(),$(`Tonight is for ${t.name}.`),d()},`sm`),e.kind===`request`?Q(`Schedule it`,()=>{let r=n.week;for(;n.schedule.some(e=>e.week===r);)r++;n.schedule.push({week:r,theme:g8(e.subject),tag:e.tag,letter:e.id,dedicate:t.name}),c(),$(`Planned for week ${r}.`)},`sm`):null))}))):s.append(Z(`p`,null,`The mailbag is empty. Air a show and it will fill up.`)),c()),i===2){s.append(s6(`Your time slot`,_b.slice(0,Math.min(_b.length,n.level+1)).map(e=>[e,e]),n.slot,e=>{n.slot=e,c()}),Z(`p`,null,`Better slots open up as you grow. Plan as far ahead as you like, or leave weeks blank.`));let e=Z(`ul`,{class:`list`});for(let t=n.week;t<n.week+8;t++){let r=n.schedule.find(e=>e.week===t);e.append(Z(`li`,null,Z(`div`,{class:`tm`},`Wk ${t}`),Z(`div`,null,Z(`div`,{class:`ti`},r?.theme??`Open`),r?.dedicate?Z(`div`,{class:`mt`},`For ${r.dedicate}`):null),Z(`div`,{class:`acts`},r?Q(`Clear`,()=>{n.schedule=n.schedule.filter(e=>e!==r),c(),d()},`sm`):Q(`Plan`,()=>v8(e=>{n.schedule.push({week:t,theme:e.title,themeId:e.id,tag:_8(e.tags)}),c(),d()}),`sm`))))}s.append(e)}if(i===3&&(s.append(Z(`h3`,null,`On the air`),n.contracts.length?Z(`ul`,{class:`list`},n.contracts.map(e=>Z(`li`,null,Z(`div`,{class:`tm`},A(e.pay)),Z(`div`,null,Z(`div`,{class:`ti`},e.station),Z(`div`,{class:`mt`},`Per episode. ${e.done} of ${e.episodes} delivered.${e.bonusTag?` 25% more when you paint a ${e.bonusTag} theme.`:``}`)),Z(`span`)))):Z(`p`,null,`No station contract right now. Offers arrive after each show.`)),n.offers.length&&s.append(Z(`h3`,null,`Offers`),Z(`ul`,{class:`list`},n.offers.map(e=>Z(`li`,null,Z(`div`,{class:`tm`},A(e.pay)),Z(`div`,null,Z(`div`,{class:`ti`},e.station),Z(`div`,{class:`mt`},`Per episode, for ${e.episodes} episodes.${e.bonusTag?` Bonus for ${e.bonusTag} themes.`:``}`)),Z(`div`,{class:`acts`},Q(`Sign`,()=>{n.contracts.length>=1+Math.floor(n.level/3)?$(`Finish your current contract first. More slots open at higher levels.`):(function(e,t){let n=e.offers.find(e=>e.id===t);n&&(e.contracts.push(n),e.offers=e.offers.filter(e=>e!==n))}(n,e.id),X.chime(),c(),d())},`main sm`),e.negotiated?Z(`small`,null,`Final offer`):Q(`Negotiate`,()=>{let t=.1,r=Z(`p`),i=()=>r.textContent=`Ask for ${A(Math.round(e.pay*(1+t)/5)*5)} an episode. Chance they agree: about ${Math.round(e8(n,t)*100)}%.`;i();let a=p6(`Negotiate with ${e.station}`,[a6(`Ask for more`,.05,.4,.01,t,e=>{t=e,i()},e=>`+`+Math.round(e*100)+`%`),r,Z(`p`,null,`You get one ask. If they say no, the original offer stands.`)],{cls:`small`,actions:[Q(`Make the ask`,()=>{let r=t8(n,e.id,t);c(),a.close(),$(r?`They said yes.`:`They said no, politely. The offer still stands.`),r&&X.coin(),d()},`main`)]})},`sm`)))))),n.sponsorOffers.length||n.sponsors.length)&&s.append(Z(`h3`,null,`Sponsors`),Z(`ul`,{class:`list`},n.sponsors.map(e=>Z(`li`,null,Z(`div`,{class:`tm`},A(e.weekly)),Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},`Weekly, ${e.weeks} weeks left`)),Z(`span`))),n.sponsorOffers.map(e=>Z(`li`,null,Z(`div`,{class:`tm`},A(e.weekly)),Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},`Weekly for ${e.weeks} weeks. A mug on the table, nothing louder.`)),Q(`Accept`,()=>{(function(e,t){let n=e.sponsorOffers.find(e=>e.id===t);n&&(e.sponsors.push(n),e.sponsorOffers=e.sponsorOffers.filter(e=>e!==n))})(n,e.id),X.coin(),c(),d()},`main sm`))))),i===4&&s.append(Z(`h3`,null,`Ventures`),Z(`ul`,{class:`list`},yb.map(e=>{let t=n.ventures.find(t=>t.kind===e.kind);return Z(`li`,null,Z(`div`,{class:`tm`},A(e.cost)),Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},t?`Earning about ${A(t.weekly)} a week for ${t.weeks} more weeks`:n.level<e.level?`Opens at ${gb[e.level-1].name}`:`Earns for ${e.weeks} weeks`)),t||n.level<e.level?Z(`span`):Q(`Start`,()=>{(function(e,t){let n=yb.find(e=>e.kind===t);return!n||e.level<n.level||e.ventures.some(e=>e.kind===t)||!n8(e,n.cost)?!1:(e.ventures.push({id:gu(`u`),kind:t,name:n.name,weeks:n.weeks,weekly:Math.round(n.base+Math.min(e.regular,2e5)*n.per*.5)}),!0)})(n,e.kind)?(X.coin(),c(),d()):$(`Not quite enough in the budget.`)},`sm`))})),Z(`h3`,null,`Crew`),Z(`ul`,{class:`list`},vb.map(e=>{let t=n.staff.includes(e.id),r=Math.round(e.wage*(1+n.level*.3));return Z(`li`,null,Z(`div`,{class:`tm`},A(r)),Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},`A week. ${e.perk}.`)),n.level<e.level?Z(`small`,null,`Level ${e.level}`):Q(t?`Let go`:`Hire`,()=>{n.staff=t?n.staff.filter(t=>t!==e.id):[...n.staff,e.id],c(),d()},`sm`))})),Z(`h3`,null,`Advertising`),a6(`Each week`,0,Math.max(100,Math.round(wb(n)*2)),5,n.ads,e=>{n.ads=e,c()},A),Z(`p`,{style:{"margin-top":`14px`}},`New studios and furnishings are in Studio customization on the main menu.`)),i===5){let t=(e,t)=>Z(`p`,null,Z(`b`,null,e+` `),typeof t==`number`?t.toLocaleString():t);s.append(Z(`div`,{class:`grid2`},Z(`div`,null,t(`Total viewers`,n.totalViewers),t(`Regular viewers`,n.regular),t(`Audience retention`,Math.round(n.retention*100)+`%`),t(`Fan satisfaction`,Math.round(n.satisfaction)+`%`),t(`Reputation`,n.reputation),t(`Episodes aired`,n.episodes),t(`Seasons completed`,n.seasons)),Z(`div`,null,t(`Lifetime earnings`,A(n.lifetime)),t(`Paintings sold`,n.sold),t(`From paintings`,A(n.paintingIncome)),t(`Merchandise and events`,A(n.merch)),t(`Sponsorship`,A(n.sponsorIncome)),t(`Donations`,A(n.donations)),t(`Studio expenses`,A(n.expenses)))),Z(`h3`,null,`Your most loyal fans`),Z(`ul`,{class:`list`},n.viewers.slice().sort((e,t)=>t.loyalty-e.loyalty).slice(0,8).map(e=>Z(`li`,{style:{"grid-template-columns":`1fr`}},Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},`${e.age}, ${e.town}. Watches ${e.habit}. Likes ${e.likes.join(`, `)} and ${e.color}.${e.history.length?` ${e.history.length} time${e.history.length>1?`s`:``} in touch.`:``}`))))),Z(`h3`,null,`Logbook`),Z(`ul`,{class:`list`},n.log.slice(0,20).map(e=>Z(`li`,null,Z(`div`,{class:`tm`},`Wk ${e.week}`),Z(`div`,null,Z(`div`,{class:`ti`},e.title),Z(`div`,{class:`mt`},`${e.viewers.toLocaleString()} viewers, engagement ${e.engagement}`)),Z(`b`,null,A(e.income-e.costs))))),Z(`div`,{style:{"margin-top":`18px`}},Q(`Start a new career`,async()=>{await g6(`Start over?`,`This career ends here. Your paintings and episodes stay.`,`Start a new career`)&&(F.career=null,await G.del(`kv`,`career`),a=!0,f.close(),m8(e))},`warn sm`)))}},f=p6(n.show,[o,s],{cls:`wide`,onClose:()=>{a||e()}});d()}var g8=e=>{let t=e.replace(/^(a|an|some|the|one)\s+/i,``).replace(/ on that lake$/,` on a lake`);return t[0].toUpperCase()+t.slice(1)},_8=e=>e[0];function v8(e){let t=p6(`Choose a theme`,Z(`div`,{class:`pics`},P.map(n=>Z(`button`,{type:`button`,onclick:()=>{X.click(),t.close(),e(n)}},Z(`img`,{src:new URL(`../assets/lessons/${n.id}-${n.steps.length}.webp`,document.baseURI).href,alt:``,loading:`lazy`}),Z(`b`,null,n.title),Z(`span`,{class:`mt`},n.blurb)))),{cls:`wide`})}function y8(e,t,n){let r=F.career,i=(e,t=!1)=>Z(`div`,{class:`row`,style:{"justify-content":`space-between`}},Z(`span`,null,e.label),Z(`b`,null,(t?`−`:``)+A(e.amount))),a=p6(t?`“${t}” aired`:`A quiet week`,[e.levelUp?Z(`p`,{style:{font:`400 22px/1.2 var(--display)`,color:`#9c4a12`}},`You are now ${/^[aeiou]/i.test(gb[e.levelUp-1].name)?`an`:`a`} ${gb[e.levelUp-1].name}.`):null,t?Z(`p`,null,`${e.watched.toLocaleString()} people watched, and ${e.gained.toLocaleString()} of them will be back. ${e.letters} new letters.`):null,e.notes.map(e=>Z(`p`,null,e)),Z(`div`,{class:`grid2`},t?Z(`div`,null,Z(`h3`,null,`Engagement ${e.engagement}`),e.parts.map(e=>Z(`div`,{style:{margin:`0 0 8px`}},Z(`div`,{class:`row`,style:{"justify-content":`space-between`}},Z(`b`,null,e.label),Z(`span`,null,`${e.got} of ${e.of}`)),Z(`div`,{class:`bar`},Z(`i`,{style:{width:e.got/e.of*100+`%`}})),Z(`small`,null,e.note))),Z(`small`,null,`This counts what you did, not how the painting looks. Nobody is grading your art.`)):null,Z(`div`,null,Z(`h3`,null,`Money`),e.income.map(e=>i(e)),e.costs.map(e=>i(e,!0)),e.covered?i({label:`Covered by the station`,amount:e.covered}):null,Z(`div`,{style:{"border-top":`2px solid`,"margin-top":`6px`,"padding-top":`6px`}},i({label:`In the budget now`,amount:r.money}))))],{onClose:n,actions:[Q(`Back to the desk`,()=>a.close(),`main`)]});e.levelUp?X.chime():X.coin()}var b8=e=>new URL(`../assets/`+e,document.baseURI).href;async function x8(){let e=x(w()),t=(await G.all(`paintings`)).filter(e=>e.daily).sort((e,t)=>t.created-e.created),n=t.find(t=>t.daily===e.key),r=p6(`Daily Canvas`,[Z(`p`,{class:`mt`},m(Date.now())),Z(`h2`,{style:{"font-size":`30px`,margin:`0 0 12px`}},e.title),Z(`p`,null,e.twist),Z(`h3`,null,`Today’s paints`),Z(`div`,{class:`chips`},e.colors.map(e=>Z(`span`,null,Z(`i`,{style:{background:y(e).hex}}),y(e).name))),Z(`p`,{style:{"margin-top":`14px`}},`Everyone who opens the game today gets this same prompt.`),t.length?[Z(`h3`,null,`Your past days`),Z(`div`,{class:`pics`},t.slice(0,12).map(e=>Z(`button`,{type:`button`,onclick:()=>{r.close(),F.openPainting(e.id)}},Z(`img`,{src:v6(e.thumb),alt:e.name}),Z(`b`,null,e.name),Z(`span`,{class:`mt`},e.daily))))]:null],{actions:[n?Q(`Continue today’s painting`,()=>{r.close(),F.openPainting(n.id)},`main`):Q(`Paint today’s canvas`,()=>{r.close(),F.setupPainting({mode:`daily`,theme:e.title,daily:e.key,suggest:e.colors,tag:e.tag})},`main`)]})}var S8={gold:`#b07a2e`,walnut:`#4b2c18`,white:`#eee7d8`,black:`#1c1a19`};async function C8(e,t,n){let r=F.stage.studio.renderer,i=new io,a=new fm(58,1,.05,60),o=Math.max(9,Math.ceil(e.length/2)*2.5+3),s=e=>new rp({roughness:.85,...e}),c=s({color:`#2c4a3c`}),l=(e,t,n,r,a,o,s,c)=>{let l=new U(new vf(e,t),n);return l.position.set(r,a,o),l.rotation.set(s,c,0),i.add(l),l},u=m2.walnut().clone();u.wrapS=u.wrapT=ce,u.repeat.set(2,o/3),u.needsUpdate=!0,l(5.4,o,s({map:u,roughness:.5}),0,0,-o/2+1.5,-Math.PI/2,0),l(5.4,o,s({color:`#d9ccb0`}),0,3.5,-o/2+1.5,Math.PI/2,0),l(o,3.5,c,-2.7,1.75,-o/2+1.5,0,Math.PI/2),l(o,3.5,c,2.7,1.75,-o/2+1.5,0,-Math.PI/2),l(5.4,3.5,c,0,1.75,-o+1.5,0,0),l(5.4,3.5,c,0,1.75,1.5,0,Math.PI);for(let e of[-2.68,2.68])for(let[t,n]of[[.12,.24],[3.4,.2]]){let r=new U(new su(.05,n,o),s({color:`#efe3c6`}));r.position.set(e,t,-o/2+1.5),i.add(r)}i.add(new em(`#fff3dc`,`#6b4a2c`,1.7));for(let e=0;e>-o+2;e-=5){let t=new gm(`#ffe9c8`,5,8,1.5);t.position.set(0,2.5,e),i.add(t)}let d=new U(new su(.55,.12,1.5),s({map:m2.table()}));d.position.set(0,.44,Math.max(-o/2+1,-o+6)),i.add(d);for(let e of[-.6,.6]){let t=new U(new su(.45,.4,.08),s({color:`#2a1c12`}));t.position.set(0,.2,d.position.z+e),i.add(t)}let f=[];e.map(async(e,t)=>{let n=t===0;t=Math.max(0,t-1);let r=t%2?1:-1,a=-o+3.6+Math.floor(t/2)*2.5,c=(n?2.1:1.5)/Math.max(e.w,e.h*1.15),l=e.w*c,u=e.h*c,d=new Sa,p=new pi;p.colorSpace=nr;let m=new U(new vf(l,u),new mc({map:p,color:`#f4ede0`}));if(m.position.z=.035,d.add(m),e.frame!==`none`){let t=new U(new su(l+.16,u+.16,.06),s({color:S8[e.frame]??S8.gold,metalness:e.frame===`gold`?.35:0,roughness:.45}));d.add(t),m.position.z=.034}let h=new U(new vf(l*2.1,2.7),new tp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u;void main(){vec2 p=(u-vec2(.5,.62))*vec2(2.,1.7);gl_FragColor=vec4(vec3(1.,.82,.5)*.26*exp(-dot(p,p)*2.6),1.);}`}));if(h.position.z=-.026,d.add(h),n?d.position.set(0,1.7,-o+1.54):(d.position.set(r*2.66,1.65,a),d.rotation.y=-r*Math.PI/2),i.add(d),f.push(n?{p:e,m,at:new V(0,1.6,-o+3.9),yaw:0}:{p:e,m,at:new V(r*.55,1.6,a),yaw:r*Math.PI/2}),e.thumb)try{let t=new Image;t.src=v6(e.thumb),await t.decode(),p.image=t,p.needsUpdate=!0}catch{}});let p=new V(0,1.6,Math.min(.6,-o+7)),m=0,h=0,g=null,_=!1,v=new Set,y=Z(`div`,{class:`plate`}),b=e=>{y.replaceChildren(...e?[Z(`b`,null,e.name),Z(`div`,null,`${e.w/64} × ${e.h/64} in, ${e.strokes.toLocaleString()} strokes`),Q(`Open`,()=>{M(!1),t(e)},`sm`)]:[Z(`b`,null,`Your gallery`),Z(`div`,null,`Drag to look. Tap a painting or the floor to walk there.`)])};b();let x=Z(`div`,{class:`walk`},Z(`div`,{style:{position:`absolute`,inset:`0`,"touch-action":`none`}}),Z(`div`,{class:`wall-x`},i6(`back`,`Leave the gallery`,()=>M(),``,`Leave`)),y);document.getElementById(`ui`).append(x);let S=x.firstElementChild,w=null,T=new oh;S.onpointerdown=e=>{w={x:e.clientX,y:e.clientY,m:0},S.setPointerCapture(e.pointerId)},S.onpointermove=e=>{if(!w)return;let t=e.clientX-w.x,n=e.clientY-w.y;w.m+=Math.abs(t)+Math.abs(n),w.x=e.clientX,w.y=e.clientY,w.m>6&&(m+=t*.0042,h=C(h+n*.003,-.6,.6),g&&(g.yaw=m))},S.onpointerup=e=>{if(w&&w.m<8){let t=S.getBoundingClientRect();T.setFromCamera(new B((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),a);let n=T.intersectObjects(f.map(e=>e.m))[0],r=n&&f.find(e=>e.m===n.object);if(r)g={at:r.at,yaw:-r.yaw},h=0,b(r.p);else{let e=T.intersectObjects(i.children).find(e=>e.point.y<.05);e&&(g={at:new V(C(e.point.x,-1.7,1.7),1.6,C(e.point.z,-o+2.4,.9)),yaw:m},b())}}w=null};let E=e=>{e.key===`Escape`&&M(),v.add(e.key.toLowerCase())},O=e=>v.delete(e.key.toLowerCase());addEventListener(`keydown`,E),addEventListener(`keyup`,O);let k=F.stage,A=k.mode;k.setMode(`idle`);let j=k.bus.on(`frame`,e=>{let t=(v.has(`w`)||v.has(`arrowup`)?1:0)-(v.has(`s`)||v.has(`arrowdown`)?1:0),n=+!!v.has(`d`)-!!v.has(`a`),s=+!!v.has(`arrowleft`)-!!v.has(`arrowright`);if(m+=s*e*1.8,(t||n)&&(g=null,p.x=C(p.x+(-Math.sin(m)*t+Math.cos(m)*n)*e*2.2,-2.1,2.1),p.z=C(p.z+(-Math.cos(m)*t-Math.sin(m)*n)*e*2.2,-o+2.2,1)),g){let t=K.reducedMotion?1:1-Math.exp(-e*3);p.lerp(g.at,t);let n=g.yaw-m;n-=Math.PI*2*Math.round(n/(Math.PI*2)),m=D(m,m+n,t)}let c=Math.round(k.W*k.dpr),l=Math.round(k.H*k.dpr);a.aspect=c/l,a.fov=c<l?74:56,a.updateProjectionMatrix(),a.position.copy(p),a.rotation.set(h,m,0,`YXZ`),r.resetState(),r.setRenderTarget(null),r.setViewport(0,k.back.h-l,c,l),r.setScissorTest(!1),r.setClearColor(`#120c08`,1),r.clear(),r.render(i,a)}),M=(e=!0)=>{_||(_=!0,j(),removeEventListener(`keydown`,E),removeEventListener(`keyup`,O),x.remove(),i.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()}),k.setMode(A===`idle`?`idle`:A),e&&n())};e.length||$(`Finish a painting and it will hang here.`)}var w8=e=>new URL(`../assets/`+e,document.baseURI).href,T8=e=>new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.onload=()=>t(n),n.onerror=()=>t(n),n.src=e}),E8=document.getElementById(`ui`),ex=document.getElementById(`stage`),tx=null,nx=!1,rx=!1,ix=!1,ax=null,ox=()=>{tx?.remove(),tx=null},sx=()=>{nx&&(nx=!1,hb.unmount(),ax?.(),ax=null,F.session.world?.pauseClock())};async function cx(){ox(),F.stage.attach(F.session),nx=!0,ix=rx=!1,hb.mount(),F.session.world.resumeClock(),F.ambience(),ax=F.session.bus.on(`op`,e=>{rx&&e.k===`stroke`&&e.surf===0&&(F.session.meta.signed||(F.session.meta.signed=!0,F.session.world.mark(`sign`),F.live.notify({kind:`sign`})))})}Object.assign(F,{career:null,plan:{},title(){sx(),h6(),F.stage.setMode(`idle`),F.plan={},F.planned=void 0,s4.stop(),(async()=>{let e=await G.get(`kv`,`last`).catch(()=>void 0),t=e?await G.get(`paintings`,e):void 0;ox(),tx=function(e){let t=()=>{},n=Z(`canvas`),r=[[`Free Paint`,`No clock, no goals`,()=>F.setupPainting({mode:`free`})],[`Host a Show`,`Paint, talk, record`,()=>F.setupPainting({mode:`show`})],[`Career`,F.career?`Week ${F.career.week}`:`Channel 41 is hiring`,()=>void m8(t)],[`Paint Along`,`30 lessons`,()=>function(){let e=Z(`div`),t=`0`,n=new Set,r=()=>{t6(e),e.append(Z(`div`,{style:{"margin-bottom":`16px`}},l6(`Level`,[[`0`,`All`],[`1`,`Gentle`],[`2`,`Steady`],[`3`,`Adventurous`]],t,e=>{t=e,r()})),Z(`div`,{class:`pics`},P.filter(e=>t===`0`||String(e.level)===t).map(e=>Z(`button`,{type:`button`,onclick:()=>{X.click(),a(e.id)}},Z(`img`,{src:b8(`lessons/${e.id}-${e.steps.length}.webp`),alt:e.title,loading:`lazy`}),Z(`b`,null,e.title),Z(`span`,{class:`mt`},n.has(e.id)?`You painted this. `:``,e.blurb)))))},i=p6(`Paint along`,e,{cls:`wide`});r(),G.all(`paintings`).then(e=>{e.forEach(e=>e.lesson&&e.status===`done`&&n.add(e.lesson)),n.size&&r()});let a=e=>{let t=oe(e),n=p6(t.title,[Z(`img`,{src:b8(`lessons/${e}.webp`),alt:`Reference painting: ${t.title}`,style:{width:`100%`,display:`block`}}),Z(`p`,{style:{margin:`12px 0`}},t.blurb,` Painted with the same brushes you are about to use. Follow it closely, or wander off.`),Z(`h3`,null,`Colors`),Z(`div`,{class:`chips`},se(t).map(e=>{let t=y(e);return Z(`span`,null,Z(`i`,{style:{background:t.hex}}),t.name)})),Z(`h3`,null,`Brushes`),Z(`p`,null,ae(t).map(e=>hu[e].name).join(`, `)),Z(`h3`,null,`Canvas`),Z(`p`,null,`${ne.find(e=>e.id===t.ground).name}${t.coat?`, coated with ${y(t.coat).name}`:``}`),Z(`h3`,null,`Steps`),Z(`ol`,{class:`list`},t.steps.map((t,n)=>Z(`li`,null,Z(`img`,{src:b8(`lessons/${e}-${n+1}.webp`),alt:``,loading:`lazy`}),Z(`div`,null,Z(`div`,{class:`ti`},t.title),Z(`div`,{class:`mt`},t.how)),Z(`span`))))],{actions:[Q(`Paint this`,()=>{n.close(),i.close(),F.setupPainting({mode:`lesson`,lesson:e,tag:t.tags[0]})},`main`)]})}}()],[`Daily Canvas`,x(w()).title,()=>void x8()],[`Relax`,`Just you and the canvas`,()=>F.setupPainting({mode:`relax`})],[`My Gallery`,``,()=>void s8(t)],[`Episode Archive`,``,()=>void l8(t)],[`Studio`,`Move in, redecorate`,()=>F.customize(()=>F.title())],[`Settings`,``,()=>mb()]];e&&r.unshift([`Continue`,e.name,()=>void F.openPainting(e.id)]);let i=Z(`main`,{class:`title`},Z(`img`,{class:`art`,src:b8(`branding/title-art.webp`),alt:``}),Z(`div`,{class:`lamp`}),Z(`div`,{class:`shade`}),n,Z(`div`,{class:`onair`,"aria-hidden":`true`},`ON AIR`),Z(`div`,{class:`col`},Z(`h1`,{style:{margin:`0`,"line-height":`0`}},Z(`img`,{class:`logo`,src:b8(`branding/logo.webp`),alt:`Happy Little Studio`,width:1100,height:733})),Z(`ul`,{class:`menu`},r.map(([e,t,n],r)=>Z(`li`,null,Z(`button`,{type:`button`,class:r===0?`first`:``,onclick:()=>{X.start().then(()=>F.ambience()),X.click(),n()},html:_+`<span></span>`},null))))));[...i.querySelectorAll(`.menu button`)].forEach((e,t)=>{e.querySelector(`span`).textContent=r[t][0],r[t][1]&&e.append(Z(`small`,null,r[t][1]))});let a=Array.from({length:60},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.8,s:.004+Math.random()*.01,p:Math.random()*7})),o=n.getContext(`2d`),s=e=>{if(!i.isConnected&&e>1e3&&c||(requestAnimationFrame(s),!i.isConnected)||(c=!0,K.reducedMotion))return;let t=n.width=i.clientWidth,r=n.height=i.clientHeight;for(let n of a){n.y-=n.s*.05,n.y<0&&(n.y=1);let i=(n.x+Math.sin(e/4e3+n.p)*.02)*t,a=n.y*r,s=Math.max(0,.75-Math.hypot(n.x-.48,n.y-.3)*1.1);o.fillStyle=`rgba(255,222,165,${s*(.5+.5*Math.sin(e/900+n.p))})`,o.beginPath(),o.arc(i,a,n.r,0,7),o.fill()}},c=!1;return requestAnimationFrame(s),i}(t?.status===`wip`?t:null),E8.prepend(tx),F.ambience()})()},setupPainting:function(e){let t=e.lesson?oe(e.lesson):void 0,n=e.format??`land`,r=e.ground??t?.ground??`white`,i=e.coat===void 0?t?t.coat??null:`liquidWhite`:e.coat,a=e.name??t?.title??e.theme??``,o=e.mode===`show`||e.mode===`career`,s=!1,c=p6(e.mode===`show`?`Tonight’s painting`:`Choose your canvas`,[e.theme&&!t?Z(`p`,null,`Theme: ${e.theme}`):null,c6(o?`Episode and painting title`:`Title`,a,e=>a=e,{maxlength:60,placeholder:o?`Morning Mist Over Crystal Lake`:`Untitled`}),t?null:u6(`Canvas`,l6(`Canvas`,ie.map(e=>[e.id,Z(`span`,{style:{display:`grid`,"justify-items":`center`,gap:`5px`,padding:`4px 0`}},Z(`i`,{style:{display:`block`,width:e.w/38+`px`,height:e.h/38+`px`,background:`#fffaf0`,border:`2px solid currentColor`}}),e.name)]),n,e=>n=e)),u6(`Ground`,l6(`Ground`,ne.map(e=>[e.id,e.name]),r,e=>r=e)),u6(`First coat`,l6(`First coat`,[[`none`,`Leave it dry`],...l.slice(0,3).map(e=>[e.id,e.name])],i??`none`,e=>i=e===`none`?null:e)),Z(`p`,null,`A slick first coat keeps everything wet, so colors blend right on the canvas. Liquid White is the classic choice for skies.`)],{onClose:()=>{!s&&e.mode===`career`&&F.careerDesk()},actions:[Q(e.mode===`show`?`Step up to the easel`:`Start painting`,()=>{s=!0,c.close(),F.start({...e,name:a.trim()||t?.title||e.theme||`Untitled`,format:n,ground:r,coat:i})},`main`)]})},careerDesk(){h8(()=>F.title())},async start(e){sx(),F.stage.setMode(`idle`),F.stage.world=void 0;let t=ie.find(t=>t.id===e.format)??ie[0],n=e.lesson?oe(e.lesson):void 0;if(F.plan={letter:e.letter,dedicate:e.dedicate,suggest:e.suggest??(n?se(n):void 0),tag:e.tag},F.session.onPaintUse=void 0,e.mode===`career`&&F.career){let e=F.career;e.canvases>0?e.canvases--:$(`No canvases left, so the station lent you one.`),F.session.onPaintUse=t=>(e.paint=Math.max(0,e.paint-t*.4),!0),F.saveCareer()}F.session.create({format:t,ground:e.ground??`white`,coat:e.coat??null,name:e.name??`Untitled`,mode:e.mode,lesson:e.lesson,theme:e.theme??n?.title,tag:e.tag,daily:e.daily}),e.mode===`show`&&K.show.episode===0&&(K.show.episode=1),await cx(),e.mode===`relax`&&(X.setMusic(!1),$(`Just the canvas. Tap the eye to bring your tools back.`,4500)),e.mode===`show`?$(`Tap Record when you are ready to go on air.`,4e3):!K.tutorialDone&&!e.lesson&&function(){let e=p6(`Welcome to the easel`,[Z(`p`,null,`Touch your brush to a pile of paint, drag it into the middle, and stir in another color until you like it. Then paint. Everything stays wet, so colors keep blending on the canvas too.`),Z(`p`,null,`Use two fingers to zoom and move. Two-finger tap undoes. Tap a brush twice for its settings.`),Z(`p`,null,`A dirty brush makes muddy piles, so tap Clean between colors. Prefer ready-made paint? Tap Quick. There is no wrong way to do this.`)],{cls:`small`,onClose:()=>{K.tutorialDone=!0,n2()},actions:[Q(`Let’s paint`,()=>e.close(),`main`)]})}()},async openPainting(e){if(sx(),F.stage.setMode(`idle`),F.stage.world=void 0,!await F.session.open(e)){$(`This painting could not be opened. Its data may have been cleared.`),F.title();return}let t=F.session.meta;t.status===`done`&&(t.status=`wip`),F.plan={},await cx()},async saveCareer(){F.career&&await G.put(`kv`,JSON.parse(JSON.stringify(F.career)),`career`).catch(()=>$(`Your career could not be saved. Storage may be full.`))},async refreshStudio(){let e=K.studio.slots.art??`mine`,t=[];e!==`none`&&(e===`mine`&&(t=await Promise.all((await i8().catch(()=>[])).filter(e=>e.thumb&&!e.hidden&&e.status===`done`).slice(0,5).map(e=>T8(v6(e.thumb))))),t.length<5&&t.push(...await Promise.all([`mountain-sunrise`,`autumn-reflections`,`midnight-ocean`,`snowy-cabin`,`summer-meadow`].slice(0,5-t.length).map(e=>T8(w8(`lessons/${e}-6.webp`)))))),await F.stage.studio.setChoice(K.studio,t.filter(e=>e.naturalWidth!==0)),F.stage.world&&F.stage.studio.setWorld(F.stage.world)},ambience(){X.setAmbience(function(e){let t=a2(e.env),n=l2(e),r=c2(e),i={room:.4,...t.amb};return(e.weather!==`auto`||e.time!==`auto`)&&(i.rain=n===`rain`?.8:+(n===`storm`),i.thunder=n===`storm`?1:n===`rain`?.15:0,(n===`snow`||n===`storm`||n===`fog`)&&(i.wind=Math.max(i.wind??0,n===`storm`?.6:.25)),n!==`clear`&&(i.birds=0)),r===`night`&&(i.birds=0,n===`clear`&&t.scene!==`city`&&t.scene!==`none`&&(i.crickets=.6)),i}(K.studio));let e=F.session?.meta?.mode;X.setMusic(!(nx&&e===`relax`))},async replay(e){sx(),ox(),h6(),F.stage.setMode(`easel`),await p8(e,()=>{F.stage.world=void 0,F.title()})},playEpisode(e){f8([e],0)},customize(e){ox(),F.stage.world=void 0;let t=F.session.world??null;t?F.stage.show(t):(F.session.create({format:ie[0],ground:`white`,coat:`liquidWhite`,name:`Studio`,mode:`free`}),F.stage.show(F.session.world)),F.stage.look={yaw:.12,pitch:-.06},F.stage.setMode(`custom`),F.ambience(),function(e){let t=K.studio,n=F.career,r=!n,i=Z(`div`),a=0,o=Z(`div`,{class:`tabs`,role:`tablist`}),s=[`Studio`,`Furnishings`,`Light and weather`,`Host`],c=async()=>{n2(),await F.refreshStudio(),F.ambience()},l={skin:[`#f3cfb0`,`#e0ac84`,`#c98d64`,`#a56a43`,`#7a4a2c`,`#4f2e1c`],hairColor:[`#1d1410`,`#3a2418`,`#6b3f22`,`#a8662c`,`#d8a552`,`#b8431f`,`#9a9590`,`#eeeae0`],shirt:[`#2f6f73`,`#b8492f`,`#d99a2b`,`#3d6b43`,`#3a4f86`,`#7a3f6d`,`#e9e2d0`,`#2b2a2c`]},u=()=>{if(t6(o).append(...s.map((e,t)=>Z(`button`,{type:`button`,role:`tab`,"aria-selected":String(t===a),onclick:()=>{X.click(),a=t,u(),F.stage.look=t===3?{yaw:.26,pitch:-.04}:{yaw:.12,pitch:-.06}}},e))),t6(i),a===0&&i.append(n?Z(`p`,null,`Budget ${A(n.money)}. Level ${n.level}.`):Z(`p`,null,`Every studio is open to you.`),Z(`ul`,{class:`list`},r2.map(e=>{let i=r||n.envs.includes(e.id),a=t.env===e.id;return Z(`li`,{style:{"grid-template-columns":`1fr auto`}},Z(`div`,null,Z(`div`,{class:`ti`},e.name),Z(`div`,{class:`mt`},e.blurb)),a?Z(`b`,null,`You’re here`):i?Q(`Move in`,async()=>{t.env=e.id,t.slots={},await c(),u()},`sm main`):n.level<e.level?Z(`small`,null,`Level ${e.level}`):Q(A(e.cost),async()=>{(function(e,t){let n=r2.find(e=>e.id===t);return!n||e.envs.includes(t)||e.level<n.level||!n8(e,n.cost)?!1:(e.envs.push(t),!0)})(n,e.id)?(X.coin(),t.env=e.id,t.slots={},await F.saveCareer(),await c(),u()):$(`Not quite enough in the budget yet.`)},`sm`))}))),a===1)for(let e of Object.keys(i2)){let a=i2[e],o=s2(t,e);i.append(Z(`h3`,null,a.name),Z(`div`,{class:`row`,style:{gap:`6px`}},a.items.map(a=>{let s=r||n.items.includes(a.id)||a.cost===0&&n.level>=a.level||o===a.id,l=Q(s?a.name:n.level<a.level?`${a.name}, level ${a.level}`:`${a.name}, ${A(a.cost)}`,async()=>{if(!s){if(!r8(n,a.id,a.cost,a.level)){$(`Not quite enough in the budget yet.`);return}X.coin(),await F.saveCareer()}t.slots[e]=a.id;let r=i.parentElement.scrollTop;await c(),u(),i.parentElement.scrollTop=r},`sm`+(o===a.id?` main`:``));return l.disabled=!s&&n.level<a.level,l.setAttribute(`aria-pressed`,String(o===a.id)),l})))}if(a===2&&i.append(u6(`Time of day`,l6(`Time of day`,[[`auto`,`Studio default`],[`morning`,`Morning`],[`day`,`Midday`],[`sunset`,`Sunset`],[`night`,`Night`]],t.time,e=>{t.time=e,c()})),u6(`Weather`,l6(`Weather`,[[`auto`,`Studio default`],[`clear`,`Clear`],[`rain`,`Rain`],[`snow`,`Snow`],[`storm`,`Storm`],[`fog`,`Fog`]],t.weather,e=>{t.weather=e,c()})),a6(`Weather sound`,0,1,.01,K.vol.environment,e=>{K.vol.environment=e,n2()}),a6(`Music`,0,1,.01,K.vol.music,e=>{K.vol.music=e,n2()})),a===3){let e=K.avatar,t=()=>{n2(),F.stage.studio.avatar.build(e),F.stage.studio.shadowsDirty=!0},n=(e,n,r,i)=>u6(e,Z(`div`,{class:`swset`,role:`radiogroup`,"aria-label":e},n.map(e=>Z(`button`,{type:`button`,role:`radio`,"aria-label":e,"aria-checked":String(e===r),style:{background:e},onclick:()=>{i(e),t(),u()}}))));i.append(n(`Skin`,l.skin,e.skin,t=>e.skin=t),u6(`Hair`,l6(`Hair`,[[`short`,`Short`],[`curly`,`Curly`],[`long`,`Long`],[`bun`,`Bun`],[`cap`,`Cap`],[`bald`,`None`]],e.hair,n=>{e.hair=n,t()})),n(`Hair color`,l.hairColor,e.hairColor,t=>e.hairColor=t),u6(`Facial hair`,l6(`Facial hair`,[[`none`,`None`],[`moustache`,`Moustache`],[`short`,`Short beard`],[`full`,`Full beard`]],e.beard,n=>{e.beard=n,t()})),n(`Shirt`,l.shirt,e.shirt,t=>e.shirt=t),u6(`Glasses`,l6(`Glasses`,[[`no`,`No`],[`yes`,`Yes`]],e.glasses?`yes`:`no`,n=>{e.glasses=n===`yes`,t()})))}};return u(),p6(`Your studio`,[o,i],{side:!0,onClose:e})}(()=>{F.stage.setMode(`idle`),e()})},walk(e){ox(),i8().then(t=>C8(t.filter(e=>!e.hidden&&e.thumb),e=>void F.openPainting(e.id),()=>{F.title(),e()}))},async finishPainting(){let e=F.session,t=e.meta;if(F.live.active){$(`End the show first. The recording desk is under ON AIR.`);return}e.world.strokeEnd(),e.world.pauseClock();let n=t.name,r=e.thumbCanvas(900);r.style.cssText=`width:100%;display:block;margin-bottom:12px`;let i=!1,a=p6(`Is it finished?`,[r,c6(`Title`,n,e=>n=e,{maxlength:60}),t.signed?null:Z(`p`,null,`You have not signed it yet.`),u6(`Frame`,l6(`Frame`,[[`gold`,`Gold`],[`walnut`,`Walnut`],[`white`,`White`],[`black`,`Black`],[`none`,`None`]],t.frame,e=>t.frame=e))],{onClose:()=>{i||e.world.resumeClock()},actions:[t.signed?null:Q(`Sign it`,()=>{a.close(),lx()}),Q(`Keep painting`,()=>a.close()),Q(t.mode===`career`?`Air the episode`:`Hang it in my gallery`,async()=>{i=!0,t.name=n.trim()||`Untitled`,t.status=`done`,e.dirty=!0,a.close(),$(t.mode===`career`?`Rolling tape…`:`Hanging it up…`,1800),await e.save(),X.chime(),await ux()},`main`)]})}});function lx(){rx=!0;let e=F.session,t=F.stage;hb.pick(`liner`),e.set.size=1,e.set.thinner=.6;let n=y(`red`);e.loadColor(n.mix,n.name);let r=t.fitRect();t.fit(!1),t.zoomAt(3.2,r.x+r.w,r.y+r.h),F.live.notify({kind:`sign`}),$(`Sign your name in the corner. It’s yours.`,4500)}async function ux(){let e=F.session.meta,t=e.mode;if(await F.refreshStudio(),t===`career`&&F.career){let t=F.career,n=P.find(t=>t.id===e.lesson),r=n?se(n).map(e=>y(e).name):[],i=Eb(t,{title:e.name,finished:!0,signed:e.signed,strokes:e.strokes,minutes:e.ms/6e4,tools:Object.keys(e.tools).length,themeTag:F.plan.tag??e.tag,themeColorsUsed:r.filter(t=>e.colors.includes(t)).length,themeColorsTotal:r.length,letterId:F.plan.letter,dedicated:F.plan.dedicate,recorded:ix||!!e.episode,narrated:!!e.episode&&dx});await F.saveCareer(),K.show.season=t.season,K.show.episode=t.epInSeason,n2(),sx(),F.stage.setMode(`idle`),y8(i,e.name,()=>F.careerDesk());return}let n=p6(`Hung on the wall`,[Z(`p`,null,`“${e.name}” is in your gallery. ${e.strokes} strokes, and every one of them saved.`),Z(`div`,{class:`row`},Q(`Watch it appear`,()=>{n.close(),F.replay(e.id)}),Q(`Save as PNG`,()=>void hb.export(`png`)),Q(`Walk the gallery`,()=>{n.close(),sx(),F.walk(()=>F.title())}),Q(`Main menu`,()=>{n.close(),F.title()},`main`))],{cls:`small`})}var dx=!1;window.hls={app:F,audio:X,settings:K,db:G,paintUI:hb,signNow:lx},async function(){var e;document.addEventListener(`gesturestart`,e=>e.preventDefault()),await e2(),pb();let t=document.getElementById(`boot`);[F.art,F.logo]=await Promise.all([T8(w8(`branding/title-art.webp`)),T8(w8(`branding/logo.webp`))]),await Promise.race([Promise.all([document.fonts.load(`400 20px Caprasimo`),document.fonts.load(`600 20px Cabin`),document.fonts.load(`700 20px Cabin`)]),new Promise(e=>setTimeout(e,2500))]);let n=F.stage=new l4(ex.querySelector(`canvas`),ex);if(!n.init()){t?.remove(),E8.append(Z(`div`,{class:`sheet`},Z(`div`,{class:`page`,style:{width:`min(460px,100%)`}},Z(`div`,{class:`body`},Z(`h2`,null,`The easel will not open here`),Z(`p`,{style:{"margin-top":`12px`}},n.error),Z(`p`,null,`Your saved paintings are safe. Opening the game in another browser or on a newer device should work.`),Z(`a`,{href:`../`,class:`btn`},`Back to the website`)))));return}F.session=new y4(n.eng),F.live=new E3(n),F.live.art=F.art,F.live.logo=F.logo,F.live.bus.on(`done`,e=>{ix=!0,dx=e.mic,K.show.episode++,n2();let t=p6(`That’s a wrap`,[Z(`p`,null,`“${e.title}” is saved in your episode archive.`)],{cls:`small`,actions:[Q(`Keep painting`,()=>t.close()),Q(`Watch the episode`,()=>{t.close(),f8([e],0)}),Q(`Finish the painting`,()=>{t.close(),F.finishPainting()},`main`)]})}),n.broadcast=e=>{F.live.active&&F.live.tick(e)},await F.refreshStudio(),F.career=!(e=await G.get(`kv`,`career`).catch(()=>void 0))||e.v!==1||!e.viewers?null:{...Sb(e.host??``,e.show??``,e.seed??1),...e},t?.remove(),F.title();let r=()=>{nx&&F.session.dirty&&!F.session.world.runner&&F.session.save()};document.addEventListener(`visibilitychange`,()=>{document.hidden?(F.session.world?.pauseClock(),r()):nx&&!document.querySelector(`.sheet`)&&F.session.world?.resumeClock()}),addEventListener(`pagehide`,r),addEventListener(`beforeunload`,e=>{F.live.active&&e.preventDefault()});let i=await w3().catch(()=>[]);if(i.length){let e=p6(`We saved your episode`,[Z(`p`,null,`Recording stopped unexpectedly last time. ${i.map(e=>`“${e.title}”`).join(` and `)} ${i.length>1?`are`:`is`} safe in the episode archive, up to the last couple of seconds.`)],{cls:`small`,actions:[Q(`Watch it`,()=>{e.close(),f8(i,0)}),Q(`Good`,()=>e.close(),`main`)]})}setInterval(()=>{F.stage.error===`lost`&&!document.querySelector(`.lost`)&&E8.append(Z(`div`,{class:`sheet lost`},Z(`div`,{class:`page`,style:{width:`min(420px,100%)`}},Z(`div`,{class:`body`},Z(`h2`,null,`The graphics chip took a nap`),Z(`p`,{style:{"margin-top":`10px`}},`Your last autosave is safe.`),Q(`Reopen the studio`,()=>location.reload(),`main`)))))},1500)}().catch(e=>{console.error(e);let t=document.getElementById(`boot`);t&&(t.textContent=`Something went wrong while opening the studio. Reload to try again.`)});