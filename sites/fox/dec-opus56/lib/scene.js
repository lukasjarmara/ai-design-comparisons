(()=>{var ps=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Nu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=As("canvas");return i.style.display="block",i}function Al(...i){let e="THREE."+i.shift();$i?$i("log",e,...i):console.log(e,...i)}function wh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=wh(i);let e="THREE."+i.shift();if($i)$i("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=wh(i);let e="THREE."+i.shift();if($i)$i("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function an(...i){let e=i.join(" ");e in fc||(fc[e]=!0,Be(...i))}function Ah(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Rl(i,e){return(i%e+e)%e}function Bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Hu(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function Gu(i,e=1){return e-Math.abs(Rl(i,e*2)-e)}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ku(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qu(i,e){return i+Math.random()*(e-i)}function Xu(i){return i*(.5-Math.random())}function Yu(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ju(i){return i*ys}function Zu(i){return i*Ki}function $u(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ku(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function rr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ju(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),m=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Cl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Qu(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:gc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}function Ao(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Uo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function gd(i,e,t,n,s,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ir);return c<t.near||c>t.far?null:{distance:c,point:Ir.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,br),i.getVertexAttribute("position",l,Er),i.getVertexAttribute("position",c,Tr);let h=gd(i,e,t,n,br,Er,Tr,Pc);if(h){let d=new F;Is.getBarycoord(Pc,br,Er,Tr,d),s&&(i.getVertexAttribute("uv",o,wr),i.getVertexAttribute("uv",l,Ar),i.getVertexAttribute("uv",c,Rr),h.uv=new oe().addScaledVector(wr,d.x).addScaledVector(Ar,d.y).addScaledVector(Rr,d.z)),r&&(i.getVertexAttribute("uv1",o,wr),i.getVertexAttribute("uv1",l,Ar),i.getVertexAttribute("uv1",c,Rr),h.uv1=new oe().addScaledVector(wr,d.x).addScaledVector(Ar,d.y).addScaledVector(Rr,d.z)),a&&(i.getVertexAttribute("normal",o,Rc),i.getVertexAttribute("normal",l,Cc),i.getVertexAttribute("normal",c,Ic),h.normal=new F().addScaledVector(Rc,d.x).addScaledVector(Cc,d.y).addScaledVector(Ic,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Is.getNormal(br,Er,Tr,u.normal),h.face=u,h.barycoord=d}return h}function Pl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Uc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function xd(i,e){let t=1-i;return t*t*e}function vd(i,e){return 2*(1-i)*i*e}function yd(i,e){return i*i*e}function Ms(i,e,t,n){return xd(i,e)+vd(i,t)+yd(i,n)}function Sd(i,e){let t=1-i;return t*t*t*e}function Md(i,e){let t=1-i;return 3*t*t*i*e}function bd(i,e){return 3*(1-i)*i*i*e}function Ed(i,e){return i*i*i*e}function bs(i,e,t,n,s){return Sd(i,e)+Md(i,t)+bd(i,n)+Ed(i,s)}function Td(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Id(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let m=i[u],_=i[u+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Vs(r,a,t,o,l,c,0),a}function Lh(i,e,t,n,s){let r;if(s===Gd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fc(a/n|0,i[a],i[a+1],r);return r&&ss(r,r.next)&&(Ws(r),r=r.next),r}function bi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ss(t,t.next)||_t(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ud(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ad(i,n,s,r):wd(i)){e.push(l.i,i.i,c.i),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rd(bi(i),e),Vs(i,e,t,n,s,r,2)):a===2&&Cd(i,e,t,n,s,r):Vs(bi(i),e,t,n,s,r,1);break}}}function wd(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),m=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=m&&vs(s,o,r,l,a,c,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Ad(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,m=Math.min(o,l,c),_=Math.min(h,d,u),y=Math.max(o,l,c),f=Math.max(h,d,u),p=Zo(m,_,e,t,n),b=Zo(y,f,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=p&&S&&S.z<=b;){if(T.x>=m&&T.x<=y&&T.y>=_&&T.y<=f&&T!==s&&T!==a&&vs(o,h,l,d,c,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=m&&S.x<=y&&S.y>=_&&S.y<=f&&S!==s&&S!==a&&vs(o,h,l,d,c,u,S.x,S.y)&&_t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=y&&T.y>=_&&T.y<=f&&T!==s&&T!==a&&vs(o,h,l,d,c,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=b;){if(S.x>=m&&S.x<=y&&S.y>=_&&S.y<=f&&S!==s&&S!==a&&vs(o,h,l,d,c,u,S.x,S.y)&&_t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Rd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ss(n,s)&&Nh(n,t,t.next,s)&&ks(n,s)&&ks(s,n)&&(e.push(n.i,t.i,s.i),Ws(t),Ws(t.next),t=i=s),t=t.next}while(t!==i);return bi(t)}function Cd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bd(a,o)){let l=Uh(a,o);a=bi(a,a.next),l=bi(l,l.next),Vs(a,e,t,n,s,r,0),Vs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Id(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Lh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Od(c))}s.sort(Pd);for(let r=0;r<s.length;r++)t=Ld(s[r],t);return t}function Pd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ld(i,e){let t=Dd(i,e);if(!t)return e;let n=Uh(t,i);return bi(n,n.next),bi(t,t.next)}function Dd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ss(i,t))return t;do{if(ss(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Dh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ks(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Nd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Nd(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Ud(i,e,t,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fd(s)}function Fd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Od(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function vs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Dh(i,e,t,n,s,r,a,o)}function Bd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zd(i,e)&&(ks(i,e)&&ks(e,i)&&Hd(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||ss(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ss(i,e){return i.x===e.x&&i.y===e.y}function Nh(i,e,t,n){let s=Nr(_t(i,e,t)),r=Nr(_t(i,e,n)),a=Nr(_t(t,n,i)),o=Nr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Dr(i,t,e)||r===0&&Dr(i,n,e)||a===0&&Dr(t,i,n)||o===0&&Dr(t,e,n))}function Dr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nr(i){return i>0?1:i<0?-1:0}function zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ks(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function Hd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uh(i,e){let t=$o(i.i,i.x,i.y),n=$o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fc(i,e,t,n){let s=$o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Oc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function kd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Wd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zc(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Oh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Oh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Hc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Ul(i,e,t,n){let s=rf(n);switch(t){case yl:return i*e;case Ml:return i*e/s.components*s.byteLength;case Ra:return i*e/s.components*s.byteLength;case fi:return i*e*2/s.components*s.byteLength;case Ca:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Ia:return i*e*4/s.components*s.byteLength;case Qs:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:case Na:return Math.max(i,16)*Math.max(e,8)/4;case Pa:case Da:return Math.max(i,8)*Math.max(e,8)/2;case Ua:case Fa:case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case ir:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case to:case no:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sr:case ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rf(i){switch(i){case Jt:case gl:return{byteLength:1,components:1};case ls:case _l:case yn:return{byteLength:2,components:1};case wa:case Aa:return{byteLength:2,components:4};case vn:case Ta:case ln:return{byteLength:4,components:1};case xl:case vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Xc,tl,Yc,Ti,Jc,as,ui,Lt,on,wi,os,nl,il,sl,Zc,Ai,$c,Kc,jc,Qc,eh,th,nh,ih,rl,al,sh,rh,ah,oh,lh,ch,hh,uh,dh,Gr,Vr,kr,Yi,Wr,qr,Xr,Yr,ol,fh,ph,Pn,ll,cl,hl,ul,dl,fl,$s,pl,Xn,di,Ks,js,Ji,Tn,Jr,xt,Ea,ml,kt,mh,Ri,Jt,gl,_l,ls,Ta,vn,ln,yn,wa,Aa,Ci,xl,vl,yl,Sl,Sn,An,Ln,Ml,Ra,fi,Ca,Ia,Qs,er,tr,nr,Pa,La,Da,Na,Ua,Fa,Oa,Ba,za,ir,Ha,Ga,Va,ka,Wa,qa,Xa,Ya,Ja,Za,$a,Ka,ja,Qa,eo,to,no,io,so,ro,sr,ao,Es,Zr,zr,qo,Xo,Yo,Jo,gh,oo,_h,Yn,Ct,Ts,ws,ot,Hr,xh,vh,yh,Sh,bl,Mh,bh,El,Tl,Eh,wl,rn,Zi,Fu,fc,$i,Rh,Rn,Ot,pc,ys,Ki,Il,Fl,oe,Xt,Ol,F,yo,mc,Bl,We,So,gc,_c,it,Di,$r,ed,ji,td,bo,It,zl,pt,Kr,jt,Rs,jr,ba,lt,Ni,fn,nd,id,Qn,dr,Zt,xc,vc,xn,Cs,sd,yc,Ui,Fn,fr,ms,rd,ad,Sc,Mc,bc,Ec,od,Fi,Eo,To,wo,Qt,Vt,ld,Qi,Ph,pn,xi,qe,Bt,es,mn,On,Ro,Bn,Oi,Bi,Tc,Co,Io,Po,Lo,Do,No,Is,ii,zn,gn,pr,zi,Hi,Gi,ei,ti,vi,gs,mr,gr,yi,cd,Et,_r,hd,wn,Ps,Ls,ft,ud,_s,Fo,ts,dd,sn,Oo,Vi,$t,xs,bn,xr,vr,Wt,Bo,fd,pd,_n,md,Vn,Hn,zo,yr,Sr,Qr,Cn,wc,Si,Mr,Ac,br,Er,Tr,Rc,Cc,Ic,wr,Ar,Rr,Ho,Cr,Pc,Ir,vt,ea,Mi,_d,Lr,si,Lc,ta,Ds,ri,kn,Ns,Us,ai,Fs,en,ns,na,Dc,Nc,Go,Vo,ko,is,Os,ia,Bs,sa,zs,Hs,Gs,ra,aa,tn,Pt,Ko,Kt,Yt,Vd,Wn,qn,qs,Xs,Fh,Xd,Yd,In,oa,qt,oi,la,ca,li,ha,ua,da,fa,nn,ci,pa,ma,ga,Ys,hi,_a,xa,Bh,va,ya,Wo,Vc,kc,Sa,Fr,Or,En,Js,ni,Wc,qc,Gt,Zs,jo,Ei,Wi,qi,rs,Ma,Dl,$d,Nl,Kd,jd,Qd,ef,tf,nf,sf,Br,Qo,gt,c_,Hl,el,Gl=ps(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xc=0,tl=1,Yc=2,Ti=1,Jc=2,as=3,ui=0,Lt=1,on=2,wi=0,os=1,nl=2,il=3,sl=4,Zc=5,Ai=100,$c=101,Kc=102,jc=103,Qc=104,eh=200,th=201,nh=202,ih=203,rl=204,al=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,Gr=0,Vr=1,kr=2,Yi=3,Wr=4,qr=5,Xr=6,Yr=7,ol=0,fh=1,ph=2,Pn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,$s=7,pl=300,Xn=301,di=302,Ks=303,js=304,Ji=1e3,Tn=1001,Jr=1002,xt=1003,Ea=1004,ml=1005,kt=1006,mh=1007,Ri=1008,Jt=1009,gl=1010,_l=1011,ls=1012,Ta=1013,vn=1014,ln=1015,yn=1016,wa=1017,Aa=1018,Ci=1020,xl=35902,vl=35899,yl=1021,Sl=1022,Sn=1023,An=1026,Ln=1027,Ml=1028,Ra=1029,fi=1030,Ca=1031,Ia=1033,Qs=33776,er=33777,tr=33778,nr=33779,Pa=35840,La=35841,Da=35842,Na=35843,Ua=36196,Fa=37492,Oa=37496,Ba=37488,za=37489,ir=37490,Ha=37491,Ga=37808,Va=37809,ka=37810,Wa=37811,qa=37812,Xa=37813,Ya=37814,Ja=37815,Za=37816,$a=37817,Ka=37818,ja=37819,Qa=37820,eo=37821,to=36492,no=36494,io=36495,so=36283,ro=36284,sr=36285,ao=36286,Es=2300,Zr=2301,zr=2302,qo=2303,Xo=2400,Yo=2401,Jo=2402,gh=3200,oo=0,_h=1,Yn="",Ct="srgb",Ts="srgb-linear",ws="linear",ot="srgb",Hr=7680,xh=519,vh=512,yh=513,Sh=514,bl=515,Mh=516,bh=517,El=518,Tl=519,Eh=35044,wl="300 es",rn=2e3,Zi=2001;Fu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fu.Float16Array=Float16Array);fc={},$i=null;Rh={[Gr]:Gr,[kr]:Xr,[Wr]:Wr,[Yi]:qr,[Vr]:Vr,[Xr]:kr,[Yr]:Yr,[qr]:Yi},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,ys=Math.PI/180,Ki=180/Math.PI;Il={DEG2RAD:ys,RAD2DEG:Ki,generateUUID:Ii,clamp:$e,euclideanModulo:Rl,mapLinear:Bu,inverseLerp:zu,lerp:Ss,damp:Hu,pingpong:Gu,smoothstep:Vu,smootherstep:ku,randInt:Wu,randFloat:qu,randFloatSpread:Xu,seededRandom:Yu,degToRad:Ju,radToDeg:Zu,isPowerOfTwo:$u,ceilPowerOfTwo:Ku,floorPowerOfTwo:rr,setQuaternionFromProperEuler:ju,normalize:Ih,denormalize:Ch},Fl=class Fl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fl.prototype.isVector2=!0;oe=Fl,Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==m||h!==_){let f=l*u+c*m+h*_+d*y;f<0&&(u=-u,m=-m,_=-_,y=-y,f=-f);let p=1-o;if(f<.9995){let b=Math.acos(f),T=Math.sin(b);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T,l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+m*o,h=h*p+_*o,d=d*p+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*m-c*u,e[t+1]=l*_+h*u+c*d-o*m,e[t+2]=c*_+h*m+o*u-l*d,e[t+3]=h*_-o*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"YXZ":this._x=u*h*d+c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"ZXY":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d-u*m*_;break;case"ZYX":this._x=u*h*d-c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d+u*m*_;break;case"YZX":this._x=u*h*d+c*m*_,this._y=c*m*d+u*h*_,this._z=c*h*_-u*m*d,this._w=c*h*d-u*m*_;break;case"XZY":this._x=u*h*d-c*m*_,this._y=c*m*d-u*h*_,this._z=c*h*_+u*m*d,this._w=c*h*d+u*m*_;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ol=class Ol{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ol.prototype.isVector3=!0;F=Ol,yo=new F,mc=new Xt,Bl=class Bl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],_=n[8],y=s[0],f=s[3],p=s[6],b=s[1],T=s[4],S=s[7],R=s[2],E=s[5],g=s[8];return r[0]=a*y+o*b+l*R,r[3]=a*f+o*T+l*E,r[6]=a*p+o*S+l*g,r[1]=c*y+h*b+d*R,r[4]=c*f+h*T+d*E,r[7]=c*p+h*S+d*g,r[2]=u*y+m*b+_*R,r[5]=u*f+m*T+_*E,r[8]=u*p+m*S+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,m=c*r-a*l,_=t*d+n*u+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return an("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return an("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return an("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;We=Bl,So=new We,gc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=Qu();$r=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=As("canvas")),Di.width=e.width,Di.height=e.height;let s=Di.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mo(s[a].image)):r.push(Mo(s[a]))}else r=Mo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};td=0,bo=new F,It=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=kt,a=Ri,o=Sn,l=Jt,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ii(),this.name="",this.source=new ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=pl;It.DEFAULT_ANISOTROPY=1;zl=class zl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],_=l[9],y=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(m+1)/2,R=(p+1)/2,E=(h+u)/4,g=(d+y)/4,M=(_+f)/4;return T>S&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=g/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((f-_)*(f-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(f-_)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;pt=zl,Kr=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rs=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jr=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ba=class ba{constructor(e,t,n,s,r,a,o,l,c,h,d,u,m,_,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,m,_,y,f)}set(e,t,n,s,r,a,o,l,c,h,d,u,m,_,y,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=m,p[7]=_,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),a=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*d,_=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,_=c*h,y=c*d;t[0]=u+y*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,_=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,m=a*d,_=o*h,y=o*d;t[0]=l*h,t[4]=_*c-m,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,m=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=_*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+_,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,m=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=m*d-_,t[2]=_*d-m,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Qn.crossVectors(n,Zt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Qn.crossVectors(n,Zt)),Qn.normalize(),dr.crossVectors(Zt,Qn),s[0]=Qn.x,s[4]=dr.x,s[8]=Zt.x,s[1]=Qn.y,s[5]=dr.y,s[9]=Zt.y,s[2]=Qn.z,s[6]=dr.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],_=n[2],y=n[6],f=n[10],p=n[14],b=n[3],T=n[7],S=n[11],R=n[15],E=s[0],g=s[4],M=s[8],N=s[12],A=s[1],L=s[5],O=s[9],D=s[13],B=s[2],V=s[6],Y=s[10],U=s[14],K=s[3],W=s[7],Q=s[11],ce=s[15];return r[0]=a*E+o*A+l*B+c*K,r[4]=a*g+o*L+l*V+c*W,r[8]=a*M+o*O+l*Y+c*Q,r[12]=a*N+o*D+l*U+c*ce,r[1]=h*E+d*A+u*B+m*K,r[5]=h*g+d*L+u*V+m*W,r[9]=h*M+d*O+u*Y+m*Q,r[13]=h*N+d*D+u*U+m*ce,r[2]=_*E+y*A+f*B+p*K,r[6]=_*g+y*L+f*V+p*W,r[10]=_*M+y*O+f*Y+p*Q,r[14]=_*N+y*D+f*U+p*ce,r[3]=b*E+T*A+S*B+R*K,r[7]=b*g+T*L+S*V+R*W,r[11]=b*M+T*O+S*Y+R*Q,r[15]=b*N+T*D+S*U+R*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],_=e[3],y=e[7],f=e[11],p=e[15],b=l*m-c*u,T=o*m-c*d,S=o*u-l*d,R=a*m-c*h,E=a*u-l*h,g=a*d-o*h;return t*(y*b-f*T+p*S)-n*(_*b-f*R+p*E)+s*(_*T-y*R+p*g)-r*(_*S-y*E+f*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],_=e[12],y=e[13],f=e[14],p=e[15],b=t*o-n*a,T=t*l-s*a,S=t*c-r*a,R=n*l-s*o,E=n*c-r*o,g=s*c-r*l,M=h*y-d*_,N=h*f-u*_,A=h*p-m*_,L=d*f-u*y,O=d*p-m*y,D=u*p-m*f,B=b*D-T*O+S*L+R*A-E*N+g*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(o*D-l*O+c*L)*V,e[1]=(s*O-n*D-r*L)*V,e[2]=(y*g-f*E+p*R)*V,e[3]=(u*E-d*g-m*R)*V,e[4]=(l*A-a*D-c*N)*V,e[5]=(t*D-s*A+r*N)*V,e[6]=(f*S-_*g-p*T)*V,e[7]=(h*g-u*S+m*T)*V,e[8]=(a*O-o*A+c*M)*V,e[9]=(n*A-t*O-r*M)*V,e[10]=(_*E-y*S+p*b)*V,e[11]=(d*S-h*E-m*b)*V,e[12]=(o*N-a*L-l*M)*V,e[13]=(t*L-n*N+s*M)*V,e[14]=(y*T-_*R-f*b)*V,e[15]=(h*R-d*T+u*b)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,m=r*h,_=r*d,y=a*h,f=a*d,p=o*d,b=l*c,T=l*h,S=l*d,R=n.x,E=n.y,g=n.z;return s[0]=(1-(y+p))*R,s[1]=(m+S)*R,s[2]=(_-T)*R,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(u+p))*E,s[6]=(f+b)*E,s[7]=0,s[8]=(_+T)*g,s[9]=(f-b)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);let c=1/a,h=1/o,d=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===rn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=rn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===rn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ba.prototype.isMatrix4=!0;lt=ba,Ni=new F,fn=new lt,nd=new F(0,0,0),id=new F(1,1,1),Qn=new F,dr=new F,Zt=new F,xc=new lt,vc=new Xt,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,yc=new F,Ui=new Xt,Fn=new lt,fr=new F,ms=new F,rd=new F,ad=new Xt,Sc=new F(1,0,0),Mc=new F(0,1,0),bc=new F(0,0,1),Ec={type:"added"},od={type:"removed"},Fi={type:"childadded",child:null},Eo={type:"childremoved",child:null},To=!0,wo=!0,Qt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new xn,n=new Xt,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new We}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=To,this.matrixWorldAutoUpdate=wo,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ms,fr,this.up):Fn.lookAt(fr,ms,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_AUTO_UPDATE(e){an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wo=e}};Qt.DEFAULT_UP=new F(0,1,0);Vt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ld={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),p=this._getHandJoint(c,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&u>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},xi={h:0,s:0,l:0};qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Rl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return it.workingToColorSpace(Bt.copy(this),e),Math.round($e(Bt.r*255,0,255))*65536+Math.round($e(Bt.g*255,0,255))*256+Math.round($e(Bt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Ct){it.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(xi),pn.s===0&&(pn.h=xi.h),xi.s===0&&(xi.h=pn.h);let n=Ss(pn.h,xi.h,t),s=Ss(pn.s,xi.s,t),r=Ss(pn.l,xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new qe;qe.NAMES=Ph;es=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mn=new F,On=new F,Ro=new F,Bn=new F,Oi=new F,Bi=new F,Tc=new F,Co=new F,Io=new F,Po=new F,Lo=new pt,Do=new pt,No=new pt,Is=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),On.subVectors(n,t),Ro.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(On),l=mn.dot(Ro),c=On.dot(On),h=On.dot(Ro),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),No.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(No,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),On.subVectors(e,t),mn.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),mn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Co.subVectors(e,n);let l=Oi.dot(Co),c=Bi.dot(Co);if(l<=0&&c<=0)return t.copy(n);Io.subVectors(e,s);let h=Oi.dot(Io),d=Bi.dot(Io);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Oi,a);Po.subVectors(e,r);let m=Oi.dot(Po),_=Bi.dot(Po);if(_>=0&&m<=_)return t.copy(r);let y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Bi,o);let f=h*_-m*d;if(f<=0&&d-h>=0&&m-_>=0)return Tc.subVectors(r,s),o=(d-h)/(d-h+(m-_)),t.copy(s).addScaledVector(Tc,o);let p=1/(f+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),mr.subVectors(this.max,gs),zi.subVectors(e.a,gs),Hi.subVectors(e.b,gs),Gi.subVectors(e.c,gs),!Uo(cd,zi,Hi,Gi,mr)))return!1;ei.subVectors(Hi,zi),ti.subVectors(Gi,Hi),vi.subVectors(zi,Gi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return Uo(t,zi,Hi,Gi,mr)?(gr.crossVectors(ei,ti),t=[gr.x,gr.y,gr.z],Uo(t,zi,Hi,Gi,mr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new F,new F,new F,new F,new F,new F,new F,new F],gn=new F,pr=new ii,zi=new F,Hi=new F,Gi=new F,ei=new F,ti=new F,vi=new F,gs=new F,mr=new F,gr=new F,yi=new F,cd=[1,0,0,0,1,0,0,0,1];Et=new F,_r=new oe,hd=0,wn=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?Cl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ih(e,this.array)}},Ps=class extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ls=class extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ft=class extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ud=new ii,_s=new F,Fo=new F,ts=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Fo)),this.expandByPoint(_s.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dd=0,sn=new lt,Oo=new Qt,Vi=new F,$t=new ii,xs=new ii,bn=new F,xr=new F,vr=new F,Wt=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Ls:Ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,$t.min),vr.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(xr.addVectors($t.min,xs.min),vr.addVectors($t.max,xs.max),$t.expandByPoint(xr),$t.expandByPoint(vr)):($t.expandByPoint(xs.min),$t.expandByPoint(xs.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),bn.add(Vi)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let h=new F,d=new F,u=new F,m=new oe,_=new oe,y=new oe,f=new F,p=new F;function b(N,A,L){c[N]=c[A]=c[L]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),m.fromBufferAttribute(r,N),_.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),_.sub(m),y.sub(m);let O=1/(_.x*y.y-y.x*_.y);isFinite(O)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(O),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(O),o[N].add(f),o[A].add(f),o[L].add(f),l[N].add(p),l[A].add(p),l[L].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,A=T.length;N<A;++N){let L=T[N],O=L.start,D=L.count;for(let B=O,V=Math.min(e.count,O+D);B<V;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new F,R=new F,E=new F,g=new F;function M(N){E.fromBufferAttribute(s,N),g.copy(E);let A=o[N];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,A);let O=R.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,O)}for(let N=0,A=n.count;N<A;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,m=e.count;u<m;u+=3){let _=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),m=0,_=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let p=0;p<h;p++)u[_++]=c[m++]}return new wn(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=e(u,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=new F,fd=new F,pd=new We,_n=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bo.subVectors(n,t).cross(fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(Bo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},md=0,Vn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=os,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=new F,zo=new F,yr=new F,Sr=new F,Qr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zo.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(zo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=Sr.dot(this.direction),l=-Sr.dot(yr),c=Sr.lengthSq(),h=Math.abs(1-a*a),d,u,m,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,m=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zo).addScaledVector(yr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,_=t.x-a.x,y=t.y-a.y,f=t.z-a.z,p=n.x-a.x,b=n.y-a.y,T=n.z-a.z,S=Math.abs(l),R=Math.abs(c),E=Math.abs(h),g,M,N,A,L,O,D,B,V,Y,U,K;if(S>=R&&S>=E?(N=l,O=d,V=_,K=p,l>=0?(g=c,M=h,A=u,L=m,D=y,B=f,Y=b,U=T):(g=h,M=c,A=m,L=u,D=f,B=y,Y=T,U=b)):R>=E?(N=c,O=u,V=y,K=b,c>=0?(g=h,M=l,A=m,L=d,D=f,B=_,Y=T,U=p):(g=l,M=h,A=d,L=m,D=_,B=f,Y=p,U=T)):(N=h,O=m,V=f,K=T,h>=0?(g=l,M=c,A=d,L=u,D=_,B=y,Y=p,U=b):(g=c,M=l,A=u,L=d,D=y,B=_,Y=b,U=p)),N===0)return null;let W=g/N,Q=M/N,ce=1/N,ve=A-W*O,Fe=L-Q*O,q=D-W*V,xe=B-Q*V,ee=Y-W*K,Ee=U-Q*K,se=ee*xe-Ee*q,Te=ve*Ee-Fe*ee,st=q*Fe-xe*ve;if(s){if(se<0||Te<0||st<0)return null}else if((se<0||Te<0||st<0)&&(se>0||Te>0||st>0))return null;let De=se+Te+st;if(De===0)return null;let Ge=ce*(se*O+Te*V+st*K);return(De>0?Ge<0:Ge>0)?null:this.at(Ge/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wc=new lt,Si=new Qr,Mr=new ts,Ac=new F,br=new F,Er=new F,Tr=new F,Rc=new F,Cc=new F,Ic=new F,wr=new oe,Ar=new oe,Rr=new oe,Ho=new pt,Cr=new pt,Pc=new F,Ir=new F,vt=class extends Qt{constructor(e=new Wt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Cr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ho.fromBufferAttribute(a[c],t),o?Cr.addScaledVector(Ho,d):Cr.addScaledVector(Ho.sub(n),d))}n.add(Cr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Mr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Mr,Ac)===null||Si.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(wc.copy(r).invert(),Si.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let f=u[_],p=a[f.materialIndex],b=Math.max(f.start,m.start),T=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let S=b,R=T;S<R;S+=3){let E=o.getX(S),g=o.getX(S+1),M=o.getX(S+2);s=Pr(this,p,e,n,c,h,d,E,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let f=_,p=y;f<p;f+=3){let b=o.getX(f),T=o.getX(f+1),S=o.getX(f+2);s=Pr(this,a,e,n,c,h,d,b,T,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let f=u[_],p=a[f.materialIndex],b=Math.max(f.start,m.start),T=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let S=b,R=T;S<R;S+=3){let E=S,g=S+1,M=S+2;s=Pr(this,p,e,n,c,h,d,E,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let f=_,p=y;f<p;f+=3){let b=f,T=f+1,S=f+2;s=Pr(this,a,e,n,c,h,d,b,T,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};ea=class extends It{constructor(e=null,t=1,n=1,s,r,a,o,l,c=xt,h=xt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mi=new ts,_d=new oe(.5,.5),Lr=new F,si=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],_=r[8],y=r[9],f=r[10],p=r[11],b=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-a,m-h,p-_,R-b).normalize(),s[1].setComponents(c+a,m+h,p+_,R+b).normalize(),s[2].setComponents(c+o,m+d,p+y,R+T).normalize(),s[3].setComponents(c-o,m-d,p-y,R-T).normalize(),n)s[4].setComponents(l,u,f,S).normalize(),s[5].setComponents(c-l,m-u,p-f,R-S).normalize();else if(s[4].setComponents(c-l,m-u,p-f,R-S).normalize(),t===rn)s[5].setComponents(c+l,m+u,p+f,R+S).normalize();else if(t===Zi)s[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=_d.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lc=new lt,ta=class i{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new si),n[s].setFromProjectionMatrix(Lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},Ds=class extends It{constructor(e=[],t=Xn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends It{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class extends It{constructor(e,t,n=vn,s,r,a,o=xt,l=xt,c,h=An,d=1){if(h!==An&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ns=class extends kn{constructor(e,t=vn,n=Xn,s,r,a=xt,o=xt,l,c=An){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Us=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(d,2));function _(y,f,p,b,T,S,R,E,g,M,N){let A=S/g,L=R/M,O=S/2,D=R/2,B=E/2,V=g+1,Y=M+1,U=0,K=0,W=new F;for(let Q=0;Q<Y;Q++){let ce=Q*L-D;for(let ve=0;ve<V;ve++){let Fe=ve*A-O;W[y]=Fe*b,W[f]=ce*T,W[p]=B,c.push(W.x,W.y,W.z),W[y]=0,W[f]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),d.push(ve/g),d.push(1-Q/M),U+=1}}for(let Q=0;Q<M;Q++)for(let ce=0;ce<g;ce++){let ve=u+ce+V*Q,Fe=u+ce+V*(Q+1),q=u+(ce+1)+V*(Q+1),xe=u+(ce+1)+V*Q;l.push(ve,Fe,xe),l.push(Fe,q,xe),K+=6}o.addGroup(m,K,N),m+=K,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Fs=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new lt;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos($e(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos($e(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ns=class extends en{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},na=class extends ns{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Dc=new F,Nc=new F,Go=new Pl,Vo=new Pl,ko=new Pl,is=class extends en{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(u),m),f=Math.pow(u.distanceToSquared(h),m);y<1e-4&&(y=1),_<1e-4&&(_=y),f<1e-4&&(f=y),Go.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,_,y,f),Vo.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,_,y,f),ko.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,_,y,f)}else this.curveType==="catmullrom"&&(Go.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Vo.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ko.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Go.calc(l),Vo.calc(l),ko.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Os=class extends en{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,s.x,r.x,a.x,o.x),bs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ia=class extends en{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,s.x,r.x,a.x,o.x),bs(e,s.y,r.y,a.y,o.y),bs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bs=class extends en{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends en{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends en{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends en{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y),Ms(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,l.x,c.x,h.x,d.x),Uc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},ra=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:is,CubicBezierCurve:Os,CubicBezierCurve3:ia,EllipseCurve:ns,LineCurve:Bs,LineCurve3:sa,QuadraticBezierCurve:zs,QuadraticBezierCurve3:Hs,SplineCurve:Gs}),aa=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ra[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tn=class extends aa{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bs(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zs(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Os(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ns(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pt=class extends tn{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new tn().fromJSON(s))}return this}};Ko=class{static triangulate(e,t,n=2){return Td(e,t,n)}},Kt=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Oc(e),Bc(n,e);let a=e.length;t.forEach(Oc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bc(n,t[l]);let o=Ko.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Yt=class i extends Wt{constructor(e=new Pt([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Vd,T,S=!1,R,E,g,M;if(p){T=p.getSpacedPoints(h),S=!0,u=!1;let Z=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,Z),E=new F,g=new F,M=new F}u||(f=0,m=0,_=0,y=0);let N=o.extractPoints(c),A=N.shape,L=N.holes;!Kt.isClockWise(A)&&(A=A.reverse());for(let Z=0,le=L.length;Z<le;Z++){let re=L[Z];Kt.isClockWise(re)&&(L[Z]=re.reverse())}function D(Z){let re=10000000000000001e-36,we=Z[0];for(let de=1;de<=Z.length;de++){let Ve=de%Z.length,Pe=Z[Ve],Xe=Pe.x-we.x,je=Pe.y-we.y,tt=Xe*Xe+je*je,I=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(we.x),Math.abs(we.y)),Mt=re*I*I;if(tt<=Mt){Z.splice(Ve,1),de--;continue}we=Pe}}D(A),L.forEach(D);let B=L.length,V=A;for(let Z=0;Z<B;Z++){let le=L[Z];A=A.concat(le)}function Y(Z,le,re){return le||Oe("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(le,re)}let U=A.length;function K(Z,le,re){let we,de,Ve,Pe=Z.x-le.x,Xe=Z.y-le.y,je=re.x-Z.x,tt=re.y-Z.y,I=Pe*Pe+Xe*Xe,Mt=Pe*tt-Xe*je;if(Math.abs(Mt)>Number.EPSILON){let Qe=Math.sqrt(I),ct=Math.sqrt(je*je+tt*tt),he=le.x-Xe/Qe,yt=le.y+Pe/Qe,Ue=re.x-tt/ct,ke=re.y+je/ct,w=((Ue-he)*tt-(ke-yt)*je)/(Pe*tt-Xe*je);we=he+Pe*w-Z.x,de=yt+Xe*w-Z.y;let x=we*we+de*de;if(x<=2)return new oe(we,de);Ve=Math.sqrt(x/2)}else{let Qe=!1;Pe>Number.EPSILON?je>Number.EPSILON&&(Qe=!0):Pe<-Number.EPSILON?je<-Number.EPSILON&&(Qe=!0):Math.sign(Xe)===Math.sign(tt)&&(Qe=!0),Qe?(we=-Xe,de=Pe,Ve=Math.sqrt(I)):(we=Pe,de=Xe,Ve=Math.sqrt(I/2))}return new oe(we/Ve,de/Ve)}let W=[];for(let Z=0,le=V.length,re=le-1,we=Z+1;Z<le;Z++,re++,we++)re===le&&(re=0),we===le&&(we=0),W[Z]=K(V[Z],V[re],V[we]);let Q=[],ce,ve=W.concat();for(let Z=0,le=B;Z<le;Z++){let re=L[Z];ce=[];for(let we=0,de=re.length,Ve=de-1,Pe=we+1;we<de;we++,Ve++,Pe++)Ve===de&&(Ve=0),Pe===de&&(Pe=0),ce[we]=K(re[we],re[Ve],re[Pe]);Q.push(ce),ve=ve.concat(ce)}let Fe;if(f===0)Fe=Kt.triangulateShape(V,L);else{let Z=[],le=[];for(let re=0;re<f;re++){let we=re/f,de=m*Math.cos(we*Math.PI/2),Ve=_*Math.sin(we*Math.PI/2)+y;for(let Pe=0,Xe=V.length;Pe<Xe;Pe++){let je=Y(V[Pe],W[Pe],Ve);Te(je.x,je.y,-de),we===0&&Z.push(je)}for(let Pe=0,Xe=B;Pe<Xe;Pe++){let je=L[Pe];ce=Q[Pe];let tt=[];for(let I=0,Mt=je.length;I<Mt;I++){let Qe=Y(je[I],ce[I],Ve);Te(Qe.x,Qe.y,-de),we===0&&tt.push(Qe)}we===0&&le.push(tt)}}Fe=Kt.triangulateShape(Z,le)}let q=Fe.length,xe=_+y;for(let Z=0;Z<U;Z++){let le=u?Y(A[Z],ve[Z],xe):A[Z];S?(g.copy(R.normals[0]).multiplyScalar(le.x),E.copy(R.binormals[0]).multiplyScalar(le.y),M.copy(T[0]).add(g).add(E),Te(M.x,M.y,M.z)):Te(le.x,le.y,0)}for(let Z=1;Z<=h;Z++)for(let le=0;le<U;le++){let re=u?Y(A[le],ve[le],xe):A[le];S?(g.copy(R.normals[Z]).multiplyScalar(re.x),E.copy(R.binormals[Z]).multiplyScalar(re.y),M.copy(T[Z]).add(g).add(E),Te(M.x,M.y,M.z)):Te(re.x,re.y,d/h*Z)}for(let Z=f-1;Z>=0;Z--){let le=Z/f,re=m*Math.cos(le*Math.PI/2),we=_*Math.sin(le*Math.PI/2)+y;for(let de=0,Ve=V.length;de<Ve;de++){let Pe=Y(V[de],W[de],we);Te(Pe.x,Pe.y,d+re)}for(let de=0,Ve=L.length;de<Ve;de++){let Pe=L[de];ce=Q[de];for(let Xe=0,je=Pe.length;Xe<je;Xe++){let tt=Y(Pe[Xe],ce[Xe],we);S?Te(tt.x,tt.y+T[h-1].y,T[h-1].x+re):Te(tt.x,tt.y,d+re)}}}ee(),Ee();function ee(){let Z=s.length/3;if(u){let le=0,re=U*le;for(let we=0;we<q;we++){let de=Fe[we];st(de[2]+re,de[1]+re,de[0]+re)}le=h+f*2,re=U*le;for(let we=0;we<q;we++){let de=Fe[we];st(de[0]+re,de[1]+re,de[2]+re)}}else{for(let le=0;le<q;le++){let re=Fe[le];st(re[2],re[1],re[0])}for(let le=0;le<q;le++){let re=Fe[le];st(re[0]+U*h,re[1]+U*h,re[2]+U*h)}}n.addGroup(Z,s.length/3-Z,0)}function Ee(){let Z=s.length/3,le=0;se(V,le),le+=V.length;for(let re=0,we=L.length;re<we;re++){let de=L[re];se(de,le),le+=de.length}n.addGroup(Z,s.length/3-Z,1)}function se(Z,le){let re=Z.length;for(;--re>=0;){let we=re,de=re-1;de<0&&(de=Z.length-1);for(let Ve=0,Pe=h+f*2;Ve<Pe;Ve++){let Xe=U*Ve,je=U*(Ve+1),tt=le+we+Xe,I=le+de+Xe,Mt=le+de+je,Qe=le+we+je;De(tt,I,Mt,Qe)}}}function Te(Z,le,re){l.push(Z),l.push(le),l.push(re)}function st(Z,le,re){Ge(Z),Ge(le),Ge(re);let we=s.length/3,de=b.generateTopUV(n,s,we-3,we-2,we-1);Je(de[0]),Je(de[1]),Je(de[2])}function De(Z,le,re,we){Ge(Z),Ge(le),Ge(we),Ge(le),Ge(re),Ge(we);let de=s.length/3,Ve=b.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);Je(Ve[0]),Je(Ve[1]),Je(Ve[3]),Je(Ve[1]),Je(Ve[2]),Je(Ve[3])}function Ge(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Je(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return kd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ra[s.type]().fromJSON(s)),new i(n,e.options)}},Vd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],m=e[s*3+1],_=e[s*3+2],y=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-d),new oe(u,1-_),new oe(y,1-p)]:[new oe(o,1-l),new oe(h,1-d),new oe(m,1-_),new oe(f,1-p)]}};Wn=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,m=[],_=[],y=[],f=[];for(let p=0;p<h;p++){let b=p*u-a;for(let T=0;T<c;T++){let S=T*d-r;_.push(S,-b,0),y.push(0,0,1),f.push(T/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let T=b+c*p,S=b+c*(p+1),R=b+1+c*(p+1),E=b+1+c*p;m.push(T,S,E),m.push(S,R,E)}this.setIndex(m),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(y,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qn=class i extends Wt{constructor(e=new Pt([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),m=u.shape,_=u.holes;Kt.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,p=_.length;f<p;f++){let b=_[f];Kt.isClockWise(b)===!0&&(_[f]=b.reverse())}let y=Kt.triangulateShape(m,_);for(let f=0,p=_.length;f<p;f++){let b=_[f];m=m.concat(b)}for(let f=0,p=m.length;f<p;f++){let b=m[f];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let f=0,p=y.length;f<p;f++){let b=y[f],T=b[0]+d,S=b[1]+d,R=b[2]+d;n.push(T,S,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wd(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};qs=class i extends Wt{constructor(e=new Hs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new oe,h=new F,d=[],u=[],m=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(m,2));function y(){for(let T=0;T<t;T++)f(T);f(r===!1?t:0),b(),p()}function f(T){h=e.getPointAt(T/t,h);let S=a.normals[T],R=a.binormals[T];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,M=Math.sin(g),N=-Math.cos(g);l.x=N*S.x+M*R.x,l.y=N*S.y+M*R.y,l.z=N*S.z+M*R.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let R=(s+1)*(T-1)+(S-1),E=(s+1)*T+(S-1),g=(s+1)*T+S,M=(s+1)*(T-1)+S;_.push(R,E,M),_.push(E,g,M)}}function b(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ra[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xs=class extends Vn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new qe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};Fh={clone:Pi,merge:zt},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends In{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oi=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){an('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},la=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ha=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xo,endingEnd:Xo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yo:r=e,o=2*t-n;break;case Jo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yo:a=e,l=2*n-t;break;case Jo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),y=_*_,f=y*_,p=-u*f+2*u*y-u*_,b=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*_+1,T=(-1-m)*f+(1.5+m)*y+.5*_,S=m*f-m*y;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+b*a[c+R]+T*a[l+R]+S*a[d+R];return r}},ua=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},da=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fa=class extends li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(n-t)/(s-t),y=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*_;return r}let u=o*2,m=e-1;for(let _=0;_!==o;++_){let y=a[c+_],f=a[l+_],p=m*u+_*2,b=d[p],T=d[p+1],S=e*u+_*2,R=h[S],E=h[S+1],g=Zd(n,t,b,R,s);r[_]=Oh(g,y,T,E,f)}return r}};nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case zr:t=this.InterpolantFactoryMethodSmooth;break;case qo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Oe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ou(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,m=d+n;for(let _=0;_!==n;++_){let y=t[d+_];if(y!==t[u+_]||y!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Zr;ci=class extends nn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Es;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;pa=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";ma=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";ga=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ys=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;hi=class extends nn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Es;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;_a=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="vector";xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bh=new xa,va=class{constructor(e){this.manager=e!==void 0?e:Bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";ya=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wo=new lt,Vc=new F,kc=new F,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vc),kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fr=new F,Or=new Xt,En=new F,Js=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fr,Or,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fr,Or,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ni=new F,Wc=new oe,qc=new oe,Gt=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,qc),t.subVectors(qc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jo=class extends Sa{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new jo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Wi=-90,qi=1,rs=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Wi,qi,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Wi,qi,e,t);r.layers=this.layers,this.add(r);let a=new Gt(Wi,qi,e,t);a.layers=this.layers,this.add(a);let o=new Gt(Wi,qi,e,t);o.layers=this.layers,this.add(o);let l=new Gt(Wi,qi,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Wi,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ma=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dl="\\[\\]\\.:\\/",$d=new RegExp("["+Dl+"]","g"),Nl="[^"+Dl+"]",Kd="[^"+Dl.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Qd=/(WCOD+)?/.source.replace("WCOD",Kd),ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),nf=new RegExp("^"+jd+Qd+ef+tf+"$"),sf=["material","materials","bones","map"],Br=["__proto__","constructor","prototype"],Qo=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=nf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(Br.includes(n)||Br.includes(t.objectIndex)||Br.includes(s)||Br.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Qo;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];c_=new Float32Array(1),Hl=class Hl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hl.prototype.isMatrix2=!0;el=Hl;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function au(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function of(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let _=1;_<u.length;_++){let y=u[m],f=u[_];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++m,u[m]=f)}u.length=m+1;for(let _=0,y=u.length;_<y;_++){let f=u[_];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function uo(i,e,t){return new lr(i,{minFilter:Ri,generateMipmaps:e,type:yn,colorSpace:Ts,depthBuffer:t})}function us(i,e,t){return new In({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Lt,blending:wi,depthTest:!1,depthWrite:!1})}function zh(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function km(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function qm(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,m=new WeakMap,_=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let g=E.mapping;(g===Xn||g===di||g===Ks||g===js)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(R):E=e.get(E)}return E}function f(R){let E=R.background,g=m.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(R,g));let M=R.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==M){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;_===null&&(_=new Wl(i)),g.renderTarget=_.fromTexture(E,M,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(R){let E=!1,g=y(R);g===null?T(a,o):g&&g.isColor&&(T(g,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(R,E){let g=y(E);g&&g.isCubeTexture?(c===void 0&&(c=new vt(new ai(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Pi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ou),c.material.toneMapped=it.getTransfer(g.colorSpace)!==ot,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new vt(new Wn(2,2),new In({name:"BackgroundMaterial",uniforms:Pi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==ot,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,E){R.getRGB(lo,Ll(i)),t.buffers.color.setClear(lo.r,lo.g,lo.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:p,addToRenderList:b,dispose:S}}function Xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,D,B,V){let Y=!1,U=d(L,B,D,O);r!==U&&(r=U,c(r.object)),Y=m(L,B,D,V),Y&&_(L,B,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(L,O,D,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,O,D,B){let V=B.wireframe===!0,Y=n[O.id];Y===void 0&&(Y={},n[O.id]=Y);let U=L.isInstancedMesh===!0?L.id:0,K=Y[U];K===void 0&&(K={},Y[U]=K);let W=K[D.id];W===void 0&&(W={},K[D.id]=W);let Q=W[V];return Q===void 0&&(Q=u(l()),W[V]=Q),Q}function u(L){let O=[],D=[],B=[];for(let V=0;V<t;V++)O[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:B,object:L,attributes:{},index:null}}function m(L,O,D,B){let V=r.attributes,Y=O.attributes,U=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ce=V[W],ve=Y[W];if(ve===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ve=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ve=L.instanceColor)),ce===void 0||ce.attribute!==ve||ve&&ce.data!==ve.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function _(L,O,D,B){let V={},Y=O.attributes,U=0,K=D.getAttributes();for(let W in K)if(K[W].location>=0){let ce=Y[W];ce===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor));let ve={};ve.attribute=ce,ce&&ce.data&&(ve.data=ce.data),V[W]=ve,U++}r.attributes=V,r.attributesNum=U,r.index=B}function y(){let L=r.newAttributes;for(let O=0,D=L.length;O<D;O++)L[O]=0}function f(L){p(L,0)}function p(L,O){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),V[L]!==O&&(i.vertexAttribDivisor(L,O),V[L]=O)}function b(){let L=r.newAttributes,O=r.enabledAttributes;for(let D=0,B=O.length;D<B;D++)O[D]!==L[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function T(L,O,D,B,V,Y,U){U===!0?i.vertexAttribIPointer(L,O,D,V,Y):i.vertexAttribPointer(L,O,D,B,V,Y)}function S(L,O,D,B){y();let V=B.attributes,Y=D.getAttributes(),U=O.defaultAttributeValues;for(let K in Y){let W=Y[K];if(W.location>=0){let Q=V[K];if(Q===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ce=Q.normalized,ve=Q.itemSize,Fe=e.get(Q);if(Fe===void 0)continue;let q=Fe.buffer,xe=Fe.type,ee=Fe.bytesPerElement,Ee=xe===i.INT||xe===i.UNSIGNED_INT||Q.gpuType===Ta;if(Q.isInterleavedBufferAttribute){let se=Q.data,Te=se.isInterleavedBuffer===!0?se.stride:se.itemSize,st=Q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)p(W.location+De,se.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<W.locationSize;De++)f(W.location+De);i.bindBuffer(i.ARRAY_BUFFER,q);for(let De=0;De<W.locationSize;De++)T(W.location+De,ve/W.locationSize,xe,ce,Te*ee,(st+ve/W.locationSize*De)*ee,Ee)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)p(W.location+se,Q.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<W.locationSize;se++)f(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,q);for(let se=0;se<W.locationSize;se++)T(W.location+se,ve/W.locationSize,xe,ce,ve*ee,ve/W.locationSize*se*ee,Ee)}}else if(U!==void 0){let ce=U[K];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(W.location,ce);break;case 3:i.vertexAttrib3fv(W.location,ce);break;case 4:i.vertexAttrib4fv(W.location,ce);break;default:i.vertexAttrib1fv(W.location,ce)}}}}b()}function R(){N();for(let L in n){let O=n[L];for(let D in O){let B=O[D];for(let V in B){let Y=B[V];for(let U in Y)h(Y[U].object),delete Y[U];delete B[V]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let D in O){let B=O[D];for(let V in B){let Y=B[V];for(let U in Y)h(Y[U].object),delete Y[U];delete B[V]}}delete n[L.id]}function g(L){for(let O in n){let D=n[O];for(let B in D){let V=D[B];if(V[L.id]===void 0)continue;let Y=V[L.id];for(let U in Y)h(Y[U].object),delete Y[U];delete V[L.id]}}}function M(L){for(let O in n){let D=n[O],B=L.isInstancedMesh===!0?L.id:0,V=D[B];if(V!==void 0){for(let Y in V){let U=V[Y];for(let K in U)h(U[K].object),delete U[K];delete V[Y]}delete D[B],Object.keys(D).length===0&&delete n[O]}}}function N(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:b}}function Ym(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Sn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Jt&&g!==ln&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:E}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _n,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let _=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let b=r?0:n,T=b*4,S=p.clippingState||null;l.value=S,S=h(_,u,T,m);for(let R=0;R!==T;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,m,_){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,_!==!0||f===null){let p=m+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<p)&&(f=new Float32Array(p));for(let T=0,S=m;T!==y;++T,S+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function tg(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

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
	`)}function ng(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cu}},`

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
	`)}function ig(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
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
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ks||m===js)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new lr(_.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,_=m===Ks||m===js,y=m===Xn||m===di;if(_||y){let f=t.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new hs(i)),f=_?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new hs(i)),f=_?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,m){return m===Ks?u.mapping=Xn:m===js&&(u.mapping=di),u}function l(u){let m=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&m++;return m===_}function c(u){let m=u.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&an("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(_){let y=_.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(_){let y=_.index,f=_.attributes.position,p=0;if(f===void 0)return;let b=y!==null?y.count:f.count-1,T=f.count>=65535?Ls:Ps,S=new T(Math.ceil(b/3)*6,1),R=S.array;if(y!==null){let g=y.array;p=y.version;for(let M=0,N=0;M<b;M+=3){let A=g[M+0],L=g[M+1],O=g[M+2];R[N++]=A,R[N++]=L,R[N++]=L,R[N++]=O,R[N++]=O,R[N++]=A}}else{p=f.version;for(let g=0,M=0;g<b;g+=3){let N=g+0,A=g+1,L=g+2;R[M++]=N,R[M++]=A,R[M++]=A,R[M++]=L,R[M++]=L,R[M++]=N}}S.version=p;let E=r.get(_);E&&e.remove(E),r.set(_,S)}function u(_){let y=r.get(_);if(y){let f=_.index;f!==null&&y.version<f.version&&d(_)}else d(_);return r.get(_)}function m(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function og(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let y=0;for(let f=0;f<m;f++)y+=u[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;m===!0&&(T=1),_===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*R*4*d),g=new Rs(E,S,R,d);g.type=ln,g.needsUpdate=!0;let M=T*4;for(let A=0;A<d;A++){let L=f[A],O=p[A],D=b[A],B=S*R*4*A;for(let V=0;V<L.count;V++){let Y=V*M;m===!0&&(s.fromBufferAttribute(L,V),E[B+Y+0]=s.x,E[B+Y+1]=s.y,E[B+Y+2]=s.z,E[B+Y+3]=0),_===!0&&(s.fromBufferAttribute(O,V),E[B+Y+4]=s.x,E[B+Y+5]=s.y,E[B+Y+6]=s.z,E[B+Y+7]=0),y===!0&&(s.fromBufferAttribute(D,V),E[B+Y+8]=s.x,E[B+Y+9]=s.y,E[B+Y+10]=s.z,E[B+Y+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new oe(S,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function dg(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,d),m=new Zs(-1,1,1,-1,0,1),_=null,y=null,f=!1,p,b=null,T=[],S=!1,R=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let M=0;M<T.length;M++){let N=T[M];N.setSize&&N.setSize(E,g)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;let g=a.width,M=a.height;T.length>0&&o===null&&(o=new jt(g,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(g,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(A=>A.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new kn(g,M),r===!0&&(c.format=Ln,c.type=Ci)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(g,M),N&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,g){if(f||E.toneMapping===Pn&&T.length===0)return!1;if(b=g,g!==null){let M=g.width,N=g.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return S===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Pn,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=p,f=!0;let g=performance.now(),M=(g-R)/1e3;R=g;let N=a,A=o;for(let L=0;L<T.length;L++){let O=T[L];O.enabled!==!1&&(O.render(E,A,N,M),O.needsSwap!==!1&&(N=A,A=A===o?l:o))}if(_!==E.outputColorSpace||y!==E.toneMapping){_=E.outputColorSpace,y=E.toneMapping,d.defines={},it.getTransfer(_)===ot&&(d.defines.SRGB_TRANSFER="");let L=ug[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(b),E.render(u,m),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function po(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(wt(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),At(t,n)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(wt(t,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),At(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(wt(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),At(t,n)}}function yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function mo(i){return i.version===0&&(i.compareFunction=Tl,i.needsUpdate=!0),i}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mo(uu):r=hu,t.setTexture2D(e||r,s)}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pu,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mo(du):r=mu,t.setTextureCube(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Tg;case 36295:return wg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zg(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hg(i,e){i.uniform1iv(this.addr,e)}function Gg(i,e){i.uniform2iv(this.addr,e)}function Vg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Xg(i,e){i.uniform3uiv(this.addr,e)}function Yg(i,e){i.uniform4uiv(this.addr,e)}function Jg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mo(uu):a=hu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pu,r[a])}function $g(i,e,t){let n=this.cache,s=e.length,r=po(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mo(du):a=mu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=po(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fu,r[a])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return kg;case 5125:return Wg;case 36294:return qg;case 36295:return Xg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}function Jh(i,e){i.seq.push(e),i.map[e.id]=e}function Qg(i,e,t){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jh(t,c===void 0?new ql(o,i,e):new Xl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Yl(o),Jh(t,d)),t=d}}}function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function n0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function i0(i){it._getMatrix($h,it.workingColorSpace,i);let e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ws:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(e),o)}else return r}function s0(i,e){let t=i0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function a0(i,e){let t=r0[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function o0(){it.getLuminanceCoefficients(co);let i=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function c0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Jl(i){return i.replace(u0,d0)}function d0(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jl(t)}function eu(i){return i.replace(f0,p0)}function p0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function g0(i){return m0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function x0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function y0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v0[i.combine]||"ENVMAP_BLENDING_NONE"}function S0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x0(t),d=y0(t),u=l0(t),m=c0(r),_=s.createProgram(),y,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),f.length>0&&(f+=`
`)):(y=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),f=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Pn?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Jl(a),a=jh(a,t),a=Qh(a,t),o=Jl(o),o=jh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=p+y+a,T=p+f+o,S=Zh(s,s.VERTEX_SHADER,b),R=Zh(s,s.FRAGMENT_SHADER,T);s.attachShader(_,S),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(R)||"",B=L.trim(),V=O.trim(),Y=D.trim(),U=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,R);else{let W=Kh(s,S,"vertex"),Q=Kh(s,R,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?Be("WebGLProgram: Program Info Log:",B):(V===""||Y==="")&&(K=!1);K&&(A.diagnostics={runnable:U,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(S),s.deleteShader(R),g=new cs(s,_),M=h0(s,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,e0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=R,this}function b0(i){return i===fi||i===ir||i===sr}function E0(i,e,t,n,s,r){let a=new Cs,o=new Zl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,M,N,A,L,O){let D=A.fog,B=L.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||V,Y),K=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&Be("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=Q!==void 0?Q.length:0,ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let Fe,q,xe,ee;if(K){let Se=Nn[K];Fe=Se.vertexShader,q=Se.fragmentShader}else{Fe=g.vertexShader,q=g.fragmentShader;let Se=o.getVertexShaderStage(g),Ze=o.getFragmentShaderStage(g);o.update(g,Se,Ze),xe=Se.id,ee=Ze.id}let Ee=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Te=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,De=!!g.map,Ge=!!g.matcap,Je=!!U,Z=Je&&U.isPMREMTexture===!0,le=!!g.aoMap,re=!!g.lightMap,we=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Ve=!!g.displacementMap,Pe=!!g.emissiveMap,Xe=!!g.metalnessMap,je=!!g.roughnessMap,tt=g.anisotropy>0,I=g.clearcoat>0,Mt=g.diffuseRoughness>0,Qe=g.dispersion>0,ct=g.retroreflectivity>0,he=g.iridescence>0,yt=g.sheen>0,Ue=g.transmission>0,ke=tt&&!!g.anisotropyMap,w=I&&!!g.clearcoatMap,x=I&&!!g.clearcoatNormalMap,z=I&&!!g.clearcoatRoughnessMap,te=Mt&&!!g.diffuseRoughnessMap,j=he&&!!g.iridescenceMap,ue=he&&!!g.iridescenceThicknessMap,pe=yt&&!!g.sheenColorMap,J=yt&&!!g.sheenRoughnessMap,$=!!g.specularMap,fe=!!g.specularColorMap,Ae=!!g.specularIntensityMap,C=Ue&&!!g.transmissionMap,X=Ue&&!!g.thicknessMap,ne=!!g.gradientMap,ae=!!g.alphaMap,_e=g.alphaTest>0,ye=!!g.alphaHash,ze=!!g.extensions,ie=Pn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ye=Z?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Le={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Fe,fragmentShader:q,defines:g.defines,customVertexShaderID:xe,customFragmentShaderID:ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:Te,instancingColor:Te&&L.instanceColor!==null,instancingMorph:Te&&L.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:De,matcap:Ge,envMap:Je,envMapMode:Je&&U.mapping,envMapPMREM:Z,envMapMaxLod:Z?Ye.length-1:null,envMapSize:Z?Ye[0].width:null,aoMap:le,lightMap:re,bumpMap:we,normalMap:de,displacementMap:Ve,emissiveMap:Pe,normalMapObjectSpace:de&&g.normalMapType===_h,normalMapTangentSpace:de&&g.normalMapType===oo,packedNormalMap:de&&g.normalMapType===oo&&b0(g.normalMap.format),metalnessMap:Xe,roughnessMap:je,anisotropy:tt,anisotropyMap:ke,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Mt,diffuseRoughnessMap:te,dispersion:Qe,retroreflection:ct,iridescence:he,iridescenceMap:j,iridescenceThicknessMap:ue,sheen:yt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:$,specularColorMap:fe,specularIntensityMap:Ae,transmission:Ue,transmissionMap:C,thicknessMap:X,gradientMap:ne,opaque:g.transparent===!1&&g.blending===os&&g.alphaToCoverage===!1,alphaMap:ae,alphaTest:_e,alphaHash:ye,combine:g.combine,mapUv:De&&m(g.map.channel),aoMapUv:le&&m(g.aoMap.channel),lightMapUv:re&&m(g.lightMap.channel),bumpMapUv:we&&m(g.bumpMap.channel),normalMapUv:de&&m(g.normalMap.channel),displacementMapUv:Ve&&m(g.displacementMap.channel),emissiveMapUv:Pe&&m(g.emissiveMap.channel),metalnessMapUv:Xe&&m(g.metalnessMap.channel),roughnessMapUv:je&&m(g.roughnessMap.channel),anisotropyMapUv:ke&&m(g.anisotropyMap.channel),clearcoatMapUv:w&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(g.sheenRoughnessMap.channel),specularMapUv:$&&m(g.specularMap.channel),specularColorMapUv:fe&&m(g.specularColorMap.channel),specularIntensityMapUv:Ae&&m(g.specularIntensityMap.channel),transmissionMapUv:C&&m(g.transmissionMap.channel),thicknessMapUv:X&&m(g.thicknessMap.channel),alphaMapUv:ae&&m(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||tt),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(De||ae),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ot,decodeVideoTextureEmissive:Pe&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)M.push(N),M.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(f(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function f(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let M=u[g.type],N;if(M){let A=Nn[M];N=Fh.clone(A.uniforms)}else N=g.uniforms;return N}function T(g,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new S0(i,M,g,s),c.push(N),h.set(M,N)),N}function S(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:E}}function T0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,_,y,f,p){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:m,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:p},i[e]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=f,b.group=p),e++,b}function l(u,m,_,y,f,p,b){b.reversedDepth===!0&&(f=-f);let T=o(u,m,_,y,f,p);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(u,m,_,y,f,p){let b=o(u,m,_,y,f,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,m){t.length>1&&t.sort(u||w0),n.length>1&&n.sort(m||nu),s.length>1&&s.sort(m||nu)}function d(){for(let u=e,m=i.length;u<m;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function P0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new R0,t=C0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,m=0,_=0,y=0,f=0,p=0,b=0,T=0,S=0,R=0,E=0,g=0,M=0,N=0;c.sort(P0);for(let L=0,O=c.length;L<O;L++){let D=c[L],B=D.color,V=D.intensity,Y=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fi?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*V,d+=B.g*V,u+=B.b*V;else if(D.isSunLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=U;let ce=W.getViewportCount();for(let ve=0;ve<ce;ve++)n.sunShadowMatrix[y+ve]=W.getMatrix(ve),n.sunShadowCascade[y+ve]=W._cascadeData[ve];y+=ce,_++}n.sun[m]=K,m++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=D.shadow.matrix,R++}n.directional[f]=K,f++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(B).multiplyScalar(V),K.distance=Y,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[b]=K;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[b]=W.matrix,D.castShadow){let Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=U,g++}b++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(B).multiplyScalar(V),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=K,T++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let W=D.shadow,Q=t.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=D.shadow.matrix,E++}n.point[p]=K,p++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(V),K.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=K,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==m||A.directionalLength!==f||A.pointLength!==p||A.spotLength!==b||A.rectAreaLength!==T||A.hemiLength!==S||A.numSunShadows!==_||A.numDirectionalShadows!==R||A.numPointShadows!==E||A.numSpotShadows!==g||A.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=f,n.spot.length=b,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,A.sunLength=m,A.directionalLength=f,A.pointLength=p,A.spotLength=b,A.rectAreaLength=T,A.hemiLength=S,A.numSunShadows=_,A.numDirectionalShadows=R,A.numPointShadows=E,A.numSpotShadows=g,A.numSpotMaps=M,n.version=I0++)}function l(c,h){let d=0,u=0,m=0,_=0,y=0,f=0,p=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let S=c[b];if(S.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(S.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function su(i){let e=new L0(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new su(i),e.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function B0(i,e,t){let n=new si,s=new oe,r=new oe,a=new pt,o=new la,l=new ca,c={},h=t.maxTextureSize,d={[ui]:Lt,[Lt]:ui,[on]:on},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:N0,fragmentShader:U0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new Wt;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new vt(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ti;let p=this.type;this.render=function(E,g,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Jc&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ti);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(wi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=p!==this.type;D&&g.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=E.length;B<V;B++){let Y=E[B],U=Y.shadow;if(U===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===as){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new jt(s.x,s.y,{format:fi,type:yn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),U.map.texture.name=Y.name+".shadowMap",U.map.depthTexture=new kn(s.x,s.y,ln),U.map.depthTexture.name=Y.name+".shadowMapDepth",U.map.depthTexture.format=An,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=xt,U.map.depthTexture.magFilter=xt}else Y.isPointLight?(U.map=new lr(s.x),U.map.depthTexture=new Ns(s.x,vn)):(U.map=new jt(s.x,s.y),U.map.depthTexture=new kn(s.x,s.y,vn)),U.map.depthTexture.name=Y.name+".shadowMap",U.map.depthTexture.format=An,this.type===Ti?(U.map.depthTexture.compareFunction=W?El:bl,U.map.depthTexture.minFilter=kt,U.map.depthTexture.magFilter=kt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=xt,U.map.depthTexture.magFilter=xt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();Y.isPointLight!==!0&&U.updateMatrices(Y,M);let ce=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let ve=0;ve<Q;ve++){let Fe=U.getCamera(ve);if(Y.isPointLight){let q=U.camera,xe=U.matrix,ee=Y.distance||q.far;ee!==q.far&&(q.far=ee,q.updateProjectionMatrix()),ar.setFromMatrixPosition(Y.matrixWorld),q.position.copy(ar),kl.copy(q.position),kl.add(F0[ve]),q.up.copy(O0[ve]),q.lookAt(kl),q.updateMatrixWorld(),xe.makeTranslation(-ar.x,-ar.y,-ar.z),ru.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ru,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(U.map),i.clear());let q=U.getViewport(ve);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(a)}n=U.getFrustum(ve),S(g,M,Fe,Y,ce,this.type)}U.isPointLightShadow!==!0&&this.type===as&&b(U,M),U.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(N,A,L)};function b(E,g){let M=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new jt(s.x,s.y,{format:fi,type:yn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,y,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,M,m,y,null)}function T(E,g,M,N){let A=null,L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=A.uuid,D=g.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let V=B[D];V===void 0&&(V=A.clone(),B[D]=V,g.addEventListener("dispose",R)),A=V}if(A.visible=g.visible,A.wireframe=g.wireframe,N===as?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=M}return A}function S(E,g,M,N,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===as)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let B=e.update(E),V=E.material;if(Array.isArray(V)){let Y=B.groups;for(let U=0,K=Y.length;U<K;U++){let W=Y[U],Q=V[W.materialIndex];if(Q&&Q.visible){let ce=T(E,Q,N,L);E.onBeforeShadow(i,E,g,M,B,ce,W),i.renderBufferDirect(M,null,B,ce,E,W),E.onAfterShadow(i,E,g,M,B,ce,W)}}}else if(V.visible){let Y=T(E,V,N,L);E.onBeforeShadow(i,E,g,M,B,Y,null),i.renderBufferDirect(M,null,B,Y,E,null),E.onAfterShadow(i,E,g,M,B,Y,null)}}let D=E.children;for(let B=0,V=D.length;B<V;B++)S(D[B],g,M,N,A,L)}function R(E){E.target.removeEventListener("dispose",R);for(let M in c){let N=c[M],A=E.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}function z0(i,e){function t(){let C=!1,X=new pt,ne=null,ae=new pt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!C&&(i.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){C=_e},setClear:function(_e,ye,ze,ie,Ye){Ye===!0&&(_e*=ie,ye*=ie,ze*=ie),X.set(_e,ye,ze,ie),ae.equals(X)===!1&&(i.clearColor(_e,ye,ze,ie),ae.copy(X))},reset:function(){C=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let C=!1,X=!1,ne=null,ae=null,_e=null;return{setReversed:function(ye){if(X!==ye){let ze=e.get("EXT_clip_control");ye?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),X=ye;let ie=_e;_e=null,this.setClear(ie)}},getReversed:function(){return X},setTest:function(ye){ye?se(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!C&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(X&&(ye=Rh[ye]),ae!==ye){switch(ye){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ye}},setLocked:function(ye){C=ye},setClear:function(ye){_e!==ye&&(_e=ye,X&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,ne=null,ae=null,_e=null,X=!1}}}function s(){let C=!1,X=null,ne=null,ae=null,_e=null,ye=null,ze=null,ie=null,Ye=null;return{setTest:function(Le){C||(Le?se(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Le){X!==Le&&!C&&(i.stencilMask(Le),X=Le)},setFunc:function(Le,Se,Ze){(ne!==Le||ae!==Se||_e!==Ze)&&(i.stencilFunc(Le,Se,Ze),ne=Le,ae=Se,_e=Ze)},setOp:function(Le,Se,Ze){(ye!==Le||ze!==Se||ie!==Ze)&&(i.stencilOp(Le,Se,Ze),ye=Le,ze=Se,ie=Ze)},setLocked:function(Le){C=Le},setClear:function(Le){Ye!==Le&&(i.clearStencil(Le),Ye=Le)},reset:function(){C=!1,X=null,ne=null,ae=null,_e=null,ye=null,ze=null,ie=null,Ye=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,_=[],y=null,f=!1,p=null,b=null,T=null,S=null,R=null,E=null,g=null,M=new qe(0,0,0),N=0,A=!1,L=null,O=null,D=null,B=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=K>=2);let Q=null,ce={},ve=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),q=new pt().fromArray(ve),xe=new pt().fromArray(Fe);function ee(C,X,ne,ae){let _e=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(X+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ye}let Ee={};Ee[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Yi),de(!1),Ve(tl),se(i.CULL_FACE),re(wi);function se(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Te(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function st(C,X){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[C]===X?!1:(i.bindFramebuffer(C,X),u[C]=X,!0)}function De(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Ge(C,X){let ne=_,ae=!1;if(C){ne=m.get(X),ne===void 0&&(ne=[],m.set(X,ne));let _e=C.textures;if(ne.length!==_e.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ze=_e.length;ye<ze;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=_e.length,ae=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ne)}function Je(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let Z={[Ai]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};Z[jc]=i.MIN,Z[Qc]=i.MAX;let le={[eh]:i.ZERO,[th]:i.ONE,[nh]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[dh]:i.ONE_MINUS_CONSTANT_ALPHA};function re(C,X,ne,ae,_e,ye,ze,ie,Ye,Le){if(C===wi){f===!0&&(Te(i.BLEND),f=!1);return}if(f===!1&&(se(i.BLEND),f=!0),C!==Zc){if(C!==p||Le!==A){if((b!==Ai||R!==Ai)&&(i.blendEquation(i.FUNC_ADD),b=Ai,R=Ai),Le)switch(C){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",C);break}else switch(C){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",C);break}T=null,S=null,E=null,g=null,M.set(0,0,0),N=0,p=C,A=Le}return}_e=_e||X,ye=ye||ne,ze=ze||ae,(X!==b||_e!==R)&&(i.blendEquationSeparate(Z[X],Z[_e]),b=X,R=_e),(ne!==T||ae!==S||ye!==E||ze!==g)&&(i.blendFuncSeparate(le[ne],le[ae],le[ye],le[ze]),T=ne,S=ae,E=ye,g=ze),(ie.equals(M)===!1||Ye!==N)&&(i.blendColor(ie.r,ie.g,ie.b,Ye),M.copy(ie),N=Ye),p=C,A=!1}function we(C,X){C.side===on?Te(i.CULL_FACE):se(i.CULL_FACE);let ne=C.side===Lt;X&&(ne=!ne),de(ne),C.blending===os&&C.transparent===!1?re(wi):re(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Xe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function Ve(C){C!==Xc?(se(i.CULL_FACE),C!==O&&(C===tl?i.cullFace(i.BACK):C===Yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),O=C}function Pe(C){C!==D&&(U&&i.lineWidth(C),D=C)}function Xe(C,X,ne){C?(se(i.POLYGON_OFFSET_FILL),(B!==X||V!==ne)&&(B=X,V=ne,a.getReversed()&&(X=-X,ne=-ne),i.polygonOffset(X,ne))):Te(i.POLYGON_OFFSET_FILL)}function je(C){C?se(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function tt(C){C===void 0&&(C=i.TEXTURE0+Y-1),Q!==C&&(i.activeTexture(C),Q=C)}function I(C,X,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+Y-1:ne=Q);let ae=ce[ne];ae===void 0&&(ae={type:void 0,texture:void 0},ce[ne]=ae),(ae.type!==C||ae.texture!==X)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(C,X||Ee[C]),ae.type=C,ae.texture=X)}function Mt(){let C=ce[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(C){Oe("WebGLState:",C)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(C){Oe("WebGLState:",C)}}function he(){try{i.texSubImage2D(...arguments)}catch(C){Oe("WebGLState:",C)}}function yt(){try{i.texSubImage3D(...arguments)}catch(C){Oe("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Oe("WebGLState:",C)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Oe("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Oe("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Oe("WebGLState:",C)}}function z(){try{i.texImage2D(...arguments)}catch(C){Oe("WebGLState:",C)}}function te(){try{i.texImage3D(...arguments)}catch(C){Oe("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ue(C,X){d[C]!==X&&(i.pixelStorei(C,X),d[C]=X)}function pe(C){q.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function J(C){xe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function $(C,X){let ne=c.get(X);ne===void 0&&(ne=new WeakMap,c.set(X,ne));let ae=ne.get(C);ae===void 0&&(ae=i.getUniformBlockIndex(X,C.name),i.uniformBlockBinding(X,ae,ae),ne.set(C,ae))}function fe(C,X,ne){let _e=c.get(X).get(C);l[_e]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ne),l[_e]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,ce={},u={},l={},m=new WeakMap,_=[],y=null,f=!1,p=null,b=null,T=null,S=null,R=null,E=null,g=null,M=new qe(0,0,0),N=0,A=!1,L=null,O=null,D=null,B=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Te,bindFramebuffer:st,getBoundFramebuffer:De,drawBuffers:Ge,useProgram:Je,setBlending:re,setMaterial:we,setFlipSided:de,setCullFace:Ve,setLineWidth:Pe,setPolygonOffset:Xe,setScissorTest:je,activeTexture:tt,bindTexture:I,unbindTexture:Mt,compressedTexImage2D:Qe,compressedTexImage3D:ct,texImage2D:z,texImage3D:te,pixelStorei:ue,getParameter:j,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:w,texStorage3D:x,texSubImage2D:he,texSubImage3D:yt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ke,scissor:pe,viewport:J,reset:Ae}}function H0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d=new Set,u,m=new WeakMap,_=new Set,y=new FinalizationRegistry(w=>_.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return f?new OffscreenCanvas(w,x):As("canvas")}function b(w,x,z){let te=1,j=ke(w);if((j.width>z||j.height>z)&&(te=z/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ue=Math.floor(te*j.width),pe=Math.floor(te*j.height);u===void 0&&(u=p(ue,pe));let J=x?p(ue,pe):u;return J.width=ue,J.height=pe,J.getContext("2d").drawImage(w,0,0,ue,pe),Be("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ue+"x"+pe+")."),J}else return"data"in w&&Be("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function T(w){return w.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,z,te,j,ue=!1){if(w!==null){if(i[w]!==void 0)return i[w];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;te&&(pe=e.get("EXT_texture_norm16"),pe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),z===i.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),x===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),z===i.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),z===i.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let $=ue?ws:it.getTransfer(j);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=$===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),z===i.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(w,x){let z;return w?x===null||x===vn||x===Ci?z=i.DEPTH24_STENCIL8:x===ln?z=i.DEPTH32F_STENCIL8:x===ls&&(z=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vn||x===Ci?z=i.DEPTH_COMPONENT24:x===ln?z=i.DEPTH_COMPONENT32F:x===ls&&(z=i.DEPTH_COMPONENT16),z}function M(w,x){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==xt&&w.minFilter!==kt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function N(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),y.register(w,x,x)}function A(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function L(w){D(w.target)}function O(w){B(w.target)}function D(w){w.removeEventListener("dispose",L),A(w),Y(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function B(w){w.removeEventListener("dispose",O),A(w),K(w)}function V(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):D(x))}_.clear(),d.clear()}function Y(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,te=m.get(z);if(te){let j=te[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(w),Object.keys(te).length===0&&m.delete(z)}n.remove(w)}function U(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,te=m.get(z);delete te[x.__cacheKey],a.memory.textures--}function K(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&D(z),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let ue=0;ue<x.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=w.textures;for(let j=0,ue=te.length;j<ue;j++){let pe=n.get(te[j]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(w)}let W=0;function Q(){W=0}function ce(){return W}function ve(w){W=w}function Fe(){let w=W;return w>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function q(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function xe(w,x){let z=n.get(w);if(w.isVideoTexture&&yt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let te=w.image;if(te===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{re(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function ee(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){re(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Ee(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){re(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function se(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){we(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Te={[Ji]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},st={[xt]:i.NEAREST,[Ea]:i.NEAREST_MIPMAP_NEAREST,[ml]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},De={[vh]:i.NEVER,[Tl]:i.ALWAYS,[yh]:i.LESS,[bl]:i.LEQUAL,[Sh]:i.EQUAL,[El]:i.GEQUAL,[Mh]:i.GREATER,[bh]:i.NOTEQUAL};function Ge(w,x){let z=x.magFilter,te=x.minFilter;if(x.type===ln&&x.format!==An&&x.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((z!==xt||te!==xt&&te!==Ea)&&an("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=xt,te=te!==xt&&te!==kt&&x.mipmaps.length>0?Ea:xt),i.texParameteri(w,i.TEXTURE_WRAP_S,Te[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Te[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Te[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,st[z]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,st[te]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,De[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xt||x.minFilter!==ml&&x.minFilter!==Ri||x.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L),N(x));let te=x.source,j=m.get(te);j===void 0&&(j={},m.set(te,j));let ue=q(x);if(ue!==w.__cacheKey){j[ue]===void 0&&(j[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ue].usedTimes++;let pe=j[w.__cacheKey];pe!==void 0&&(j[w.__cacheKey].usedTimes--,pe.usedTimes===0&&U(x)),w.__cacheKey=ue,w.__webglTexture=j[ue].texture}return z}function Z(w,x,z){return Math.floor(Math.floor(w/z)/x)}function le(w,x,z,te){let ue=w.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,te,x.data);else{ue.sort((Ae,C)=>Ae.start-C.start);let pe=0;for(let Ae=1;Ae<ue.length;Ae++){let C=ue[pe],X=ue[Ae],ne=C.start+C.count,ae=Z(X.start,x.width,4),_e=Z(C.start,x.width,4);X.start<=ne+1&&ae===_e&&Z(X.start+X.count-1,x.width,4)===ae?C.count=Math.max(C.count,X.start+X.count-C.start):(++pe,ue[pe]=X)}ue.length=pe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ae=0,C=ue.length;Ae<C;Ae++){let X=ue[Ae],ne=Math.floor(X.start/4),ae=Math.ceil(X.count/4),_e=ne%x.width,ye=Math.floor(ne/x.width),ze=ae,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,_e,ye,ze,ie,z,te,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function re(w,x,z){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let j=Je(w,x),ue=x.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+z);let pe=n.get(ue);if(ue.version!==pe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ie=it.getPrimaries(it.workingColorSpace),Ye=x.colorSpace===Yn?null:it.getPrimaries(x.colorSpace),Le=x.colorSpace===Yn||ie===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=b(x.image,!1,s.maxTextureSize);$=Ue(x,$);let fe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),C=E(x.internalFormat,fe,Ae,x.normalized,x.colorSpace,x.isVideoTexture);Ge(te,x);let X,ne=x.mipmaps,ae=x.isVideoTexture!==!0,_e=pe.__version===void 0||j===!0,ye=ue.dataReady,ze=M(x,$);if(x.isDepthTexture)C=g(x.format===Ln,x.type),_e&&(ae?t.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,fe,Ae,null));else if(x.isDataTexture)if(ne.length>0){ae&&_e&&t.texStorage2D(i.TEXTURE_2D,ze,C,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,fe,Ae,X.data):t.texImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,fe,Ae,X.data);x.generateMipmaps=!1}else ae?(_e&&t.texStorage2D(i.TEXTURE_2D,ze,C,$.width,$.height),ye&&le(x,$,fe,Ae)):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,fe,Ae,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,C,ne[0].width,ne[0].height,$.depth);for(let ie=0,Ye=ne.length;ie<Ye;ie++)if(X=ne[ie],x.format!==Sn)if(fe!==null)if(ae){if(ye)if(x.layerUpdates.size>0){let Le=Ul(X.width,X.height,x.format,x.type);for(let Se of x.layerUpdates){let Ze=X.data.subarray(Se*Le/X.data.BYTES_PER_ELEMENT,(Se+1)*Le/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Se,X.width,X.height,1,fe,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,$.depth,fe,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,C,X.width,X.height,$.depth,0,X.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,X.width,X.height,$.depth,fe,Ae,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,C,X.width,X.height,$.depth,0,fe,Ae,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&_e&&t.texStorage2D(i.TEXTURE_2D,ze,C,ne[0].width,ne[0].height);for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],x.format!==Sn?fe!==null?ae?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,fe,X.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,X.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,X.width,X.height,fe,Ae,X.data):t.texImage2D(i.TEXTURE_2D,ie,C,X.width,X.height,0,fe,Ae,X.data)}else if(x.isDataArrayTexture)if(ae){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,C,$.width,$.height,$.depth),ye)if(x.layerUpdates.size>0){let ie=Ul($.width,$.height,x.format,x.type);for(let Ye of x.layerUpdates){let Le=$.data.subarray(Ye*ie/$.data.BYTES_PER_ELEMENT,(Ye+1)*ie/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,$.width,$.height,1,fe,Ae,Le)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,Ae,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,fe,Ae,$.data);else if(x.isData3DTexture)ae?(_e&&t.texStorage3D(i.TEXTURE_3D,ze,C,$.width,$.height,$.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,Ae,$.data)):t.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,fe,Ae,$.data);else if(x.isFramebufferTexture){if(_e)if(ae)t.texStorage2D(i.TEXTURE_2D,ze,C,$.width,$.height);else{let ie=$.width,Ye=$.height;for(let Le=0;Le<ze;Le++)t.texImage2D(i.TEXTURE_2D,Le,C,ie,Ye,0,fe,Ae,null),ie>>=1,Ye>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ie){ie.appendChild($),d.add(x),ie.onpaint=Ze=>{let bt=Ze.changedElements;for(let un of d)bt.includes(un.image)&&(un.needsUpdate=!0)},ie.requestPaint();return}let Ye;try{Ye=ie.getElementImageDefaultSize($)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ie.requestPaint();return}let Le=Math.ceil(Ye.width),Se=Math.ceil(Ye.height);if(Le===0||Se===0)return;(_e||w.__width!==Le||w.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Le,w.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Le,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&_e){let ie=ke(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,C,ie.width,ie.height)}for(let ie=0,Ye=ne.length;ie<Ye;ie++)X=ne[ie],ae?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,fe,Ae,X):t.texImage2D(i.TEXTURE_2D,ie,C,fe,Ae,X);x.generateMipmaps=!1}else if(ae){if(_e){let ie=ke($);t.texStorage2D(i.TEXTURE_2D,ze,C,ie.width,ie.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ae,$)}else t.texImage2D(i.TEXTURE_2D,0,C,fe,Ae,$);T(x)&&x.mipmapsAutoUpdate===!0&&S(te),pe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function we(w,x,z){if(x.image.length!==6)return;let te=Je(w,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let ue=n.get(j);if(j.version!==ue.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let pe=it.getPrimaries(it.workingColorSpace),J=x.colorSpace===Yn?null:it.getPrimaries(x.colorSpace),$=x.colorSpace===Yn||pe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ae=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Se=0;Se<6;Se++)!fe&&!Ae?C[Se]=b(x.image[Se],!0,s.maxCubemapSize):C[Se]=Ae?x.image[Se].image:x.image[Se],C[Se]=Ue(x,C[Se]);let X=C[0],ne=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),_e=E(x.internalFormat,ne,ae,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,ze=ue.__version===void 0||te===!0,ie=j.dataReady,Ye=M(x,X);Ge(i.TEXTURE_CUBE_MAP,x);let Le;if(x.isDepthTexture){if(_e=g(x.format===Ln,x.type),ze)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,X.width,X.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,X.width,X.height,0,ne,ae,null)}else if(fe){ye&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,X.width,X.height);for(let Se=0;Se<6;Se++){Le=C[Se].mipmaps;for(let Ze=0;Ze<Le.length;Ze++){let bt=Le[Ze];x.format!==Sn?ne!==null?ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,bt.width,bt.height,ne,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,_e,bt.width,bt.height,0,bt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,0,0,bt.width,bt.height,ne,ae,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze,_e,bt.width,bt.height,0,ne,ae,bt.data)}}}else{if(Le=x.mipmaps,ye&&ze){Le.length>0&&Ye++;let Se=ke(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ae){ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,C[Se].width,C[Se].height,ne,ae,C[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,C[Se].width,C[Se].height,0,ne,ae,C[Se].data);for(let Ze=0;Ze<Le.length;Ze++){let un=Le[Ze].image[Se].image;ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,un.width,un.height,ne,ae,un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,_e,un.width,un.height,0,ne,ae,un.data)}}else{ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne,ae,C[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,ne,ae,C[Se]);for(let Ze=0;Ze<Le.length;Ze++){let bt=Le[Ze];ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,0,0,ne,ae,bt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ze+1,_e,ne,ae,bt.image[Se])}}}T(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function de(w,x,z,te,j,ue){let pe=r.convert(z.format,z.colorSpace),J=r.convert(z.type),$=E(z.internalFormat,pe,J,z.normalized,z.colorSpace),fe=n.get(x),Ae=n.get(z);if(Ae.__renderTarget=x,!fe.__hasExternalTextures){let C=Math.max(1,x.width>>ue),X=Math.max(1,x.height>>ue);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ue,$,C,X,x.depth,0,pe,J,null):t.texImage2D(j,ue,$,C,X,0,pe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Ae.__webglTexture,0,ct(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Ae.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let te=x.depthTexture,j=te&&te.isDepthTexture?te.type:null,ue=g(x.stencilBuffer,j),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),ue,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,w)}else{let te=x.textures;for(let j=0;j<te.length;j++){let ue=te[j],pe=r.convert(ue.format,ue.colorSpace),J=r.convert(ue.type),$=E(ue.internalFormat,pe,J,ue.normalized,ue.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(w,x,z){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let ue=te?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),te?se(x.depthTexture,0):xe(x.depthTexture,0);let pe=j.__webglTexture,J=ct(x),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,fe=x.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===An)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,pe,0);else if(x.depthTexture.format===Ln)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=te}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)Pe(x.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Pe(x.__webglFramebuffer[0],w,0):Pe(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),Ve(x.__webglDepthbuffer[te],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ve(x.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(w,x,z){let te=n.get(w);x!==void 0&&de(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Xe(w)}function tt(w){let x=w.texture,z=n.get(w),te=n.get(x);w.addEventListener("dispose",O),N(w);let j=w.textures,ue=w.isWebGLCubeRenderTarget===!0,pe=j.length>1;if(pe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),ue){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[J][$]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pe)for(let J=0,$=j.length;J<$;J++){let fe=n.get(j[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&he(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let fe=r.convert($.format,$.colorSpace),Ae=r.convert($.type),C=E($.internalFormat,fe,Ae,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),X=ct(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)de(z.__webglFramebuffer[J][$],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else de(z.__webglFramebuffer[J],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,$=j.length;J<$;J++){let fe=j[J],Ae=n.get(fe),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),Ge(C,fe),de(z.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+J,C,0),T(fe)&&S(C)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),Ge(J,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)de(z.__webglFramebuffer[$],w,x,i.COLOR_ATTACHMENT0,J,$);else de(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,J,0);T(x)?S(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Xe(w)}function I(w){let x=w.textures;for(let z=0,te=x.length;z<te;z++){let j=x[z];if(T(j)&&j.mipmapsAutoUpdate===!0){let ue=R(w),pe=n.get(j).__webglTexture;t.bindTexture(ue,pe),S(ue),t.unbindTexture()}}}let Mt=[];function Qe(w){if(w.samples>0){if(he(w)===!1){let x=w.textures,z=w.width,te=w.height,j=i.COLOR_BUFFER_BIT,ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(w),J=x.length>1;if(J)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,j,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ct(w){return Math.min(s.maxSamples,w.samples)}function he(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function yt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ue(w,x){let z=w.colorSpace,te=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Ts&&z!==Yn&&(it.getTransfer(z)===ot?(te!==Sn||j!==Jt)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",z)),x}function ke(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=Q,this.getTextureUnits=ce,this.setTextureUnits=ve,this.setTexture2D=xe,this.setTexture2DArray=ee,this.setTexture3D=Ee,this.setTextureCube=se,this.rebindTextures=je,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he,this.dispose=V}function G0(i,e){function t(n,s=Yn){let r,a=it.getTransfer(s);if(n===Jt)return i.UNSIGNED_BYTE;if(n===wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===_l)return i.SHORT;if(n===ls)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Sl)return i.RGB;if(n===Sn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Ca)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===Qs||n===er||n===tr||n===nr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===La||n===Da||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ir||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Fa)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ga||n===Va||n===ka||n===Wa||n===qa||n===Xa||n===Ya||n===Ja||n===Za||n===$a||n===Ka||n===ja||n===Qa||n===eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$a)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===no||n===io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===to)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===sr||n===ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===so)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function q0(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ll(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,b,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&m(f,p,S)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,b,T):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Lt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Lt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,S=b.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(gu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,b,T){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=T*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,b){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let b=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X0(i,e,t,n){let s={},r={};function a(b,T){let S=T.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,T){let S=s[b.id];S===void 0&&(_(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",f));let R=T.program;n.updateUBOMapping(b,R);let E=e.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let T=i.createBuffer(),S=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],S=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,g=S.length;E<g;E++){let M=S[E];if(Array.isArray(M))for(let N=0,A=M.length;N<A;N++)h(M[N],E,N,R);else h(M,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,T,S,R){if(u(b,T,S,R)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let M=0;for(let N=0;N<g.length;N++){let A=g[N],L=y(A,!0);d(A,b.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function d(b,T,S){typeof b=="number"||typeof b=="boolean"?T[S]=b:b.isMatrix3?(T[S]=b.elements[0],T[S+1]=b.elements[1],T[S+2]=b.elements[2],T[S+3]=0,T[S+4]=b.elements[3],T[S+5]=b.elements[4],T[S+6]=b.elements[5],T[S+7]=0,T[S+8]=b.elements[6],T[S+9]=b.elements[7],T[S+10]=b.elements[8],T[S+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-S),S):b.toArray(T,S)}function u(b,T,S,R){let E=b.value,g=T+"_"+S;if(Array.isArray(E)){R[g]===void 0&&(R[g]=[]);let M=R[g],N=!1;for(let A=0;A<E.length;A++)m(E[A],M,A)===!0&&(N=!0);return N}return m(E,R,g)}function m(b,T,S){if(T[S]===void 0)return typeof b=="number"||typeof b=="boolean"?T[S]=b:ArrayBuffer.isView(b)?T[S]=b.slice():T[S]=b.clone(),!0;{let R=T[S];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function _(b){let T=b.uniforms,S=0,R=16;for(let g=0,M=T.length;g<M;g++){let N=Array.isArray(T[g])?T[g]:[T[g]];for(let A=0,L=N.length;A<L;A++){let O=N[A],D=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[g])||Array.isArray(O.value),V=S;for(let U=0,K=D.length;U<K;U++){let W=D[U],Q=y(W,B),ce=S%R,ve=ce%Q.boundary,Fe=ce+ve;S+=ve,Fe!==0&&R-Fe<Q.storage&&(S+=R-Fe),U===0&&(V=S),S+=Q.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((S-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let E=S%R;return E>0&&(S+=R-E),b.__size=S,b.__cache={},this}function y(b,T){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(b){let T=b.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}function J0(){return Dn===null&&(Dn=new ea(Y0,16,16,fi,yn),Dn.name="DFG_LUT",Dn.minFilter=kt,Dn.magFilter=kt,Dn.wrapS=Tn,Dn.wrapT=Tn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var lf,cf,hf,uf,df,ff,pf,mf,gf,_f,xf,vf,yf,Sf,Mf,bf,Ef,Tf,wf,Af,Rf,Cf,If,Pf,Lf,Df,Nf,Uf,Ff,Of,Bf,zf,Hf,Gf,Vf,kf,Wf,qf,Xf,Yf,Jf,Zf,$f,Kf,jf,Qf,ep,tp,np,ip,sp,rp,ap,op,lp,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,vp,yp,Sp,Mp,bp,Ep,Tp,wp,Ap,Rp,Cp,Ip,Pp,Lp,Dp,Np,Up,Fp,Op,Bp,zp,Hp,Gp,Vp,kp,Wp,qp,Xp,Yp,Jp,Zp,$p,Kp,jp,Qp,em,tm,nm,im,sm,rm,am,om,lm,cm,hm,um,dm,fm,pm,mm,gm,_m,xm,vm,ym,Sm,Mm,bm,Em,Tm,wm,Am,Rm,Cm,Im,Pm,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,Hm,Ke,lr,ho,Gm,Gh,Vm,Wl,Me,Nn,lo,Wm,ou,Vh,$m,Km,lu,cu,jm,Qm,eg,hs,ug,hu,uu,du,fu,pu,mu,kh,Wh,qh,Xh,Yh,ql,Xl,Yl,Vl,cs,e0,t0,$h,r0,co,u0,f0,m0,_0,v0,M0,Zl,$l,I0,N0,U0,F0,O0,ru,ar,kl,V0,k0,Kl,jl,W0,gu,Y0,Dn,fo,_u=ps(()=>{Gl();Gl();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ANISOTROPY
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_p=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:_f,begin_vertex:xf,beginnormal_vertex:vf,bsdfs:yf,iridescence_fragment:Sf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:wf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:If,common:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Nf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Gf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:Qf,envmap_vertex:kf,fog_vertex:Wf,fog_pars_vertex:qf,fog_fragment:Xf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Kf,lights_pars_begin:jf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:_p,metalnessmap_fragment:xp,metalnessmap_pars_fragment:vp,morphinstance_vertex:yp,morphcolor_vertex:Sp,morphnormal_vertex:Mp,morphtarget_pars_vertex:bp,morphtarget_vertex:Ep,normal_fragment_begin:Tp,normal_fragment_maps:wp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Up,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:Hp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Wp,shadowmap_vertex:qp,shadowmask_pars_fragment:Xp,skinbase_vertex:Yp,skinning_pars_vertex:Jp,skinning_vertex:Zp,skinnormal_vertex:$p,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:_m,equirect_frag:xm,linedashed_vert:vm,linedashed_frag:ym,meshbasic_vert:Sm,meshbasic_frag:Mm,meshlambert_vert:bm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:wm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Um,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:Hm},lr=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:wi});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=kt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ho=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rs(1,10,null),this._boxMesh=new vt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xn||e.mapping===di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Gm=256,Gh=256,Vm=512,Wl=class{constructor(e){this._cubeMapGenerator=new ho(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rr(6/r),16),Gm),o=Math.min(2*a,Gh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uo(a,!1,!1),n.texture.minFilter=kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=km());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Xn||e.mapping===di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rr(s),Gh),Vm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Me={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Nn={basic:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:zt([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:zt([Me.lights,Me.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nn.physical={uniforms:zt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};lo={r:0,b:0,g:0},Wm=new lt,ou=new We;ou.set(-1,0,0,0,1,0,0,0,1);Vh=256,$m=3,Km=20,lu=256,cu=16,jm=3,Qm=new F,eg=new qe,hs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ho(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(eg));let f=new rs(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=_,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vh,rr(e))}_fromTexture(e,t){e.mapping===Xn||e.mapping===di?this._setSize(e.image.length===0?Vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-$m;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};ug={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[$s]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};hu=new It,uu=new kn(1,1),du=new Ns(1),fu=new Rs,pu=new jr,mu=new Ds,kh=[],Wh=[],qh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},Yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};e0=37297,t0=0;$h=new We;r0={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[$s]:"Neutral",[dl]:"Custom"};co=new F;u0=/^[ \t]*#include +<([\w\d./]+)>/gm;f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;m0={[Ti]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};_0={[di]:"ENVMAP_MODE_REFRACTION"};v0={[ol]:"ENVMAP_BLENDING_MULTIPLY",[fh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};M0=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $l(e),t.set(e,n)),n}},$l=class{constructor(e){this.id=M0++,this.code=e,this.usedTimes=0}};I0=0;N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`,F0=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],O0=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ru=new lt,ar=new F,kl=new F;V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:V0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,_=null,y=typeof XRWebGLBinding<"u",f=new Kl,p={},b=t.getContextAttributes(),T=null,S=null,R=[],E=[],g=new oe,M=null,N=null,A=new Gt;A.viewport=new pt;let L=new Gt;L.viewport=new pt;let O=[A,L],D=new Ma,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let xe=R[q];return xe===void 0&&(xe=new Qi,R[q]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(q){let xe=R[q];return xe===void 0&&(xe=new Qi,R[q]=xe),xe.getGripSpace()},this.getHand=function(q){let xe=R[q];return xe===void 0&&(xe=new Qi,R[q]=xe),xe.getHandSpace()};function Y(q){let xe=E.indexOf(q.inputSource);if(xe===-1)return;let ee=R[xe];ee!==void 0&&(ee.update(q.inputSource,q.frame,c||a),ee.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",K);for(let q=0;q<R.length;q++){let xe=E[q];xe!==null&&(E[q]=null,R[q].disconnect(xe))}B=null,V=null,f.reset();for(let q in p)delete p[q];if(e.setRenderTarget(T),m=null,u=null,d=null,s=null,S=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",U),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,Ee=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=b.stencil?Ln:An,Ee=b.stencil?Ci:vn);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new jt(u.textureWidth,u.textureHeight,{format:Sn,type:Jt,depthTexture:new kn(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new jt(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(q){for(let xe=0;xe<q.removed.length;xe++){let ee=q.removed[xe],Ee=E.indexOf(ee);Ee>=0&&(E[Ee]=null,R[Ee].disconnect(ee))}for(let xe=0;xe<q.added.length;xe++){let ee=q.added[xe],Ee=E.indexOf(ee);if(Ee===-1){for(let Te=0;Te<R.length;Te++)if(Te>=E.length){E.push(ee),Ee=Te;break}else if(E[Te]===null){E[Te]=ee,Ee=Te;break}if(Ee===-1)break}let se=R[Ee];se&&se.connect(ee)}}function W(q,xe){xe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(xe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let xe=q.near,ee=q.far;f.texture!==null&&(f.depthNear>0&&(xe=f.depthNear),f.depthFar>0&&(ee=f.depthFar)),D.near=L.near=A.near=xe,D.far=L.far=A.far=ee,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=q.layers.mask|6,A.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ee=q.parent,se=D.cameras;W(D,Ee);for(let Te=0;Te<se.length;Te++)W(se[Te],Ee);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,D,Ee)};function Q(q,xe,ee){ee===null?q.matrix.copy(xe.matrixWorld):(q.matrix.copy(ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(xe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(xe.projectionMatrix),q.projectionMatrixInverse.copy(xe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ki*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(q){return p[q]};let ce=null;function ve(q,xe){if(h=xe.getViewerPose(c||a),_=xe,h!==null){let ee=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ee=!1;ee.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let De=0;De<ee.length;De++){let Ge=ee[De],Je=null;if(m!==null)Je=m.getViewport(Ge);else{let le=d.getViewSubImage(u,Ge);Je=le.viewport,De===0&&(e.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(S))}let Z=O[De];Z===void 0&&(Z=new Gt,Z.layers.enable(De),Z.viewport=new pt,O[De]=Z),Z.matrix.fromArray(Ge.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ge.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Je.x,Je.y,Je.width,Je.height),De===0&&(D.matrix.copy(Z.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(Z)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let De=d.getDepthInformation(ee[0]);De&&De.isValid&&De.texture&&f.init(De,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let De=0;De<ee.length;De++){let Ge=ee[De].camera;if(Ge){let Je=p[Ge];Je||(Je=new Us,p[Ge]=Je);let Z=d.getCameraImage(Ge);Je.sourceTexture=Z}}}}for(let ee=0;ee<R.length;ee++){let Ee=E[ee],se=R[ee];Ee!==null&&se!==void 0&&se.update(Ee,xe,c||a)}ce&&ce(q,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),_=null}let Fe=new au;Fe.setAnimationLoop(ve),this.setAnimationLoop=function(q){ce=q},this.dispose=function(){}}},W0=new lt,gu=new We;gu.set(-1,0,0,0,1,0,0,0,1);Y0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;fo=class{constructor(e={}){let{canvas:t=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Jt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=m,f=new Set([Ia,Ca,Ra]),p=new Set([Jt,vn,ls,Ci,wa,Aa]),b=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,g=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,D=null,B=null,V=null;this._outputColorSpace=Ct;let Y=0,U=0,K=null,W=-1,Q=null,ce=new pt,ve=new pt,Fe=null,q=new qe(0),xe=0,ee=t.width,Ee=t.height,se=1,Te=null,st=null,De=new pt(0,0,ee,Ee),Ge=new pt(0,0,ee,Ee),Je=!1,Z=new si,le=new ta,re=!1,we=!1,de=new lt,Ve=new F,Pe=new pt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function tt(){return K===null?se:1}let I=n;function Mt(v,P){return t.getContext(v,P)}let Qe,ct,he,yt,Ue,ke,w,x,z,te,j,ue,pe,J,$,fe,Ae,C,X,ne,ae,_e,ye;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){let P="webgl2";if(I=Mt(P,v),I===null)throw Mt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(v){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Oe("WebGLRenderer: "+v.message),v}function ze(){Qe=new rg(I),Qe.init(),ae=new G0(I,Qe),ct=new Jm(I,Qe,e,ae),he=new z0(I,Qe),ct.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),D=I.createFramebuffer(),B=I.createFramebuffer(),V=I.createFramebuffer(),yt=new lg(I),Ue=new T0,ke=new H0(I,Qe,he,Ue,ct,ae,yt),w=new sg(A),x=new of(I),_e=new Xm(I,x),z=new ag(I,x,yt,_e),te=new hg(I,z,x,_e,yt),C=new cg(I,ct,ke),$=new Zm(Ue),j=new E0(A,w,Qe,ct,_e,$),ue=new q0(A,Ue),pe=new A0,J=new D0(Qe),Ae=new qm(A,w,he,te,_,l),fe=new B0(A,te,ct),ye=new X0(I,yt,ct,he),X=new Ym(I,Qe,yt),ne=new og(I,Qe,yt),yt.programs=j.programs,A.capabilities=ct,A.extensions=Qe,A.properties=Ue,A.renderLists=pe,A.shadowMap=fe,A.state=he,A.info=yt}y!==Jt&&(N=new dg(y,t.width,t.height,o,s,r));let ie=new jl(A,I);this.xr=ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=Qe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Qe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(v){v===void 0||v===se||(se=v,this.setSize(ee,Ee,!1))},this.getSize=function(v){return v.set(ee,Ee)},this.setSize=function(v,P,k=!0){if(ie.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=v,Ee=P,t.width=Math.floor(v*se),t.height=Math.floor(P*se),k===!0&&(t.style.width=v+"px",t.style.height=P+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ee*se,Ee*se).floor()},this.setDrawingBufferSize=function(v,P,k){ee=v,Ee=P,se=k,t.width=Math.floor(v*k),t.height=Math.floor(P*k),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(y===Jt){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ce)},this.getViewport=function(v){return v.copy(De)},this.setViewport=function(v,P,k,H){v.isVector4?De.set(v.x,v.y,v.z,v.w):De.set(v,P,k,H),he.viewport(ce.copy(De).multiplyScalar(tt()).round())},this.getScissor=function(v){return v.copy(Ge)},this.setScissor=function(v,P,k,H){v.isVector4?Ge.set(v.x,v.y,v.z,v.w):Ge.set(v,P,k,H),he.scissor(ve.copy(Ge).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(v){he.setScissorTest(Je=v)},this.setOpaqueSort=function(v){Te=v},this.setTransparentSort=function(v){st=v},this.getClearColor=function(v){return v.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,k=!0){let H=0;if(v){let G=!1;if(K!==null){let me=K.texture.format;G=f.has(me)}if(G){let me=K.texture.type,Re=p.has(me),ge=Ae.getClearColor(),be=Ae.getClearAlpha(),Ne=ge.r,He=ge.g,nt=ge.b;Re?(b[0]=Ne,b[1]=He,b[2]=nt,b[3]=be,I.clearBufferuiv(I.COLOR,0,b)):(T[0]=Ne,T[1]=He,T[2]=nt,T[3]=be,I.clearBufferiv(I.COLOR,0,T))}else H|=I.COLOR_BUFFER_BIT}P&&(H|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),O=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N!==null&&N.dispose(),Ae.dispose(),pe.dispose(),J.dispose(),ke.dispose(),Ue.dispose(),w.dispose(),te.dispose(),z.dispose(),_e.dispose(),ye.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ic),ie.removeEventListener("sessionend",sc),mi.stop()};function Ye(v){v.preventDefault(),Al("WebGLRenderer: Context Lost."),L=!0}function Le(){Al("WebGLRenderer: Context Restored."),L=!1;let v=yt.autoReset,P=fe.enabled,k=fe.autoUpdate,H=fe.needsUpdate,G=fe.type;ze(),yt.autoReset=v,fe.enabled=P,fe.autoUpdate=k,fe.needsUpdate=H,fe.type=G}function Se(v){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ze(v){let P=v.target;P.removeEventListener("dispose",Ze),bt(P)}function bt(v){un(v),Ue.remove(v)}function un(v){let P=Ue.get(v).programs;P!==void 0&&(P.forEach(function(k){j.releaseProgram(k)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,k,H,G,me){P===null&&(P=Xe);let Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=Pu(v,P,k,H,G);he.setMaterial(H,Re);let be=k.index,Ne=1;if(H.wireframe===!0){if(be=z.getWireframeAttribute(k),be===void 0)return;Ne=2}let He=k.drawRange,nt=k.attributes.position,Ie=He.start*Ne,et=(He.start+He.count)*Ne;me!==null&&(Ie=Math.max(Ie,me.start*Ne),et=Math.min(et,(me.start+me.count)*Ne)),be!==null?(Ie=Math.max(Ie,0),et=Math.min(et,be.count)):nt!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,nt.count));let St=et-Ie;if(St<0||St===1/0)return;_e.setup(G,H,ge,k,be);let dt,ht=X;if(be!==null&&(dt=x.get(be),ht=ne,ht.setIndex(dt)),G.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*tt()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(G.isLine){let Ut=H.linewidth;Ut===void 0&&(Ut=1),he.setLineWidth(Ut*tt()),G.isLineSegments?ht.setMode(I.LINES):G.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else G.isPoints?ht.setMode(I.POINTS):G.isSprite&&ht.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ut=G._multiDrawStarts,Ce=G._multiDrawCounts,Ht=G._multiDrawCount,at=be?x.get(be).bytesPerElement:1,gi=Ue.get(H).currentProgram.getUniforms();for(let Ft=0;Ft<Ht;Ft++)gi.setValue(I,"_gl_DrawID",Ft),ht.render(Ut[Ft]/at,Ce[Ft])}else if(G.isInstancedMesh)ht.renderInstances(Ie,St,G.count);else if(k.isInstancedBufferGeometry){let Ut=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ce=Math.min(k.instanceCount,Ut);ht.renderInstances(Ie,St,Ce)}else ht.render(Ie,St)};function nc(v,P,k,H){O!==null&&v.isNodeMaterial&&O.setObject(H,v),re===!0&&$.setState(v,k,!1),v.transparent===!0&&v.side===on&&v.forceSinglePass===!1?(v.side=Lt,v.needsUpdate=!0,fs(v,P,H),v.side=ui,v.needsUpdate=!0,fs(v,P,H),v.side=on):fs(v,P,H)}this.compile=function(v,P,k=null){k===null&&(k=v),O!==null&&O.renderStart(v,P,k),E=J.get(k),E.init(P),M.push(E),k.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),v!==k&&v.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),we=this.localClippingEnabled,re=$.init(this.clippingPlanes,we),re===!0&&$.setGlobalState(this.clippingPlanes,P),O!==null&&fe.render(E.state.shadowsArray,k,P);let H=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let me=G.material;if(me)if(Array.isArray(me))for(let Re=0;Re<me.length;Re++){let ge=me[Re];nc(ge,k,P,G),H.add(ge)}else nc(me,k,P,G),H.add(me)}),E=M.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(v,P,k=null){let H=this.compile(v,P,k);return new Promise(G=>{function me(){if(H.forEach(function(Re){let be=Ue.get(Re).currentProgram;(be===void 0||be.isReady())&&H.delete(Re)}),H.size===0){G(v);return}setTimeout(me,10)}Qe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let xo=null;function Cu(v){xo&&xo(v)}function ic(){mi.stop()}function sc(){mi.start()}let mi=new au;mi.setAnimationLoop(Cu),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(v){xo=v,ie.setAnimationLoop(v),v===null?mi.stop():mi.start()},ie.addEventListener("sessionstart",ic),ie.addEventListener("sessionend",sc),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(v,P);let k=ie.enabled===!0&&ie.isPresenting===!0,H=N!==null&&(K===null||k)&&N.begin(A,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(P),P=ie.getCamera()),v.isScene===!0&&v.onBeforeRender(A,v,P,K),E=J.get(v,M.length),E.init(P),E.state.textureUnits=ke.getTextureUnits(),M.push(E),de.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?le.setFromArrayCamera(P):Z.setFromProjectionMatrix(de,rn,P.reversedDepth),we=this.localClippingEnabled,re=$.init(this.clippingPlanes,we),R=pe.get(v,g.length),R.init(),g.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Re=A.xr.getDepthSensingMesh();Re!==null&&vo(Re,P,-1/0,A.sortObjects)}vo(v,P,0,A.sortObjects),R.finish(),O!==null&&O.updateLights(E.state.lightsArray),A.sortObjects===!0&&R.sort(Te,st),je=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,je&&Ae.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),re===!0&&$.beginShadows();let G=E.state.shadowsArray;if(fe.render(G,v,P),re===!0&&$.endShadows(),(H&&N.hasRenderPass())===!1){let Re=R.opaque,ge=R.transmissive;if(E.setupLights(),P.isArrayCamera){let be=P.cameras;if(ge.length>0)for(let Ne=0,He=be.length;Ne<He;Ne++){let nt=be[Ne];ac(Re,ge,v,nt)}je&&Ae.render(v);for(let Ne=0,He=be.length;Ne<He;Ne++){let nt=be[Ne];rc(R,v,nt,nt.viewport)}}else ge.length>0&&ac(Re,ge,v,P),je&&Ae.render(v),rc(R,v,P)}K!==null&&U===0&&(ke.updateMultisampleRenderTarget(K),ke.updateRenderTargetMipmap(K)),H&&N.end(A),v.isScene===!0&&v.onAfterRender(A,v,P),_e.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(E=M[M.length-1],ke.setTextureUnits(E.state.textureUnits),re===!0&&$.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,O!==null&&O.renderEnd()};function vo(v,P,k,H){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Re=P.isArrayCamera?le:Z;if(!v.frustumCulled||v.intersectsFrustum(Re)){H&&Pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(de);let ge=te.update(v),be=v.material;be.visible&&R.push(v,ge,be,k,Pe.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Re=P.isArrayCamera?le:Z;if(!v.frustumCulled||v.intersectsFrustum(Re)){let ge=te.update(v),be=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pe.copy(v.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Pe.copy(ge.boundingSphere.center)),Pe.applyMatrix4(v.matrixWorld).applyMatrix4(de)),Array.isArray(be)){let Ne=ge.groups;for(let He=0,nt=Ne.length;He<nt;He++){let Ie=Ne[He],et=be[Ie.materialIndex];et&&et.visible&&R.push(v,ge,et,k,Pe.z,Ie,P)}}else be.visible&&R.push(v,ge,be,k,Pe.z,null,P)}}}let me=v.children;for(let Re=0,ge=me.length;Re<ge;Re++)vo(me[Re],P,k,H)}function rc(v,P,k,H){let{opaque:G,transmissive:me,transparent:Re}=v;E.setupLightsView(k),re===!0&&$.setGlobalState(A.clippingPlanes,k),H&&he.viewport(ce.copy(H)),G.length>0&&hr(G,P,k),me.length>0&&hr(me,P,k),Re.length>0&&hr(Re,P,k),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ac(v,P,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ie=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new jt(1,1,{generateMipmaps:!0,type:Ie?yn:Jt,minFilter:Ri,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=E.state.transmissionRenderTarget[H.id],Re=H.viewport||ce;me.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);let ge=A.getRenderTarget(),be=A.getActiveCubeFace(),Ne=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(q),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),je&&Ae.render(k);let He=A.toneMapping;A.toneMapping=Pn;let nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),re===!0&&$.setGlobalState(A.clippingPlanes,H),hr(v,k,H),ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,St=P.length;et<St;et++){let dt=P[et],{object:ht,geometry:Ut,material:Ce,group:Ht}=dt;if(Ce.side===on&&ht.layers.test(H.layers)){let at=Ce.side;Ce.side=Lt,Ce.needsUpdate=!0,oc(ht,k,H,Ut,Ce,Ht),Ce.side=at,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me))}A.setRenderTarget(ge,be,Ne),A.setClearColor(q,xe),nt!==void 0&&(H.viewport=nt),A.toneMapping=He}function hr(v,P,k){let H=P.isScene===!0?P.overrideMaterial:null;for(let G=0,me=v.length;G<me;G++){let Re=v[G],{object:ge,geometry:be,group:Ne}=Re,He=Re.material;He.allowOverride===!0&&H!==null&&(He=H),ge.layers.test(k.layers)&&oc(ge,P,k,be,He,Ne)}}function oc(v,P,k,H,G,me){O!==null&&G.isNodeMaterial&&O.setObject(v,G),v.onBeforeRender(A,P,k,H,G,me),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(A,P,k,H,v,me),G.transparent===!0&&G.side===on&&G.forceSinglePass===!1?(G.side=Lt,G.needsUpdate=!0,A.renderBufferDirect(k,P,H,G,v,me),G.side=ui,G.needsUpdate=!0,A.renderBufferDirect(k,P,H,G,v,me),G.side=on):A.renderBufferDirect(k,P,H,G,v,me),v.onAfterRender(A,P,k,H,G,me)}function lc(v){let P=0;for(let k of v)k.texture!==null&&P++;return P}function fs(v,P,k){P.isScene!==!0&&(P=Xe);let H=Ue.get(v),G=E.state.lights,me=E.state.shadowsArray,Re=G.state.version,ge=j.getParameters(v,G.state,me,P,k,E.state.lightProbeGridArray),be=j.getProgramCacheKey(ge),Ne=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,H.fog=P.fog;let He=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=w.get(v.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Ne===void 0&&(v.addEventListener("dispose",Ze),Ne=new Map,H.programs=Ne,H.programVariants=new Map);let nt=Ne.get(be);if(nt!==void 0){if(H.currentProgram===nt&&H.lightsStateVersion===Re)return hc(v,ge),nt}else ge.uniforms=j.getUniforms(v),O!==null&&v.isNodeMaterial&&O.build(v,k,ge),v.onBeforeCompile(ge,A),nt=j.acquireProgram(ge,be),Ne.set(be,nt),H.uniforms=ge.uniforms;let Ie=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ie.clippingPlanes=$.uniform),hc(v,ge),H.needsLights=Du(v),H.lightsStateVersion=Re,H.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.sunLights.value=G.state.sun,Ie.sunLightShadows.value=G.state.sunShadow,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.sunShadowMatrix.value=G.state.sunShadowMatrix,Ie.sunShadowCascade.value=G.state.sunShadowCascade,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=lc(E.state.lightProbeGridArray),H.currentProgram=nt,H.uniformsList=null,nt}function Iu(v,P,k,H,G){let me=Ue.get(v),Re=me.currentProgram.id+","+H+","+G,ge=me.programVariants.get(Re);return ge===void 0?(ge=fs(v,P,k),me.programVariants.set(Re,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=G),ge}function cc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=cs.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function hc(v,P){let k=Ue.get(v);k.outputColorSpace=P.outputColorSpace,k.batching=P.batching,k.batchingColor=P.batchingColor,k.instancing=P.instancing,k.instancingColor=P.instancingColor,k.instancingMorph=P.instancingMorph,k.skinning=P.skinning,k.morphTargets=P.morphTargets,k.morphNormals=P.morphNormals,k.morphColors=P.morphColors,k.morphTargetsCount=P.morphTargetsCount,k.numClippingPlanes=P.numClippingPlanes,k.numIntersection=P.numClipIntersection,k.vertexAlphas=P.vertexAlphas,k.vertexTangents=P.vertexTangents,k.toneMapping=P.toneMapping}function Pu(v,P,k,H,G){P.isScene!==!0&&(P=Xe),ke.resetTextureUnits();let me=P.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?P.environment:null,ge=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:it.workingColorSpace,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=w.get(H.envMap||Re,be),He=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,nt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!k.morphAttributes.position,et=!!k.morphAttributes.normal,St=!!k.morphAttributes.color,dt=Pn;H.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(dt=A.toneMapping);let ht=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ut=ht!==void 0?ht.length:0,Ce=Ue.get(H),Ht=E.state.lights;if(re===!0&&(we===!0||v!==Q)){let mt=v===Q&&H.id===W;$.setState(H,v,mt)}let at=!1,gi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Ht.state.version||G.isBatchedMesh&&Ce.batching===!1||!G.isBatchedMesh&&Ce.batching===!0||G.isBatchedMesh&&Ce.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ce.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ce.instancing===!1||!G.isInstancedMesh&&Ce.instancing===!0||G.isSkinnedMesh&&Ce.skinning===!1||!G.isSkinnedMesh&&Ce.skinning===!0||G.isInstancedMesh&&Ce.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ce.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ce.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ce.instancingMorph===!1&&G.morphTexture!==null||Ce.envMap!==Ne||H.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==$.numPlanes||Ce.numIntersection!==$.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==nt||Ce.morphTargets!==Ie||Ce.morphNormals!==et||Ce.morphColors!==St||Ce.morphTargetsCount!==Ut||Ce.numLightProbeGrids!==lc(E.state.lightProbeGridArray)?at=!0:(Ce.outputColorSpace!==ge||Ce.toneMapping!==dt)&&(gi=!0):(at=!0,Ce.__version=H.version);let Ft=Ce.currentProgram;(at===!0||gi===!0)&&(Ft=gi===!0?Iu(H,P,G,ge,dt):fs(H,P,G),O&&H.isNodeMaterial&&O.onUpdateProgram(H,Ft,Ce));let ur=!1,jn=!1,_i=!1,rt=Ft.getUniforms(),Rt=Ce.uniforms;if(he.useProgram(Ft.program)&&(ur=!0,jn=!0,_i=!0),H.id!==W&&(W=H.id,jn=!0),ur||Q!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),rt.setValue(I,"projectionMatrix",v.projectionMatrix),rt.setValue(I,"viewMatrix",v.matrixWorldInverse);let Tt=rt.map.cameraPosition;Tt!==void 0&&Tt.setValue(I,Ve.setFromMatrixPosition(v.matrixWorld)),ct.logarithmicDepthBuffer&&rt.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&rt.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,jn=!0,_i=!0)}if(Ce.needsLights&&(Ht.state.sunShadowMap.length>0&&rt.setValue(I,"sunShadowMap",Ht.state.sunShadowMap,ke),Ht.state.directionalShadowMap.length>0&&rt.setValue(I,"directionalShadowMap",Ht.state.directionalShadowMap,ke),Ht.state.spotShadowMap.length>0&&rt.setValue(I,"spotShadowMap",Ht.state.spotShadowMap,ke),Ht.state.pointShadowMap.length>0&&rt.setValue(I,"pointShadowMap",Ht.state.pointShadowMap,ke)),G.isSkinnedMesh){rt.setOptional(I,G,"bindMatrix"),rt.setOptional(I,G,"bindMatrixInverse");let mt=G.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),rt.setValue(I,"boneTexture",mt.boneTexture,ke))}G.isBatchedMesh&&(rt.setOptional(I,G,"batchingTexture"),rt.setValue(I,"batchingTexture",G._matricesTexture,ke),rt.setOptional(I,G,"batchingIdTexture"),rt.setValue(I,"batchingIdTexture",G._indirectTexture,ke),rt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(I,"batchingColorTexture",G._colorsTexture,ke));let dn=k.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&C.update(G,k,Ft),(jn||Ce.receiveShadow!==G.receiveShadow)&&(Ce.receiveShadow=G.receiveShadow,rt.setValue(I,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&P.environment!==null&&(Rt.envMapIntensity.value=P.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=J0()),jn){if(rt.setValue(I,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&Lu(Rt,_i),me&&H.fog===!0&&ue.refreshFogUniforms(Rt,me),ue.refreshMaterialUniforms(Rt,H,se,Ee,E.state.transmissionRenderTarget[v.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let mt=S,Tt=0;for(let Mn of E.state.lightProbeGridArray)Mn.texture!==null&&(mt.textures[Tt]=Mn.texture,mt.min[Tt]=Mn.boundingBox.min,mt.max[Tt]=Mn.boundingBox.max,mt.resolution[Tt]=Mn.resolution,mt.intensity[Tt]=Mn.intensity,Tt++);for(let Mn in mt)mt[Mn].length=Tt;Rt.probesSH.value=mt.textures,Rt.probesMin.value=mt.min,Rt.probesMax.value=mt.max,Rt.probesResolution.value=mt.resolution,Rt.probesIntensity.value=mt.intensity}cs.upload(I,cc(Ce),Rt,ke)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(cs.upload(I,cc(Ce),Rt,ke),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&rt.setValue(I,"center",G.center),rt.setValue(I,"modelViewMatrix",G.modelViewMatrix),rt.setValue(I,"normalMatrix",G.normalMatrix),rt.setValue(I,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let mt=H.uniformsGroups;for(let Tt=0,Mn=mt.length;Tt<Mn;Tt++){let dc=mt[Tt];ye.update(dc,Ft),ye.bind(dc,Ft)}}return Ft}function Lu(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Du(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,P,k){let H=Ue.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ue.get(v.texture).__webglTexture=P,Ue.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let k=Ue.get(v);k.__webglFramebuffer=P,k.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,k=0){K=v,Y=P,U=k;let H=null,G=!1,me=!1;if(v){let ge=Ue.get(v);if(ge.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(I.FRAMEBUFFER,ge.__webglFramebuffer),ce.copy(v.viewport),ve.copy(v.scissor),Fe=v.scissorTest,he.viewport(ce),he.scissor(ve),he.setScissorTest(Fe),W=-1;return}else if(ge.__webglFramebuffer===void 0)ke.setupRenderTarget(v);else if(ge.__hasExternalTextures)ke.rebindTextures(v,Ue.get(v.texture).__webglTexture,Ue.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let He=v.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(v.width!==He.image.width||v.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(v)}}let be=v.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let Ne=Ue.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ne[P])?H=Ne[P][k]:H=Ne[P],G=!0):v.samples>0&&ke.useMultisampledRTT(v)===!1?H=Ue.get(v).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[k]:H=Ne,ce.copy(v.viewport),ve.copy(v.scissor),Fe=v.scissorTest}else ce.copy(De).multiplyScalar(se).round(),ve.copy(Ge).multiplyScalar(se).round(),Fe=Je;if(k!==0&&(H=D),he.bindFramebuffer(I.FRAMEBUFFER,H)&&he.drawBuffers(v,H),he.viewport(ce),he.scissor(ve),he.setScissorTest(Fe),G){let ge=Ue.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,ge.__webglTexture,k)}else if(me){let ge=P;for(let be=0;be<v.textures.length;be++){let Ne=Ue.get(v.textures[be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+be,Ne.__webglTexture,k,ge)}}else if(v!==null&&k!==0){let ge=Ue.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,k)}W=-1};function uc(v){let P=Ue.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ct.textureFormatReadable(v.format),P.__typeReadable=ct.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,k,H,G,me,Re,ge=0){if(!(v&&v.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re]),Array.isArray(be)&&(be=be[0]),be){let Ne=he.getBoundFramebuffer(I.READ_FRAMEBUFFER);he.bindFramebuffer(I.READ_FRAMEBUFFER,be);try{let He=v.textures[ge],nt=He.format,Ie=He.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge);let et=uc(He);if(et.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-H&&k>=0&&k<=v.height-G&&I.readPixels(P,k,H,G,ae.convert(nt),ae.convert(Ie),me)}finally{he.bindFramebuffer(I.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(v,P,k,H,G,me,Re,ge=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ue.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re]),Array.isArray(be)&&(be=be[0]),be)if(P>=0&&P<=v.width-H&&k>=0&&k<=v.height-G){let Ne=he.getBoundFramebuffer(I.READ_FRAMEBUFFER);he.bindFramebuffer(I.READ_FRAMEBUFFER,be);let He=v.textures[ge],nt=He.format,Ie=He.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ge);let et=uc(He);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,St),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),I.readPixels(P,k,H,G,ae.convert(nt),ae.convert(Ie),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(I.READ_FRAMEBUFFER,Ne);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ah(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,St),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(St),I.deleteSync(dt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,k=0){let H=Math.pow(2,-k),G=Math.floor(v.image.width*H),me=Math.floor(v.image.height*H),Re=P!==null?P.x:0,ge=P!==null?P.y:0;ke.setTexture2D(v,0),he.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Re,ge,G,me),he.unbindTexture()},this.copyTextureToTexture=function(v,P,k=null,H=null,G=0,me=0){let Re,ge,be,Ne,He,nt,Ie,et,St,dt=v.isCompressedTexture?v.mipmaps[me]:v.image;if(k!==null)Re=k.max.x-k.min.x,ge=k.max.y-k.min.y,be=k.isBox3?k.max.z-k.min.z:1,Ne=k.min.x,He=k.min.y,nt=k.isBox3?k.min.z:0;else{let rt=Math.pow(2,-G);Re=Math.floor(v.width*rt),ge=Math.floor(v.height*rt),v.isDataArrayTexture?be=dt.depth:v.isData3DTexture?be=Math.floor(dt.depth*rt):be=1,Ne=0,He=0,nt=0}H!==null?(Ie=H.x,et=H.y,St=H.z):(Ie=0,et=0,St=0);let ht=ae.convert(P.format),Ut=ae.convert(P.type),Ce;P.isData3DTexture?(ke.setTexture3D(P,0),Ce=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ke.setTexture2DArray(P,0),Ce=I.TEXTURE_2D_ARRAY):(ke.setTexture2D(P,0),Ce=I.TEXTURE_2D),he.activeTexture(I.TEXTURE0),he.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),he.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),he.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let Ht=he.getParameter(I.UNPACK_ROW_LENGTH),at=he.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=he.getParameter(I.UNPACK_SKIP_PIXELS),Ft=he.getParameter(I.UNPACK_SKIP_ROWS),ur=he.getParameter(I.UNPACK_SKIP_IMAGES);he.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),he.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),he.pixelStorei(I.UNPACK_SKIP_ROWS,He),he.pixelStorei(I.UNPACK_SKIP_IMAGES,nt);let jn=v.isDataArrayTexture||v.isData3DTexture,_i=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let rt=Ue.get(v),Rt=Ue.get(P),dn=Ue.get(rt.__renderTarget),mt=Ue.get(Rt.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Tt=0;Tt<be;Tt++)jn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(v).__webglTexture,G,nt+Tt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,me,St+Tt)),I.blitFramebuffer(Ne,He,Ne+Re,He+ge,Ie,et,Ie+Re,et+ge,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Ue.has(v)){let rt=Ue.get(v),Rt=Ue.get(P);he.bindFramebuffer(I.READ_FRAMEBUFFER,B),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let dn=0;dn<be;dn++)jn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rt.__webglTexture,G,nt+dn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rt.__webglTexture,G),_i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,me,St+dn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,me),G!==0?I.blitFramebuffer(Ne,He,Ne+Re,He+ge,Ie,et,Ie+Re,et+ge,I.COLOR_BUFFER_BIT,I.NEAREST):_i?I.copyTexSubImage3D(Ce,me,Ie,et,St+dn,Ne,He,Re,ge):I.copyTexSubImage2D(Ce,me,Ie,et,Ne,He,Re,ge);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _i?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Ce,me,Ie,et,St,Re,ge,be,ht,Ut,dt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Ce,me,Ie,et,St,dt.width,dt.height,be,ht,dt.data):I.texSubImage3D(Ce,me,Ie,et,St,Re,ge,be,ht,Ut,dt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,Ie,et,Re,ge,ht,Ut,dt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,Ie,et,dt.width,dt.height,ht,dt.data):I.texSubImage2D(I.TEXTURE_2D,me,Ie,et,Re,ge,ht,Ut,dt);he.pixelStorei(I.UNPACK_ROW_LENGTH,Ht),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at),he.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),he.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),he.pixelStorei(I.UNPACK_SKIP_IMAGES,ur),me===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Ce),he.unbindTexture()},this.initRenderTarget=function(v){Ue.get(v).__webglFramebuffer===void 0&&ke.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ke.setTextureCube(v,0):v.isData3DTexture?ke.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ke.setTexture2DArray(v,0):ke.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){Y=0,U=0,K=null,he.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});var vu,xu=ps(()=>{vu="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABdwAAAU8BAMAAADcX0rVAAAAMFBMVEX////+/v79/f38/Pz5+fno6Ojf39+1tbWHh4eFhYVRUVEmJiYTExMDAwMBAQEAAACTsZOpAACJwElEQVR42u39W3bjvLKlgU4o/b4QUAdMuPZ7Wj7d39WCI8kNKIE+DRACqwFpnAeSEilR4p26xRw1auz1Z6YtkR8nJwIBQEWIRK+ihVwCkeAuEgnuItEj600uwWBxDLP8HqVJLrbgfmt6mWf6ZNQRd1JabufL497Ac1d6Y2DMATx1xleRlpfFK+MeAzfx3JneyGGmT38d33OcG4AmerkXwNsLYZ6j2cBzZ3ojpzN9C0Md2byWfrKXRfEEvQj2Kj494mWGOQZu4Lkzvffq7oBKqOHHUfECKP/oJ045T4f7EfIyhhxDDHkub+C5D72zlGZ6+O/1sa0hnf+Vk9xz+GdPB/6z4H4Yfh5pLRAvDz/ZhxY8d6N3xhjQ7YM1oapIH18AxyejPCQ+/NcnCTsPi3s5qpR4LkFeHpGyr/y3a9j0uK9dQ0bPb9zjtcON3zMHupJ7DoH+SHn1Kz6s6z8c7oWNV2/+cfh5hLxA/AR9buS5M71mJtw7DioaK6oxUG3uOX6f/FKcFXmKv/1opv8AuFd9/BBLSlGlEmF8qL/bfHy/N/Dcmd47dffy8375x/F57jl+n+OlKD8OR9evfPMH8Py7xj1z8sptPth4Feaj81X+O5/HWKJGnjvSSzN5XOcJgYb5BU6rb726NHe4FCdFnuy/n5p+9kjcs+PfLe4cQ34zKj5+YL9qXZVHgutGauWMepXnHvTSPK7Wdbq3+gKsdfeTMc3JkLh8Harf8WAYpf9cXDhF+m59/k5xjylzYWeVW3Gw8bN7n98iqsewVIFQuoHnrvTOdXO7NvNcTz8xcAzlilXtP6u5qmXXr5q+Ip07PpHRgntbeU6ZI2fXveLjlWJ6fTnlWDVOTmvJ+dv3Os9PU2w+KV7VvSzK8xHnwbDunXlytSuXMvd8IiIyRFpwb2ftnl3KxXU/9fHMcC75TRny0nRJefZQGmkPL4vSbPPh1XGE/MKI6OJNyBN9QiBjiSgR3FtZu3epT8vllkZjOa8hVMdRL9Yb0vUFUPbx45C4rt51+RVbnpsyiUkMJXeXaO4Pd+/YOXYuFCZCbWJjXYW4PCIVzNvnnoOV181mXB1AHW6XsgkZmxirBfcG2p1LvUuB+F99JSBeqgSXIBfEhw6Ja+aqK+5+YVgVNEDGkrX2zni/twbg6Nw6t/ZDe+r58P/KPJ9APlgEcwr+hTlspnPPZ4YGwMw2BqhPwf0a7bx2LntVGn0c6tfY+JN0cTwG+Bc6lE6mREzu+DHNxmBsFaWJ4H7N2/06AIBJjC4Vcs9tXFx8zsxbrQvUNi4V0ySEaHwKIO4CbaDeBfcLcm7n1gGAspaI9GGaTmz8Ll2/rp2JIzMxpQxg76CV1oL7hWHqbrP7AWBsYizpB2jCENM/9fzIIbJTxrsArAFyK8G9Tr9uv9ltM2u3lu649UJ02fNj4MhkfEouRVyrDe5ouumOcI/ObXdbQH0lxibmDufkRC0d3zMxOdJbxI1Wd9ROcEe4c7p2WwDWWnuHE3Ki9jLErMhF/sG/DaW0EtzPzX3v1wCWXx+fYu2PbvEm2+MgBOwd6bu5nfeDu/ObXQCWq+VKrP0JgLeawV/rgI1amHuJM3eDu3eb9BtYrj4+yQotz5BoNH8h/l/8usSz4F6NMn6/2wGL1cfKCu3PoYVFjLzF3m3vxd7vBXdOt+4HamVX99ZVJOrv70Bk/sHWfLLgXjV3twWs/RLan4n3yB/hB//8vdj7neDO6WYP/Pn4IKH9qXi3kf32fuz9Tg6r8fv0G/i0K6H9qaSs+bTv+Oe3aRDcC/2mmz2wtCsj9fZn43358QFsd54F90OW2fM3FnYptD9hnFklf/HPb1PBvRiopukOWK0+E4kyTydr7BLY7vyP4J7j7v0PFubDirk/Y5z5SP7iH29ZcM+U+jSAbCLzS88oSlZLYMOCey6fesAa6ZR5Tns3JnnHr5/tTJ87xz3C/+BPkkiUeVJ7t5ZQbIEouEcOAbS8xz0FRWPYOyUWSFMW3HPegUSS+/PauyENZsEdAMAcoUjM/Wm1oOQd8R72q7sP3Flwf257pzsJ73cRZkKAUrLpwLPjLkPVLLlzmOu8F9GNRqsKCDEI7si2XiPh/ZlpJ9IQd89oDxG4p53VROPjrtH9KLWndXcZqT59er+PSuQd4M6MuU7iFd2Kdui7qETeBe4Mqcs8O+/3UYm8hzATAhSE9+em/T4qkbfHXeqQLzFYvY9K5F0MVaUO+fS030kl8k6GqlKHfHbcNe6hEnkHYSZCCjMvkN7F3YvsDqUhuD837dCIUdwdARyVRPfn5x24feH99rjfxZJd0Qy8R+afV8fdp+kPcBf9Q6LpEmsAYmTnb3ybb70lqnd7DogcdxJnnhl3Dgw4l+C2m4C+3Zp2t90hEG+i4P7MuHsHgB3htrzfFvdf59buG4DTv4L7U7t7+g38Og1g9aq4R+fWbo0I7Dcsu8w8M+7pDgh6vwFueqrwTXHndO3WAQHA3nuB4plxB0LGu7rlQR63xD36vV+HrCSL6ASK5xYBwH5DtzyG75a4c7rZBUAlMQUg5fcnltLFfb7tMXw3xD1mJ9SoL4rEqTS8PznwlhLWW2BrPsMr4p4dP6a+bBI5pSBEPLUMJRQdtvjnt+b9BXH3+/Qb6st+JZEpFSCe3d0TihrYYmv5ZvZ+O9yz48es/bJJZLL3sOmOaLphKhFRBCL//EtfEXfe8zf+fHxYm0Rm6Zl5duAz3AP/IE3d++vhzrvsJNUEylCQwsxzZxlNgLLgvQ68v5m93wz3yOkPFsZmc2zS8P4a0Cd+9/59wzSzuB3uHEDWyiEGr6SFScwtD/K4Ge7sPWCNrFF9LSVLe8vt826HOzMUJZJhXizOEN3yFL5b4Z5Hd3oXAl4svSe33D7vdrjLpu4vKTK3DO+3wp29BxLJMq+YZm4Y3m+Guxw/9qq43/II7RvhXkR3wf310swt976+Ge4S3V85vIdXG6pGie4S3l8Fd4nugrvgLnoFaX2zseptcI+c/kApufMyVn0N3GWk+tpj1RtNNN0Gd5lkkvD+SrhLdH9l3G830XQT3GWSScI7vxLuEt1fPbzfZqLpJrhLdJfwfpvwfhvcJboL7q+DO0KQ6P7KutlE0y1wl+guY9UbjVUFd9ELjVVvgTt7L8fCS3i/RXi/Ce4yUhXcXwd3GanKWPVGY9Ub4C7RXcL7rcaqgrvoRmPVWzRF3gB3GalKeL9VeL8F7jJSFdyTd8T4GkNVGalKmrlReJ8fd4nuIsFd9FpxRt1kXnV+3GWkKrrZWPUGuMtIVfQ6uMtIVYRbzavOjrtEd9HtxqqCu+gmuN+mB/gGlZkoI1XRjcL77LjLSFUkuItkrPqEuMtmqKIbjlXnx11GqqKbjVXnr8zIsR2im4X3uXGX6C4S3EUvOVadveV9ZtxlpCq65Vh1dtxlpCp6GdxlpCo6pPcbtLzPjLtEd9Etx6qCu0hwn0whyEhVlOkGbQTz4i4jVdFNx6qCu+hWuN+gjWDuQqQ0u4tuGN7nxV1GqiLBXfSyY9WZ2whmDjNSmBHdcqw6K+4yUhUJ7qJXTe9q7l3eZ8Vd9ssT3XasOi/uMlIVlXGffZf3eYeqsl+e6KbhfU7cJbqLBHfRS49VZ20jmLcyIy0EopuOVefEXUaqIsFd9Lqau41g1jAjLQSi245VZ8RdRqqiF8IdUXAXnaT3mUszc7p7kMKM6LZj1XndXUaqolfBnRmAEtxFJc28G8GsuDOUJHfRDceqc4aZEKAgvItKuM+8G8F8uOd1SLnFotuF99lxF95FZ7g/41BVGsREtWPViCd0d+mYEV0aq0JwF70G7sim258uzEiDmKguvc9ZiZwNdxmpiupo17N2zQjuohu7+5yVyBkLkVKYEdXQ/py4y0hVVKtZFzQJ7qKbat6umfnCjBRmRC+Du4xURRfS+5ylGcFd9EJj1fkKkVKYEb0M7jJSFV3QnKUZwV30QmPV2cKMFGZEV3Cfaaw6E+4yUhVdTO8KCPG53F22VBJdG6s+mbvLlkqiS7hrYK4FfPO5u4xURRfS+3yVyJlwly2VRBdpx3yVyNlwly2VRJd4n68SOVeYkS2VRBdpn68SOQ/usqWS6Mpgdb5K5Ky4C++iGtpnrETOVYiUOqToIu4ac1Ui58FdOmZE19L7bJXI+QqRgrvoAu3zVSJncndIg5joMu+zVSJnwj2VkaroMu2zVSJnwT0iBmjBXXRhsDpbJXIe3DkASpK7qJ72+SqRs+DO3gMyUhVdwl1jpkrkXJUZMXfRlfQ+VyVyHnfngIURdxddoH22SuRchUhIy4zoMu9zVSLnwD1yCCBI3V10ifbnwp0DKJEsI7o0WJ1r47x5CpER0DJWFV2ifbadxObAPWsQE9pFL4S78C66qLk2zpslzMgOYqL7GKvOgLssZRK9EO6yg5ioMb3PVJqZw91lBzHRnYxV53F3GamKWuD+FO4uO4iJGqU1Ivg5cJcdxERtxqpP4e6yg5ioGXdgjgV80+MuO4iJ2qT3WSqRs+EuvIuu0K7nqUTOUYiUOqSo2d1nqUROj7t0zIha0P4suMsOYqIWmqdJbAZ3lx3ERI2aqWtmDneXkaroVXDPiqmCu6ghvc9SmpkBdw6Q5C66i7HqDHV3WagqehncZaGqqJVmKc3MhLvwLrqHser0YUYWqopa4z71WHVq3KVjRtQyvc+xybvgLrqjseqju7s0iIla4q4x/SbvU+MuI1VR2/Q+QyVyhsqM4C5qQ/scm7xP7u7SICZqyfsMlcjp3V1GqqJ2tD8+7tIgJmo9WJ2hSWxy3KVBTNSO9jm6Ziavu0uDmKgL7g/t7tIgJmqtGXYSm77uLnVIUYex6mO7u9QhRa1xx+Q7iU3u7lKHFLVO75NXIqfFXeqQova0z7CT2NS4Sx1S1N7dJ69ETl13lzqkqDXt01cip8Vd6pCiDpq+EjkH7sK7qI1mqEROHGZkoaqoA+6YuhI5Ke6yck/ULb1PXYmcvhApuIta0j59JXJad5cTVUWd3H3qSuTU7i4jVVF72ievRE6Ku5yoKuqkySuRUxci5URVUWtNX4mc1t0hJ6qKuuCOiSuRE7u7nKgq6pTeJ65ETom79EOKutE+eSVy4mkm6YcUdXL3iSuRk7p7kH5IUSfap65ETuzuUoYUddHUlcgpcZeyu6ibJq9ETou7lN1F3XDHtJXIScNMkLK7qGN6n7YSOSHuefuv3ENRa9qnrkROXXeX9l9RJ3efthI5pbtL+6+oK+2Pi7u0/4o6a+LDhCfEXeqQoq6a+kyDSXGXOqSoD+7TjVWnDDNShxR1Tu/THiY8He5ShxT1HKs+pLtLHVLUHXeNKQ8TntDdpQ4p6pHeJ61ETuruUocUdaV92sOEp8Nd6pCiPrxPWomcEnepQ4q60z5pJXLCMCN1SFGPweqklcjJcJc6pKgP7dNWIqfGXXgXdcNdY8JK5FsrdEP511O7xdZR6pCiPuldh7a0czn0KE0j4B4Dn4wdFOkWP1sO7hD1oh2tVmfHwKcvAaJmLN+afmTkAI7HwYPSShNAZHQT74K7qAfvbVZne+aAGPj4XBBIaRBdt/m3hh8JjuF0lotIaaJAyVXa5bxsUT/agcjhmk/G1DMHPilYKiJNSl+14rfL5uyZA4MZYF8JMwkBZCzhOu8yUhX1Gqwi8lXc2afecUDktPyfDWko0pkVX4gVb5eeH2bvOGSon7i7J8AkbHGFd9kfUtSP9sbV2b87do5dOJ2OSknDkM6smOqzRz3u0aWeHbtwGA5waSzBDKRsGVDvl3GX/SFF/dxdB2a+TJZLd6l3aT68PD4m0XukpAGTcGLqs8dbfWp3zjHnPxJMqM6OstJxxxZQlyuNcl62qB/tGe4X/4JLd865ALDS1S6V+F8dvQdSTrypzx51uP863m3zKIMM9VIqYc7Y9wwQ64vRX/aHFPXS9dXZ3u12mzSLGWXCIgelgRiUjjtvLKOO97f6t0X2/GSmTpSNTg8DhYCYAohrtTV0mXepQ4p6lWaujVWj3292aVYxyUanB9xTRA6Z3TOzRR3vb/W077YofmRWiCnhTkA0PgXihj4v2bvUIUVDcL80VuV0u/sGoCwlJ+5uslJNTIvsUTO2fDun3a3zt0X2I0FE5co9x8CRmFzAP3/Z3qUOKeqZ3rOeSH3B3N0WgLEJkdKlfpYYODKbwooR16gZW57h7tzO7VIAimxCBFKaKik8ckBkp2gdsDUX7F3qkKJBY9Vwydw3ewAfluxJ6AAzYuAYIjGlnPFObnUdd+92m903AGMp+5GKdKUrLGuiIXJYh8v2LufUiPrirgFcqET6ffoNfFhrk9MWGY7ZBFFkp4x3AXGtNjgpv7/VjAS2AJYrspQQnTdAKiLAsyLw5qK9yzk1ov7p/WJP5G+62QPLD7ui5LRRgGDAMSAyGZ/SOiButDpx47fzkcAWh+fnYu+BIaVj/P3+57cmqXd3qUOK+tF+uSeS9/yNhbUrWz9pSjCAZ2JyWAf825DnK7gXI4EP+7HKvP3iK8dqcApszedPzWtH1mWLBtRmLvRERuYdsFqtrL1CliFmRcA6YO9OwvZb3Uhg+XHx+Sn9VLbu7/c/3n7U4i7rskW9ab/QExnT9AcL83GVdkCZLIDX1FLeTsw9/QaWK7tq+IkAYOMqBTYftQ+irMsW9R+sXphn4n0aQDZpWmoBZTWA+H/PSuVv5+a+XH20oR3KmOT959fXfDBZly3qT/vFnkjmPWCNeW/+IQaIkben9v52Zu4L2452gKyln/rnUPaHFA1w9/qeyN80/cEfSlphZYDI/HNi74szc28aCZQ/VmKBND1PM7I/pGgA7RfOzo6eA+iD3lv9GJMsPz6A7c6XftTi1Nz/NI4ESvZuLm1gKftDivrrwtnZIe6ApKmEcuTdrpK/+Oe3aajDPTP3zxYjgcM/puQdv/58xlfqkKIhpZn6SiQzsGiZZQAoa+zyxN5LuOfmvrLv3T5Y/aBC6pCi3rij/uxsDlCmvYkq+3Fq74vSQGCzBz4/TAdMyRjUPYgMqUOKBqT3ul2AI4eO9Q9KVpm91+DOe/7GH/OZ6C6fSwMh1D6HUpcR9aS9vhLZfRtGZZaZvbsa3HnX1dyhoOoG0dL+Kxrm7rUVkBgB3WlAmNv7/vCmWBwRTX+wMEkXcweI6gbRsg2BaBDttZXIHsufc3tP63DnALK2myVrDYQLz6G0/4p6qr4S2WP5MyXWAGnqTnFn7wFrOnqyorpl47INgWiI6iuRfZY/K2MTDT6kmQL3mKYM1b6oefxodYNo2YZANAh31FUi+zSmkDHvpTSzOGaZHyxMywna6nMYxngORaJSaDinvV/9QyWJKTW6FLjz3vdq6lKq7qwFaRATDaFd1x7Q1Kv+QUtbKvMccGcHJJ2zTJ7QwwjPoUhUxuo8y/SqfyiiUqPLoiA0/cEi6fzwKNT8fqlDigbTfhYaInq1YakkKQ0vFyVCzbLHu4J0wOlzKHVI0cDB6qWj4rtTRaYU3nPc2XsgGSl/SB1SNJD2+qPiYx+q8kmrKu7MUJQkGIl3qUOKBvFeU9+OfZNRqUt9UYruZiRCpQ4pGkr7iEfFU+nZWZQGl72yjIY+C1lShxQNHKyOeFR8ObwvjoPL7mXIkp+XXzpShxQNpP3SUfGq9w/jEu79z/zVmZnjlHdJ7qIhuGucVSKZVc8flrwXA9/FwMGl0hqx+taR7VBFwxPIWQsw9/9ZWXj/Obp7/8GlorNBs2yHKhpKe822qJF7ppkM9zSU3L3v4LLm38g2BKLhvJ+1AMcQoPplBqWAlH2B+5DBJVE8w122IRANpv20BThkEaf3WNXzEfdhg8sT4GU7VNHwwWrdOgr0wkpR8o5/KcKh7j7i4FK2QxUNp712M4LQEysik78rFsf4MVbYlu1QRSO4+1mTWOgfjQzl5fIS7iPxLtuhikag/cK2qP1/WmAuwkwYs8lFtkMVDZe+eEBT34encPcBHTM1kjqkaLjo4gFN/Z6dfDJ0CtylDikajjswXlOkonwyNCtEjpq2pQ4pGoPQ+kpkv4en+D8Wo49UpQ4pGoH2iwc09XxZxGlwlzqkaBx3v7RctTeYGe6R05/xCjNShxSNk7ZHrESiHGYQx/RjqUOKxtCYlcgK7hwGLWWqSuqQonHS9piVyBLuEXFMQKUOKRoFd4xYiSy7ewSUxki4y7FMopHS+4iVyEqY4bwOPw7vUocUjUD7uJXII+4M9FsUVT9QDZBtCERjuPvYlcgizPB4vMt2qKKRaJ+iErkYtAiwjnfZhkA0ikbtiTziHgCMWJeRbQhEY2jkSqQ6rmYCgFH7IYV30XDcMXIlMoZiecd4Y8sg26GKRkrvo9GuihHqAkMWAV4YqUphRjQcUT3mtqgKCFw+JF5wF92Zu9dvi9qPdw0gjI07ey/9kKKxaMdIpchDpXAw7kpGqqKJBqvjzTMp0mEU3IsSz3GkOtopIKLXpr3+gKb+CmNl92JAIdFdNCLv4zeJDcX9UOIBAHgvuItGo/0cd31j3A8lHgCIaSojVdFog9VKT2TkMBys4WGGdPGhovNORqqisWjPmsR8NS/fOMxoHDa8ZrdJvwV30Zi4+/Qn/98chqeZxdBQpIrdJuHd3u3y7VZFouHSGr/O+8zXOQJ6KFqLwaFIA8w+ILrdZvcDWPF20UhjVYPIzjGQNZYPXwP9NjQUaWj8+tS8e96kW+BPYsXdRaPgbghwtCAkQNbaNXQhxdvQUKRIIXqX/Pq1WwNqtaR3uVOiUcK7/fv960hn6/jiCAspFkNDkVYW2Drndm4XgK/kM5EbJRoH92QJ7P3OuxBT5hFWmL4hYlAoUtb8/f7n19rvfoCl+ZKRqmgk2TT5+4011sB/fPoDNZj3t4Lavq+JBX06YAO93wJ/Vh9Whqqisew9WaVA3JLCf1waoAeHmTcAiIsBP8csk7/fv2vNgPq0n1aSu2gs3M3S+i3+bZT+j9sDVo/g7gObzih7BBnAl/2SsoxoPFHyyfEb+91/tPvGn2Rwcngb4xFM/n6z0ljaDyNRRjSqva9YBzjoHfA5vOj3NsYjuHLQCsvVcpUI7aIRZSxS/C/iDsAfM7zoN8byDmMSDSzsx6eVIqRoVNlklXxm/+fnhxlhVnUEeyejGWRXQrto9DjzEUP8BtMf8zk8O4yBuyKtAWutldsjGjvOgC3rAJAdYUZnDNxBBCiyRoK7aHSRBfNGI7EjNJaPgntkQJH0yoimiDM2rrxjRTRCVB5pn5kw3g7xItFJfLf2faTjlEbcVkl4F00T3ykZ3vo7Ou4i0UTxHTSSl46Cu9Ia4+6AIxKVxSOFh3HcXZGK4x9xLBJlsI92fNgouBMpxDDmxtkiUUkhjHQkzEjuric48lUkAlBsxXhH2Z0ISFNJM6LpcB9lK8aRKjNKQ2AXTRTdxzs0YCR3T94hY1XRZMCPtTfdOO5OBIi9i6YKMxjr0IBxcNcgRBmriiZRQMgddbBGaRGDIori7qLpRHc1zaRw3OVdJBrd4PU420ovpLVLdP9pBmP2zCiJ3aI7lh68O8xpmBnhcAQtW8yIpgJ+pKS8ODlMrJ8G7jMpEjWKx8G9cpjYEN5H6sAXic6yzFinxS9wOC9+oJQcySSaREprxLGOIss8eeAPY5b6jmgy3gkjDVYXx/Pih+YqAV40iQhj0V5UZob+sMjCu2gy3mmshaELABo6DGtnjCFAyUhVNFmcGWlmaFFk70G4h2LAKxJNAHtmqYMMGYAGFtlRkdEPe3rCIWOJRBPQPmxmKHLIzg5eZEdF/nKaDvtMgYR20UTZfejMUCzeDYv8qEg3yN4HHrwtEl3nXWNQrZxdyFLMAlCGNIqzuHuOVIH+BxGLRNfDjMYw2iOzy6r3C2CRJO/49Wk65PEJwrtoMt4Hzgx55xgLjbyJgD6A7c65/rRHaYgUTSk9oHToU5f+ZCFmAYCW9Bf/vOO+o1VpiBRNCzvQvyXy1+3cHlgllK1VXSSrFNgaQux5AIc0RIompr13JcUzbzbf+EMF7tnB1/92WsfQ91zUQQdvi0TXx6r9WyK947VzwOeHec9xzw6+dgS2sdd+HtIQKZp2rIp+fV3s2bndLhSHsr4BxcHXcY0YYiCtuo46pSFSNKX6tUTGwGDPa3Y/h0NZs31mMnuPa7a/lghE1C2IS0OkaFLeu7dEcmQOkX3qXJqduK0PuGf2jrgLzEREhx352hk9S0OkaOI403IL0lg0GzBzZGZOdwFQq/zE7XwXMUpW/BOAveeEoMgWmNd3wpw+BUEaIkVTwg7EgEqjSqxvoikahWPwKSOySwHgK8lP3M5xV2ZpvtYBiDtPMOQzzAkXUk35KaDIHCANkaIJaQcic7k6c6EBnmOIIftj9iH/S0v7lZ+4XewRSckX4FIAzEiJEirGxLpu6FB+CpTmGCANkaIJszvAqdN8zvUp7lw8DWnxfyprlzYvsBe4KxsA0lsAQUfvfU7vhbrk8SlQGrRPAT3OfvMiUW16Dqn3+3CcWr0Q5dmHkvkHDaivZPlp31HBHQsLOChO8xnb/Kel9bhXngL69dJEIJoQdiIdol+X7bzg+oK7Z9JQibHW2uJ8+eOG1wYgTSnlgSerpevofd1PLT8FiuJ31m8mEk0jrfHrKsWZy4WanNwsAxlKPhJjcYY7DBiG0jz20GEEXPdqqTwFKuZN8yLRRNndADt/wmId8HQomSiihKBsYpJjJ9hbJaGAyTKzKSWgCyHl+JsJEXm/mUg0De4mPw2pjN2FUiAdR51EREQmOf5h5fQOZZk5xOBTOoxva1mvPgUx0B8S3EUThnfz95tBlRHihSmhY03RagJVD6isHlajDAUGkzlUL0097qWnwAcFkDXvcldEk+H++f8AAkoN6iq55u4EUnTe/vV2PgjO2g1y3+a6hFR+CiLvvzUSm8hNEU0m6wwU1Kq8HqPO3dUR8NrGr7fauE/HzoP64F56Clh/Q5HMMokmtXfSAV+2NN1zoZ1LXe32erv003OW65vqy0+BX//dym7Xoolx18Af85HoM65Pvfpqq2LDQZOE2vBefgr07/+TdXuiyYHXgF2VEKc+0PU7V7X8FPzn/8m9EM0hUrQa+COGn6sqsV00E+5kcHPcRaKHkeAuEtxFIsFdJBLcRSLBXSQS3EUiwV0kEtxFIsFdJBLcRSLBXSQS3EWCu0gkuItEgrtIJLiLRIK7SCS4i0SCu0h0n7gHuZKiCRU5hl4Hq06Ae0C8sHeqSDQK7S4EILQ7fO+a3gZ/FOaIyE5H2YBDNIk4sttzADNXDt+7Be4xZQZ4p2Pnw4dFojZ2ysze7YDoPd8ad+fTADgNJiLSQrxofNhTn34Dv3479IyYobj/uk36A/xuwERWkyIrvIvGyuwps2cXPDtEYGs++ba4u73bAUH/rsmSJ0MEkq3eRSONUFPPjrMjUgPwb7C9D8T9N93ufqA0ED0TJawMSAatojFg59Q7x+yyszUIwNZ8hlvizt5vDx/Pe0/E0UaSbVJFg2FnTvdbn8MORf9J8c9vhx2KNBj3HaCsji5kAwsswUyJVGlEg7iKzJw67zKuAGPpP7TB1g6rRb4NfATTH8CuiKl4Cvdry8SUlWnkvol6UBWKekweHRSRpSTC//xLb4m79xzw5+Mj8Y6yAQXgmWxWpSFSQryoM+uROfiU2WfWrsgSkU2i9j9IU/d+M9yZPZBYmxCxM+yDD9mg1ZInkyhNBEFe1B51RA4cHQf2KZdgJ0piTHTg/SB7H4R75G0KZa1NmNj4lJC9fvIqjaOElM4OBBToRQ2gA5EDOHLKsYgKMJbIEhFREtm8fw9MMwNx9z9YUGI1MTOZyCkpF4oqjSGvDhOtRMK86BLpkQMAjoGZwb441xfLFdmi8KEoMUCa8vuNcGfvgcQYDRBxZA5mr4pBK3NK2pCGIg3KDkoj6nlimuhJCzAhI51jiAHMAPtj46Mha21yKGsnzm4CD2qLHIY7M5T9zD4MgQKzVo6KiYHofUoa2USYIq109pBqCTdi6ZwBlFl6flAv+1A6spdMYsyKksMcjiJ6//71Q9LMENwjpz9Y0PEkY6LoFPGxSoPoPVLSQAa9Il1Uaw5fQtz+tdw8RyfkVZjMy9kHVE6nVkQJGUu21JKikoQQ+Xa4cwCZ8jn1yirirEqT5a/4Xx29BzLoDRWJ5ki5Gno0rOgxEC/znIWXLMf4UP6D3AsNaZMYqjYckhka3ofgnkX3pJJKlOW8ShM5jRyUBmKAyqBPSUNl/yCnvHq2/RF9Af9ZIC9ZdgwMLv3HyOnxzxmg7P+RSkjl9ZgKBYpIDwvvg3BnhqLTFjXKqzSOTeQUkYOi7LvmzHtCEW5QiTVl9EueL+Q/oJEfmDwiXkQYHMJL8b85Bx0ggkoIZBJ1BjugKHn/jkOWrA7APYvuNR2ZWZWGAns22RN8gD4Gyq9EWvw7VX495OhXPL9EvgxwHyOrlCA/Ip67+enTkJOezc4kBJAhTfVNV0QDw/sg3DlcOCI+q9JwEjgym+KLFswzinADoHD7U/SLn1tNO5XfJvDfsqpyLauUIC8v2i+jn1EARfmUTJK7OylN6lK/1S1xR4xn0b0cs7JRd3YNIptjVKP84uRPRjmLHdAve/6xiHMSbKqPmoSeORz8BNr6rFKCvPK3S3cdhxFcdquJcmdT11aAKjVsrDoA9/roXrZ4w/ncQVZyimxKqU1R6TnHGfpHzy+TXynjnABe/jMx/jEtvDo4zKoqNTSXjPzkkTjcFRzuOh1HcETIy9OK9FXXGjxWnRD3jPjcGpiLMiudpbgymXwOfjntVEcKVcAriEvqGZZRKhiXHPwU/otZpYC8jHjpjh3rcxnp2R80vaAHj1X74x45/YFSjX+PYIr3YT6JFkMWbkpj9Br0ucbyjwPcGvhLiF9PPRJ8zgLKGaxlCz/JI+U7diGrVCAvm1K1HpfdJkW69Q0ZGt6H4H5xpHoJ+kOLRLkCS3UXsur5fHDp4wD3HP5Kieda6jn542d+DqqWDVwKKKcZpfLHJ1vEnf7L2qxSusJlUzqdbenaRHU73K+OVC8zX+qWOLvKR/RLDlIlv3RHTuEvh54rqec8+LR6Du4yGF2mud58cSmgnAd0H678kNJkf31WKd+A0tzh6Vx694s5cKzaH/cW0f3CaKPyLi1fyyP6Jc8vXfjKAPcE/pMSz9XUUxdvmp6Dhn85+lviLGx0ornesq/+y0pGObXw6oWujLbqs8rhP1dfrUM7pYaOVWfHvZLoTwyqNOt2vE0l8qtv1TP4j6ZzPfWcBp8uNFPLG6VoKO7c7pm4/lRc/Cnne9iep5t6Bz+9RjVZpXqZSn978Ktx6Fi1N+5tR6ot3f4E/ZL5lG7pcYBbHykJ7VLPSfBp9xx0AbnNW6I5pvDwZ6Jq2U3vBb5k4eryIKk+q1RaQ8ZMfwPD+wDcu4xUu6Jf8vzy5EWFgSr8p2nzcuo5Cz6tnoMrwWhA5ukfU67T3OZ5OLsmuGjhF0tgl7LKZEOcW+HeY6Taz/PLaada8j0pBxNap56qk7V7Di4Go55vicaX50iJhy+8f3B2TapzFZfqXKdvrjGzyuRj1d64D4vuPdNOdfx2ebLvauo5Dz4t8LgWjPq9JcZw98aPe2rZ10LZyRN6eRaj8i9nrlQNHKveP+61A9wa+C/PA56knmsh4NpzcCEE9H1LYITfc4XmxlB1tVp1bY76pnMTA8eqb73dZ5yR6njwX+7yqKkxU98wXBuMethu82AXrX5P0xDhcqhqmIu41w6kYeG9P+7jj1THCz1XUw+uFPCYmh/zdu8+0ODv0+KONg8RLtyixpnme51evg3u045UJ00915JxYyH7PBj1e0s0q10F6LrhXCuIPmof0aCxal/cbxLdx4EfVybfG0eI7erhzW+JUdy9RXn/4k951C7RYWPVl8D9evBp9RxcDkb93hLNT2grs218Jp6u9XPYWLV3mAnh1iPVWZ+Dy8Go31ti+CD0OWmeOLz3xP3+Rqo3C0Y93xLNQUWWpAjuT/OWEA0Zq4aeL8++h8THCGgt1150i7Eq+o5Ve+L+2CNVkeAuuIseQ1rj1/erBfTD/R5aCEQvPladE3cZqYpuhbsxvceqPcPMfbcQiCS8j4m7RHeR4C4SzTRW7dlG0DPMPGcLgejZx6q9cJeRquiFcEcU3EU3TO+92wj6uXuQFgLRI45V+7q7jFRFN8Z9NndnxgjbwolEPaU1Ing+3BlKkrvopmPV2dwdIUBBeBfdCnf0XDDWB/e8DimXXXSz9N6zEtmz7i51SNENadd9K5G93F3qkKIbu3vPSmRPd5c6pOiWtM+Ju9QhRTdW3yaxfrhLHVJ0S/XumukVZqQOKXoZ3KUOKbp5eu9ZmulXd5c6pOghx6p93F3qkKK7wH0ud5c6pOi26tkk1gN3qUOK7mOsOo+7Sx1SdHPc0atJrI+7Q+qQopun914tkb3cXeqQohvTrhXQ44CU7rhnD5XwLrqtu2vM6O4yUBXdmHb0KEX2ye4R0Ep4F910sDqTu8coZUjRzWmHRpwju+d1d+FddFPeCT16gLvjLpNMontw99nq7gzZD1V0B+6Ozmmmj7sHKMkyoptKKfTpIujj7lKHFN3e3RUQpi9EyiyT6D541wCmDzPi7qI7CDP9COyR3WWWSXQHvJMOnc29R5iB1CFFj6qeZzOJu4tuLA09R89MRBR3F92HeHLcRaK7MHdglllVkegOhqq6T4+Y4C56UN4JWeFkWtyZFaRjRnRj9Zvn7Iw7y5UW3QXvFDFDA3BkQOxd9JDqPs0UpCFS9DK4B+CkZYYl34geRG+DBwqOZTtg0fSKoTqXr6C6L2fqg3v4nxLdvz4FkUnkfoimlGcOtHw/ewb0xLifPFDpbguThGgkzosmpN0xB6PeS+beZznT29DPEd3uv+Q/YljJPRFNpV/nHAejzJH3XsuZhuIemXf/v4RDSEjyjGiq3O7cmtNgl1/l8aMOwORhBsj6cw4f5QcuBUAQ3kUT0Z6unUuh/g8f3L1fLbwz7pFPHiilA+Kas+dNbo1odLF3a78OQFrhjvTP5Lif9qApRckWiDuCjkYDJFNQovFIjwHwvHO7gLo+mTB5dudQSTOUWGwBrAFOKF/YJ8yLRiGdGYjs3O4bgEkGz++8df8UgC791sR9qMUuIG4QPYGUJkCRHFUmGgQ7MwMxcAyR2W0BfFg7eHTYOcwA1YOZFjZo0v8L/K45IQBEIEVEpGWqVdRvaBqYmTmGyAGI7NKM9lXyPre7nw2Lk6AJ+++g484ToBLK3ztEkmlEfVIMMzO7AERO8428grEfq8RgftzjohJUFitH7BCZsmaxjHlPJlFi8aJexh4d84F0ADEositLFXPXc+B+3lGvPnZ2DRAQAwrmTcKOrBaLF3U19uBTjuwOpOeULaw9Ban7zhtvY3zKZJcVibJQzyAwezIkFi/qYeyBPXMAYlC6GCiGCxNL/D4/7tkxCjYbUefVUeaUSCxe1N3Y09y0VVHXhq/pFdDosfPGKLgzM7D80ADYh2LBR/ReLF7UjvVQNfaMdg0Y0kDk/z1fI91r5423kT4vYD/ewWACwD7lGotXQrzoAuuxauyAIksaUKSV5v37z7mT99l5YxTcIwN/kpXOPzuYTPGQli1eC/GiusAeA/uKsYPIEJFWmpQG4v9X42zbgV4gjYJ7QACWJol56YjZp8cn9WDxCSktMV5UZj0yB/YcqsZOCSlLpIsjmPZ1bBPF2+CePWyUZN8AiMzWseFTi1eUkCLSQrwoYz1wdBwip7Fi7JpMQkRAlgZ+/5+6QHa8Ee7h/2TtO4oIiMxMwadUtXhtyCuymhTpF041sViD89rXIHLgyClXWM+MPa/mUaUME8f4vePgHqobLSlDgZlMPLH4jHgypClrrXk5k+cYUDYyvOhFKFhHObAfjH26Qt7bNN9IEXE8s/jofUqUMLJKvHq1WBNT5uxuhyz+KQ1Fr7XqkWNgRsF6OM6LVox9KizeJvtehBqLz2K8SijrEaZXIj4yp5zd7cMd1qSI4sts05PXHJn5jHXdy9jV3eB+ZvHFS5wZnmBIg8wLEe+Z2aWcz8QByOZQFNlI9ALblsTAKGqOdax3NvY+u9e9TfsdyxZfJT4lrRI+EP/sGTamnlOf+rR8m1LSUJaZkvDkiSaL67GoOZZRJTKk85pdF2PvtVXj29Rf9GDx7NkcYnzQ0Xt4OhCP50Y+utS7lL0Lx1uldPQeYMvE9on3ceAYkMV1Pqk5AkQqIdVvRqbPVtRvM3zfzOI5CezZZK8xDUSVxRqVDV1VhvxzFuc8O+eyKBMDHWcEYyB4JhvZ4in3YcsSTN7siAPrUR1YR5v5dlX7o8MduvvR4gNzEnxKYB8iB3UM8iohFMg/Y4HSO95tvUuzS5FPFSJyyNo+PLNlPN8+bIcEEzmL6wdfV0fWqV03VY/tT2+HOwCC4RiYTOSUUM5v2dC1QD4rUD6VyXvnnHN5jjE6X9+YrUzzAUDcscVz7cOW23qWYHAS1xXpA+uqdWA/2f409DlUYzzcdTvimYOJzGzKo3NmFMjnAxaip5l0jM6tebfNYE+MPrq7ATy7AMAznmcfthgYma3nCaaYWQv6UIfpVJXLtj89d/dgboI7c9ut+ggUuLgUdCQ+X+haFCizYctzIB8dr10WZMjYrGOIcipiICbHAcU+bMmToF7Y+jHBRAXoQ82x45wLKSDUbG6tJse95jdEdOiyV0THF11aEE8H5NPsRVd0kj088tHlO75B2YSMJY3i0HFmgL0jdmm+DxtKOzo/MuqhsPV8oc9/dRbXUdQcu86okw612b3rKK+Hu5+NGvL/rTsQnw9jTEF8seivKFDmMzAH5B939Orczq0DAGMTkxgq1Vs5BjAROyIXgDWyJTqPPC4tUC/ZetBQuojrRc2x2w3N/IHP16V23rvrredzXPk9MRZ5tMvINeuKy4gvkNdFgTIlXUb+YUev3u02ux8AyxVZS5UGGYJBTInJKVoHxDVAzj4g74fX9QH1wtaLBFPKqL3W+JAOZ5OoIbuGk+Jed2gCM/fZfziLNZGDiYGZUCpQZiZfQj4fvT6cy/+6/Wa3BZS11mbefnIRLLMmctj9IK7V+uF2Uc57PPNxaQl1hFKCOd7DXq5F0Ig186idm406u3vtoQkM1WtTyAPxmTMcCpQaiP+tIJ+PXh9s7jU6t91tAfWVLFeU1E4kEWlWBOAHcaMX9EDxPZ8vLY1LC9SZclsvjcOGvKGJzkw2cujOQfcwc35oQuQA1fdg4XzoehjNm8LkK8hnV00Xc6+Pgjyna7cFYK219mJZ3ZDSUAgB/zbq/UHie456DFmPZ6myztm0MZ1W2Qbcs2wJX4Xv2G282DfM1PyCEPq8V6pD13KtlopabQn5fPT6WO0G0e39GsDy6+PTXAnlymogYh2w92tKPx8kqxfzpaVx6RH1cedQFJ0X3k92Xp+oEEn653QX+QjQwHPjC+SLmThTQf4wen2sdgPnN7sALFfLVXK9IyabL1kHrNWGfu46zlRbAyIfejyjKqM+6gy50meF93i68/p0lZlY2asscggYYz/3Y4Eyu5hH5A+j1/N2gztG3rtN+g0sVx+fZBv+rgGA+H8RN0T3G2cqzY3l+dLjuHQaQ1KkA6eVSmQ82Xl9OtwDe3cMN7/Mod9+rBcLlMdXpSmPXgPVtBvcba6Jfr/bAYvVx8raxr9tgBh5i387nfA94n7W3FigHkN5XDpJ3FSkdWDwcVk7YvZK0TPgzp7jkc/oPKAx2i3KTb6MfD56Pc69ltoNVP/61tTj1K37gVrZlW1TTDdADPEbzmzN3VUjY9H6cdLcGP+rix7P0u2Y4KVLADw7Pszfxx+OSk0fZmLArytetwRCdCm6/+JGky8hX4xeUdduUMxe3Ns59dHv3Raw9su2mzoykS3rEDf0eW/2Hh2Hs+bG+N9ivvTkZTtBviTS+HXuP8WydiBmxx1MfK7qLwcguv/QcRQR3Q8WCUa/QyXk89FrbbtBMTcd7qy/itPNHvjz8UFtJ0qNBfMG//y92Xt0jjk9bW5Ux/nSGYZSBtHvfo9Tq9H95J9jStxTxwHYbw6/xei4AT4n8tYc+fxFGrim3SDLNZ4+7qu/Kvp9+g182lXrtgBl4yr+fmNr7szenduloaa5MZ8v1dMXysgQkFI8LmuPKRDZdTytqSPuv845RMD7A/86Bvwxn2ayi30cvRZzr6V2gyLXEIX76q/KzH1pVx2MQJkP5p9wb/bu3W6Tck1z46GJb/JygSLz9/t37SuNM4Gc67gmpiPubu+4vAhc6cgAEjvtQsti9HrebnDINQqKDp4YA9+4QJmZ+8IuO732TOTUbm5s71n144hv9Fnfz1lz46FfdfprrehzB0SH6g4E7Ew3Y+iG+2+6dT8nXWgxgIxNJr89BIPzdoM81wBxrUyGVt6Fo8rXIbsf8azZZ7IblZn7avXZ7cKYZBV/vye095pLoDQyMzmU+EI2OsyvDafbfC3WaXPjjKsRrLMbDqBqD+SvS3yYDnf2fguoo2FFDopY6Zn2wTpvNzgWxeIm8T/vRRUhVO9Dxn7NAjB1BasBdzK6XfqNP+aj48m3ygZOga1JqHcrAV9bbFO7wpnUf0pPAccQQ344bnKoMOG8uXHOhTeK6J2VrjSr+IB9urXvE+K+AxarMu4uhVZznpFdaTcock1MgX/p1uoYU8+cMsoXRuXJ8ljGOvmDi+Wvno9CdN7tgU+b2I7fbpF49/f7n3dJmvRE+uruWjWXoMCdq/9ekSWKBJ9u9gBUMlJzY9+7rgENZZMS7rsfbGzaZYVAJ9wjpwFYrewhQUUmva3pCJ4B+cPyGWY20ewCNjaNYN6ngX0o1vuXya0D4TLS1ysN5/+uBEDWPvDHrLov1jB2lQJbQ6XO93O4ryAdS+S2fBYU/adk+nn1wxCTZdJxl34DyyQZp7lxyF3HYpUcrjtFhx/8ptNVZiLzD/6Yj4q7g39iRJj9++cFm3wvNtL/i1/nfuFTn1cRfDnMJITy7ownf3DNUto/Cof993263+2Azw/T3QGVWSZ/v//tdOKszkk/Y/Qa0tc3ZKm5BIDRiOnpE5ESWaaEotsDy1VibrxBRAjAamVK94vi3+/IaRf0uoWZGIHE2kQfrpmnuPuJzOEmj/sh1yQe++/Iu38cvN/WGJm/5O7+ys27Nl48exTyJ4CI2O827gd/zGefATwlqxRwtAaS7EzDc7ivIR35muHVuntacXcAnO3ox4nxFNNvLOzH520PoYjMAX/Mhy1ddv2bAsxdjlbthDszA2RtgkOVnby3W6Rpx+Ncx841TNF/Y6d9TI/2Vdp287iH0ymj15JuegX3mkch44EAv3HbnuZe2HvckELM9oc+h/sa0o3bbfFZCIveH4+nLlU/PBPRf3aAXa2S2x6q5T0H0Iet4O4THbjTRsAd6+6MReUQEdB/POnA3ocbXguC8Wz+fse1Ppwp/p9QLZhy5UZeufunGLR/FLLpdKOjcxv0NffC3n83iDFy1hmSdkP6yji27hLEgOPx1Hkqy6td3qv/BCystTdeMs7sgSSpFLrI0Pt37HSITcfsHqBObG1Byfv3743STJmRz91h0bhKqoOv41nepwPMwx905Kb2UUjzc28jr0Nvcy/sHfsNYmROL8B95aNd7wM/uQRFp2kpnKmEcNirOQZAGXvj/Vojb1OoqtNCJQmhW5DuhHuoI4aIEN324/2m10MZQ+DMupZJAqrOvuUJ52xgWjtyOwGh5aOQPwFpQuwDsLSffafeKFnxT8B+4+GLQ09CB6SvzSWcXYLi1VF2MSJENtl+fjGAiMxt7y4i+x8sTgMkEaHbudndwkyoWaVHxgCp59teDxCRZqWhKDGJ0QQuXQmmC+VDvsbz9YBcw1sMSsds4cuf1dJQ70d3ab7+F9jvix96DrfqNqy45u6m+gOzuYgYfMqUMitiUHLrxQTsPWDPir9KdTzEo2tHZPif02uZde+wv4MVlkrDJIbMJyldeeyzyZWaSaWzWZcaEFo+CpUnQK0+Pvv3VVDyhaK+BEV1cHcqGpWv0OklKLoKSgNRRRpgMj41nl24g3UzMU0ZKvmk2i86VZip7aZX9Pn/EPnWaSbb2my5IrKUzUXw+dDuDISrFb2rxW1T+wTEFDEQ1Feysv1bopUNv4xttizO6Dq4O04JXPmHuTuWnJOUBjhyanzq1bpIsTfNMvyDxdncvYLS3T7aWyeegJrVgXZngM0H3/qKBGCxspYoX09BVy2s+gcXqgFdHoXIBmDaKAX1Zb+MHfBlFpZXiN9QUCujzxntOuFb/sPTf5iFvrP3HoEUk/H0u+1Y254iy+x9AJmz8TLVbIsxYpip3dpDGXr/+fU3rs1k6c5+UVJDgrpEgLqGRrfGlBg4huh/v4Gv1gv2LsZvC8SfAHxZ0qpms9ze7Tw1bwOYC+8YjpxqvwXzjb2M2QHJCCOIbtNMtVt7KFrtfiKnt90OiJmh7Icd8QgMgunyKDADccffWJgv26lPr0YW4N03/pivbG3cMKR7XwBCtH+/b+1lkdMfLJIR+hA7hRnUb+1BZID0tg6QXRFK5qqY1TwKHANi3GX7nw596JSN+49vkLWkb7jDvbJx37W2Pb685wCzrMFdQ09XmYl5+eP0zWtIB79b3fKSZJPMhm6YMQkGv15pkBrhFaNsqrNX522LXdYZ3LJJJHtveiC5mN86fLZFt19bWxFQlLzjl9Nw8yuSGNxWKpuWGeNjKK00NN38GxHpG4f3yJsUipKkxtzz8eQUuGeH39aWAj6AlN0tr0g2yaxvDEdWvdLjcHYXK80zL/P8c8sqBNdMqWaWoBG7zKsuukFVzzstSYP3o5x82Rd3f+GKzKwQAT3Sx1C4cCLRvBmNsg6aGwZV9sCqNstkB9NOg3sMAaqu3rtI6B3/0hveGlc/yTz/Y4c+G3VekEa3ezkR7sYAzt/u5kbeMBR91hVJuv6sLrgHXDr8iRIDpKm/2fNfP8l8I94xTmN452A6ZXg/HIN8kyzzjUV9lxpR7GQIncJMuPRE0dJq8M0cwDvvvmsmmW8DvBory3QNppOG99vx7tkDn2YUK+sUZjhcmM1TRO/4TW9Um/HObRzqJplvYEWsRgTtHsJMVojY7jY34j3LMqb+za3Ojz29qg519yun4WSN9j517ze4HKl3a7cdZ5J5MO0AMBLw97KDNy1Jh38bBeAWS5qKLKOvgKknwP3aaThZ0/v+BpNv0aV+7dbAn+Qessyl4lU/W413YO5YJMn7N/a7CIDm32W5yDK61tzPjz0dDfcrp+EoMn+//6U8+9aG0Tnn3DoAq+Ud4H6xePXIIvr4BnbZGyeZ3T+uZJn6Y09HCjO4XGTLtqxM0zSZ+9F3u61fB+BP8mlvT0YAxjsIuGswnS7NmM8tsAuIFnHmAVJDljk/9nQ0d79WZLMu0YHn7pvxjvMhlFot72CgOkHqjuHmX2uRfHr+AfYbMGKYN8BfyzI5jNMMVS+1zGS/2Jj373/zdgHH1DvndlsA6iv5TO4D9/A/I9HeOZhOJrP8CPgB9msLtrMG+OtZJjuRb5owc7XqoJJkCbg5V2h7Tv2ac9rtl7mLSsaY2aNrMJ3ubWUZUCngGTHMGuB9Q11GA11aIjuFmWtVB1omOrCbb4W2d+ycc2lO+633/ZkEs27BdDKphBFIb4G4ZjtrgOfUXc4y3WeeO9Xdr1UdVJK8f//OtkI7pt651K8DAGPt8OVD96c7KvAsLOCALRB3Yc4A/5u6a1mm88xzB9yvVx0U0cf3bCu0o0v9mrN5vuWKvoYvH7pH3kn/3MlHMQBpKBdmDvC85x8srkyXd5x57hJmwtWqAy2zFdpzpBnPrggyWK6sfUraxx8MDOKdAUXrMG+AZ94BK7qyy0gn2juFmYstM9kLL7H0EzmdIVV4x3m1HcrajxU9L+13I0OAcnDpnAH+N1uBfKXT9bB769i4X2mZyX9zYrdz1Gay+mMWZNRXslxZui/a9VPyriwUIRuwzhXg2XMA2Svr7VWGph4d92stMxnuhuaozWSxPTsLzlh7+72YT96Azwk7AGWVhps1wHPqAHulxNx1bqJL3f1yy0yWZmiO2kwptitr6Ssx90T7uElb3xvvGqRnDPBZXebqhqwd5yY6hJnYtC6tqM1MaXDl2P6VGGsTc1dQNLwBOwPPfE/fzoDnDPB5XebqbiqkA8IUYYazw5Sv/OasNjPhQR7l2G6stfbeBqlNb8A+P/L9nninGQN8TNPdpTXZxQtHo9OW1+1xZzRslJ/XZvx0aaYc25cr+krMnQ1SR12ZfS+LVW8W4KP3DXWZrGmmgyV0KkRm+8c31Ga2k6WZamy3dxdkMOrK7LtZrHqzAO982lCXAbTuZAldCpGNKxeMob/fvzxRmqnG9uWdVtvjYrxVJneyWPVGAT7y1l+vy3S3hPa4BzSuXFC02mGiNHMW2++t2p6Pb8ZbmX03i1VbBPgp7oX3/ht/kiRptIT2p+917JlpuAWGDLD9mMDez2P7PXZAjrkyG9li1XvUeYCfItBw6oCkYUkmAV2mVTuEmes9BNkvN/T3+zdNR0fxAWL7YXwzIu/3mGXqAjxPEGjyZsjENlkCOkyrtsa9sYeglGacHXeVdEz9I8T2J12Z3SbATxBosqJ70rBGTamJ3L3VDIoxBkidH3VHguiy3H7fsb3l+OZpeC8HeB4/0MSsGbJxqyxSQBjf3dvNoBCZv9///NaM+M09O+fuPrY/wBBzugA/QaCJadpYdM+udpdtktuHmdhmBkXRpwO25nO0PrE8yNx/bC8M/v+8Bu3VAD9+oEn3zUV3FBOfrU8G7ODuTT0EAACbJn+//43XJ+b5GGTuOrYf0ozCy6gc4PNAM5bB//p031h0n9Ddm3sIsqctWaXAxo5Ti4yp50OQue/YnknfaSll2gBPx0AzlsGnqf/BH0oafxihyzxTN3dXjdaljEnef0aqRXpOvUt9sUjvAWI7oAO/EO9ZgC8FmpEM3juXBtBHi3E/dZln6uDu7WpsZC39RO8S6NrTmDtUgtizc/n660eI7YcP/v5KvGsQHQNNZvC9q1PZKeYU3X7ngKTZ3DvOM3Vw99CqxqYosVukLoHm4uHLCkZdLgHHAOajtRt797E9zzJ318M4Q4AvBZrM4El3tLmYvxMzcNV//Nb94E/S5vShTvNMbXHPPkebX2+M+fv9zzv8J4DpgPkh97fgnpkZkbmwdixXdPexHbjTHsbpA3wp0OzYRk6IQNTmRhfXqvBnjiH+V0M7twU+2+zp3G2eaXR3z2uRG8X/CUfM1fFxP3BfZwDZU87MHJmZM2tXWY55hG3Cxu9hfIBCTznQwDMnnohIEel6b4uH4c1hYQbHEMPxP5DfA39Mqz2dO80ztc/uEdCtAolNk7/fv+vfrGHqsN9Z9mYocV/3rogcgMjsAiK77KHNgsxDxPaRS+6j9lfOFWjizpuEoMhqqq/lHcw4Bs4gOXDPPgBQ+vcb+Pxod8u7VCJbh5nYqg4JFLXI33VeUcr/kUpOKKe6R59jiCEyc1pcFGXtYwSZ/LuNeODGA5V4ikDj0qzGQDDkiag2whdWXgohGeaVdXhL22pP527zTO3dvdUsEwAos0z+fmdPr9LR58dP+iLMHLiveXyYgaOvZ9ZuHiTITFDiGb2/cupAkxk8mJESJVQ/2jswHTk9/U8AZ+/IhV223NN5CndvOcuU/f5klQIxUJZkQ+blh29UcI+afV3ZhyLR/FcX1v4YQSZP2iMeuNG29ntHgaYw+KCj955K3nZ6k6vuXrzLCKCM+NWq5Yb9neaZOrm7auc0yiyt30IBhBgOjTb5KOTIfXrB3fOBLBRl1k4PtiXeaAdutK0O3E+gIXJEKefbrnPJ22pv8mFnHjqMewgx6P/ij/loW3buMs/0NoXTUPLp0wB8JIjp4StSNZOWcs7Jb1I6e5MYeixrLza1Gsnd29d+7yfQsCKnjA/ZZ2e6tCkGHy2tOqJTpHkN4NMmLY/a6jTP9DaF0yiztLtvKGM1m5MXWJn781dQ/pQrsqShLD2atXfrvn4udy8M3vgUkdP8RnMtoGfDt0PqIfz+2+qFab8VYpd5prdJnMZY//GtF8kXkJeamGqCW11DMREAQ0SkiYjMQ93ujv15TbS3rv3elcETW2Y27EPF285ucnX4RpTZPWG/zlpR2v5KdWt3BxJHOkAZXTzdh+LTgfvjsLzy4RMCoCyRBhE9WO94x+7rBovpUB24J4Nn5hCDT6nkbXU3ueTux9kYpeM/DdgObTdd3qhv0ziNItIhQtkisByev1LR1Vx48CkDXekHXCjR8SS4Rt7xcCtflaHAYDIxMNOV/FGZeimea8Lv/4OCstTtmo/r7h1mmfKHVGsgMAEmj+l8Unw6TqmV/1nG+OP5erkqNtL8ULx2sOd9v+MIHJnD0dvqbnIl1RynHPdZseK9/W/r8EZt7e7czWmICDEej41TxReraZg4+/AP6euH+zfWWagB/LhrowgU+FKmvto2xQyoTqeGdnijtsS9yyzTEXeu2S3ywP2xHa4axDQeWJSXxcb4EjzyJk038PhYv9bl+k0OAapL91GXN2oXd1ddLr1SQAjXP6bB00nReIX3EB4zzNR5W5cIFzpONnR4oy7aunvH+WxFpMH8SgvZ8lwKhFE63rP7jldTjjt1or11KbIl7p1nPF4UdyjS4DTc5L4/Ce8x28a64xt1THfvM5+tdYedWZ+Idg0epQeYve96359BzJx5Zcc3Ko+Ie4/57GKs+mq3i9Dp9JQx7/uL4p4NcMKYYab7fPaL4k6k8etH+dohYGFeDneE0K0m0ul8ppZhJnafz24uzTyrvY/ylL9odO/ztfOJpjHdveMs08uOVcmYcZ5ywb3LKHFcd+88y3TA/fXGqqTB7G9RoXgO3rt/baVbzzN1cHfVcYJPj9c+8mi4jxDeZaTa5aK3rUS2dffuqyZpxPaRR5LW+E0F9xm/dod5prbu3n1dDXU8JepZwjsRIm+HPueR05/O79NnUOfCzPju3m/VpHrNSqQxgOPhuMtItX12bz3P1H5Wtau7K60ATl8vvJv3ESrv7D2QJIJ7u2uuW5bD2rl76LNqUpFGGl8P989k+FstpulrRnfP3etRHeaZ2rp791ZURaQR3QuGdwOkA99qkfnnFedUmX2Pp7z9PNOi3YdAj1XCOtH45TR9sTtmDGmw94Mec967V4zuv2kaeuDefp6pg7t3fq2rD8D5V7N3Rck7foelmcjpS0Z33vMPyHT92u3nmVpm947rqfIaBWmwcy/XR0CE6AaVImPKP/iTvFqWiWm6A3psf9u6EtkK9xD6bN62SJJ3/Pp0lMUOj4S7MUA66K3G+zSAlq+GO3v/gwXZzsbaeoqnS929u819ANudfzF7V2T+4pcHhPeYpnsgIftaFy56lwaQpfebunsM6LU1Jy3pL/75bfpquH8Soh+QZthnh4q+mrmnzrc7Ovgsu7edZ2rZMxP6dOctktUS2O78z2vdNksG2A6ozXjf9lDR5zL3ffqNP21Olzx3GN1unqldITICfXY6MsvkL/4NbyB5NHs39Be//Uvvv+nGtztU9MnMfbNvedzembujZSWyVZiJ6FGHBEDJaglsBtagHzDNrCgPoj0Hqvzd8lDRZ1Jm7u2O26tz9zaVyA7TTN1frcqY5H2Izz2ojDFA6no+5Vk57vPV6jK/mbl/9NniXOuWxze3wb3XnGpm79YO8rkHFZH5i39+6/oPVBe9XO6hs8yev/HHfPYZoLc+vrm1u/fqvVaUWCB1L1aLVPS5BLZ77jNGL8pxj3aQw9CBavZO+zDU74q3O5+pnbv3PgHOmMznXsze7TL5i3+p67Nk9VCOey3c83da0qv6Ou40U/8zgnKfe7WpJpVYAzjnuk85DCjHPbS55+802298TscjTYfiPugEuMznXs3elbGJhnc9vnb/ctxjm/ugd1p2PtNIQ9UhJ8CpYqrpteydjHlHdPvOXzu6Xe9y3EOb+7B3GrWcVm2V3QecAKfMa9p7knwAe7dxHb+28653Oe6hzX3gO400gHHCTBxyAhy9qL0v6S+wdWm3YqR3m7R3Oe7hzb33Oy3z4pGGqn1nmV7Z3rN+oX9+12m0Gt1+N6Ac9+jm3v+dplpuWdfisJr+s0yFvafA1nzySxmWWVq/xUYtOixFi85v3c8Lm3v/r60BoPn0vbbu3n+Hnxe1d0o+7Tt+3T5tH9/Zbdz2lc2dhtDO4wxVB8wyvXB6V2b58QHsXfs447MoI+beJ7y3W63a5uS9AXXIg71///Nb81IzJ8ZG//cbG7WgtNUXj263cT9i7j3De6vCe7O7D5plqtr7z0vdRWvsEvh1u00rf4+ON+kWWFox9+6ItWwjaJXdh7l7kd5fbZmHsh/2M4szLXiPzq3dGljYpZj7ZO7epjIzYJapXJzZWD/KadKPNFr1/IOdBoCkkfad2wVgtRJz75Pd202rNuMegaGHNytjkvef3zS1L3UjlVl+hB/ENQDEqzVlz2632f0AS/thX6s5bBRzhyIdEBrttIW7x+zxGeRz1tJP9M6+VuOTsZH9NuM9hivPune82+y2wJ/VMnmxZR1jmHvr1aptwgwPdXcoSuwWqfOvNdUEy58cvxHXAFvQBduOqXfO7baA+vz4fK034HHNHg0kTIcW80zNuDMADD1GwhiT1SJfy96V5VX8CYhrxACKdfWtyJz6Ne+2AL7syr7a/gMD1uyV1HK1apsww8N5V/TpXrCTAMYi/VoHxDXbaCORqm5gEgNHZpcvBFnaD/NqO4cNWrNXTjOtVqu2GKqGYZOq+Ws9TV7R3mHjF7AOiLsAZiJNVBqzeubA7FO/DgCWq+Xq5XYOG7Jmr2qobVarNuMeAAxnVL1moxiUDQDWAdivLRMlREylHMOcMnuX0f7x+WpRZuCavVIxBK2mmVqEmVD8uEG3/dBJ8GL2vrDIefdMljyZpIS748A+24Znufp4ueA+4jr0fLWqHhxmOGCEDa1etA8YMAAAlwLRM2mT+LK7u5CVz5S1Hyv7YsF9xHXoLVerNuKexf/hiL6svWe8k94CiN6nfKxHxtTn3QXqK1mu7IvVIEddh95utWqbunsYhfeXtXcYAA4q63uPO+WPuB8KONba16N96Jq9Kl86AMPDTN/tf8Xey7yTVpSfQhhPl6+SsfSVmJejffiavRJd+jDMHBZm+m7/K/Ze5p2hHHEaU5R2qlUaUIlKyFibmJe7KqM0hx2uJemf5r/Vwt2HLMwWe895JyhiZ6LxabnKpSwlMImhl6vJYKzmsKM0D8/uAxdmi70XXCtiw56Yym9ck5AhIqIXpH1Uc2+5OLtNIXLIwmyx9wPvzMwJuwruZBJSRC94PcY2d402TTMtCpFj9BCIvQNEHJmJw6G1g0BEROoVr8bY5t6uaaYR94AxeghO7T15xRsMgvHV47QrHTRi7sPGqsjXZgwKMyG7UePa+8/7i95kQ+W5EKXpRa/D2OaeETq8RWykHoKKvfP241Vxh6KXJXxScwdRix6xpp0IxuohONr7K57FJ5ra3PMVGU3hvXnjjZF6CAp7f82z+ERTm7tCmx6xRtzH6iEo7P01z+ITTW3u7XrEGsMMxuohKKLrS57FJzrBamxzR1Y/bDoovtHdR9h2o1qaeM2z+EQVudHNvd3WG81hhsfqISjs/SXP4hNVPJS3o5t7q4Pim3AfZduNil7zLD5RWd770Y/kabX1RnOY4ZF5f9Gz+ERlplIHJHbUvV9bdRE0193Ha5nJP5YRe39xsXOcnz07JlgtugiacA8Yr2WmGEGLvb+4uXuf/mCRJKPOL7fqImgMM+Hwo8TeReOYe7rZAyszcndcmy6CFscZhLG7PMTeX9zc9+k3/tDnyFi16SJozO48/hEEYu9i7vj8MO+j0x4H1t1H7hATexcd+wfGpqpFF0HzNFMYn3exdzH3CY4XJI2mvTcap5nG7RATexdzH71/IPdQjUbaG8MMxu0QE3sXc5/K3BXpxqaZRfsHR+xddL/mXkRuHoR7RFQTbAsh9i7mPgXtI9TdJ5HYu5j72BbaommmcajKatyGSLF3MfdJzL1V00wD7tN5r9i7mPvIRAGDW8RG7/8Vexdzn8bcQdS4z0zjrOrY/b9i72Lun1OdL6iaesQacA8Yvf9X7F3MfZqdpVr0iLWqzEzz6cTexdzHpj0OnGYK4/f/ir2LuU/jn809Yosbfn2xdzH3cYHSaOiaaRqqctCY6tOJvYu5j4lTC06v4x6n5VDsXcx9TN5Jh6ENwAEQexfdv7m3UtOs6iTt7mLvYu5TSDcevtcQZjBJu7vYu5j7dL9oSJhpOwYQexfd3twbO4AbVzNN0u4u9i7mPgFMzR3AixtfBrF3MffxeG/sAL417mLvYu6jWWfzX2mqzEy0ukPsXcx9ApYoDlreMQOCYu9i7vOpsYkAEHsXPYS5D8Z9wtUdYu9i7qOj1Li+4zruAZOt7hB7F3Of5reF/mGm7YhX7F10B+beuL6jcfHeZKs7xN7F3McGqXF9x+IOrofYu5j7SLxrXF/fcQ+4i72LuY9im82/oKEyM+ViJrF3MfeROSIdBuAe56JP7F3MfSyFAdl90sVMYu9i7jOroYlg2sVMYu/Pb+5udycTqi3CDKZdzCT2/vRy3t2RubepzKg5nkux96eUd5t7MvfmHYAVzfJBxd6fdJy6281o7noY7nG+K1PYu0uFkicap27dz6zm3rAVweJerkxh787/CCbPY+5uO3tyv8b7291cG0pWKbA1pLQWUp7E3Dd7zGjuGk1bETS7u5rp2uT2vpPR6hOZe/o9p7k3b0XQUHdnNd/VydK7S2W0+lTmvrTzJffGrQgWfVPQVPYeN2Lvz2TuC7ucLbk3/56mFrEZ00xu71KMfCpzX61mrLk3HkbW0CI2/VLVM3uXuaYnMfe8feDDJvP+3t64B8ywVLVq7x8a//zGib0/vPL2AZvYO/pQLeru89VMlVkaC2xd6gSXB1fRPrCy+o4+VVPdPfzPnDMElKzi7/c/v9OUCDEPPk6dtX1gFNznzhTKBk6BjVoY0sLMQ49T524fGCvMzPpxEpv8xa/by2j10c39Bu0DD4c7jF0tgb2T0eqjJ/dZ2wceFfeiGCmj1UfWb+rmbR8o6Hk03A9zTdIJ/MBRxu3czO0DB+CvbxL5dm+XSpml9VsZrT50lEk3m3nbByoPW9CP4+6g5NO+49ftvdj7o0aZnXcztw8cskwcuLxj9teRWX58AHu3kYUeDxtlduEG7QMtNom8GmYihxvkCWOj//stCz0eVZxuNt83ah8gHYCeYWa2TcROZI1dQhZ6PKy5773DTdoHmrsZG5Z3hBukGSj7YT8Bl26l+P54cn6zC1CrW8wwNW4SeX15x1ybiNWOVuNmlwrvj6asNQw2udkMU+iJ+3ybiNWPVv/5nZM483BRZrcD/nzcW/tAi6Fqy0A02Wh1oxak3oWhR6Ldb90P1MreV+NvS9zj4jZzPZZX/BN+Hb1LdeaRxG7jtoBNVuYubapxS9TbSNmlscDer2Wy6YH0e4wy97le4e1OL1y20ANrtaFUVno8TJRxG/cDfN5plLlf3POFHnFDpKR35kHk0nW6BZb2TqPMPfbMFB8s+bCf2WSTVCMfQ553fg0s7NLc6wv57W4vnkk+OX7D0RrqU1h6ANqzXpkbtIY9A+7KLFesQ9zSQuL7gwT3zTewtPO3hj0B7jAWKW/wb6M0pPp+/7Tz2jngz2p5VzvLPAzusHEVf7+xd1pL9f3+vX3t1wHq8+PTasG9V5z5YP4J2GmQs8L7vQf3dQCsXdk7Tp73jDtM5PTrfxHXSoard057ut/sfrIJJgvBvSfvyVf83CJutAxX79zbt7stoFZ2dbdVmfvHXdnwG+J3NlyF8H6/wX2z2wLqK1mZu75L9407FpZt/AnYOy283y/tvHYbAB/2675pv3fcQRb8tQ7YaUB4v88kw1lRBsvVh73zisK9465s/EL8v4hrAIhGC153l9s5K8osV8uVfYfgPjC+x8jbjPcYpB55d7Q753Y/wGL18Wnu/fV797hjYRFD/EZcA2whvN8b7WvOhqn3XXF/FNxhYjZcjWvEAMhBB3c0SE29WzuXAuor+bqD4K4fH3eYfLga12wBkgHr/QxSU7926wDgw37RXbx4NfOD465s/ALWAXEXEK0MWO9nkOpcRvtdFWX4/aFxh7IBwDoA+w0YMUiguY8g41Kf0768i+CukW8F9tC4Y2FR8L62YCuB5va0u9Sv2bkAKGvvpCijtEa8ttfjY+AOAwBwKeAZkS04IUHuhrBz6p1zLgWgvpLlvRRlFOHqBhoPgnvGO+ktENdsGRRJEvztYGdO99ssyKgva+2dBPdGC3wU3GEAOGALxB1bGE4CaXH4W4wEIzOnzjuX0/6VmHsZphLF58AdBiAN5QLgObLnhIhIaeFvXtiZmdmn3m8BwFj7ZZO7etHGp8AdBgwoWgcgro2N3iSKiGQXmrlh9ylzthuKspa+rH2cusED4Q5DgHJwKQDPTIkjS0RaLH6uFBOYPbvAPmVkg1RjH4n2h8IdykIRiFwA4o68IW8SIkVaSYyfOCEEBnNkdsxpPnFprLWWHon2x8IdyioNlwUaMKdEiSdDmkAEMfkJbT1yiIE9M7tiHme5oq/EPNaM32PhDmU1iBxSHwBE771JGNmYVZEGxObHBh0Ac1aOCfEIuyFr7Z0NUp8Od8CAFSni/FBtZk8qISiirC5JBECcfjzQgRiYmRE5PRxJTSYxZvVYQeYhcYchpZV3RJxde2Z4giENIhSRptg1WMy+F+Ul0MGIHMA+HFhXRAkZS/bxWpceD3coqxWRo+OYiRkpaZVQDro6Dl2phLuwf3EUesSdS0NTZIRHTnFsq1VkSZvEED3gSpu3R7xBRrEmdmyKiljQ0Xt4AmAyX88zTTXVCPs1gCOWeggzyg//MXJ6/AtB57ATWXrQCY+HxB1EmpmCT8n4wAwNRJU5UEoagCo6yEpnIVxg/4W4LzCPlSZZjuHQRHj4kwroQFSAhiJtCtYfc3bv7UHvnKHATIZ9msdKBYChdPQeQOb0R7O/xn7Z859viMulftiC3jLgQHn5T0Z5BfQApaEAIhjSylLywL0bj4o7FBFHZracUpEuKb8/oMM9TMu417Ff9fzKwTiPelPLhFdgLjCvrm9jHy4EGyidtdSqbGSkKMmc/WEf/ofFPSOVmYOJzGyyuxY55AcfZ7PchdlfY/+IuKrOzlYPhbpn+CuAV+26COPlPygDfgo/sh9VAj2/VtnkxkPD/ti4A8pQ4GzCj5mOL+PC6Q937xr7Fc8/3swT9k/gv3Hkrw42q8RWCK/E9ALzs9XLx7KLPpyTfgQdxawG0aMPdB4bd0ARZe0c2Zs6sinf16PZX2G/7PmqskiqZGTqrC2n8oezQFDy8OpgswJ49c8OYfwEcy6/JFH3SitA11nee47GpEfHPSM+7+o43Himmptdz/6J5/vyna8uEKy8xauRf54XfJnWymDzBP6TL33u43Sy7qf88SsZr/iWT9OR9AS4ZzfQZO/3DImChtzsG9g/gkPV97yvhJmT1bHHcDMTC2UPr8aRyjc7I7z89VAz+1b9ZicjeCI8U632SXDPTb544Rd3/CTG1rF/6vmMC+xX4a9G/llOOi5jXB1sngJeCW0of70c84vvrdP67LNNSrzhuUQw5ZHcxSLFgf3TcEu1Q7hz+CuR38yDe3qpmlIG/JRwVTc0uTwqee7Ztzc8o1Rx0y6WoEuz5Qb1pnnKfhn+k8ifzu3u1U9zAnj1ZXNeeLpWc3ryOeY3PLUIpraycdoLVfzHSqw5rU7TBUM9Ge1OGt9rqymnaerCVPIR88eZURDcR2a/btrxnP0T+E8j/7Wdq0Z7ZVU8vFoMqqapi41CxR+87HKAN7yoDuzzpYreSWcJXQzSp6PdCTOavlAnKtv1lTbQl1/18oZXV9nzK5OVl/sGTyJ/tQ44ocoeXqH4hGNpdBbcOw1xz9g/HSiWI39ltDuLu5/N8Vbr6EK44D6M/dMulXLkr87hT/gaKnl4dbApgAvuU8JfjfzM83yG0keQteeC+60iP89RmBEPF9zvD33RPWshl0AkuItEgrtIJLiLRIK7SCS4i0SCu0gkuItEgrtIJLiLRIK7SCS4iwR3kUhwF4keXlM0AJ+1f8taBNFT4h4D1yzukRNPRU+Ie2TmcLZ0s1hHTCRGL2ofDKZAZUzcPTNz4LMNOlE68TQ7B1J8XlSXCyrBYApURsTdO059WrftyuHE09zoiQR5UdXRy9vzlzLByIfjvI1Iu3Mp+4Aady+deEqkNCkNIkk2YuhAZUv+KjrFWVAjYvI2Iu1rdml+cGcFeCqdeKoSAhSRJqUl2by2o+dHFecHrjBOgkGGiiUa8XzutxFpdy4FwKfbLwPlE089ZT6vSFORbMTnXw115sLQizBQHJx4kgkME1kCJXeF+69za7cOmZefHmZROvE0M/qUdBZtimQjpcoXii/MuaNzvsF+CpQ3IK9kgpQssQGp9zvCPZZop7PDLKonnnLm8ynpItnocqlSmH9iV49ZnToyh4KLkqPz6bkMrHT0TAnHldL6fnB3aU47maTG3Y8nnuZGH/+bRRtPxxFsUaqUcPOkUT07DJQjhyMMR0fPD2g4onPIBN4vgS83Sn4fBXfvdn4dAGUTOuST6mOdn3iaV26UBmI4JptyqfIYbsTpn6n4EgMzc+Z7B0fn0ikNdCzf4YgKAOzXQYHuBffo95tdANRXYhKis2NGSyVVpsP3VXRMNuVSZSnc5D9IqH9QPy8VX7IgU0I4hsOJO7m3JSfuTkBkxwGA/69Wo8T3MXDndLv7BtSXtZZqaoulCbPsbWayt1mRbEKlVHkIN8cdnjPqJeA8jp0XQaVUfImcFv81/jd39OzG5o5+zLPFP+XIxKkPwL+Neh8jvo+Ae/R7twXUl/1KDNW8c0onnh7HKuaYbKgYp0TvK+Eme9aLayDVm4ex88P0aKn4UhQclUY+5VK+y5XGqkMmiMzOeL8F9n5N3A53NS3unG72Ge02MZc/EcFUKlExFMmmXKqshJviua+5HmL1d8Z5xc4P4bxafInqUKc+f4efulmOivEpqQ2wVtsWp9cyq4ndPfp9+g182C9rGycDFNFxnqFINielymO4Kc4rrXnblY5oF/Bvl1mOBl6x88P0aKn4ojTUsU59PkI7vY8ZKsxk9sAGcUOfjfbeeKzEcNwzc1/ajxa0H32e80h3HMEeXnlFuDmeV5qejmXKZxMdwBfu53LycrE857xq5+Xp0WPxRZGu9JC0qL8RcUw1dNzin29h75Gvp5nBuGfmvrAfK9tlopdgSmtBjqXKarhBDCXqfblSlYeaEvilg7ok309D+cGsj+cQFmH91M6z6dFK8cWQrnQItjIoAjkgxG9sTaO9xxCgrv3Qwbhn5r5afZrObQ2HZHMoVZbL8+XzSrN5iGP1pnKuaFGtPFIuBy2OGldqThgvUZ1xXrXz0vRoqfiiiKhH/7eyQGAdWth7AK7X54finpn7H/NhezbxHEewxWREEW5KVzK/dFw6j90fwkxyQvmVY3QF/3YuXuX3QHlpvv9whng51pTsvHjXHosvSpPSvXpglQWYN23sPQdgOtzTzR74tMmgOd5SqbLSK2dK1JcazQ5WXwH/yP3FQ9LP8X/xwF89PrO8lqh0bPKB6GN/bmU5cpY4q3ZeCZ3H9pB+l1vZuIq/3//8tjlChP+hCd3dZea+GqOjgWDqOqFz6quNZodReAn8g+FX3nnVBp7TK67q3n1P/AY4OR620nFbWWRcPje2oLzytw+rjnLOq3Z+UlIY2PynzAenwNZ8/rw3ppkJKzORt3vg88OMxkcp3FRrXKVGs9JY9njhS9ynZYZP814Z8LPTp+sD0EM/CNVtUE6WmpU8/JRmX/vf879NpcigKtXifBBaLRgPvmwmevf3+x9vP94H/ZzBuPtv/DGfybiRID+ztzKDUWo0K9+MMvicI1nk+3P2z/GvIfvaO5ceD3e+yPdpKCmvJar+s+zflPtzjxeiNBdY8o+RpwONXaXA5oODviHuznsgsWYaCPLzSmvW7jKduVCZ++MdPWH/DP9Shacp4jQ8CHecXvgSxWUPP3P+wz8rUX4s9iZVdz+d/xv7NaiMSd5/fr2/Je6RtwxlbDIpAxn1lZ0ZjiZ1AP9w50r5/oT9Ovx93W25XPBS9Gi4n6QXHy5bf/lalePK8VsfL0zh7id9fJP5AVlLP9EPTDNDcfffWCTJHG/4UvWmUhIrwD9wX3knn7J/gj+db3lWF4DaPAh3i3t6je/yxPvJWqJSbjt864N3l9x7ni5tRYndYvvBuB3u7D2QGDMfAnm+ORYYjisFCu6LfF93t2vw55rx6GkAavMgPIa7n3xhqlapK8P45MzdS1nu+DfnGr0bQ3+/f9n/vN8Od2Yo+zn/8E0drOcA/rE6XE6rFfZrzY7qE++FwszlB+Ge4/tFvk/G3pV31+FPSpQf/9vsYxhFqx3iwNrM2zDnSH+woJsa3gH8o+GXX9inG1ae4H8SZS8GoMYH4W51tg1KtbZUHaqXPbvs2sW/uWkd1pABNsPSzCDcvecAmjPLtDJ8vlhqOy9UUHPcbfsg3C3wV0tRJfqrdafSP7uP2QYy9P7z6weVIgfhzuyBeQaqPfJ9DftoKEPXB6A2D8Id68pEw+k0W/nP7q7kqmi1+4l8M9wjb1Mouu/BW4V9NEwy1gegNg/Cg7j72TRyxfrvfM6YyABpyu+3wt3/YPFgpbkq/ictJPUBqM2DcMff92qT0CNNmxlDOjAPuQFDcGfvAUuP3E6laj89XxyPMj/ed3yaFlBFyfv3sPA+CHdmKPp8vu7B0wDU5kG4X0iep72TiDAsvA8aqoaARUIar6PLD4Johqtvhob3AQdNRuYAMi+Fu+jG0VNjUHgfjDuJ3YlmDO+IETfBHTEC4+xDLBJ1Ce+3wD0bqUqWEQnuItEUcUYBoT/tg8JMCFBKboHoccaq/XHPR6qya4tIcBeJppDW+PX9w/uQQqQUZkS3GKveJLvLSFU0P+7GAHwTdxfcRfOHdz1oQdkAd4cUZkRz4w6lEfqPVYe4u4xURbOnmWRQaaY37tk6IMFdNC/u0EO6ZoYUIgMkuYvm5n1QG0F/dw8R0HIckmhm2ql+gfH07v54GyaKHn+wqoDQuzbTG3dmQHgXzU07kcYt3J0ZSgaqorlx1xiwQr6/uyNAQXgXzZ3eb+TuQcqQovlph0acPbtL2V10I94J/Svvg6aZZKAqmt/dMaAS2dvdpewuupm79+4SG+DuUoYUzS+lgHi1MKMnwF3K7qIbubsCAl9M2HpCd5eLL5qfd40Lx2M3R5z+2V3K7qJbhBkNXD4MnsP1NNMX9xCkDCm6Ce+kL5o4R+Dqhsd9dwDO6+5y9du+DLkuher64xRIKl5XpS80EUSgIWG/9b19eAl3j2Gc8wtqK8VKU/1+8UNKAE+0nfsl2AHgyqbX17yi9/7uHJ5/2w0etB9h9SedNa0qneF+BvzZ+UkdR3L03C8HXUT0el9ZXLWKt973ryElPYF8yrUn8/W5XFxP5oW3cv/3JoEUUfLEd0bpy00zjb0FfcNMY0p6Atpd6tORzmKqPa5YJYCvDTNDcFVkKS7fn3ms2gbskcNMU0p6eP06t+FaTEdzd3/J3f0A3A0xRfW8OZPQn/b+lZmmlPTwg1Tn1o7T8U7a4/P7xlz334s/6KmUyD71fPeQ1apvENXTma7dOtTi2M+Sak+0vPDf+/9SpaP3HBZPfGSWAoDY7/i9t8Yf/JqKfu/X4fDyHMWTzgMO1Y5Ksz8YMupQiWf9xLTHvnbQ4O7q0muDWT310xDT7S7UY9rvJp2PPtmH+lHpkAFDdr/2bvu89n6tR2x4mKl9bTCeXG7vvwGY0Wp6Ne5OFx4nHvArI6c+AFvz+bT2DtIBGD/MXHttRH7qsBN5uwPUyuhR3L125ohjqJ8EHVLsj2w8b/DPb03ypGFmyGP81u+1EUOAeuI6ZGT/DXxZsiPNpdWUSiKH+n6BAbtkIQafemywtfzz/qS8k/6ZBPfLr40APPVKVfYeWNqPZKwN7Gsm9mPg+m6wQY06TGaP3+9/qbPvz3t/EMbHvdG9n3dalZkB+7GiZLpXmLqUk9SQAMUx1WDABYi6ufvV10b4n+elPXL6gz82sY+Xfwnkonv/Yc9C95mal3eEMV8mD4M7B5B5zNGesibRGK2Z88Vwf0Wx90CS2AcdyyVkBo1371xacB8d+Ec+Zo0MDdkV+gGA79tUtLjNU3b3YQZ44LaTgbtCP4gfzYh744Yej62A8MhrEwfuCv0AWabvs9wP9yd+Tx5G4vTIk8bP7O7XljNNFWaaNvR49DAT8MgnJA/bFfr+X17ou8CjJ+7PvVQ1A+WRH2YasMDt/p/l/uoZZvDkS1Uf/OX13KuIieK8uBch6mlpf/SX1wAiHuQFPCvuEfGJl0M+x8vryYGf3d2fXLJzneD+Koqyd73g/jKwyyW459fu7Lg/+8ps0X0D37cBrh/u0kotuvULOMyH+7OvzBbdeZaJs3ZEPvvKbNE9a8BGM/1wD4CcISy6Ge8aPdfTDanMyFE1oluEmQE+2xv3IAeRiW7E+5XDyKbBPchFF91UYU7cRaJHlOAuEtxFIsFdJBLcRSLBXSSaX0pwF72GmJW4u+hVaJcwI3ohNTbqCu6i56G9sVFXcBc9jQKaGnUFd9GTiQR30asY/PVGXcFd9FxpBoK7SCS4iwR3kUhwF4kEd5FIcBeJHg93LRdI9Erurln2gxS9UpgR3kUvgbsGnv3wZZHgXmjIga0i0aOFGfXEx3OKBPeq6GrMEYmey92vHM8pJRvRs+GOq1nmeXmXc0leFvdLWea5Sza9D7sSPR/uL1GykZKU4F7w/tQlmyGHXYmeD/dnP7hjwGFXMgB5Qne/UrJ5Dt41HvmIkti4e5zg3vmaPu84VeOhaUeQRqfRcX9iDTjs6i6UzYmIwQvubaX5kSuRIUDJwbeCe1vYAX7ctBaZg5x6K7i3p10XieBxcZeDbwX3ttkd+PX886jRPUZAS5YR3NuKEDl9VHtnTqFIsrvg3hJ2YwDn/WPau0+3UXCv1ZtcgtowQzqwSygmjxfcU+/9N5SUIQX31rgn79+/LiFiDVIPY5McA5j9xgGJjFQF99Zphj6+4QiW9CMVsJkB9s5tAUoEd8G9Le5L+vv96zSTJqUfBZwYOAZmvwb+WInugnvrEXyySoH9OjEaeJhYEDkAnl0AVkZwF9xbyyyTv9/w3mio5HFwTwEfAPxJPq3cRMG9dZpJVikAeA/4h3J3AFCrpRFzF9xbS5ml5Q0QAz1UN0EMBKiv5DMR3AX3TvbOcEERHmfLBaWhCDDWfhmpy4yI+/PPYShjVopSgPmBmgsVaShLX9aKuY/q7k+/M4WxUKkB2D/Q9zSkocha+y5ojx1mYnhqC7FQhmPgR4oFijQpIpsI2SPi/hI7UyirmAGO4VF2nCGQ0lBEQvu47v4UO1M0884x4KFCGxEeqcfnYcIM6QCEZ7+uBIP4QI/14/Q7DJaeEfdX8g8lrYV3psi9fbb3pnmPvTOF6IFpH0DekNVMArzoJuLQN83I4j3Rw9EegZ6DFMFd9GhhBvkO1IK76FXUr1rSF3ctF1x0O4Pvu6Cyv7vLWWSi26WZnhoUZoR30WOpJ+4acny86GVwl+PjRS+EuxwfL7qp1NXgMTbu0kYiupkuHjzV3EzT192f/Swy0f3SfukPWoTrIZUZAV50C0W+lGYam2kWPROSSHQr2kOAqp1UbW6maXL3p1+BLXo0BeTn3taljYZmmkWbp0kusejedBFr1TvMXFmBLTFHdEODv7TCrKmZ5rq7X1uBLTFHdLs0Uw974z9tCDOkr/544V30ULoeZnSPmCMSPSbuV1Zgv8RGM6LXwv1KVLoec0SiSaUnw/1yzBHaRfNrwDYzAzoiZaMZ0U1oH8LdgJ4ZWb0nuon6bzPTH3cNyOo90S1o77/NzKCdCGSaSXSDMIP+28z0z+6yek90O977bsrbO8zI6j3RjcIMo+82M/1XM0FoF92EdqB/h2JvdyeC9IiJbhFmuD/v/cMMID1iohvQfnEx05RDVUiPmOgWCriwmGnaMCM9YqKb8Y7ZN7wmDQQJM6LZo3sAzV93ByBdBKL5ozvQf7/1AXV3DekiEM2vAS0zA3pmtHQRiG5B+4CWmQHuLl0EoluEGQxomRkwVFUERJlXFd2Ad8xddwflg2SRaN4wM6BlZkghkoAgaUY0M+3AgE29+md3BUSxd9HsYWZAy8xQdxfaRTPTPqRlZshaVaXBMtEkmlchDGiZGTLNRFqmVUXzZ5mA/oclDdmJQCPKtKpo5iwT0b9lpgl3fS27k7QAi+Y395BN6U/j7hd3kyGpvItuwPuU7g7gYh+YIkQW3EVzipl7T6k24q5xuQ9MaSWVSNH8vGdVkilwv9oHpkgqkaK5aUeA6n9SUkOYubKbTF6JFNxFs/IeQFNl9+s/VmtpiRTNO1DNqu5TDVWvnQWfVSJlrCqaE3cOAyZVW52rehV3oV00J+8R0P1LMwNmVaGUtACL5k3ug7rdh7WIEWlwKriLZsb9Bi1igCKtwbIvqmjG6J7+NNQh1WRhBgTZa0Y0+0j1YmGGuakiPwR3Io1fL4NV0awj1SS5gHsL4x3k7pBKpOiOonvzur5B7m6MdM2I7gb3Fuv6BhUipY1AdEcj1YDGdX2Cu+hZRqpFwJ4su2sZq4pmzDLeXxmpAkBoeBaGFSKla0Z0PyNVNIPY1ADcPFZNU0kzonkUAhZmQA9Bs7urK11gEt5F9xbdB+KOK+frKUreJbyLngX3pvP1svCepnIrRDONVHvvudHG3RvO18vCu6QZ0RzmnqbD2iFbhBnS10a8ikjD7yTNiGbJMj8DR6qNOxE0jGMpeccvS21GNEOW2buh0b15JwJ91bmJPoCUJbyLZsgyTZNMQNORfG0qM1eApyVpsKQZ0fS4e/+DP8mVLBM5NAWdYU0EWCT0jn9SmxFNLufTkNnrJdpbeO5A3EHJEnBSehdNPlDdeiBJ7LV0H5rSzGDcl4kGOyeDVdGk8t5/X88ybQ4YHoq7SpJ3/PpUNiQQTWvuqQOS5bXojuYDhgfjTvQBbHde7F00Je6pYyhzNctkQE4aZkBL+ot/fiv2LppyoLpPf7BIEn39oVATrmbKfkCyWoq9i6bVL2/3wMqYazS32PFoMO4wy+Qv/vmNE3sXTaXU+W/8oU8a+HOG406ZvbvUyV0RTWTunh2QfJj3m+OucnvfOZlrEk0zTnUuG6gmQ3/S2/APQ8kqBTZqMaw3UyS6IE43mx8sGvtlhrt7C4Aze/91+1Tiu2gKc/d77xoHqiO5u25cvZHZ+96RVp9yc0Rjy7vNLowxUG2Z3bmNvWOz2XqJ76LRaU9d+g18Dh+oNrq7xuWDVU/t/deRBhK5P6Jxo8zO7YE/5nMEtBpwv3qwatnerd9i77SGDFdFo9Lu0s3mG2r1YWhy3K8drFqx90/PP9hpkLPCu2jM4L52DrDJZ6Inx73lA6XM8iP8IK7VGhDeRSMG973bB/z5aGnuapi7XztYtSRjI/st4lor4V00orfvNrtv4NOumqlqPqum1TRTG+Atf3L8xu8myzZyo0Sj0O42bgv8Mba5LNOmR/FtpA+mLK/iT8B+A4CkPiMah/a12wBq9WFbENV8Vs1ouMNYpF/rgP0G0SIOnwATCe1u7dYB+Go1Tm1xVs14uMPGL8T/C+w3YMQgAV40Eu1L89VmnBrQeFbNiLgrGyJ4C+zXFmxlwCoaopj6nPY/qw/bHiaaCXcsLCJjC3hGDDJgFQ2h3aU+o12t7Kd9b/evwv/QMHdXHT6iibwCtkBcswVIAryob5Bh51xG+1fyZdtN/4Tmv9Ls7teO7zgfriLjfRcQbQxi8KJ+QYZ3W5/Rbr/MeLm4VZiJod3vUxYAlAvZgJWtGLyoj7Wn3jnnctrtiKPAphYxXD++o453ResA7Nc2shi8qI+1O8e7LQra3zEX7k3Hd9TxrhxcCnhmy2wpEsk9FHWy9tS79ED7mH7ZGGZIB6BlmMl4VwTSWyDu2Ea2kUgSjaiTtTsXJqG9ud+96w9UVmk4YIvC4CkJsmhb1AZ2Llk7jB2d9hb97vqnK+8apLMBa9yxZWJLJMCLmnMMH60dyxX1oF0PDDNAq4JmWQYMKHIpAM9kIyeGSJMS4kUXnT2w59QX1q6stbYb7S0O7xhzVrXEOwHKEbkARM+ceJMQKSFedJH1yMwuZZ9Zu7HJckXdaG9jypPgng1YXW7wcedN4smQFuJFNeLIHDg6Zped4aisJWtt1xp28+EdE+EOZZUmyg0ezN4kjJx4ifGiirEzc+SUY5rv22JsYmzSeS61xeEdU+EOZTVnBs858KQy4omItJTiRYWxc/Apgz1nzSqZtVPStXrd5vCOyXAHDGUGz9nYgxkZ8SYhIlJCvLAeAzNHx4F9KPaqy62972T8bMs7Lhg8O6L8VO2ceE8mUZoIgvxLow7mGHzKkdPDvoxk+ll7bvCLwcs7huRsQ4qYnDK+OEaeGd4k7CghpUEEGbm+ZFwHc1Z6DIcQA0DZhPpbe5sdBFq4e/OeqFcMnlmT8ak5vq2YPRnyKqvEK9Ji8i9m65FDVnkMZWMHkUlMYvpaeyu1CzP83vfnE2kmNj7FMZ8xp6QNaahs1CpJ/qXSej4+ReT0uJSCSCVExhJN2kLbhLtGmz1RrycaZmLLKR2Jj96npGFIIx+3SpJ/lbTOzIzIKY6sK6KEQCYhM3GVurFnptWeqNd/hCFmDiZmxOcxPnqPlLRKCOqQ5CHQP2lWxzGtg30or5AjMqTJkKbpe2cbw0y7PVEbgQ8cc+JNPjaJ/9XRe3jCMckDGfRC/TORHjkUfQIhcor8Df9fXRi7IqtJzTEd07i8Y5xfo4hiRjz7NAttSgNRgRmHJK9xKNUI9U+RXiKHbHQaYiWtBw2loUgb0mQSNVcHYfPyDorjEs/WscmzmwIQdCnJA4o0TqgX6B80qGdj08zNj2k9KiAzN0NakdXZ8G2Wz9VuaTbGI56ZKbBng/y9pktJHsihr1Iv0D8g6jFkdRiAfUB5YAoQIXufJ6Rm7Sl5m/laKEOBmZPAkdkcRy15kkcOfZn6CvSAzEzdNejFmDQyh5z0orRepPW8PkGalJ7P2G+CO6CIssc+BmYmlJJ8gMqhr1JfSfWZ8Qv591V3yXBnHMakiJweSWeoUlrPq88TTLiou8MdAMHkbzyOzMckT9nlwyn1pVQPVZ6Fzf6TQH9LNz+mlBgYjHxMevjvDMoqHoe0ns8tjh1PW5xmcBvcM+KP88lFkscR+gr1lVR/TDUF+bndS7if28+zZB5DPi+Tx9Ij6jHkpBPl9y+bYpmkc6RVp8vbDS8bwWQD9yLJI4e+Sn0VekCVzgonKtn9cUMb8fsxQvhF3HPfztz82PRycKwiqCvKbkp2xw5pfaLb0+I0g5vinl0CHJI8GJENaqgvp3rAH8NMRj4RSsXLarwX/mtjdlMuaHgYYjiAzT6cPAYZ6lmtMbtDRPntmbA9qs1pBrfGvZrkC8OoUl9J9QCVb4ankt0XkKvzV6Vq04rxLGnoItVtN7fN70LTw5DdnsqjEcNxTJqlz8zMqXgTT3eFA5pPM7gH3I9J/nDxKtSfpvpjTCvIz+3elEo2VOW43XU+297vbl8KV336ItXHmN0UC67+rcLPD3+Ni8uctZwUqGcL8Sk3m3nMhB4B9wL5Q2osU1+GPvsjqgxQDnafHnAvx/sLJNd9gDO6Vcv+vK6PRQw8EPdrQF6kuu3ChcO1bow6MRR1l9L1ynu7NeUuP5trNJ5mcEe4l6GvUF9J9eWseCSfgXK4L8f7S/zXjyR0n5dC+8eia6roTvRVqkuXbuDH47KbH62kqBhnqBPN+n5s893uDfc66supHmA6uX1Huy8IoPM77ttwa86obbV7sepcVmubKvqNJS9S3WFZ2rWPd/TzLKUkFXcvxqR3ORS6U9xrAs5hgu6ISkZ+fnfL4f60Ckvt7nR6inu7l0Lbx6IXdz18+tpPb/WLC9tu/LqZPxy6O47dHvc66r9v3GtSfflNm5Gf230pcFbjfdv7XElDXV4KHR6Ljqmi9/PCDbY8LJ0dvq4iXXm13X0v3yPgXsk35WFeXvjN7P4Q7mtoquO/xSucWtuwn9ndrz6/V6hu+xYy1wcj2Y/J3fz4aNx/JfdxcD8aD1ULHIcZ60OxmKmPm1bTUJeXP/Xglwc++1ef30tUt34LXXP3kp9n83sPNIXXBvdho6rJyS/s/ojc2UiQ29zl8/Jb25dCZ3pp+DKxaz59mep27t40zX+cz7snNx9nnxkGIv+837/dHxs9zgpprSohpTTUMWJ3eCx6jm07+nT9T+9QQbr+8e7RzyOH0Gw6b813EpFdou//hVWE+5pZnFZ17vOpc24JR/eRZ9exbRcgr1Dddn7gAdspXLacpGFHpLemZ4YZcC6B1Y/z1dUpC+1mMc8CeNvyONOItLbD8SqQF6l+3k45z44B5oYTPJpwd+kP4B3hoXhv5L+e2lO2205+dp01UsPbva/69Ov1f3q3cx749c4Owd35NCBopwE8/YHAxzTU6aXQpydADd0sSzqay9c/9W6z+QaiT/17f9wjb/cAsN8AeL0T31XLyNG940toHTXIpH7tHCKw/Uiv2nsT7v4bSgP7DaKc+D70sRBNE2TYObcOUBq/aQz9cWfvAegA7DdgtgThXXR3Qcalfh1yf/75//QPM8wMfLz7LbBf28gWwrvormh3qV9nJw8r++8HfL0U+XY9y6Q/WNiEsM1PfIfwLror2p1zzqUA1FfifzKD7uvuiAFkPx2wzU58h/Auuivad9ssyKgvm+j996+/WnlvCDMBsMaQBrYAfPbkCO+iu6F941xO+5f+z/9r6u+6HmYQAZXYCEC5AMQ1ALxcQVJ0l/LsdpvdFgCMtV9W/5p8t5m+YQZQWpn/AMhOfI9rADHIwdeiW4vZc067spa+rP3PrwYC+ocZIC4UaVhAZSe+xzXAdq7d50WietZjYPbOZbR/JcZam0QofT3LNE0zITuMTFkocorWAXGNyAlR4zS4PA+iATQ3WXtkdrzbZkHGWrIJFGn9MwT3Y6SxShM5rAPimhNPpnEP+uJ5EOxFXTFvWhwWA3tmdimA5Yq+ipOHFRr232i7eC878R1YB8SdNwk3tLAem/5m3VhH9KA6nM5X/I+rwEcOkR0HAMuVtbb1ycPt16qaDNl1yA6+bl6gkC9LP26bJtCLLoFenM6H0urja7gXZ5otVx8rsq1L4x2WZqus12wdssewafH94Xk4bop5n2scRTcNLqXtJA47aV/ftK/0PCxXHyvboXGx004EWTu4S1vlq+J5OGx5XFnBLsS/uqVXt8k6nM4HtF8/oKz9WNku6466bbxhMlazg6+v437cjMJTdSP2bKE7EV2cApNn4ZmrK0ojMvNhE8Ts/6+eztcwO6o0AEU2WXajves+MwaAU8aHNovvuYR9ZSN2KEqI6PID09Q/Ls/DHeNc/Pnlu4vI+UATpY0+j5g3btqH7EwzsrYb7Z23VTIAGZ82L74vPQ98uhE7DHkySbywU0KL00zarqeQwfEEIDfhfL26QlA6OubSBuYFJkfMG2d1DGllKTEdV1B33kXMgIktp028Fc9DgX15I3akpE3iL1/Vhm/b/nSfdmtCX+KhaL/CsNWWaE3Fwiv5W+nI2T4ZxxhQOp0vp7npxiZERF27t7pvmmeImYNpWnxfbEZRHCR73Ig923s0ZX35crX4tm2+Z9sV/+oVWoBarx9vrHq3+nFXqitE7FMcDx/CcVxX3Pg2fkfUfc1kjz0ilaHAjRev2IyCCecbsQOIuyv/OG3xLmuZZmi0h+LxI0q73UHaPRdNxcJrP4U4Z7p0j4rT+XTbNNvrpvXaElURNb4aD6fIxsDVjdgrB89eeNmd7Tzd9XkoflS73bpeYWl1611bG6vebR+KS3cXXHHwY9XuiPlUtYq+OwA3Lr4vnofI4WQjdkROY4oY6PL4u6kO1fg8FGq1E/XwLeweAfe2O/t1SD1X79Hlu8tKQyXlY6GLN2xO1WSv28k2vC6ehxj4ZCN2RDbRrJUC6kcatTtPd3oejhmvnad5cfeuV7e5WHghf8cUWmGZJNmfV44+nzxVTr6/uyI62YgdMbCnf9/A8pN6vU3bPA+lUf9YD8XjE9/ujjVXvVsN8C+Mr1hvgT+rxCSqPCydpzo2z3EG1Y3YwZzs/DcW9uOCu5sx0iU67ET9Arh32FO+XaWqqVxwyd13nCKxq0NdZc4y8JyndxzyPkeG00HZL30p9jf0f5ox82qP7dkfE/i237Jd3ev6Q3GxuhLjDjAf1tyiHPZ2G6MhD4DMhV62Ft397fy43U7Ugw8Gewy1H5C3cffmYuGFp8snBKVp+X6La3Cjs5kUkYa+1KjcYu1WS3dvVWvmF2nAaenubeesG37cpWGn3isAuAntNz2KTEFduuCmEeN2FYZWNbXBh/o+hLd3mExreXhyP5fQ0OpmV+HtIe9d4/NQSj1jPRSPD3zbmeiJy4EZ7EEL7pMNjkd4KB4/y9xHI5xC095HgvsdPBSi0R474FYGs5DLL5qbd42G/TEEd9HTjJlv+MsFd9H8Q+YguIteSUFwF4kEd5FIcBeJBHeRSHAXiQR3keAuEgnuIpHgLhIJ7iKR4C4SCe4ikeAuEgnuIpHgLhIJ7iKR4C4S3EUiwV0kEtxFIsFdJBLcRSLBXSQS3EUiwV0kEtxFIsFdJBLcRYK7SCS4i0SCu0gkuItEN5YW3EUvochNx1cK7qKnoT1ImBG9kDg0pBnBXfQ8tEfg+onfgrvoacIMAEUDwoySayh6MKkhYUZFDnIJRY9i8Ir0wDAThXfRw6QZ9A8zCkBkuYyiZ9F1dycFhOl413L9RXeEO0hjmgO9myfARKJ5cVeTESnjAdH9ubsiPRWXjRNgItHcYQYTZZkWE2Ai0S1wnyTMoHECTCR6FtynHhuIRPeFe9MEmEj0NLhHufSiFwszIpHgLhIJ7iKR4C4SCe4ikeAuEtxFIsFdJHot3LVcIdErubtmWb0neqUwI7yLXgJ3jXwdhkj0/LgrrRFloZ3oRcKMIkj3ouiBpAbgThDaRQ8j5qZdHps23iCBXfQotA8OM7JJpOiR3L0pzTRld0A2hRE9irsHqOvrn5s3vJZNIkWPwntAw/rnpuw+7SaRItFoylI3DTq9Y7JNIkWie3P3LAgJ7aKHoD0Cekh2hyINltKM6BHCTM7rkDCjAZaJJtGj8I5B7q6BvJwpEt0/8APdXZFGFHMXPUR2b+whaJ5VJUQJ76JHoB1oPBq1sWeGIF0EogdxdwzriASUAoJ0EYgewd0bewiasztpWc8kegjc08ZZpjZDVSnNiB5AETFAX+8haDFU1WDBXXT/uHNoPg+msWcGUokUPUSW8R6ggbOqIKlEih4Cd+bmw74a3V1wFz1Glkl/sDBD3V0pIAjtovGkp8GdA6hhpNpcdyfSYPZyk0QjAj9+8YO9B5JkFNy9pBnRyHhOEd1pYN0dgNb4TQV30ZhZZgKeQmiO7m0qM4Tot1J5F42kSXZi/G0V3VvgbgyQTpJmlNz61+R9gp0Y2Y2DuyLzF7/sR8a9RW+y6DlFU/xQZgdojeG4f06QZiQbvTLvFMc299/UMRaNI9UWQ1VLBtj6ke09Nvcmi0St7XPPP1BmBNyVob/4TdNRDTmG5t5k0bNm99E3Ho1pugNWjdG9De60IkTv0jE/YAAae5NFz6xRSzPs/Q8W9DkC7jDGAKnzo9p7mGzQIrp7c8fIC0IzMyZr3kfAncj8xT+/HdPesyqp3PrXHKqOvSDUO+cBa5qBaoG7os8lsN25dLzHETHIoa2vy7sGj2iev6lLv/EnSZIxcIddJn/xzzs/Gu+RA6CF99cMM6T1mFvTRbdze+Bz2WIw+Nbm8yWrFNgaGm10yd7nk2uiV3R3jLn+2aWbzTf+mE/b/HfbuLsyy+Qv/u127MZ5A8U0bbHyRPSstJPGr+efkYI777wDPj+MHgd3ULJaAs6t3Ti8R88tVp6IntjeI7tx1lB4t3O7gD/mM2mBU5swk9n7d9yQAuwIjDrv2vTziJ4UdmMAx2lz3bAN7W6z+QY+P0wbnN7afcBklQK/GwDqc/hHTLdtVp6InnasSjqwI2pu6WpB+9o5tDX3dmEmT+/Yb3bb4eWZ6Pf+G38SyTIvi3vyjt/dbvjEpXdu7dYBatXO3Fu6OyhZ8U/AfkMbcBVTpS//olh3jFl02x1AS8H9dceqH99wZlN3RnUXnCJntMMm7cy9Le7KLM3X/wL7DfQpplcyeO1ccXTuG0gSK/f9VXFf0t/vuKEk1j4LrXGKvHHrAPz5aGnubXEHJV/wW2CnT4rvBLpcUuRYM1kc3R6SZV5Zi2SVAv/8+rw40wmnyG4XALWyq5YVlLa4Kxt+GVvEdTx9/K4cEFI7l8D7b2AlWeaFZZbJ32+sT3NxV5xiuv8B1FeyalvkeWv9RFpeAVvE9Wk5/0r9vHbNHzOwTD4ly7xwmklW/BPiuo6cDjjFFID6sl8mwci4w1gA/AP4k1dQ2tHdASzsss0cmOhJpczS2A2ir5lq6oiT+rJftvVkUHvcYYEQQzhpzFe69kMfP2LN2BurVcuRtOhp7T3+ftfC0QEnpYEv+2XtO8bHXVmAv9bhrLXrcusy1S/hWJoPm8g9f2V7t4FTHWrLKV1wUtZ+2A4svXX6jPx1tgFU5HCttbGurKTMh1QhX1yLhNPaSZluOBn7serinG/dnklAnY6O+do0q6rtFDCfY3TeiB5ZJlkh1OHeCSdaJp1ywlu3zwgoruanyOZqSKOaVxJZaZeR0apVdZMyXXAikKFOqfit4zN57u6BL26SpHT9lDBJWUZkWNW5ezecyHQzTtV1DRWfPpFXl6XUzhkomWESXSKnE07XGmzGwb2Z/8rTJ2uWRHeEk5JT9USvo4VcApHgLhI9of7/PPN7rrR9YR8AAAAASUVORK5CYII="});var Su,yu=ps(()=>{Su="data:image/jpeg;base64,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"});function Ql(i,e){let t=i.length,n=[];Kt.triangulateShape(i.map(d=>new oe(d[0],d[2])),[]).forEach(([d,u,m])=>{n.push(i[d],i[u],i[m]),n.push(e[m],e[u],e[d])});let r=Kt.area(i.map(d=>new oe(d[0],d[2])));for(let d=0;d<t;d++){let u=(d+1)%t;r>0?n.push(i[d],e[d],i[u],i[u],e[d],e[u]):n.push(i[d],i[u],e[d],i[u],e[u],e[d])}let a=0,o=n.map(d=>ut(...d));for(let d=0;d<o.length;d+=3)a+=o[d].dot(ut().crossVectors(o[d+1],o[d+2]));if(a<0)for(let d=0;d<o.length;d+=3)[o[d+1],o[d+2]]=[o[d+2],o[d+1]];let l=[],c=[];o.forEach(d=>l.push(d.x,d.y,d.z));for(let d=0;d<o.length;d+=3){let u=ut().crossVectors(o[d+1].clone().sub(o[d]),o[d+2].clone().sub(o[d])),m=[Math.abs(u.x),Math.abs(u.y),Math.abs(u.z)],_=m.indexOf(Math.max(...m));for(let y=0;y<3;y++){let f=o[d+y];c.push(..._===0?[f.y,f.z]:_===1?[f.x,f.z]:[f.x,f.y])}}let h=new Wt;return h.setAttribute("position",new ft(l,3)),h.setAttribute("uv",new ft(c,2)),h.computeVertexNormals(),h}function hn(i,e,t,n=Pt,s=0,r=0){let a=new n,o=s-i/2,l=r-e/2;return a.moveTo(o+t,l),a.lineTo(o+i-t,l),a.absarc(o+i-t,l+t,t,-Math.PI/2,0),a.lineTo(o+i,l+e-t),a.absarc(o+i-t,l+e-t,t,0,Math.PI/2),a.lineTo(o+t,l+e),a.absarc(o+t,l+e-t,t,Math.PI/2,Math.PI),a.lineTo(o,l+t),a.absarc(o+t,l+t,t,Math.PI,Math.PI*1.5),a}function _o(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function Tu(i){return()=>(i=i*16807%2147483647)/2147483647}function e_(i){let e=new Vt,t=(A,L=i)=>{let O=new vt(A,L);return O.castShadow=O.receiveShadow=!0,e.add(O),O},n=Math.atan(.065),s=107.6/Math.cos(n),r=new Pt([[-46,0],[46,0],[46.5,s],[-46.5,s]].map(A=>new oe(...A))),a=new tn;a.absarc(0,36,17.5,0,Math.PI*2,!0),r.holes.push(a);let o=t(new Yt(r,{depth:2.4,bevelEnabled:!1,curveSegments:72}));o.material=i.clone(),o.material.color.set(2237222),o.material.envMapIntensity=.55,o.position.z=go(0),o.rotation.x=-n;let l=Un-j0,c=(A,L)=>{let O=go(A);return[[32.3,A,L],[44,A,L],[47.2,A,L-3.2],[47.2,A,O+2.4],[45.4,A,O],[34.6,A,O],[34.6,A,L-1.7],[32.3,A,L-1.7]]},h=(A,L,O)=>[[32.7,A,L],[34.8,A,L],[34.8,A,L-O],[32.7,A,L-O]],d=[[45,l,0],[47.6,l,0],[47.6,l,go(l)],[45,l,go(l)]],u=29.4,m=[[45,Un,0],[cn,Un,0],[cn+2.6,Un+u*Dt/Nt,-u],[45,Un+u*Dt/Nt,-u]];[A=>A,Q0].forEach(A=>{t(Ql(A(c(0,-3)),A(c(l+.4,-1.7)))),t(Ql(A(h(3,-4.9,.3)),A(h(70,-10.6,1.1)))),t(Ql(A(d),A(m)))});let _=new Pt,y=2.6,f=1.55,p=Math.sqrt(y*y-f*f);_.moveTo(-cn,l),_.lineTo(-Zn-f,l),_.lineTo(-Zn-f,cr-p),_.absarc(-Zn,cr,y,Math.PI+Math.atan2(p,f),-Math.atan2(p,f),!0),_.lineTo(-Zn+f,l),_.lineTo(-13,l),_.absarc(0,l+.3,13,Math.PI,0,!0),_.lineTo(Zn-f,l),_.lineTo(Zn-f,cr-p),_.absarc(Zn,cr,y,Math.PI+Math.atan2(p,f),-Math.atan2(p,f),!0),_.lineTo(Zn+f,l),_.lineTo(cn,l),_.lineTo(cn,Un),_.lineTo(-cn,Un),_.closePath();let b=t(new Yt(_,{depth:2,bevelEnabled:!0,bevelThickness:.25,bevelSize:.25,bevelOffset:-.25,bevelSegments:2,curveSegments:40}));b.position.z=-2.25;let T=new Pt,S=7,R=(Kn-cn)/$n;T.moveTo(-cn,0),T.lineTo(-Kn+R*S,-$n+S),T.quadraticCurveTo(-Kn,-$n,-Kn+S,-$n),T.lineTo(Kn-S,-$n),T.quadraticCurveTo(Kn,-$n,Kn-R*S,-$n+S),T.lineTo(cn,0),T.closePath();let E=4.05,g=1.95,M=.86;for(let A=-7;A<=7;A++)for(let L=0;L<5;L++){let O=A*6.2,D=-(3.8+(A%2?0:2.9)+L*5.8),B=new tn,V=[[E,0],[0,-g],[-E,0],[0,g]];V.forEach(([Y,U],K)=>{let[W,Q]=V[(K+1)%4],[ce,ve]=V[(K+3)%4],Fe=[O+Y*M+ce*(1-M),D+U*M+ve*(1-M)],q=[O+Y*M+W*(1-M),D+U*M+Q*(1-M)];K?B.lineTo(...Fe):B.moveTo(...Fe),B.quadraticCurveTo(O+Y,D+U,...q)}),B.closePath(),T.holes.push(B)}let N=t(new Yt(T,{depth:2,bevelEnabled:!0,bevelThickness:.22,bevelSize:.2,bevelOffset:-.2,bevelSegments:2,curveSegments:6}));return N.matrixAutoUpdate=!1,N.matrix.makeBasis(ut(1,0,0),ut(0,-Dt,Nt),ut(0,-Nt,-Dt)).setPosition(0,Un-.22*Nt,-.22*Dt),e}function t_(i,e){let t=new Vt,n=68,s=_o(1400,1400,(u,m)=>{u.fillStyle="#0a1029",u.fillRect(0,0,m,m);let _=Tu(7);for(let O=0;O<900;O++)u.fillStyle=`rgba(${_()>.5?"120,140,200":"0,0,10"},${_()*.05})`,u.fillRect(0,_()*m,m,1+_()*2);let y=m*.874,f=y*268/300,p=(m-y)/2,b=m*.112;u.globalCompositeOperation="lighten",u.drawImage(i,p,b,y,f),u.globalCompositeOperation="source-over";let T=p+y*.502,S=b+f*.732,R=f*.019,E=32,g=13;u.strokeStyle="#fff",u.lineWidth=6,u.lineJoin=u.lineCap="round";let M={F:[[0,1,0,-1,1,-1],[0,0,.8,0]],O:[[0,-1,1,-1,1,1,0,1,0,-1]],X:[[0,-1,1,1],[1,-1,0,1]],".":[[.5,1,.5,.95]],C:[[1,-1,0,-1,0,1,1,1]],Z:[[0,-1,1,-1,0,1,1,1]]},N=[..."FOX.CZ"],A=O=>O==="."?8:E,L=T-(N.reduce((O,D)=>O+A(D),0)+g*5)/2;N.forEach(O=>{M[O].forEach(D=>{u.beginPath();for(let B=0;B<D.length;B+=2)u.lineTo(L+D[B]*A(O),S+D[B+1]*R);u.stroke()}),L+=A(O)+g})}),r=new ri(s);r.colorSpace=Ct,r.anisotropy=e;let a=new oi({map:r,metalness:.35,roughness:.42,clearcoat:.5,clearcoatRoughness:.28}),o=new qt({color:13883614,metalness:1,roughness:.28}),l=new vt(new Yt(hn(n,n,1),{depth:1.1,bevelEnabled:!0,bevelThickness:.15,bevelSize:.15,bevelOffset:-.15,bevelSegments:1}),o),c=new vt(new qn(hn(n-.5,n-.5,.9)),a),h=c.geometry.attributes.position,d=c.geometry.attributes.uv;for(let u=0;u<h.count;u++)d.setXY(u,h.getX(u)/n+.5,h.getY(u)/n+.5);return c.position.z=1.27,[l,c].forEach(u=>{u.castShadow=u.receiveShadow=!0}),t.add(l,c),t}function n_(i,e){let t=new Vt,n=66,s=13.5,r=12,a=2.8,o=new oi({color:1316120,roughness:.5,metalness:.1,clearcoat:.25,clearcoatRoughness:.5}),l=new vt(new Yt(hn(n,n,s),{depth:r-2*a,bevelEnabled:!0,bevelThickness:a,bevelSize:a,bevelOffset:-a,bevelSegments:7,curveSegments:18}),o);l.position.z=-r/2+a;let c=new It(i);c.colorSpace=Ct,c.anisotropy=e,c.needsUpdate=!0;let h=new qn(hn(n-5,n-5,s-2.5),18),d=h.attributes.position,u=h.attributes.uv;for(let p=0;p<d.count;p++)u.setXY(p,d.getX(p)/n+.5,d.getY(p)/n+.5);let m=new vt(h,new oi({map:c,roughness:.4,clearcoat:.5,clearcoatRoughness:.3}));m.rotation.y=Math.PI,m.position.z=-r/2-.04;let _=_o(512,512,(p,b)=>{let T=p.createConicGradient(.3,b/2,b/2);[0,.5].forEach(S=>{T.addColorStop(S,"#1b1c20"),T.addColorStop(S+.13,"#5a5d66"),T.addColorStop(S+.25,"#17181b"),T.addColorStop(S+.4,"#33353b")}),T.addColorStop(1,"#1b1c20"),p.fillStyle=T,p.fillRect(0,0,b,b),p.lineWidth=1;for(let S=4;S<256;S+=3)p.strokeStyle=`rgba(0,0,0,${.08+S%4*.05})`,p.beginPath(),p.arc(b/2,b/2,S,0,7),p.stroke()}),y=new ri(_);y.colorSpace=Ct,y.anisotropy=e;let f=new vt(new Fs(14.5,64),new qt({map:y,metalness:.55,roughness:.38}));return f.position.z=r/2+.04,[l,m,f].forEach(p=>{p.castShadow=p.receiveShadow=!0}),t.add(l,m,f),t}function Mu(){let i=new Vt,e=new qt({color:1776671,roughness:.55}),t=new qt({color:15001322,metalness:1,roughness:.22}),n=(s,r,a,o,l,c)=>{let h=new vt(new Yt(hn(s,r,a),{depth:o,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelOffset:-.3,bevelSegments:2,curveSegments:8}),l);h.position.z=c,h.castShadow=!0,i.add(h)};return n(9,5,1.6,15,e,0),n(5,4,1.5,4.5,e,-4.5),n(6.8,2.2,1.05,5.2,t,15),i}function i_(i){i=wu(i);let e=new Vt,t=new oi({color:i,roughness:.7,specularIntensity:.35,envMapIntensity:.3}),n=new qt({color:1842465,roughness:.55}),s=(y,f,p=0)=>{let b=new vt(y,f);return b.position.z=p,b.castShadow=b.receiveShadow=!0,e.add(b),b},r=(y,f)=>{let p=new y,b=9,T=25+f,S=$n+f,R=cn+f,E=Kn+f,g=45+f;return p.moveTo(-E+8,-S),p.lineTo(E-8,-S),p.quadraticCurveTo(E,-S,E-.7,-S+8),p.lineTo(R,0),p.lineTo(g+.5,T-b),p.quadraticCurveTo(g,T,g-b,T),p.lineTo(-g+b,T),p.quadraticCurveTo(-g,T,-g-.5,T-b),p.lineTo(-R,0),p.lineTo(-E+.7,-S+8),p.quadraticCurveTo(-E,-S,-E+8,-S),p.closePath(),p},a=hn(236,150,22,Pt,0,-10);a.holes.push(r(tn,.7)),s(new Yt(a,{depth:7,bevelEnabled:!0,bevelThickness:1.4,bevelSize:1.4,bevelOffset:-1.4,bevelSegments:5,curveSegments:20}),t,-8.2).castShadow=!1;let o=new Pt,l=9;o.moveTo(-cn,.3),o.lineTo(cn,.3),o.lineTo(45.5,25-l),o.quadraticCurveTo(45,25,45-l,25),o.lineTo(-45+l,25),o.quadraticCurveTo(-45,25,-45.5,25-l),o.closePath(),s(new Yt(o,{depth:4,bevelEnabled:!0,bevelThickness:.5,bevelSize:.5,bevelOffset:-.5,bevelSegments:3,curveSegments:14}),n,-5);let c=hn(74,13.4,1.2,Pt,0,10.2);c.holes.push(hn(73.2,12.6,.9,tn,0,10.2)),s(new qn(c),new Cn({color:328966}),-.44);let h=new qt({color:13225170,roughness:.35,metalness:.3}),d=new ri(_o(256,128,y=>{y.strokeStyle=y.fillStyle="#d7dade",y.lineWidth=9,y.lineCap=y.lineJoin="round",y.beginPath(),y.moveTo(30,64),y.lineTo(210,64),y.moveTo(70,64),y.lineTo(105,30),y.lineTo(140,30),y.moveTo(100,64),y.lineTo(135,98),y.lineTo(165,98),y.stroke(),y.beginPath(),y.arc(32,64,18,0,7),y.fill(),y.beginPath(),y.arc(146,30,12,0,7),y.fill(),y.fillRect(160,87,22,22),y.beginPath(),y.moveTo(208,46),y.lineTo(240,64),y.lineTo(208,82),y.fill()}));d.colorSpace=Ct,[-1,1].forEach(y=>{let f=hn(10.6,5.6,2.7,Pt,y*12,10);f.holes.push(hn(8.2,3.2,1.55,tn,y*12,10)),s(new Yt(f,{depth:.4,bevelEnabled:!1,curveSegments:14}),h,-.5),s(new qn(hn(8.2,3.2,1.55,Pt,y*12,10)),new Cn({color:131587}),-.38);let p=s(new Wn(9,4.5),new Cn({map:d,transparent:!0}),-.36);p.position.x=y*25,p.position.y=10,p.rotation.z=Math.PI,p.castShadow=!1});let u=hn(233,147,21,Pt,0,-10);u.holes.push(r(tn,3)),s(new Yt(u,{depth:128,bevelEnabled:!1,curveSegments:20}),new qt({color:12172477,roughness:.7,envMapIntensity:.5}),-138).castShadow=!1;let m=r(Pt,3.4);m.holes.push(r(tn,-.6)),s(new qn(m),new Cn({color:526603}),-9.9).castShadow=!1;let _=new vt(new ai(2*Kn+9,$n+32,118),new qt({color:789775,roughness:1,side:Lt}));return _.position.set(0,-10,-66.5),e.add(_),e.matrixAutoUpdate=!1,e.userData.paint=t,e}function s_(i){let e=new es;e.background=new qe(8225420);let t=(r,a,o,l,c)=>{let h=new vt(new Wn(r,a),new Cn({color:new qe(l).multiplyScalar(c),side:on}));h.position.set(...o),h.lookAt(0,0,0),e.add(h)};t(9,5,[-3,8,3],"#ffffff",9),t(2.2,9,[-9,1,2],"#f1f5ff",9),t(1.6,9,[9,2,-1],"#fff1e2",9),t(8,2,[2,-7,5],"#ffb894",1.6),t(5,7,[5,1,9],"#2a2c31",1);let n=new hs(i),s=n.fromScene(e,.03).texture;return n.dispose(),s}async function Au(i,{paint:e="#e85d1f",onFrame:t}={}){let n=new fo({antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=$s,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Ti,n.setClearColor(0,0);let[s,r]=await Promise.all([bu(vu),bu(Su)]),a=n.domElement;i.appendChild(a);let o=new es,l=new Gt(24,1,20,3e3);o.environment=s_(n),o.environmentIntensity=.85;let c=Math.min(8,n.capabilities.getMaxAnisotropy()),h=new Ei(16777215,2.6);h.position.set(-120,190,210),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.radius=5,h.shadow.bias=-4e-4,h.shadow.normalBias=.25,Object.assign(h.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:20,far:700});let d=new Ei(16777215,1.1);d.position.set(90,40,260),o.add(d);let u=new Ei(13623551,1.5);u.position.set(180,60,-60),o.add(h,u);let m=new vt(new Wn(1600,1600),new Xs({color:725028,opacity:.22}));m.position.z=-95,m.receiveShadow=!0,o.add(m);let _=Tu(3),y=new ri(_o(256,256,(ee,Ee)=>{let se=ee.createImageData(Ee,Ee);for(let Te=0;Te<se.data.length;Te+=4){let st=110+_()*70+(_()>.965?75:0);se.data[Te]=se.data[Te+1]=se.data[Te+2]=st,se.data[Te+3]=255}ee.putImageData(se,0,0)}));y.wrapS=y.wrapT=Ji,y.repeat.set(1/34,1/34),y.anisotropy=c;let f=new qt({color:3816254,roughness:.6,metalness:.1,bumpMap:y,bumpScale:.55}),p=new Vt,b=new Vt;b.add(p),o.add(b);let T=e_(f),S=t_(s,c),R=n_(r,c),E=Mu(),g=i_(e),M=Mu();M.scale.setScalar(.92);let N=new qt({color:1710878,roughness:.5}),A=new vt(new Wt,N);A.castShadow=A.receiveShadow=!0;let L=new lt().makeBasis(ut(1,0,0),ut(0,-Dt,Nt),ut(0,Nt,Dt));L.makeBasis(ut(-1,0,0),ut(0,-Dt,Nt),ut(0,Nt,Dt)),p.add(T,S,R,E,M,A,g);let O="";function D(ee,Ee){let se=ee.toFixed(3)+Ee.toFixed(2);if(se===O)return;O=se;let Te=a_.map((Je,Z)=>ut(pi(Je[0],ec[Z][0],ee),pi(Je[1],ec[Z][1],ee)-Ee*tc((6-Z)/6),pi(Je[2],ec[Z][2],ee))),st=new is(Te,!1,"centripetal");A.geometry.dispose(),A.geometry=new qs(st,110,1.25,12);let De=Te[Te.length-1],Ge=st.getTangent(1).lerp(ut(-.62,-.7,.05),.5).normalize();Ge.lerp(ut(0,-Nt,-Dt),ee).normalize(),E.position.copy(De).addScaledVector(Ge,4),E.quaternion.setFromUnitVectors(ut(0,0,1),Ge),ee<.5&&E.rotateZ(.5),E.quaternion.slerp(new Xt().setFromRotationMatrix(new lt().makeBasis(ut(1,0,0),ut(0,-Dt,Nt),ut(0,-Nt,-Dt))),ee)}let B=(ee,Ee,se=0)=>new Xt().setFromEuler(new xn(ee,Ee,se,"XYZ")),V=B(.92,.2).multiply(new Xt().setFromRotationMatrix(new lt().makeBasis(ut(-1,0,0),ut(0,-Dt,Nt),ut(0,Nt,Dt)).invert()).premultiply(B(-Math.PI/2,0))),Y=[{q:B(.36,-.5,.05),p:[0,52,-14],size:152},{q:B(1.02,.62,.1),p:[0,60,-16],size:150},{q:B(.5,-.62,-.12),p:[0,32,-14],size:206},{q:B(.42,.5,.1),p:[0,32,-14],size:206},{q:V,p:[0,102,-9],size:172}],U={chapter:0,yaw:0,pitch:0,zoom:1,shade:.22,frame:{x:.5,y:.5,w:1,h:1},W:0,H:0},K=!0;function W(){let ee=tc(U.chapter/4)*4,Ee=Math.min(3,Math.floor(ee)),se=ee-Ee,Te=Y[Ee],st=Y[Ee+1],De=Ee===3,Ge=De?Jn(se,0,.6):Jn(se,0,1);p.quaternion.slerpQuaternions(Te.q,st.q,Ge);let Je=ut(...Te.p).lerp(ut(...st.p),Ge);p.position.copy(Je).negate().applyQuaternion(p.quaternion),b.rotation.set(U.pitch,U.yaw,0);let Z=ee<1?Jn(ee,0,.9)*330:ee<2?pi(330,62,Jn(ee,1,2)):pi(62,0,Jn(ee,2,2.75)),le=ee<1?Jn(ee,0,.75)*330:ee<2.3?330:ee<3?pi(330,58,Jn(ee,2.3,3)):pi(58,0,Jn(ee,3,3.45)),re=Jn(ee,3.5,4);R.visible=Z<300,S.visible=le<300;let we=-.065;R.rotation.x=we,R.position.set(0,36.5-Z,-16.3+.065*Z),S.rotation.x=-.085;let de=le;S.position.set(0,36.5-de*Math.cos(.085),-8.75+de*Math.sin(.085));let Ve=Z<40;if(A.visible=E.visible=M.visible=Ve,M.position.set(1,68.5-Z+11,-14),M.quaternion.setFromUnitVectors(ut(0,0,1),ut(0,-1,0)),Ve&&D(re,Z),g.visible=ee>3.4,g.visible){let I=(1-re)*-210;g.matrix.copy(L).setPosition(0,Un+Nt*I,Dt*I)}m.material.opacity=U.shade*(1-re*.4);let Pe=pi(Te.size,st.size,Ge)/U.zoom,Xe=U.frame,je=Math.min(Xe.h*U.H,Xe.w*U.W),tt=Pe*U.H/je/(2*Math.tan(Il.degToRad(12)));l.position.set(0,0,tt),l.far=tt+400,l.near=Math.max(5,tt-400),l.setViewOffset(U.W,U.H,(.5-Xe.x)*U.W,(.5-Xe.y)*U.H,U.W,U.H),l.updateProjectionMatrix()}let Q={finger:[0,91,0],groove:[-Zn,cr,0],vents:[...Li(26,-16,0)],tbox:[-20,20,-6],plate:[20,30,-5],usbc:Li(-12,10,0),slots:Li(20,-20,0)},ce={tbox:R,plate:S},ve=ut();function Fe(ee){let Ee=Q[ee],se=ce[ee];return ve.set(...Ee),se&&ve.set(...ee==="tbox"?[-22,-18,6]:[24,-8,1.3]).applyEuler(se.rotation).add(se.position),p.localToWorld(ve).project(l),{x:(ve.x+1)/2*U.W,y:(1-ve.y)/2*U.H}}function q(){let ee=i.getBoundingClientRect();!ee.width||!ee.height||(U.W=ee.width,U.H=ee.height,n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setSize(ee.width,ee.height,!1),K=!0)}return new ResizeObserver(q).observe(i),q(),{el:a,state:U,anchor:Fe,renderer:n,scene:o,camera:l,invalidate(){K=!0},setPaint(ee){g.userData.paint.color.copy(wu(ee)),K=!0},render(){return!K||!U.W?!1:(K=!1,W(),b.updateMatrixWorld(!0),n.render(o,l),t&&t(),!0)}}}var cn,Un,j0,Zn,cr,Eu,Dt,Nt,$n,Kn,go,ut,Q0,wu,bu,pi,tc,r_,Jn,a_,Li,ec,Ru=ps(()=>{_u();xu();yu();cn=48,Un=97,j0=15.2,Zn=32.8,cr=86.4,Eu=.41,Dt=Math.sin(Eu),Nt=Math.cos(Eu),$n=44.7,Kn=52.5,go=i=>-22.4-.065*i,ut=(i,e,t)=>new F(i,e,t);Q0=i=>i.map(e=>[-e[0],e[1],e[2]]);wu=i=>new qe(i).multiplyScalar(.42);bu=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),pi=(i,e,t)=>i+(e-i)*t,tc=i=>Math.min(1,Math.max(0,i)),r_=i=>(i=tc(i),i*i*i*(i*(i*6-15)+10)),Jn=(i,e,t)=>r_((i-e)/(t-e)),a_=[[1,82,-14],[6,91,-13],[17,91,-12],[27,83,-10],[32.4,84.5,-4],[33.4,89,3],[33.4,101,9],[27,111,11],[19,111,11]],Li=(i,e,t)=>[i,Un-Dt*e+Nt*t,Nt*e+Dt*t],ec=[[1,82,-14],[6,91,-13],[17,91,-12],[27,83,-10],[32.4,84.5,-4],Li(32.6,.5,1),Li(32.5,4,14),Li(23,13,29),Li(12,10,22)]});var o_=Nu(()=>{Ru();window.FoxScene={create:Au}});o_();})();
