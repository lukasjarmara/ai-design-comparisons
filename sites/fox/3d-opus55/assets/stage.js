(()=>{var hs=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var uu=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function du(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oh(){let i=Ss("canvas");return i.style.display="block",i}function Ml(...i){let e="THREE."+i.shift();Wi?Wi("log",e,...i):console.log(e,...i)}function lh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=lh(i);let e="THREE."+i.shift();if(Wi)Wi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=lh(i);let e="THREE."+i.shift();if(Wi)Wi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in jl||(jl[e]=!0,ze(...i))}function ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function is(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function xo(i,e,t){return(1-t)*i+t*e}function uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gu(i,e){if(e.constructor===Float32Array)return i;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function _u(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:ys,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Nu(i,e,t,n,s,r,a,o){let c;if(e.side===qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Er(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,yr),i.getVertexPosition(c,Sr),i.getVertexPosition(l,Mr);let h=Nu(i,e,t,n,yr,Sr,Mr,fc);if(h){let p=new D;Qn.getBarycoord(fc,yr,Sr,Mr,p),s&&(h.uv=Qn.getInterpolatedAttribute(s,o,c,l,p,new xe)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,o,c,l,p,new xe)),a&&(h.normal=Qn.getInterpolatedAttribute(a,o,c,l,p,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new D,materialIndex:0};Qn.getNormal(yr,Sr,Mr,u.normal),h.face=u,h.barycoord=p}return h}function Tl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,p){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+p)+(c-o)/p;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function _c(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Uu(i,e){let t=1-i;return t*t*e}function Fu(i,e){return 2*(1-i)*i*e}function Ou(i,e){return i*i*e}function gs(i,e,t,n){return Uu(i,e)+Fu(i,t)+Ou(i,n)}function Bu(i,e){let t=1-i;return t*t*t*e}function zu(i,e){let t=1-i;return 3*t*t*i*e}function Gu(i,e){return 3*(1-i)*i*i*e}function ku(i,e){return i*i*i*e}function _s(i,e,t,n,s){return Bu(i,e)+zu(i,t)+Gu(i,n)+ku(i,s)}function Vu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Yu(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,p=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>p&&(p=g)}l=Math.max(h-o,p-c),l=l!==0?32767/l:0}return Us(r,a,t,o,c,l,0),a}function fh(i,e,t,n,s){let r;if(s===sd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=xc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=xc(a/n|0,i[a],i[a+1],r);return r&&$i(r,r.next)&&(Os(r),r=r.next),r}function vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($i(t,t.next)||_t(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Us(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Qu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Wu(i,n,s,r):Hu(i)){e.push(c.i,i.i,l.i),Os(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qu(vi(i),e),Us(i,e,t,n,s,r,2)):a===2&&Xu(i,e,t,n,s,r):Us(vi(i),e,t,n,s,r,1);break}}}function Hu(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),p=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=f&&ms(s,o,r,c,a,l,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,p=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,p,u),S=Math.max(o,c,l),m=Math.max(h,p,u),d=Xo(f,g,e,t,n),y=Xo(S,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=d&&M&&M.z<=y;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ms(o,h,c,p,l,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ms(o,h,c,p,l,u,M.x,M.y)&&_t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=d;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ms(o,h,c,p,l,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=S&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ms(o,h,c,p,l,u,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function qu(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$i(n,s)&&mh(n,t,t.next,s)&&Fs(n,s)&&Fs(s,n)&&(e.push(n.i,t.i,s.i),Os(t),Os(t.next),t=i=s),t=t.next}while(t!==i);return vi(t)}function Xu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&td(a,o)){let c=gh(a,o);a=vi(a,a.next),c=vi(c,c.next),Us(a,e,t,n,s,r,0),Us(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Yu(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=fh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ed(l))}s.sort(Ku);for(let r=0;r<s.length;r++)t=Ju(s[r],t);return t}function Ku(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ju(i,e){let t=Zu(i,e);if(!t)return e;let n=gh(t,i);return vi(n,n.next),vi(t,t.next)}function Zu(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if($i(i,t))return t;do{if($i(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ph(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let p=Math.abs(s-t.y)/(n-t.x);Fs(t,i)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&$u(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function $u(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function Qu(i,e,t,n){let s=i;do s.z===0&&(s.z=Xo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ju(s)}function ju(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Xo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ed(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ph(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ms(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ph(i,e,t,n,s,r,a,o)}function td(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!nd(i,e)&&(Fs(i,e)&&Fs(e,i)&&id(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||$i(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $i(i,e){return i.x===e.x&&i.y===e.y}function mh(i,e,t,n){let s=Rr(_t(i,e,t)),r=Rr(_t(i,e,n)),a=Rr(_t(t,n,i)),o=Rr(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&wr(i,t,e)||r===0&&wr(i,n,e)||a===0&&wr(t,i,n)||o===0&&wr(t,e,n))}function wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rr(i){return i>0?1:i<0?-1:0}function nd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Fs(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function id(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gh(i,e){let t=Yo(i.i,i.x,i.y),n=Yo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xc(i,e,t,n){let s=Yo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function vc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function ad(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function od(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sc(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function Sc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function Oi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function xh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ud(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=xh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ud(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Mc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Rl(i,e,t,n){let s=Sd(n);switch(t){case ml:return i*e;case _l:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case li:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case gl:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case Ea:return i*e*4/s.components*s.byteLength;case Zs:case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Ia:case Na:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case er:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Za:case $a:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sd(i){switch(i){case Yt:case ul:return{byteLength:1,components:1};case ns:case dl:case mn:return{byteLength:2,components:1};case Sa:case Ma:return{byteLength:2,components:4};case fn:case ya:case pn:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Rc,Qo,Cc,Xs,Pc,ai,oi,qt,Xt,yi,es,Ys,jo,el,Ic,Si,Lc,Nc,Dc,Uc,Fc,Oc,Bc,zc,tl,nl,Gc,kc,Vc,Hc,Wc,qc,Xc,Yc,Kc,Dr,Ur,Fr,ki,Or,Br,zr,Gr,il,Jc,Zc,En,sl,rl,al,ol,ll,cl,Ks,hl,Mi,ts,_a,xa,Vi,yn,kr,Pt,$c,Js,Vt,va,kn,Yt,ul,dl,ns,ya,fn,pn,mn,Sa,Ma,bi,fl,pl,ml,gl,gn,On,Vn,_l,ba,li,Ta,Ea,Zs,$s,Qs,js,Aa,wa,Ra,Ca,Pa,Ia,La,Na,Da,er,Ua,Fa,Oa,Ba,za,Ga,ka,Va,Ha,Wa,qa,Xa,Ya,Ka,Ja,Za,$a,Qa,ja,eo,tr,to,xs,Vr,Lr,Vo,Ho,Wo,qo,Qc,no,jc,Hn,Gt,vs,ys,ot,Nr,eh,th,nh,ih,xl,sh,rh,vl,yl,ah,Sl,nn,Hi,jl,Wi,hh,bn,Ft,_o,Hr,xe,Ht,D,vo,ec,Ve,yo,tc,nc,it,wi,Wr,xu,qi,vu,Mo,It,pt,qr,Qt,Ms,Xr,lt,Ri,cn,yu,Su,Yn,hr,Kt,ic,sc,sn,bs,Mu,rc,Ci,In,ur,us,bu,Tu,ac,oc,lc,cc,Eu,Pi,bo,Wt,$t,Au,Xi,dh,Kn,dr,He,Ot,Yi,hn,Ln,Eo,Nn,Ii,Li,hc,Ao,wo,Ro,Co,Po,Io,Qn,jn,Dn,un,fr,Ni,Di,Ui,Jn,Zn,fi,ds,pr,mr,pi,yt,gr,wu,Mn,Ts,Es,St,Ru,fs,No,Ki,Cu,tn,Do,Fi,Jt,ps,Ct,dn,Uo,Pu,Iu,Zt,Lu,Bn,Un,Fo,_r,xr,Yr,xi,uc,mi,vr,dc,yr,Sr,Mr,Oo,br,fc,Tr,Mt,Kr,gi,Du,Ar,ei,pc,Jr,As,ws,zn,Rs,Cs,ti,jt,Ji,Zr,mc,gc,Bo,zo,Go,Zi,Ps,$r,Is,Qr,Ls,Ns,Ds,jr,ea,ni,rn,Ko,Sn,Bs,rd,Tn,zs,Gs,ks,_h,cd,hd,an,ta,Gn,Vs,na,ia,ii,sa,ra,aa,oa,en,si,la,ca,ha,Hs,ri,ua,da,vh,fa,pa,ko,Tc,Ec,ma,Pr,Ir,vn,Ws,$n,Ac,wc,kt,qs,Jo,Qi,Bi,zi,ji,ga,Al,fd,wl,pd,md,gd,_d,xd,vd,yd,Zo,ft,b0,$o,Cl=hs(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Rc=0,Qo=1,Cc=2,Xs=1,Pc=2,ai=3,oi=0,qt=1,Xt=2,yi=0,es=1,Ys=2,jo=3,el=4,Ic=5,Si=100,Lc=101,Nc=102,Dc=103,Uc=104,Fc=200,Oc=201,Bc=202,zc=203,tl=204,nl=205,Gc=206,kc=207,Vc=208,Hc=209,Wc=210,qc=211,Xc=212,Yc=213,Kc=214,Dr=0,Ur=1,Fr=2,ki=3,Or=4,Br=5,zr=6,Gr=7,il=0,Jc=1,Zc=2,En=0,sl=1,rl=2,al=3,ol=4,ll=5,cl=6,Ks=7,hl=300,Mi=301,ts=302,_a=303,xa=304,Vi=1e3,yn=1001,kr=1002,Pt=1003,$c=1004,Js=1005,Vt=1006,va=1007,kn=1008,Yt=1009,ul=1010,dl=1011,ns=1012,ya=1013,fn=1014,pn=1015,mn=1016,Sa=1017,Ma=1018,bi=1020,fl=35902,pl=35899,ml=1021,gl=1022,gn=1023,On=1026,Vn=1027,_l=1028,ba=1029,li=1030,Ta=1031,Ea=1033,Zs=33776,$s=33777,Qs=33778,js=33779,Aa=35840,wa=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Na=37488,Da=37489,er=37490,Ua=37491,Fa=37808,Oa=37809,Ba=37810,za=37811,Ga=37812,ka=37813,Va=37814,Ha=37815,Wa=37816,qa=37817,Xa=37818,Ya=37819,Ka=37820,Ja=37821,Za=36492,$a=36494,Qa=36495,ja=36283,eo=36284,tr=36285,to=36286,xs=2300,Vr=2301,Lr=2302,Vo=2303,Ho=2400,Wo=2401,qo=2402,Qc=3200,no=0,jc=1,Hn="",Gt="srgb",vs="srgb-linear",ys="linear",ot="srgb",Nr=7680,eh=519,th=512,nh=513,ih=514,xl=515,sh=516,rh=517,vl=518,yl=519,ah=35044,Sl="300 es",nn=2e3,Hi=2001;jl={},Wi=null;hh={[Dr]:Dr,[Fr]:zr,[Or]:Or,[ki]:Br,[Ur]:Ur,[zr]:Fr,[Gr]:Gr,[Br]:ki},bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,Hr=180/Math.PI;xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],S=r[a+3];if(p!==S||c!==u||l!==f||h!==g){let m=c*u+l*f+h*g+p*S;m<0&&(u=-u,f=-f,g=-g,S=-S,m=-m);let d=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);d=Math.sin(d*y)/T,o=Math.sin(o*y)/T,c=c*d+u*o,l=l*d+f*o,h=h*d+g*o,p=p*d+S*o}else{c=c*d+u*o,l=l*d+f*o,h=h*d+g*o,p=p*d+S*o;let y=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=y,l*=y,h*=y,p*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*p+c*f-l*u,e[t+1]=c*g+h*u+l*p-o*f,e[t+2]=l*g+h*f+o*u-c*p,e[t+3]=h*g-o*p-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*f*g,this._y=l*f*p-u*h*g,this._z=l*h*g+u*f*p,this._w=l*h*p-u*f*g;break;case"YXZ":this._x=u*h*p+l*f*g,this._y=l*f*p-u*h*g,this._z=l*h*g-u*f*p,this._w=l*h*p+u*f*g;break;case"ZXY":this._x=u*h*p-l*f*g,this._y=l*f*p+u*h*g,this._z=l*h*g+u*f*p,this._w=l*h*p-u*f*g;break;case"ZYX":this._x=u*h*p-l*f*g,this._y=l*f*p+u*h*g,this._z=l*h*g-u*f*p,this._w=l*h*p+u*f*g;break;case"YZX":this._x=u*h*p+l*f*g,this._y=l*f*p+u*h*g,this._z=l*h*g-u*f*p,this._w=l*h*p-u*f*g;break;case"XZY":this._x=u*h*p-l*f*g,this._y=l*f*p-u*h*g,this._z=l*h*g+u*f*p,this._w=l*h*p+u*f*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vo=new D,ec=new Ht,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],f=n[5],g=n[8],S=s[0],m=s[3],d=s[6],y=s[1],T=s[4],M=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*S+o*y+c*A,r[3]=a*m+o*T+c*w,r[6]=a*d+o*M+c*_,r[1]=l*S+h*y+p*A,r[4]=l*m+h*T+p*w,r[7]=l*d+h*M+p*_,r[2]=u*S+f*y+g*A,r[5]=u*m+f*T+g*w,r[8]=u*d+f*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*p+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=p*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yo.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yo.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yo=new Ve,tc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=_u();Wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Ss("canvas")),wi.width=e.width,wi.height=e.height;let s=wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xu=0,qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return t||(e.images[this.uuid]=n),n}};vu=0,Mo=new D,It=class i extends bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Vt,a=kn,o=gn,c=Yt,l=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=is(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=hl;It.DEFAULT_ANISOTROPY=1;pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],f=c[5],g=c[9],S=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+S)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(f+1)/2,A=(d+1)/2,w=(h+u)/4,_=(p+S)/4,E=(g+m)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(p-S)*(p-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(p-S)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ms=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xr=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,p,u,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,p,u,f,g,S,m)}set(e,t,n,s,r,a,o,c,l,h,p,u,f,g,S,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=p,d[14]=u,d[3]=f,d[7]=g,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),a=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*p,g=o*h,S=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=f+g*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*p,g=l*h,S=l*p;t[0]=u+S*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*p,g=l*h,S=l*p;t[0]=u-S*o,t[4]=-a*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*p,g=o*h,S=o*p;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+S,t[1]=c*p,t[5]=S*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=S-u*p,t[8]=g*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*p+g,t[10]=u-S*p}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,S=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+S,t[5]=a*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*h,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yu,e,Su)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Yn.crossVectors(n,Kt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Yn.crossVectors(n,Kt)),Yn.normalize(),hr.crossVectors(Kt,Yn),s[0]=Yn.x,s[4]=hr.x,s[8]=Kt.x,s[1]=Yn.y,s[5]=hr.y,s[9]=Kt.y,s[2]=Yn.z,s[6]=hr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],f=n[13],g=n[2],S=n[6],m=n[10],d=n[14],y=n[3],T=n[7],M=n[11],A=n[15],w=s[0],_=s[4],E=s[8],F=s[12],L=s[1],N=s[5],k=s[9],X=s[13],C=s[2],z=s[6],V=s[10],O=s[14],ie=s[3],W=s[7],ee=s[11],te=s[15];return r[0]=a*w+o*L+c*C+l*ie,r[4]=a*_+o*N+c*z+l*W,r[8]=a*E+o*k+c*V+l*ee,r[12]=a*F+o*X+c*O+l*te,r[1]=h*w+p*L+u*C+f*ie,r[5]=h*_+p*N+u*z+f*W,r[9]=h*E+p*k+u*V+f*ee,r[13]=h*F+p*X+u*O+f*te,r[2]=g*w+S*L+m*C+d*ie,r[6]=g*_+S*N+m*z+d*W,r[10]=g*E+S*k+m*V+d*ee,r[14]=g*F+S*X+m*O+d*te,r[3]=y*w+T*L+M*C+A*ie,r[7]=y*_+T*N+M*z+A*W,r[11]=y*E+T*k+M*V+A*ee,r[15]=y*F+T*X+M*O+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],f=e[14],g=e[3],S=e[7],m=e[11],d=e[15],y=c*f-l*u,T=o*f-l*p,M=o*u-c*p,A=a*f-l*h,w=a*u-c*h,_=a*p-o*h;return t*(S*y-m*T+d*M)-n*(g*y-m*A+d*w)+s*(g*T-S*A+d*_)-r*(g*M-S*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],f=e[11],g=e[12],S=e[13],m=e[14],d=e[15],y=t*o-n*a,T=t*c-s*a,M=t*l-r*a,A=n*c-s*o,w=n*l-r*o,_=s*l-r*c,E=h*S-p*g,F=h*m-u*g,L=h*d-f*g,N=p*m-u*S,k=p*d-f*S,X=u*d-f*m,C=y*X-T*k+M*N+A*L-w*F+_*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return e[0]=(o*X-c*k+l*N)*z,e[1]=(s*k-n*X-r*N)*z,e[2]=(S*_-m*w+d*A)*z,e[3]=(u*w-p*_-f*A)*z,e[4]=(c*L-a*X-l*F)*z,e[5]=(t*X-s*L+r*F)*z,e[6]=(m*M-g*_-d*T)*z,e[7]=(h*_-u*M+f*T)*z,e[8]=(a*k-o*L+l*E)*z,e[9]=(n*L-t*k-r*E)*z,e[10]=(g*w-S*M+d*y)*z,e[11]=(p*M-h*w-f*y)*z,e[12]=(o*F-a*N-c*E)*z,e[13]=(t*N-n*F+s*E)*z,e[14]=(S*T-g*A-m*y)*z,e[15]=(h*A-p*T+u*y)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,p=o+o,u=r*l,f=r*h,g=r*p,S=a*h,m=a*p,d=o*p,y=c*l,T=c*h,M=c*p,A=n.x,w=n.y,_=n.z;return s[0]=(1-(S+d))*A,s[1]=(f+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+d))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(m-y)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ri.set(s[0],s[1],s[2]).length(),o=Ri.set(s[4],s[5],s[6]).length(),c=Ri.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let l=1/a,h=1/o,p=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=p,cn.elements[9]*=p,cn.elements[10]*=p,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=nn,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,S;if(c)g=r/(a-r),S=a*r/(a-r);else if(o===nn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Hi)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=nn,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,S;if(c)g=1/(a-r),S=a/(a-r);else if(o===nn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Hi)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ri=new D,cn=new lt,yu=new D(0,0,0),Su=new D(1,1,1),Yn=new D,hr=new D,Kt=new D,ic=new lt,sc=new Ht,sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mu=0,rc=new D,Ci=new Ht,In=new lt,ur=new D,us=new D,bu=new D,Tu=new Ht,ac=new D(1,0,0),oc=new D(0,1,0),lc=new D(0,0,1),cc={type:"added"},Eu={type:"removed"},Pi={type:"childadded",child:null},bo={type:"childremoved",child:null},Wt=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new sn,n=new Ht,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ve}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(ac,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return rc.copy(e).applyQuaternion(this.quaternion),this.position.add(rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ac,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(us,ur,this.up):In.lookAt(ur,us,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(In),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eu),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new D(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$t=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),d=this._getHandJoint(l,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},dr={h:0,s:0,l:0};He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=pu(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return it.workingToColorSpace(Ot.copy(this),e),Math.round(et(Ot.r*255,0,255))*65536+Math.round(et(Ot.g*255,0,255))*256+Math.round(et(Ot.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Gt){it.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(dr);let n=xo(Kn.h,dr.h,t),s=xo(Kn.s,dr.s,t),r=xo(Kn.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new He;He.NAMES=dh;Yi=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hn=new D,Ln=new D,Eo=new D,Nn=new D,Ii=new D,Li=new D,hc=new D,Ao=new D,wo=new D,Ro=new D,Co=new pt,Po=new pt,Io=new pt,Qn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Ln.subVectors(n,t),Eo.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(Ln),c=hn.dot(Eo),l=Ln.dot(Ln),h=Ln.dot(Eo),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Co.setScalar(0),Po.setScalar(0),Io.setScalar(0),Co.fromBufferAttribute(e,t),Po.fromBufferAttribute(e,n),Io.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Co,r.x),a.addScaledVector(Po,r.y),a.addScaledVector(Io,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Ln.subVectors(e,t),hn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Li.subVectors(r,n),Ao.subVectors(e,n);let c=Ii.dot(Ao),l=Li.dot(Ao);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,s);let h=Ii.dot(wo),p=Li.dot(wo);if(h>=0&&p<=h)return t.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ii,a);Ro.subVectors(e,r);let f=Ii.dot(Ro),g=Li.dot(Ro);if(g>=0&&f<=g)return t.copy(r);let S=f*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Li,o);let m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return hc.subVectors(r,s),o=(p-h)/(p-h+(f-g)),t.copy(s).addScaledVector(hc,o);let d=1/(m+S+u);return a=S*d,o=u*d,t.copy(n).addScaledVector(Ii,a).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(e.matrixWorld),this.union(fr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),pr.subVectors(this.max,ds),Ni.subVectors(e.a,ds),Di.subVectors(e.b,ds),Ui.subVectors(e.c,ds),Jn.subVectors(Di,Ni),Zn.subVectors(Ui,Di),fi.subVectors(Ni,Ui);let t=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-fi.z,fi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,fi.z,0,-fi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-fi.y,fi.x,0];return!Lo(t,Ni,Di,Ui,pr)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Ni,Di,Ui,pr))?!1:(mr.crossVectors(Jn,Zn),t=[mr.x,mr.y,mr.z],Lo(t,Ni,Di,Ui,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new D,new D,new D,new D,new D,new D,new D,new D],un=new D,fr=new jn,Ni=new D,Di=new D,Ui=new D,Jn=new D,Zn=new D,fi=new D,ds=new D,pr=new D,mr=new D,pi=new D;yt=new D,gr=new xe,wu=0,Mn=class extends bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gu(e,this.array)}},Ts=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Es=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},St=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ru=new jn,fs=new D,No=new D,Ki=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ru.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(No)),this.expandByPoint(fs.copy(e.center).sub(No))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cu=0,tn=new lt,Do=new Wt,Fi=new D,Jt=new jn,ps=new jn,Ct=new D,dn=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(du(e)?Es:Ts)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Do.lookAt(e),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Jt.min,ps.min),Jt.expandByPoint(Ct),Ct.addVectors(Jt.max,ps.max),Jt.expandByPoint(Ct)):(Jt.expandByPoint(ps.min),Jt.expandByPoint(ps.max))}Jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ct.fromBufferAttribute(o,l),c&&(Fi.fromBufferAttribute(e,l),Ct.add(Fi)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new D,c[F]=new D;let h=new D,p=new D,u=new D,f=new xe,g=new xe,S=new xe,m=new D,d=new D;function y(F,L,N){l[F]=l[L]=l[N]=1,h.fromBufferAttribute(n,F),p.fromBufferAttribute(n,L),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,L),S.fromBufferAttribute(r,N),p.sub(h),u.sub(h),g.sub(f),S.sub(f);let k=1/(g.x*S.y-S.x*g.y);isFinite(k)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(k),d.copy(u).multiplyScalar(g.x).addScaledVector(p,-S.x).multiplyScalar(k),o[F].add(m),o[L].add(m),o[N].add(m),c[F].add(d),c[L].add(d),c[N].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,L=T.length;F<L;++F){let N=T[F],k=N.start,X=N.count;for(let C=k,z=k+X;C<z;C+=3)y(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new D,A=new D,w=new D,_=new D;function E(F){w.fromBufferAttribute(s,F),_.copy(w);let L=o[F];M.copy(L),M.sub(w.multiplyScalar(w.dot(L))).normalize(),A.crossVectors(_,L);let k=A.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,k)}for(let F=0,L=n.count;F<L;++F)l[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,p=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let d=0;d<h;d++)u[g++]=l[f++]}return new Mn(u,h,p)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=new D,Pu=new D,Iu=new Ve,Zt=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uo.subVectors(n,t).cross(Pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Iu.getNormalMatrix(e),s=this.coplanarPoint(Uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lu=0,Bn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=is(),this.name="",this.type="Material",this.blending=es,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Un=new D,Fo=new D,_r=new D,xr=new D,Yr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fo.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Fo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=xr.dot(this.direction),c=-xr.dot(_r),l=xr.lengthSq(),h=Math.abs(1-a*a),p,u,f,g;if(h>0)if(p=a*c-o,u=a*o-c,g=r*h,p>=0)if(u>=-g)if(u<=g){let S=1/h;p*=S,u*=S,f=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u<=-g?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l):u<=g?(p=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fo).addScaledVector(_r,u),f}intersectSphere(e,t){if(e.radius<0)return null;Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,S=t.y-a.y,m=t.z-a.z,d=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(c),A=Math.abs(l),w=Math.abs(h),_,E,F,L,N,k,X,C,z,V,O,ie;if(M>=A&&M>=w?(F=c,k=p,z=g,ie=d,c>=0?(_=l,E=h,L=u,N=f,X=S,C=m,V=y,O=T):(_=h,E=l,L=f,N=u,X=m,C=S,V=T,O=y)):A>=w?(F=l,k=u,z=S,ie=y,l>=0?(_=h,E=c,L=f,N=p,X=m,C=g,V=T,O=d):(_=c,E=h,L=p,N=f,X=g,C=m,V=d,O=T)):(F=h,k=f,z=m,ie=T,h>=0?(_=c,E=l,L=p,N=u,X=g,C=S,V=d,O=y):(_=l,E=c,L=u,N=p,X=S,C=g,V=y,O=d)),F===0)return null;let W=_/F,ee=E/F,te=1/F,Ae=L-W*k,Fe=N-ee*k,Z=X-W*z,ce=C-ee*z,Ee=V-W*ie,Ne=O-ee*ie,re=Ee*ce-Ne*Z,we=Ae*Ne-Fe*Ee,je=Z*Fe-ce*Ae;if(s){if(re<0||we<0||je<0)return null}else if((re<0||we<0||je<0)&&(re>0||we>0||je>0))return null;let Ie=re+we+je;if(Ie===0)return null;let Be=te*(re*k+we*z+je*ie);return(Ie>0?Be<0:Be>0)?null:this.at(Be/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uc=new lt,mi=new Yr,vr=new Ki,dc=new D,yr=new D,Sr=new D,Mr=new D,Oo=new D,br=new D,fc=new D,Tr=new D,Mt=class extends Wt{constructor(e=new dn,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],p=r[c];h!==0&&(Oo.fromBufferAttribute(p,e),a?br.addScaledVector(Oo,h):br.addScaledVector(Oo.sub(t),h))}t.add(br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(vr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(vr,dc)===null||mi.origin.distanceToSquared(dc)>(e.far-e.near)**2))&&(uc.copy(r).invert(),mi.copy(e.ray).applyMatrix4(uc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let w=o.getX(M),_=o.getX(M+1),E=o.getX(M+2);s=Er(this,d,e,n,l,h,p,w,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=g,d=S;m<d;m+=3){let y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Er(this,a,e,n,l,h,p,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let m=u[g],d=a[m.materialIndex],y=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,A=T;M<A;M+=3){let w=M,_=M+1,E=M+2;s=Er(this,d,e,n,l,h,p,w,_,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=g,d=S;m<d;m+=3){let y=m,T=m+1,M=m+2;s=Er(this,a,e,n,l,h,p,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Kr=class extends It{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Pt,h=Pt,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gi=new Ki,Du=new xe(.5,.5),Ar=new D,ei=class{constructor(e=new Zt,t=new Zt,n=new Zt,s=new Zt,r=new Zt,a=new Zt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],f=r[7],g=r[8],S=r[9],m=r[10],d=r[11],y=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,d-g,A-y).normalize(),s[1].setComponents(l+a,f+h,d+g,A+y).normalize(),s[2].setComponents(l+o,f+p,d+S,A+T).normalize(),s[3].setComponents(l-o,f-p,d-S,A-T).normalize(),n)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,d-m,A-M).normalize();else if(s[4].setComponents(l-c,f-u,d-m,A-M).normalize(),t===nn)s[5].setComponents(l+c,f+u,d+m,A+M).normalize();else if(t===Hi)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=Du.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pc=new lt,Jr=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},As=class extends It{constructor(e=[],t=Mi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends It{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class extends It{constructor(e,t,n=fn,s,r,a,o=Pt,c=Pt,l,h=On,p=1){if(h!==On&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rs=class extends zn{constructor(e,t=fn,n=Mi,s,r,a=Pt,o=Pt,c,l=On){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cs=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function g(S,m,d,y,T,M,A,w,_,E,F){let L=M/_,N=A/E,k=M/2,X=A/2,C=w/2,z=_+1,V=E+1,O=0,ie=0,W=new D;for(let ee=0;ee<V;ee++){let te=ee*N-X;for(let Ae=0;Ae<z;Ae++){let Fe=Ae*L-k;W[S]=Fe*y,W[m]=te*T,W[d]=C,l.push(W.x,W.y,W.z),W[S]=0,W[m]=0,W[d]=w>0?1:-1,h.push(W.x,W.y,W.z),p.push(Ae/_),p.push(1-ee/E),O+=1}}for(let ee=0;ee<E;ee++)for(let te=0;te<_;te++){let Ae=u+te+z*ee,Fe=u+te+z*(ee+1),Z=u+(te+1)+z*(ee+1),ce=u+(te+1)+z*ee;c.push(Ae,Fe,ce),c.push(Fe,Z,ce),ie+=6}o.addGroup(f,ie,F),f+=ie,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new xe:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,c=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(et(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(et(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ji=class extends jt{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*p+this.aX,l=u*p+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zr=class extends Ji{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};mc=new D,gc=new D,Bo=new Tl,zo=new Tl,Go=new Tl,Zi=class extends jt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(gc.subVectors(s[0],s[1]).add(s[0]),l=gc);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(p),f),S=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),Bo.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,g,S,m),zo.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,g,S,m),Go.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),zo.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Go.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Bo.calc(c),zo.calc(c),Go.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ps=class extends jt{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends jt{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,s.x,r.x,a.x,o.x),_s(e,s.y,r.y,a.y,o.y),_s(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Is=class extends jt{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends jt{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends jt{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(e,s.x,r.x,a.x),gs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends jt{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(e,s.x,r.x,a.x),gs(e,s.y,r.y,a.y),gs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ds=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(_c(o,c.x,l.x,h.x,p.x),_c(o,c.y,l.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},jr=Object.freeze({__proto__:null,ArcCurve:Zr,CatmullRomCurve3:Zi,CubicBezierCurve:Ps,CubicBezierCurve3:$r,EllipseCurve:Ji,LineCurve:Is,LineCurve3:Qr,QuadraticBezierCurve:Ls,QuadraticBezierCurve3:Ns,SplineCurve:Ds}),ea=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jr[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ni=class extends ea{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Is(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ls(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ps(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ds(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ji(e,t,n,s,r,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rn=class extends ni{constructor(e){super(e),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ni().fromJSON(s))}return this}};Ko=class{static triangulate(e,t,n=2){return Vu(e,t,n)}},Sn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vc(e),yc(n,e);let a=e.length;t.forEach(vc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yc(n,t[c]);let o=Ko.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Bs=class i extends dn{constructor(e=new rn([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new St(s,3)),this.setAttribute("uv",new St(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:rd,T,M=!1,A,w,_,E;if(d){T=d.getSpacedPoints(h),M=!0,u=!1;let j=d.isCatmullRomCurve3?d.closed:!1;A=d.computeFrenetFrames(h,j),w=new D,_=new D,E=new D}u||(m=0,f=0,g=0,S=0);let F=o.extractPoints(l),L=F.shape,N=F.holes;if(!Sn.isClockWise(L)){L=L.reverse();for(let j=0,ue=N.length;j<ue;j++){let de=N[j];Sn.isClockWise(de)&&(N[j]=de.reverse())}}function X(j){let de=10000000000000001e-36,Te=j[0];for(let ge=1;ge<=j.length;ge++){let ke=ge%j.length,De=j[ke],Ye=De.x-Te.x,Ke=De.y-Te.y,Je=Ye*Ye+Ke*Ke,I=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Te.x),Math.abs(Te.y)),mt=de*I*I;if(Je<=mt){j.splice(ke,1),ge--;continue}Te=De}}X(L),N.forEach(X);let C=N.length,z=L;for(let j=0;j<C;j++){let ue=N[j];L=L.concat(ue)}function V(j,ue,de){return ue||Ge("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ue,de)}let O=L.length;function ie(j,ue,de){let Te,ge,ke,De=j.x-ue.x,Ye=j.y-ue.y,Ke=de.x-j.x,Je=de.y-j.y,I=De*De+Ye*Ye,mt=De*Je-Ye*Ke;if(Math.abs(mt)>Number.EPSILON){let Ze=Math.sqrt(I),st=Math.sqrt(Ke*Ke+Je*Je),le=ue.x-Ye/Ze,dt=ue.y+De/Ze,Y=de.x-Je/st,pe=de.y+Ke/st,b=((Y-le)*Je-(pe-dt)*Ke)/(De*Je-Ye*Ke);Te=le+De*b-j.x,ge=dt+Ye*b-j.y;let x=Te*Te+ge*ge;if(x<=2)return new xe(Te,ge);ke=Math.sqrt(x/2)}else{let Ze=!1;De>Number.EPSILON?Ke>Number.EPSILON&&(Ze=!0):De<-Number.EPSILON?Ke<-Number.EPSILON&&(Ze=!0):Math.sign(Ye)===Math.sign(Je)&&(Ze=!0),Ze?(Te=-Ye,ge=De,ke=Math.sqrt(I)):(Te=De,ge=Ye,ke=Math.sqrt(I/2))}return new xe(Te/ke,ge/ke)}let W=[];for(let j=0,ue=z.length,de=ue-1,Te=j+1;j<ue;j++,de++,Te++)de===ue&&(de=0),Te===ue&&(Te=0),W[j]=ie(z[j],z[de],z[Te]);let ee=[],te,Ae=W.concat();for(let j=0,ue=C;j<ue;j++){let de=N[j];te=[];for(let Te=0,ge=de.length,ke=ge-1,De=Te+1;Te<ge;Te++,ke++,De++)ke===ge&&(ke=0),De===ge&&(De=0),te[Te]=ie(de[Te],de[ke],de[De]);ee.push(te),Ae=Ae.concat(te)}let Fe;if(m===0)Fe=Sn.triangulateShape(z,N);else{let j=[],ue=[];for(let de=0;de<m;de++){let Te=de/m,ge=f*Math.cos(Te*Math.PI/2),ke=g*Math.sin(Te*Math.PI/2)+S;for(let De=0,Ye=z.length;De<Ye;De++){let Ke=V(z[De],W[De],ke);we(Ke.x,Ke.y,-ge),Te===0&&j.push(Ke)}for(let De=0,Ye=C;De<Ye;De++){let Ke=N[De];te=ee[De];let Je=[];for(let I=0,mt=Ke.length;I<mt;I++){let Ze=V(Ke[I],te[I],ke);we(Ze.x,Ze.y,-ge),Te===0&&Je.push(Ze)}Te===0&&ue.push(Je)}}Fe=Sn.triangulateShape(j,ue)}let Z=Fe.length,ce=g+S;for(let j=0;j<O;j++){let ue=u?V(L[j],Ae[j],ce):L[j];M?(_.copy(A.normals[0]).multiplyScalar(ue.x),w.copy(A.binormals[0]).multiplyScalar(ue.y),E.copy(T[0]).add(_).add(w),we(E.x,E.y,E.z)):we(ue.x,ue.y,0)}for(let j=1;j<=h;j++)for(let ue=0;ue<O;ue++){let de=u?V(L[ue],Ae[ue],ce):L[ue];M?(_.copy(A.normals[j]).multiplyScalar(de.x),w.copy(A.binormals[j]).multiplyScalar(de.y),E.copy(T[j]).add(_).add(w),we(E.x,E.y,E.z)):we(de.x,de.y,p/h*j)}for(let j=m-1;j>=0;j--){let ue=j/m,de=f*Math.cos(ue*Math.PI/2),Te=g*Math.sin(ue*Math.PI/2)+S;for(let ge=0,ke=z.length;ge<ke;ge++){let De=V(z[ge],W[ge],Te);we(De.x,De.y,p+de)}for(let ge=0,ke=N.length;ge<ke;ge++){let De=N[ge];te=ee[ge];for(let Ye=0,Ke=De.length;Ye<Ke;Ye++){let Je=V(De[Ye],te[Ye],Te);M?we(Je.x,Je.y+T[h-1].y,T[h-1].x+de):we(Je.x,Je.y,p+de)}}}Ee(),Ne();function Ee(){let j=s.length/3;if(u){let ue=0,de=O*ue;for(let Te=0;Te<Z;Te++){let ge=Fe[Te];je(ge[2]+de,ge[1]+de,ge[0]+de)}ue=h+m*2,de=O*ue;for(let Te=0;Te<Z;Te++){let ge=Fe[Te];je(ge[0]+de,ge[1]+de,ge[2]+de)}}else{for(let ue=0;ue<Z;ue++){let de=Fe[ue];je(de[2],de[1],de[0])}for(let ue=0;ue<Z;ue++){let de=Fe[ue];je(de[0]+O*h,de[1]+O*h,de[2]+O*h)}}n.addGroup(j,s.length/3-j,0)}function Ne(){let j=s.length/3,ue=0;re(z,ue),ue+=z.length;for(let de=0,Te=N.length;de<Te;de++){let ge=N[de];re(ge,ue),ue+=ge.length}n.addGroup(j,s.length/3-j,1)}function re(j,ue){let de=j.length;for(;--de>=0;){let Te=de,ge=de-1;ge<0&&(ge=j.length-1);for(let ke=0,De=h+m*2;ke<De;ke++){let Ye=O*ke,Ke=O*(ke+1),Je=ue+Te+Ye,I=ue+ge+Ye,mt=ue+ge+Ke,Ze=ue+Te+Ke;Ie(Je,I,mt,Ze)}}}function we(j,ue,de){c.push(j),c.push(ue),c.push(de)}function je(j,ue,de){Be(j),Be(ue),Be(de);let Te=s.length/3,ge=y.generateTopUV(n,s,Te-3,Te-2,Te-1);qe(ge[0]),qe(ge[1]),qe(ge[2])}function Ie(j,ue,de,Te){Be(j),Be(ue),Be(Te),Be(ue),Be(de),Be(Te);let ge=s.length/3,ke=y.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);qe(ke[0]),qe(ke[1]),qe(ke[3]),qe(ke[1]),qe(ke[2]),qe(ke[3])}function Be(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function qe(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ad(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jr[s.type]().fromJSON(s)),new i(n,e.options)}},rd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new xe(r,a),new xe(o,c),new xe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],p=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],S=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new xe(a,1-c),new xe(l,1-p),new xe(u,1-g),new xe(S,1-d)]:[new xe(o,1-c),new xe(h,1-p),new xe(f,1-g),new xe(m,1-d)]}};Tn=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=e/o,u=t/c,f=[],g=[],S=[],m=[];for(let d=0;d<h;d++){let y=d*u-a;for(let T=0;T<l;T++){let M=T*p-r;g.push(M,-y,0),S.push(0,0,1),m.push(T/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let T=y+l*d,M=y+l*(d+1),A=y+1+l*(d+1),w=y+1+l*d;f.push(T,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(S,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zs=class i extends dn{constructor(e=new rn([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(r,3)),this.setAttribute("uv",new St(a,2));function l(h){let p=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Sn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];Sn.isClockWise(y)===!0&&(g[m]=y.reverse())}let S=Sn.triangulateShape(f,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];f=f.concat(y)}for(let m=0,d=f.length;m<d;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,d=S.length;m<d;m++){let y=S[m],T=y[0]+p,M=y[1]+p,A=y[2]+p;n.push(T,M,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return od(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};Gs=class i extends dn{constructor(e=new Ns(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,c=new D,l=new xe,h=new D,p=[],u=[],f=[],g=[];S(),this.setIndex(g),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function S(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),y(),d()}function m(T){h=e.getPointAt(T/t,h);let M=a.normals[T],A=a.binormals[T];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,E=Math.sin(_),F=-Math.cos(_);c.x=F*M.x+E*A.x,c.y=F*M.y+E*A.y,c.z=F*M.z+E*A.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,p.push(o.x,o.y,o.z)}}function d(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let A=(s+1)*(T-1)+(M-1),w=(s+1)*T+(M-1),_=(s+1)*T+M,E=(s+1)*(T-1)+M;g.push(A,w,E),g.push(w,_,E)}}function y(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)l.x=T/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ks=class extends Bn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};_h={clone:Ti,merge:Bt},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vs=class extends Gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},na=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=e,o=2*t-n;break;case qo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wo:a=e,c=2*n-t;break;case qo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),S=g*g,m=S*g,d=-u*m+2*u*S-u*g,y=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*S+.5*g,M=f*m-f*S;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+y*a[l+A]+T*a[c+A]+M*a[p+A];return r}},ra=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*h;return r}},aa=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-t)/(s-t),S=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let S=a[l+g],m=a[c+g],d=f*u+g*2,y=p[d],T=p[d+1],M=e*u+g*2,A=h[M],w=h[M+1],_=dd(n,t,y,A,s);r[g]=xh(_,S,T,w,m)}return r}};en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oi(t,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oi(e.times,Array),values:Oi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Cr(e.settings)&&(n.settings={inTangents:Oi(e.settings.inTangents,Array),outTangents:Oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case Lr:t=this.InterpolantFactoryMethodSmooth;break;case Vo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Lr;case this.InterpolantFactoryMethodBezier:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Cr(this.settings)&&(Mc(this.settings.inTangents,e),Mc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Cr(this.settings)&&(bc(this.settings.inTangents,e),bc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ge("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ge("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*n,u=p-n,f=p+n;for(let g=0;g!==n;++g){let S=t[p+g];if(S!==t[u+g]||S!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Vr;si=class extends en{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=xs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;la=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="color";ca=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="number";ha=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ht.slerpFlat(r,0,a,l-o,a,l,c);return r}},Hs=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;ri=class extends en{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=xs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;ua=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="vector";da=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let f=l[p],g=l[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vh=new da,fa=class{constructor(e){this.manager=e!==void 0?e:vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";pa=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ko=new lt,Tc=new D,Ec=new D,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Yt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ei,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Hi||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pr=new D,Ir=new Ht,vn=new D,Ws=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Ir,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pr,Ir,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Ir,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$n=new D,Ac=new xe,wc=new xe,kt=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,wc),t.subVectors(wc,Ac)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jo=class extends ma{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Jo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bi=-90,zi=1,ji=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Bi,zi,e,t);s.layers=this.layers,this.add(s);let r=new kt(Bi,zi,e,t);r.layers=this.layers,this.add(r);let a=new kt(Bi,zi,e,t);a.layers=this.layers,this.add(a);let o=new kt(Bi,zi,e,t);o.layers=this.layers,this.add(o);let c=new kt(Bi,zi,e,t);c.layers=this.layers,this.add(c);let l=new kt(Bi,zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Al="\\[\\]\\.:\\/",fd=new RegExp("["+Al+"]","g"),wl="[^"+Al+"]",pd="[^"+Al.replace("\\.","")+"]",md=/((?:WC+[\/:])*)/.source.replace("WC",wl),gd=/(WCOD+)?/.source.replace("WCOD",pd),_d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),vd=new RegExp("^"+md+gd+_d+xd+"$"),yd=["material","materials","bones","map"],Zo=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Zo;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];b0=new Float32Array(1),$o=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function kh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){let h=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,h);else{p.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<p.length;f++){let g=p[u],S=p[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,p[u]=S)}p.length=u+1;for(let f=0,g=p.length;f<g;f++){let S=p[f];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function rm(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,c,l,h=null,p=0,u=null;function f(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let M=y.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(y){let T=!1,M=f(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,T){let M=f(T);M&&M.isCubeTexture?(l===void 0&&(l=new Mt(new ti(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Ti(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vh),l.material.toneMapped=it.getTransfer(M.colorSpace)!==ot,(h!==M||p!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Mt(new Tn(2,2),new an({name:"BackgroundMaterial",uniforms:Ti(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=it.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,T){y.getRGB(io,El(i)),t.buffers.color.setClear(io.r,io.g,io.b,T,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:S,dispose:d}}function am(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,k,X,C,z){let V=!1,O=p(N,C,X,k);r!==O&&(r=O,l(r.object)),V=f(N,C,X,z),V&&g(N,C,X,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(N,k,X,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,k,X,C){let z=C.wireframe===!0,V=n[k.id];V===void 0&&(V={},n[k.id]=V);let O=N.isInstancedMesh===!0?N.id:0,ie=V[O];ie===void 0&&(ie={},V[O]=ie);let W=ie[X.id];W===void 0&&(W={},ie[X.id]=W);let ee=W[z];return ee===void 0&&(ee=u(c()),W[z]=ee),ee}function u(N){let k=[],X=[],C=[];for(let z=0;z<t;z++)k[z]=0,X[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:C,object:N,attributes:{},index:null}}function f(N,k,X,C){let z=r.attributes,V=k.attributes,O=0,ie=X.getAttributes();for(let W in ie)if(ie[W].location>=0){let te=z[W],Ae=V[W];if(Ae===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Ae=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Ae=N.instanceColor)),te===void 0||te.attribute!==Ae||Ae&&te.data!==Ae.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function g(N,k,X,C){let z={},V=k.attributes,O=0,ie=X.getAttributes();for(let W in ie)if(ie[W].location>=0){let te=V[W];te===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));let Ae={};Ae.attribute=te,te&&te.data&&(Ae.data=te.data),z[W]=Ae,O++}r.attributes=z,r.attributesNum=O,r.index=C}function S(){let N=r.newAttributes;for(let k=0,X=N.length;k<X;k++)N[k]=0}function m(N){d(N,0)}function d(N,k){let X=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;X[N]=1,C[N]===0&&(i.enableVertexAttribArray(N),C[N]=1),z[N]!==k&&(i.vertexAttribDivisor(N,k),z[N]=k)}function y(){let N=r.newAttributes,k=r.enabledAttributes;for(let X=0,C=k.length;X<C;X++)k[X]!==N[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function T(N,k,X,C,z,V,O){O===!0?i.vertexAttribIPointer(N,k,X,z,V):i.vertexAttribPointer(N,k,X,C,z,V)}function M(N,k,X,C){S();let z=C.attributes,V=X.getAttributes(),O=k.defaultAttributeValues;for(let ie in V){let W=V[ie];if(W.location>=0){let ee=z[ie];if(ee===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let te=ee.normalized,Ae=ee.itemSize,Fe=e.get(ee);if(Fe===void 0)continue;let Z=Fe.buffer,ce=Fe.type,Ee=Fe.bytesPerElement,Ne=ce===i.INT||ce===i.UNSIGNED_INT||ee.gpuType===ya;if(ee.isInterleavedBufferAttribute){let re=ee.data,we=re.isInterleavedBuffer===!0?re.stride:re.itemSize,je=ee.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ie=0;Ie<W.locationSize;Ie++)d(W.location+Ie,re.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ie=0;Ie<W.locationSize;Ie++)m(W.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ie=0;Ie<W.locationSize;Ie++)T(W.location+Ie,Ae/W.locationSize,ce,te,we*Ee,(je+Ae/W.locationSize*Ie)*Ee,Ne)}else{if(ee.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)d(W.location+re,ee.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let re=0;re<W.locationSize;re++)m(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let re=0;re<W.locationSize;re++)T(W.location+re,Ae/W.locationSize,ce,te,Ae*Ee,Ae/W.locationSize*re*Ee,Ne)}}else if(O!==void 0){let te=O[ie];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}y()}function A(){F();for(let N in n){let k=n[N];for(let X in k){let C=k[X];for(let z in C){let V=C[z];for(let O in V)h(V[O].object),delete V[O];delete C[z]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let X in k){let C=k[X];for(let z in C){let V=C[z];for(let O in V)h(V[O].object),delete V[O];delete C[z]}}delete n[N.id]}function _(N){for(let k in n){let X=n[k];for(let C in X){let z=X[C];if(z[N.id]===void 0)continue;let V=z[N.id];for(let O in V)h(V[O].object),delete V[O];delete z[N.id]}}}function E(N){for(let k in n){let X=n[k],C=N.isInstancedMesh===!0?N.id:0,z=X[C];if(z!==void 0){for(let V in z){let O=z[V];for(let ie in O)h(O[ie].object),delete O[ie];delete z[V]}delete X[C],Object.keys(X).length===0&&delete n[k]}}}function F(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function om(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==gn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yt&&_!==pn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:w}}function cm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zt,o=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){let g=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,T=y*4,M=d.clippingState||null;c.value=M,M=h(g,u,T,f);for(let A=0;A!==T;++A)M[A]=t[A];d.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,f,g){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=c.value,g!==!0||m===null){let d=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=f;T!==S;++T,M+=4)a.copy(p[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function Sh(i,e,t){return new sr(i,{minFilter:kn,generateMipmaps:e,type:mn,colorSpace:vs,depthBuffer:t})}function rr(i,e,t){return new an({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:qt,blending:yi,depthTest:!1,depthWrite:!1})}function mm(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hh}u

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
	`)}function gm(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function _m(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${um}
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
	`)}function Mh(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bh(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_a||f===xa)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new sr(g.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===_a||f===xa,S=f===Mi||f===ts;if(g||S){let m=t.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new rs(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||S&&y&&c(y)?(n===null&&(n=new rs(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===_a?u.mapping=Mi:f===xa&&(u.mapping=ts),u}function c(u){let f=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function vm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function p(g){let S=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let y=S!==null?S.array.length:m.array.length/3-1,T=m.count>=65535?Es:Ts,M=new T(Math.ceil(y/3)*6,1),A=M.array;if(S!==null){let _=S.array;d=S.version;for(let E=0,F=0;E<y;E+=3){let L=_[E+0],N=_[E+1],k=_[E+2];A[F++]=L,A[F++]=N,A[F++]=N,A[F++]=k,A[F++]=k,A[F++]=L}}else{d=m.version;for(let _=0,E=0;_<y;_+=3){let F=_+0,L=_+1,N=_+2;A[E++]=F,A[E++]=L,A[E++]=L,A[E++]=N,A[E++]=N,A[E++]=F}}M.version=d;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function u(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Sm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function l(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),t.update(u,n,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let S=0;for(let m=0;m<f;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Mm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*p),_=new Ms(w,M,A,p);_.type=pn,_.needsUpdate=!0;let E=T*4;for(let L=0;L<p;L++){let N=m[L],k=d[L],X=y[L],C=M*A*4*L;for(let z=0;z<N.count;z++){let V=z*E;f===!0&&(s.fromBufferAttribute(N,z),w[C+V+0]=s.x,w[C+V+1]=s.y,w[C+V+2]=s.z,w[C+V+3]=0),g===!0&&(s.fromBufferAttribute(k,z),w[C+V+4]=s.x,w[C+V+5]=s.y,w[C+V+6]=s.z,w[C+V+7]=0),S===!0&&(s.fromBufferAttribute(X,z),w[C+V+8]=s.x,w[C+V+9]=s.y,w[C+V+10]=s.z,w[C+V+11]=X.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new xe(M,A)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Am(i,e,t,n,s,r){let a=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new dn;h.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new St([0,2,0,0,2,0],2));let p=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,p),f=new qs(-1,1,1,-1,0,1),g=null,S=null,m=!1,d,y=null,T=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),c!==null&&c.setSize(A,w);for(let _=0;_<T.length;_++){let E=T[_];E.setSize&&E.setSize(A,w)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let w=a.width,_=a.height;T.length>0&&o===null&&(o=new Qt(w,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(w,_,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&T.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new zn(w,_),r===!0&&(l.format=Vn,l.type=bi)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<T.length;F++){let L=T[F];L.setSize&&L.setSize(w,_),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,w){if(m||A.toneMapping===En&&T.length===0)return!1;if(y=w,w!==null){let _=w.width,E=w.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return M===!1&&A.setRenderTarget(a),d=A.toneMapping,A.toneMapping=En,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=d,m=!0;let _=a,E=o;for(let F=0;F<T.length;F++){let L=T[F];L.enabled!==!1&&(L.render(A,E,_,w),L.needsSwap!==!1&&(_=E,E=E===o?c:o))}if(g!==A.outputColorSpace||S!==A.toneMapping){g=A.outputColorSpace,S=A.toneMapping,p.defines={},it.getTransfer(g)===ot&&(p.defines.SRGB_TRANSFER="");let F=Em[S];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=Eh[e];t===void 0&&(t=new Int32Array(e),Eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),Et(t,n)}}function Lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;wh.set(n),i.uniformMatrix3fv(this.addr,!1,wh),Et(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Ah.set(n),i.uniformMatrix4fv(this.addr,!1,Ah),Et(t,n)}}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=yl,i.needsUpdate=!0),i}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(Xh):r=qh,t.setTexture2D(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(Yh):r=Zh,t.setTextureCube(e||r,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kh,s)}function Xm(i){switch(i){case 5126:return wm;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Im;case 35675:return Lm;case 35676:return Nm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return Gm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return qm}}function Ym(i,e){i.uniform1fv(this.addr,e)}function Km(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function Jm(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Zm(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function $m(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qm(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jm(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function eg(i,e){i.uniform1iv(this.addr,e)}function tg(i,e){i.uniform2iv(this.addr,e)}function ng(i,e){i.uniform3iv(this.addr,e)}function ig(i,e){i.uniform4iv(this.addr,e)}function sg(i,e){i.uniform1uiv(this.addr,e)}function rg(i,e){i.uniform2uiv(this.addr,e)}function ag(i,e){i.uniform3uiv(this.addr,e)}function og(i,e){i.uniform4uiv(this.addr,e)}function lg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(Xh):a=qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jh,r[a])}function hg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(Yh):a=Zh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ug(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kh,r[a])}function dg(i){switch(i){case 5126:return Ym;case 35664:return Km;case 35665:return Jm;case 35666:return Zm;case 35674:return $m;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function Ch(i,e){i.seq.push(e),i.map[e.id]=e}function fg(i,e,t){let n=i.name,s=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),a=Pl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ch(t,l===void 0?new Ll(o,i,e):new Nl(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Dl(o),Ch(t,p)),t=p}}}function Ph(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function gg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function _g(i){it._getMatrix(Ih,it.workingColorSpace,i);let e=`mat3( ${Ih.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gg(i.getShaderSource(e),o)}else return r}function xg(i,e){let t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function yg(i,e){let t=vg[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Sg(){it.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function bg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function Nh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ul(i){return i.replace(Eg,Ag)}function Ag(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ul(t)}function Uh(i){return i.replace(wg,Rg)}function Rg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pg(i){return Cg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Lg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ig[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Dg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ng[i.combine]||"ENVMAP_BLENDING_NONE"}function Ug(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lg(t),p=Dg(t),u=Mg(t),f=bg(r),g=s.createProgram(),S,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ir).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ir).join(`
`),m.length>0&&(m+=`
`)):(S=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),m=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?Qe.tonemapping_pars_fragment:"",t.toneMapping!==En?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=Ul(a),a=Nh(a,t),a=Dh(a,t),o=Ul(o),o=Nh(o,t),o=Dh(o,t),a=Uh(a),o=Uh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=d+S+a,T=d+m+o,M=Ph(s,s.VERTEX_SHADER,y),A=Ph(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(A)||"",C=N.trim(),z=k.trim(),V=X.trim(),O=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let W=Lh(s,M,"vertex"),ee=Lh(s,A,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+W+`
`+ee)}else C!==""?ze("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(ie=!1);ie&&(L.diagnostics={runnable:O,programLog:C,vertexShader:{log:z,prefix:S},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new ss(s,g),E=Tg(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,pg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}function Og(i){return i===li||i===er||i===tr}function Bg(i,e,t,n,s,r){let a=new bs,o=new Fl,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,E,F,L,N,k){let X=L.fog,C=N.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||z,V),ie=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let ee=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,te=ee!==void 0?ee.length:0,Ae=0;C.morphAttributes.position!==void 0&&(Ae=1),C.morphAttributes.normal!==void 0&&(Ae=2),C.morphAttributes.color!==void 0&&(Ae=3);let Fe,Z,ce,Ee;if(ie){let Se=wn[ie];Fe=Se.vertexShader,Z=Se.fragmentShader}else{Fe=_.vertexShader,Z=_.fragmentShader;let Se=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,Se,ct),ce=Se.id,Ee=ct.id}let Ne=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,je=N.isBatchedMesh===!0,Ie=!!_.map,Be=!!_.matcap,qe=!!O,j=qe&&O.isPMREMTexture===!0,ue=!!_.aoMap,de=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,ge=!!_.normalMap,ke=!!_.displacementMap,De=!!_.emissiveMap,Ye=!!_.metalnessMap,Ke=!!_.roughnessMap,Je=_.anisotropy>0,I=_.clearcoat>0,mt=_.diffuseRoughness>0,Ze=_.dispersion>0,st=_.retroreflectivity>0,le=_.iridescence>0,dt=_.sheen>0,Y=_.transmission>0,pe=Je&&!!_.anisotropyMap,b=I&&!!_.clearcoatMap,x=I&&!!_.clearcoatNormalMap,U=I&&!!_.clearcoatRoughnessMap,ne=mt&&!!_.diffuseRoughnessMap,$=le&&!!_.iridescenceMap,se=le&&!!_.iridescenceThicknessMap,ae=dt&&!!_.sheenColorMap,K=dt&&!!_.sheenRoughnessMap,J=!!_.specularMap,he=!!_.specularColorMap,R=!!_.specularIntensityMap,Q=Y&&!!_.transmissionMap,q=Y&&!!_.thicknessMap,_e=!!_.gradientMap,fe=!!_.alphaMap,me=_.alphaTest>0,Ue=!!_.alphaHash,$e=!!_.extensions,oe=En;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Oe=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Xe={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:Fe,fragmentShader:Z,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:je,batchingColor:je&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:Be,envMap:qe,envMapMode:qe&&O.mapping,envMapPMREM:j,envMapMaxLod:j?Oe.length-1:null,envMapSize:j?Oe[0].width:null,aoMap:ue,lightMap:de,bumpMap:Te,normalMap:ge,displacementMap:ke,emissiveMap:De,normalMapObjectSpace:ge&&_.normalMapType===jc,normalMapTangentSpace:ge&&_.normalMapType===no,packedNormalMap:ge&&_.normalMapType===no&&Og(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ke,anisotropy:Je,anisotropyMap:pe,clearcoat:I,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:mt,diffuseRoughnessMap:ne,dispersion:Ze,retroreflection:st,iridescence:le,iridescenceMap:$,iridescenceThicknessMap:se,sheen:dt,sheenColorMap:ae,sheenRoughnessMap:K,specularMap:J,specularColorMap:he,specularIntensityMap:R,transmission:Y,transmissionMap:Q,thicknessMap:q,gradientMap:_e,opaque:_.transparent===!1&&_.blending===es&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:me,alphaHash:Ue,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:ue&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:Te&&f(_.bumpMap.channel),normalMapUv:ge&&f(_.normalMap.channel),displacementMapUv:ke&&f(_.displacementMap.channel),emissiveMapUv:De&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:Ke&&f(_.roughnessMap.channel),anisotropyMapUv:pe&&f(_.anisotropyMap.channel),clearcoatMapUv:b&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:J&&f(_.specularMap.channel),specularColorMapUv:he&&f(_.specularColorMap.channel),specularIntensityMapUv:R&&f(_.specularIntensityMap.channel),transmissionMapUv:Q&&f(_.transmissionMap.channel),thicknessMapUv:q&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ge||Je),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(Ie||fe),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function S(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(E,_),d(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function d(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=u[_.type],F;if(E){let L=wn[E];F=_h.clone(L.uniforms)}else F=_.uniforms;return F}function T(_,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new Ug(i,E,_,s),l.push(F),h.set(E,F)),F}function M(_){if(--_.usedTimes===0){let E=l.indexOf(_);l[E]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:w}}function zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,S,m,d){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:d},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=m,y.group=d),e++,y}function c(u,f,g,S,m,d,y){y.reversedDepth===!0&&(m=-m);let T=o(u,f,g,S,m,d);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function l(u,f,g,S,m,d){let y=o(u,f,g,S,m,d);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Gg),n.length>1&&n.sort(f||Oh),s.length>1&&s.sort(f||Oh)}function p(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function kg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Bh,i.set(n,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xg(i){let e=new Vg,t=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new lt,a=new lt;function o(l){let h=0,p=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,S=0,m=0,d=0,y=0,T=0,M=0,A=0,w=0,_=0,E=0,F=0,L=0;l.sort(qg);for(let k=0,X=l.length;k<X;k++){let C=l[k],z=C.color,V=C.intensity,O=C.distance,ie=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===li?ie=C.shadow.map.texture:ie=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,p+=z.g*V,u+=z.b*V;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],V);L++}else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,te=t.get(C);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=ie;let Ae=ee.getViewportCount();for(let Fe=0;Fe<Ae;Fe++)n.sunShadowMatrix[S+Fe]=ee.getMatrix(Fe),n.sunShadowCascade[S+Fe]=ee._cascadeData[Fe];S+=Ae,g++}n.sun[f]=W,f++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,te=t.get(C);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=W,m++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(z).multiplyScalar(V),W.distance=O,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[y]=W;let ee=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,ee.updateMatrices(C),C.castShadow&&F++),n.spotLightMatrix[y]=ee.matrix,C.castShadow){let te=t.get(C);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=ie,_++}y++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(z).multiplyScalar(V),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=W,T++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let ee=C.shadow,te=t.get(C);te.shadowIntensity=ee.intensity,te.shadowBias=ee.bias,te.shadowNormalBias=ee.normalBias,te.shadowRadius=ee.radius,te.shadowMapSize=ee.mapSize,te.shadowCameraNear=ee.camera.near,te.shadowCameraFar=ee.camera.far,n.pointShadow[d]=te,n.pointShadowMap[d]=ie,n.pointShadowMatrix[d]=C.shadow.matrix,w++}n.point[d]=W,d++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(V),W.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[M]=W,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==d||N.spotLength!==y||N.rectAreaLength!==T||N.hemiLength!==M||N.numSunShadows!==g||N.numDirectionalShadows!==A||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==E||N.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=L,N.sunLength=f,N.directionalLength=m,N.pointLength=d,N.spotLength=y,N.rectAreaLength=T,N.hemiLength=M,N.numSunShadows=g,N.numDirectionalShadows=A,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=E,N.numLightProbes=L,n.version=Wg++)}function c(l,h){let p=0,u=0,f=0,g=0,S=0,m=0,d=h.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let M=l[y];if(M.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(d),p++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function zh(i){let e=new Xg(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zh(i),e.set(s,[o])):r>=a.length?(o=new zh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qg(i,e,t){let n=new ei,s=new xe,r=new xe,a=new pt,o=new na,c=new ia,l={},h=t.maxTextureSize,p={[oi]:qt,[qt]:oi,[Xt]:Xt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Kg,fragmentShader:Jg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new dn;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Mt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let d=this.type;this.render=function(w,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Pc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let F=i.getRenderTarget(),L=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=d!==this.type;X&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let V=w[C],O=V.shadow;if(O===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ie=O.getFrameExtents();s.multiply(ie),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||X===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ai){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Qt(s.x,s.y,{format:li,type:mn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new zn(s.x,s.y,pn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=On,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else V.isPointLight?(O.map=new sr(s.x),O.map.depthTexture=new Rs(s.x,fn)):(O.map=new Qt(s.x,s.y),O.map.depthTexture=new zn(s.x,s.y,fn)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=On,this.type===Xs?(O.map.depthTexture.compareFunction=W?vl:xl,O.map.depthTexture.minFilter=Vt,O.map.depthTexture.magFilter=Vt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let ee=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,E);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let Ae=0;Ae<ee;Ae++){let Fe=O.getCamera(Ae);if(V.isPointLight){let Z=O.camera,ce=O.matrix,Ee=V.distance||Z.far;Ee!==Z.far&&(Z.far=Ee,Z.updateProjectionMatrix()),nr.setFromMatrixPosition(V.matrixWorld),Z.position.copy(nr),Il.copy(Z.position),Il.add(Zg[Ae]),Z.up.copy($g[Ae]),Z.lookAt(Il),Z.updateMatrixWorld(),ce.makeTranslation(-nr.x,-nr.y,-nr.z),Gh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Gh,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(O.map),i.clear());let Z=O.getViewport(Ae);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=O.getFrustum(Ae),M(_,E,Fe,V,te,this.type)}O.isPointLightShadow!==!0&&this.type===ai&&y(O,E),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(F,L,N)};function y(w,_){let E=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qt(s.x,s.y,{format:li,type:mn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,f,S,null)}function T(w,_,E,F){let L=null,N=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)L=N;else if(L=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=L.uuid,X=_.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let z=C[X];z===void 0&&(z=L.clone(),C[X]=z,_.addEventListener("dispose",A)),L=z}if(L.visible=_.visible,L.wireframe=_.wireframe,F===ai?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:p[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let k=i.properties.get(L);k.light=E}return L}function M(w,_,E,F,L,N){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ai)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let C=e.update(w),z=w.material;if(Array.isArray(z)){let V=C.groups;for(let O=0,ie=V.length;O<ie;O++){let W=V[O],ee=z[W.materialIndex];if(ee&&ee.visible){let te=T(w,ee,F,N);w.onBeforeShadow(i,w,_,E,C,te,W),i.renderBufferDirect(E,null,C,te,w,W),w.onAfterShadow(i,w,_,E,C,te,W)}}}else if(z.visible){let V=T(w,z,F,N);w.onBeforeShadow(i,w,_,E,C,V,null),i.renderBufferDirect(E,null,C,V,w,null),w.onAfterShadow(i,w,_,E,C,V,null)}}let X=w.children;for(let C=0,z=X.length;C<z;C++)M(X[C],_,E,F,L,N)}function A(w){w.target.removeEventListener("dispose",A);for(let E in l){let F=l[E],L=w.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function jg(i,e){function t(){let R=!1,Q=new pt,q=null,_e=new pt(0,0,0,0);return{setMask:function(fe){q!==fe&&!R&&(i.colorMask(fe,fe,fe,fe),q=fe)},setLocked:function(fe){R=fe},setClear:function(fe,me,Ue,$e,oe){oe===!0&&(fe*=$e,me*=$e,Ue*=$e),Q.set(fe,me,Ue,$e),_e.equals(Q)===!1&&(i.clearColor(fe,me,Ue,$e),_e.copy(Q))},reset:function(){R=!1,q=null,_e.set(-1,0,0,0)}}}function n(){let R=!1,Q=!1,q=null,_e=null,fe=null;return{setReversed:function(me){if(Q!==me){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Q=me;let $e=fe;fe=null,this.setClear($e)}},getReversed:function(){return Q},setTest:function(me){me?re(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(me){q!==me&&!R&&(i.depthMask(me),q=me)},setFunc:function(me){if(Q&&(me=hh[me]),_e!==me){switch(me){case Dr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Br:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case Gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=me}},setLocked:function(me){R=me},setClear:function(me){fe!==me&&(fe=me,Q&&(me=1-me),i.clearDepth(me))},reset:function(){R=!1,q=null,_e=null,fe=null,Q=!1}}}function s(){let R=!1,Q=null,q=null,_e=null,fe=null,me=null,Ue=null,$e=null,oe=null;return{setTest:function(Oe){R||(Oe?re(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!R&&(i.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,Xe,Se){(q!==Oe||_e!==Xe||fe!==Se)&&(i.stencilFunc(Oe,Xe,Se),q=Oe,_e=Xe,fe=Se)},setOp:function(Oe,Xe,Se){(me!==Oe||Ue!==Xe||$e!==Se)&&(i.stencilOp(Oe,Xe,Se),me=Oe,Ue=Xe,$e=Se)},setLocked:function(Oe){R=Oe},setClear:function(Oe){oe!==Oe&&(i.clearStencil(Oe),oe=Oe)},reset:function(){R=!1,Q=null,q=null,_e=null,fe=null,me=null,Ue=null,$e=null,oe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},p={},u={},f=new WeakMap,g=[],S=null,m=!1,d=null,y=null,T=null,M=null,A=null,w=null,_=null,E=new He(0,0,0),F=0,L=!1,N=null,k=null,X=null,C=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ie=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=ie>=2);let ee=null,te={},Ae=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Z=new pt().fromArray(Ae),ce=new pt().fromArray(Fe);function Ee(R,Q,q,_e){let fe=new Uint8Array(4),me=i.createTexture();i.bindTexture(R,me),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<q;Ue++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Q+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return me}let Ne={};Ne[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(ki),Te(!1),ge(Qo),re(i.CULL_FACE),ue(yi);function re(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function we(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function je(R,Q){return u[R]!==Q?(i.bindFramebuffer(R,Q),u[R]=Q,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ie(R,Q){let q=g,_e=!1;if(R){q=f.get(Q),q===void 0&&(q=[],f.set(Q,q));let fe=R.textures;if(q.length!==fe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ue=fe.length;me<Ue;me++)q[me]=i.COLOR_ATTACHMENT0+me;q.length=fe.length,_e=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,_e=!0);_e&&i.drawBuffers(q)}function Be(R){return S!==R?(i.useProgram(R),S=R,!0):!1}let qe={[Si]:i.FUNC_ADD,[Lc]:i.FUNC_SUBTRACT,[Nc]:i.FUNC_REVERSE_SUBTRACT};qe[Dc]=i.MIN,qe[Uc]=i.MAX;let j={[Fc]:i.ZERO,[Oc]:i.ONE,[Bc]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Vc]:i.DST_COLOR,[Gc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Hc]:i.ONE_MINUS_DST_COLOR,[kc]:i.ONE_MINUS_DST_ALPHA,[qc]:i.CONSTANT_COLOR,[Xc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(R,Q,q,_e,fe,me,Ue,$e,oe,Oe){if(R===yi){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),R!==Ic){if(R!==d||Oe!==L){if((y!==Si||A!==Si)&&(i.blendEquation(i.FUNC_ADD),y=Si,A=Si),Oe)switch(R){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",R);break}else switch(R){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jo:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",R);break}T=null,M=null,w=null,_=null,E.set(0,0,0),F=0,d=R,L=Oe}return}fe=fe||Q,me=me||q,Ue=Ue||_e,(Q!==y||fe!==A)&&(i.blendEquationSeparate(qe[Q],qe[fe]),y=Q,A=fe),(q!==T||_e!==M||me!==w||Ue!==_)&&(i.blendFuncSeparate(j[q],j[_e],j[me],j[Ue]),T=q,M=_e,w=me,_=Ue),($e.equals(E)===!1||oe!==F)&&(i.blendColor($e.r,$e.g,$e.b,oe),E.copy($e),F=oe),d=R,L=!1}function de(R,Q){R.side===Xt?we(i.CULL_FACE):re(i.CULL_FACE);let q=R.side===qt;Q&&(q=!q),Te(q),R.blending===es&&R.transparent===!1?ue(yi):ue(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let _e=R.stencilWrite;o.setTest(_e),_e&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),De(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function ge(R){R!==Rc?(re(i.CULL_FACE),R!==k&&(R===Qo?i.cullFace(i.BACK):R===Cc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),k=R}function ke(R){R!==X&&(O&&i.lineWidth(R),X=R)}function De(R,Q,q){R?(re(i.POLYGON_OFFSET_FILL),(C!==Q||z!==q)&&(C=Q,z=q,a.getReversed()&&(Q=-Q,q=-q),i.polygonOffset(Q,q))):we(i.POLYGON_OFFSET_FILL)}function Ye(R){R?re(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Ke(R){R===void 0&&(R=i.TEXTURE0+V-1),ee!==R&&(i.activeTexture(R),ee=R)}function Je(R,Q,q){q===void 0&&(ee===null?q=i.TEXTURE0+V-1:q=ee);let _e=te[q];_e===void 0&&(_e={type:void 0,texture:void 0},te[q]=_e),(_e.type!==R||_e.texture!==Q)&&(ee!==q&&(i.activeTexture(q),ee=q),i.bindTexture(R,Q||Ne[R]),_e.type=R,_e.texture=Q)}function I(){let R=te[ee];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ge("WebGLState:",R)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(R){Ge("WebGLState:",R)}}function st(){try{i.texSubImage2D(...arguments)}catch(R){Ge("WebGLState:",R)}}function le(){try{i.texSubImage3D(...arguments)}catch(R){Ge("WebGLState:",R)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ge("WebGLState:",R)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ge("WebGLState:",R)}}function pe(){try{i.texStorage2D(...arguments)}catch(R){Ge("WebGLState:",R)}}function b(){try{i.texStorage3D(...arguments)}catch(R){Ge("WebGLState:",R)}}function x(){try{i.texImage2D(...arguments)}catch(R){Ge("WebGLState:",R)}}function U(){try{i.texImage3D(...arguments)}catch(R){Ge("WebGLState:",R)}}function ne(R){return p[R]!==void 0?p[R]:i.getParameter(R)}function $(R,Q){p[R]!==Q&&(i.pixelStorei(R,Q),p[R]=Q)}function se(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function ae(R){ce.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ce.copy(R))}function K(R,Q){let q=l.get(Q);q===void 0&&(q=new WeakMap,l.set(Q,q));let _e=q.get(R);_e===void 0&&(_e=i.getUniformBlockIndex(Q,R.name),i.uniformBlockBinding(Q,_e,_e),q.set(R,_e))}function J(R,Q,q){let fe=l.get(Q).get(R);c[fe]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,q),c[fe]=q)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ee=null,te={},u={},c={},f=new WeakMap,g=[],S=null,m=!1,d=null,y=null,T=null,M=null,A=null,w=null,_=null,E=new He(0,0,0),F=0,L=!1,N=null,k=null,X=null,C=null,z=null,Z.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:je,drawBuffers:Ie,useProgram:Be,setBlending:ue,setMaterial:de,setFlipSided:Te,setCullFace:ge,setLineWidth:ke,setPolygonOffset:De,setScissorTest:Ye,activeTexture:Ke,bindTexture:Je,unbindTexture:I,compressedTexImage2D:mt,compressedTexImage3D:Ze,texImage2D:x,texImage3D:U,pixelStorei:$,getParameter:ne,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:pe,texStorage3D:b,texSubImage2D:st,texSubImage3D:le,compressedTexSubImage2D:dt,compressedTexSubImage3D:Y,scissor:se,viewport:ae,reset:he}}function e0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,p=new Set,u,f=new WeakMap,g=new Set,S=new FinalizationRegistry(b=>g.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,x){return m?new OffscreenCanvas(b,x):Ss("canvas")}function y(b,x,U){let ne=1,$=pe(b);if(($.width>U||$.height>U)&&(ne=U/Math.max($.width,$.height)),ne<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let se=Math.floor(ne*$.width),ae=Math.floor(ne*$.height);u===void 0&&(u=d(se,ae));let K=x?d(se,ae):u;return K.width=se,K.height=ae,K.getContext("2d").drawImage(b,0,0,se,ae),ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+se+"x"+ae+")."),K}else return"data"in b&&ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function T(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,x,U,ne,$,se=!1){if(b!==null){if(i[b]!==void 0)return i[b];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ae;ne&&(ae=e.get("EXT_texture_norm16"),ae||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(U===i.FLOAT&&(K=i.R32F),U===i.HALF_FLOAT&&(K=i.R16F),U===i.UNSIGNED_BYTE&&(K=i.R8),U===i.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),U===i.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.R8UI),U===i.UNSIGNED_SHORT&&(K=i.R16UI),U===i.UNSIGNED_INT&&(K=i.R32UI),U===i.BYTE&&(K=i.R8I),U===i.SHORT&&(K=i.R16I),U===i.INT&&(K=i.R32I)),x===i.RG&&(U===i.FLOAT&&(K=i.RG32F),U===i.HALF_FLOAT&&(K=i.RG16F),U===i.UNSIGNED_BYTE&&(K=i.RG8),U===i.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),U===i.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RG8UI),U===i.UNSIGNED_SHORT&&(K=i.RG16UI),U===i.UNSIGNED_INT&&(K=i.RG32UI),U===i.BYTE&&(K=i.RG8I),U===i.SHORT&&(K=i.RG16I),U===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGB8UI),U===i.UNSIGNED_SHORT&&(K=i.RGB16UI),U===i.UNSIGNED_INT&&(K=i.RGB32UI),U===i.BYTE&&(K=i.RGB8I),U===i.SHORT&&(K=i.RGB16I),U===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),U===i.UNSIGNED_INT&&(K=i.RGBA32UI),U===i.BYTE&&(K=i.RGBA8I),U===i.SHORT&&(K=i.RGBA16I),U===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),U===i.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let J=se?ys:it.getTransfer($);U===i.FLOAT&&(K=i.RGBA32F),U===i.HALF_FLOAT&&(K=i.RGBA16F),U===i.UNSIGNED_BYTE&&(K=J===ot?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),U===i.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(b,x){let U;return b?x===null||x===fn||x===bi?U=i.DEPTH24_STENCIL8:x===pn?U=i.DEPTH32F_STENCIL8:x===ns&&(U=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===bi?U=i.DEPTH_COMPONENT24:x===pn?U=i.DEPTH_COMPONENT32F:x===ns&&(U=i.DEPTH_COMPONENT16),U}function E(b,x){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Pt&&b.minFilter!==Vt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function F(b){let x=new WeakRef(b);n.get(b).__ref=x,g.add(x),S.register(b,x,x)}function L(b){let x=n.get(b).__ref;x!==void 0&&(g.delete(x),S.unregister(x))}function N(b){X(b.target)}function k(b){C(b.target)}function X(b){b.removeEventListener("dispose",N),L(b),V(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&p.delete(b)}function C(b){b.removeEventListener("dispose",k),L(b),ie(b)}function z(){for(let b of g){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):X(x))}g.clear(),p.clear()}function V(b){let x=n.get(b);if(x.__webglInit===void 0)return;let U=b.source,ne=f.get(U);if(ne){let $=ne[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(b),Object.keys(ne).length===0&&f.delete(U)}n.remove(b)}function O(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let U=b.source,ne=f.get(U);delete ne[x.__cacheKey],a.memory.textures--}function ie(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&X(U),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let se=0;se<x.__webglFramebuffer[$].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[$][se]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=b.textures;for(let $=0,se=ne.length;$<se;$++){let ae=n.get(ne[$]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(ne[$])}n.remove(b)}let W=0;function ee(){W=0}function te(){return W}function Ae(b){W=b}function Fe(){let b=W;return b>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function Z(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ce(b,x){let U=n.get(b);if(b.isVideoTexture&&dt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let ne=b.image;if(ne===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{de(U,b,x);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function Ee(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){de(U,b,x);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function Ne(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){de(U,b,x);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function re(b,x){let U=n.get(b);if(b.version>0&&U.__version!==b.version){Te(U,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let we={[Vi]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},je={[Pt]:i.NEAREST,[$c]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Ie={[th]:i.NEVER,[yl]:i.ALWAYS,[nh]:i.LESS,[xl]:i.LEQUAL,[ih]:i.EQUAL,[vl]:i.GEQUAL,[sh]:i.GREATER,[rh]:i.NOTEQUAL};function Be(b,x){if(x.type===pn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Vt||x.magFilter===va||x.magFilter===Js||x.magFilter===kn||x.minFilter===Vt||x.minFilter===va||x.minFilter===Js||x.minFilter===kn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,we[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,we[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,we[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,je[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,je[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Ie[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pt||x.minFilter!==Js&&x.minFilter!==kn||x.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function qe(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",N),F(x));let ne=x.source,$=f.get(ne);$===void 0&&($={},f.set(ne,$));let se=Z(x);if(se!==b.__cacheKey){$[se]===void 0&&($[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[se].usedTimes++;let ae=$[b.__cacheKey];ae!==void 0&&($[b.__cacheKey].usedTimes--,ae.usedTimes===0&&O(x)),b.__cacheKey=se,b.__webglTexture=$[se].texture}return U}function j(b,x,U){return Math.floor(Math.floor(b/U)/x)}function ue(b,x,U,ne){let se=b.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,ne,x.data);else{se.sort((R,Q)=>R.start-Q.start);let ae=0;for(let R=1;R<se.length;R++){let Q=se[ae],q=se[R],_e=Q.start+Q.count,fe=j(q.start,x.width,4),me=j(Q.start,x.width,4);q.start<=_e+1&&fe===me&&j(q.start+q.count-1,x.width,4)===fe?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++ae,se[ae]=q)}se.length=ae+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let R=0,Q=se.length;R<Q;R++){let q=se[R],_e=Math.floor(q.start/4),fe=Math.ceil(q.count/4),me=_e%x.width,Ue=Math.floor(_e/x.width),$e=fe,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,me,Ue,$e,oe,U,ne,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function de(b,x,U){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);let $=qe(b,x),se=x.source;t.bindTexture(ne,b.__webglTexture,i.TEXTURE0+U);let ae=n.get(se);if(se.version!==ae.__version||$===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=it.getPrimaries(it.workingColorSpace),Oe=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),Xe=x.colorSpace===Hn||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=y(x.image,!1,s.maxTextureSize);J=Y(x,J);let he=r.convert(x.format,x.colorSpace),R=r.convert(x.type),Q=w(x.internalFormat,he,R,x.normalized,x.colorSpace,x.isVideoTexture);Be(ne,x);let q,_e=x.mipmaps,fe=x.isVideoTexture!==!0,me=ae.__version===void 0||$===!0,Ue=se.dataReady,$e=E(x,J);if(x.isDepthTexture)Q=_(x.format===Vn,x.type),me&&(fe?t.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,he,R,null));else if(x.isDataTexture)if(_e.length>0){fe&&me&&t.texStorage2D(i.TEXTURE_2D,$e,Q,_e[0].width,_e[0].height);for(let oe=0,Oe=_e.length;oe<Oe;oe++)q=_e[oe],fe?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,q.width,q.height,he,R,q.data):t.texImage2D(i.TEXTURE_2D,oe,Q,q.width,q.height,0,he,R,q.data);x.generateMipmaps=!1}else fe?(me&&t.texStorage2D(i.TEXTURE_2D,$e,Q,J.width,J.height),Ue&&ue(x,J,he,R)):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,he,R,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){fe&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Q,_e[0].width,_e[0].height,J.depth);for(let oe=0,Oe=_e.length;oe<Oe;oe++)if(q=_e[oe],x.format!==gn)if(he!==null)if(fe){if(Ue)if(x.layerUpdates.size>0){let Xe=Rl(q.width,q.height,x.format,x.type);for(let Se of x.layerUpdates){let ct=q.data.subarray(Se*Xe/q.data.BYTES_PER_ELEMENT,(Se+1)*Xe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Se,q.width,q.height,1,he,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,J.depth,he,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Q,q.width,q.height,J.depth,0,q.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,J.depth,he,R,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Q,q.width,q.height,J.depth,0,he,R,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{fe&&me&&t.texStorage2D(i.TEXTURE_2D,$e,Q,_e[0].width,_e[0].height);for(let oe=0,Oe=_e.length;oe<Oe;oe++)q=_e[oe],x.format!==gn?he!==null?fe?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Q,q.width,q.height,0,q.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,q.width,q.height,he,R,q.data):t.texImage2D(i.TEXTURE_2D,oe,Q,q.width,q.height,0,he,R,q.data)}else if(x.isDataArrayTexture)if(fe){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Q,J.width,J.height,J.depth),Ue)if(x.layerUpdates.size>0){let oe=Rl(J.width,J.height,x.format,x.type);for(let Oe of x.layerUpdates){let Xe=J.data.subarray(Oe*oe/J.data.BYTES_PER_ELEMENT,(Oe+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,J.width,J.height,1,he,R,Xe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,R,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,he,R,J.data);else if(x.isData3DTexture)fe?(me&&t.texStorage3D(i.TEXTURE_3D,$e,Q,J.width,J.height,J.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,R,J.data)):t.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,he,R,J.data);else if(x.isFramebufferTexture){if(me)if(fe)t.texStorage2D(i.TEXTURE_2D,$e,Q,J.width,J.height);else{let oe=J.width,Oe=J.height;for(let Xe=0;Xe<$e;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Q,oe,Oe,0,he,R,null),oe>>=1,Oe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),J.parentNode!==oe){oe.appendChild(J),p.add(x),oe.onpaint=Oe=>{let Xe=Oe.changedElements;for(let Se of p)Xe.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Xe=i.RGBA,Se=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,Se,ct,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(fe&&me){let oe=pe(_e[0]);t.texStorage2D(i.TEXTURE_2D,$e,Q,oe.width,oe.height)}for(let oe=0,Oe=_e.length;oe<Oe;oe++)q=_e[oe],fe?Ue&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,he,R,q):t.texImage2D(i.TEXTURE_2D,oe,Q,he,R,q);x.generateMipmaps=!1}else if(fe){if(me){let oe=pe(J);t.texStorage2D(i.TEXTURE_2D,$e,Q,oe.width,oe.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,R,J)}else t.texImage2D(i.TEXTURE_2D,0,Q,he,R,J);T(x)&&x.mipmapsAutoUpdate===!0&&M(ne),ae.__version=se.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Te(b,x,U){if(x.image.length!==6)return;let ne=qe(b,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let se=n.get($);if($.version!==se.__version||ne===!0){t.activeTexture(i.TEXTURE0+U);let ae=it.getPrimaries(it.workingColorSpace),K=x.colorSpace===Hn?null:it.getPrimaries(x.colorSpace),J=x.colorSpace===Hn||ae===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=x.isCompressedTexture||x.image[0].isCompressedTexture,R=x.image[0]&&x.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!he&&!R?Q[Se]=y(x.image[Se],!0,s.maxCubemapSize):Q[Se]=R?x.image[Se].image:x.image[Se],Q[Se]=Y(x,Q[Se]);let q=Q[0],_e=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),me=w(x.internalFormat,_e,fe,x.normalized,x.colorSpace),Ue=x.isVideoTexture!==!0,$e=se.__version===void 0||ne===!0,oe=$.dataReady,Oe=E(x,q);Be(i.TEXTURE_CUBE_MAP,x);let Xe;if(x.isDepthTexture){if(me=_(x.format===Vn,x.type),$e)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,q.width,q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,q.width,q.height,0,_e,fe,null)}else if(he){Ue&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,me,q.width,q.height);for(let Se=0;Se<6;Se++){Xe=Q[Se].mipmaps;for(let ct=0;ct<Xe.length;ct++){let wt=Xe[ct];x.format!==gn?_e!==null?Ue?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,wt.width,wt.height,_e,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,me,wt.width,wt.height,0,wt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,0,0,wt.width,wt.height,_e,fe,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct,me,wt.width,wt.height,0,_e,fe,wt.data)}}}else{if(Xe=x.mipmaps,Ue&&$e){Xe.length>0&&Oe++;let Se=pe(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(R){Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,_e,fe,Q[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,Q[Se].width,Q[Se].height,0,_e,fe,Q[Se].data);for(let ct=0;ct<Xe.length;ct++){let qn=Xe[ct].image[Se].image;Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,qn.width,qn.height,_e,fe,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,me,qn.width,qn.height,0,_e,fe,qn.data)}}else{Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,_e,fe,Q[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,me,_e,fe,Q[Se]);for(let ct=0;ct<Xe.length;ct++){let wt=Xe[ct];Ue?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,0,0,_e,fe,wt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ct+1,me,_e,fe,wt.image[Se])}}}T(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),se.__version=$.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ge(b,x,U,ne,$,se){let ae=r.convert(U.format,U.colorSpace),K=r.convert(U.type),J=w(U.internalFormat,ae,K,U.normalized,U.colorSpace),he=n.get(x),R=n.get(U);if(R.__renderTarget=x,!he.__hasExternalTextures){let Q=Math.max(1,x.width>>se),q=Math.max(1,x.height>>se);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,se,J,Q,q,x.depth,0,ae,K,null):t.texImage2D($,se,J,Q,q,0,ae,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,$,R.__webglTexture,0,st(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,$,R.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(b,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let ne=x.depthTexture,$=ne&&ne.isDepthTexture?ne.type:null,se=_(x.stencilBuffer,$),ae=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(x),se,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,b)}else{let ne=x.textures;for(let $=0;$<ne.length;$++){let se=ne[$],ae=r.convert(se.format,se.colorSpace),K=r.convert(se.type),J=w(se.internalFormat,ae,K,se.normalized,se.colorSpace);le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(x),J,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(b,x,U){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let se=ne?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),ne?re(x.depthTexture,0):ce(x.depthTexture,0);let ae=$.__webglTexture,K=st(x),J=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,he=x.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===On)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,ae,0);else if(x.depthTexture.format===Vn)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,ae,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(b){let x=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let ne=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",$)};ne.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=ne}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)De(x.__webglFramebuffer[ne],b,ne);else b.texture.mipmaps.length>0?De(x.__webglFramebuffer[0],b,0):De(x.__webglFramebuffer,b,0);else if(U){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),ke(x.__webglDepthbuffer[ne],b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ke(x.__webglDepthbuffer,b,!1);else{let $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(b,x,U){let ne=n.get(b);x!==void 0&&ge(ne.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ye(b)}function Je(b){let x=b.texture,U=n.get(b),ne=n.get(x);b.addEventListener("dispose",k),F(b);let $=b.textures,se=b.isWebGLCubeRenderTarget===!0,ae=$.length>1;if(ae||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,a.memory.textures++),se){U.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){U.__webglFramebuffer[K]=[];for(let J=0;J<x.mipmaps.length;J++)U.__webglFramebuffer[K][J]=i.createFramebuffer()}else U.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)U.__webglFramebuffer[K]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ae)for(let K=0,J=$.length;K<J;K++){let he=n.get($[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&le(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let J=$[K];U.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[K]);let he=r.convert(J.format,J.colorSpace),R=r.convert(J.type),Q=w(J.internalFormat,he,R,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),q=st(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,U.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Be(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ge(U.__webglFramebuffer[K][J],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ge(U.__webglFramebuffer[K],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let K=0,J=$.length;K<J;K++){let he=$[K],R=n.get(he),Q=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,R.__webglTexture),Be(Q,he),ge(U.__webglFramebuffer,b,he,i.COLOR_ATTACHMENT0+K,Q,0),T(he)&&M(Q)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(K=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ne.__webglTexture),Be(K,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)ge(U.__webglFramebuffer[J],b,x,i.COLOR_ATTACHMENT0,K,J);else ge(U.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,K,0);T(x)?M(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Ye(b)}function I(b){let x=b.textures;for(let U=0,ne=x.length;U<ne;U++){let $=x[U];if(T($)&&$.mipmapsAutoUpdate===!0){let se=A(b),ae=n.get($).__webglTexture;t.bindTexture(se,ae),M(se),t.unbindTexture()}}}let mt=[];function Ze(b){if(b.samples>0){if(le(b)===!1){let x=b.textures,U=b.width,ne=b.height,$=i.COLOR_BUFFER_BIT,se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(b),K=x.length>1;if(K)for(let he=0;he<x.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let he=0;he<x.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[he]);let R=n.get(x[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,U,ne,0,0,U,ne,$,i.NEAREST),c===!0&&(mt.length=0,mt.push(i.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&mt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<x.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ae.__webglColorRenderbuffer[he]);let R=n.get(x[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,R,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function st(b){return Math.min(s.maxSamples,b.samples)}function le(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function dt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function Y(b,x){let U=b.colorSpace,ne=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==vs&&U!==Hn&&(it.getTransfer(U)===ot?(ne!==gn||$!==Yt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",U)),x}function pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=ee,this.getTextureUnits=te,this.setTextureUnits=Ae,this.setTexture2D=ce,this.setTexture2DArray=Ee,this.setTexture3D=Ne,this.setTextureCube=re,this.rebindTextures=Ke,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=le,this.dispose=z}function t0(i,e){function t(n,s=Hn){let r,a=it.getTransfer(s);if(n===Yt)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ul)return i.BYTE;if(n===dl)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===gl)return i.RGB;if(n===gn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===li)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===Zs||n===$s||n===Qs||n===js)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===wa||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Na||n===Da||n===er||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ia)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fa||n===Oa||n===Ba||n===za||n===Ga||n===ka||n===Va||n===Ha||n===Wa||n===qa||n===Xa||n===Ya||n===Ka||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ba)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ya)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Za||n===$a||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Za)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===eo||n===tr||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function r0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,El(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,T,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),p(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&f(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,y,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===qt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===qt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($h),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a0(i,e,t,n){let s={},r={};function a(y,T){let M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(y,A);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let T=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=M.length;w<_;w++){let E=M[w];if(Array.isArray(E))for(let F=0,L=E.length;F<L;F++)h(E[F],w,F,A);else h(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,M,A){if(u(y,T,M,A)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let F=0;F<_.length;F++){let L=_[F],N=S(L,!0);p(L,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function p(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function u(y,T,M,A){let w=y.value,_=T+"_"+M;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let E=A[_],F=!1;for(let L=0;L<w.length;L++)f(w[L],E,L)===!0&&(F=!0);return F}return f(w,A,_)}function f(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let A=T[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let T=y.uniforms,M=0,A=16;for(let _=0,E=T.length;_<E;_++){let F=Array.isArray(T[_])?T[_]:[T[_]];for(let L=0,N=F.length;L<N;L++){let k=F[L],X=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(T[_])||Array.isArray(k.value),z=M;for(let O=0,ie=X.length;O<ie;O++){let W=X[O],ee=S(W,C),te=M%A,Ae=te%ee.boundary,Fe=te+Ae;M+=Ae,Fe!==0&&A-Fe<ee.storage&&(M+=A-Fe),O===0&&(z=M),M+=ee.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((M-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let w=M%A;return w>0&&(M+=A-w),y.__size=M,y.__cache={},this}function S(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}function l0(){return An===null&&(An=new Kr(o0,16,16,li,mn),An.name="DFG_LUT",An.minFilter=Vt,An.magFilter=Vt,An.wrapS=yn,An.wrapT=yn,An.generateMipmaps=!1,An.needsUpdate=!0),An}var Td,Ed,Ad,wd,Rd,Cd,Pd,Id,Ld,Nd,Dd,Ud,Fd,Od,Bd,zd,Gd,kd,Vd,Hd,Wd,qd,Xd,Yd,Kd,Jd,Zd,$d,Qd,jd,ef,tf,nf,sf,rf,af,of,lf,cf,hf,uf,df,ff,pf,mf,gf,_f,xf,vf,yf,Sf,Mf,bf,Tf,Ef,Af,wf,Rf,Cf,Pf,If,Lf,Nf,Df,Uf,Ff,Of,Bf,zf,Gf,kf,Vf,Hf,Wf,qf,Xf,Yf,Kf,Jf,Zf,$f,Qf,jf,ep,tp,np,ip,sp,rp,ap,op,lp,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,vp,yp,Sp,Mp,bp,Tp,Ep,Ap,wp,Rp,Cp,Pp,Ip,Lp,Np,Dp,Up,Fp,Op,Bp,zp,Gp,kp,Vp,Hp,Wp,qp,Xp,Yp,Kp,Jp,Zp,$p,Qp,jp,em,tm,nm,im,Qe,Me,wn,io,sm,Vh,sr,yh,hm,um,Hh,Wh,dm,fm,pm,rs,Em,qh,Xh,Yh,Kh,Jh,Zh,Th,Eh,Ah,wh,Rh,Ll,Nl,Dl,Pl,ss,pg,mg,Ih,vg,so,Eg,wg,Cg,Ig,Ng,Fg,Fl,Ol,Wg,Kg,Jg,Zg,$g,Gh,nr,Il,n0,i0,Bl,zl,s0,$h,o0,An,ro,Gl=hs(()=>{Cl();Cl();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,gf=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,Mf=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,bf=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,$p=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Td,alphahash_pars_fragment:Ed,alphamap_fragment:Ad,alphamap_pars_fragment:wd,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Id,batching_pars_vertex:Ld,batching_vertex:Nd,begin_vertex:Dd,beginnormal_vertex:Ud,bsdfs:Fd,iridescence_fragment:Od,bumpmap_pars_fragment:Bd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Vd,color_fragment:Hd,color_pars_fragment:Wd,color_pars_vertex:qd,color_vertex:Xd,common:Yd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Zd,emissivemap_fragment:$d,emissivemap_pars_fragment:Qd,colorspace_fragment:jd,colorspace_pars_fragment:ef,envmap_fragment:tf,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:_f,lights_toon_pars_fragment:xf,lights_phong_fragment:vf,lights_phong_pars_fragment:yf,lights_physical_fragment:Sf,lights_physical_pars_fragment:Mf,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:Ef,lightprobes_pars_fragment:Af,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Pf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Nf,map_particle_pars_fragment:Df,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Ff,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:zf,morphtarget_pars_vertex:Gf,morphtarget_vertex:kf,normal_fragment_begin:Vf,normal_fragment_maps:Hf,normal_pars_fragment:Wf,normal_pars_vertex:qf,normal_vertex:Xf,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:$f,opaque_fragment:Qf,packing:jf,premultiplied_alpha_fragment:ep,project_vertex:tp,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:_p,transmission_fragment:xp,transmission_pars_fragment:vp,uv_pars_fragment:yp,uv_pars_vertex:Sp,uv_vertex:Mp,worldpos_vertex:bp,background_vert:Tp,background_frag:Ep,backgroundCube_vert:Ap,backgroundCube_frag:wp,cube_vert:Rp,cube_frag:Cp,depth_vert:Pp,depth_frag:Ip,distance_vert:Lp,distance_frag:Np,equirect_vert:Dp,equirect_frag:Up,linedashed_vert:Fp,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:zp,meshlambert_vert:Gp,meshlambert_frag:kp,meshmatcap_vert:Vp,meshmatcap_frag:Hp,meshnormal_vert:Wp,meshnormal_frag:qp,meshphong_vert:Xp,meshphong_frag:Yp,meshphysical_vert:Kp,meshphysical_frag:Jp,meshtoon_vert:Zp,meshtoon_frag:$p,points_vert:Qp,points_frag:jp,shadow_vert:em,shadow_frag:tm,sprite_vert:nm,sprite_frag:im},Me={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},wn={basic:{uniforms:Bt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Bt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Bt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Bt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Bt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new He(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Bt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Bt([Me.points,Me.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Bt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Bt([Me.common,Me.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Bt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Bt([Me.sprite,Me.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Bt([Me.common,Me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Bt([Me.lights,Me.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};wn.physical={uniforms:Bt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};io={r:0,b:0,g:0},sm=new lt,Vh=new Ve;Vh.set(-1,0,0,0,1,0,0,0,1);sr=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:yi});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Vt),new ji(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},yh=256,hm=3,um=20,Hh=256,Wh=16,dm=3,fm=new D,pm=new He,rs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ji(1,10,null),this._boxMesh=new Mt(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=fm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(pm));let m=new ji(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,uh(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===ts?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-hm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Mi||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mm(),this._integrationMaterial=gm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Hh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};Em={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[cl]:"AGX_TONE_MAPPING",[Ks]:"NEUTRAL_TONE_MAPPING",[ll]:"CUSTOM_TONE_MAPPING"};qh=new It,Xh=new zn(1,1),Yh=new Rs(1),Kh=new Ms,Jh=new Xr,Zh=new As,Th=[],Eh=[],Ah=new Float32Array(16),wh=new Float32Array(9),Rh=new Float32Array(4);Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xm(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);fg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};pg=37297,mg=0;Ih=new Ve;vg={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[ol]:"ACESFilmic",[cl]:"AgX",[Ks]:"Neutral",[ll]:"Custom"};so=new D;Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Cg={[Xs]:"SHADOWMAP_TYPE_PCF",[ai]:"SHADOWMAP_TYPE_VSM"};Ig={[ts]:"ENVMAP_MODE_REFRACTION"};Ng={[il]:"ENVMAP_BLENDING_MULTIPLY",[Jc]:"ENVMAP_BLENDING_MIX",[Zc]:"ENVMAP_BLENDING_ADD"};Fg=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ol(e),t.set(e,n)),n}},Ol=class{constructor(e){this.id=Fg++,this.code=e,this.usedTimes=0}};Wg=0;Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,Zg=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],$g=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Gh=new lt,nr=new D,Il=new D;n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:n0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,f=null,g=null,S=typeof XRWebGLBinding<"u",m=new Bl,d={},y=t.getContextAttributes(),T=null,M=null,A=[],w=[],_=new xe,E=null,F=null,L=new kt;L.viewport=new pt;let N=new kt;N.viewport=new pt;let k=[L,N],X=new ga,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=A[Z];return ce===void 0&&(ce=new Xi,A[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=A[Z];return ce===void 0&&(ce=new Xi,A[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=A[Z];return ce===void 0&&(ce=new Xi,A[Z]=ce),ce.getHandSpace()};function V(Z){let ce=w.indexOf(Z.inputSource);if(ce===-1)return;let Ee=A[ce];Ee!==void 0&&(Ee.update(Z.inputSource,Z.frame,l||a),Ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",ie);for(let Z=0;Z<A.length;Z++){let ce=w[Z];ce!==null&&(w[Z]=null,A[Z].disconnect(ce))}C=null,z=null,m.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(T),f=null,u=null,p=null,s=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,re=null;y.depth&&(re=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?Vn:On,Ne=y.stencil?bi:fn);let we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Qt(u.textureWidth,u.textureHeight,{format:gn,type:Yt,depthTexture:new zn(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Qt(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Yt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(Z){for(let ce=0;ce<Z.removed.length;ce++){let Ee=Z.removed[ce],Ne=w.indexOf(Ee);Ne>=0&&(w[Ne]=null,A[Ne].disconnect(Ee))}for(let ce=0;ce<Z.added.length;ce++){let Ee=Z.added[ce],Ne=w.indexOf(Ee);if(Ne===-1){for(let we=0;we<A.length;we++)if(we>=w.length){w.push(Ee),Ne=we;break}else if(w[we]===null){w[we]=Ee,Ne=we;break}if(Ne===-1)break}let re=A[Ne];re&&re.connect(Ee)}}function W(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ce=Z.near,Ee=Z.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),X.near=N.near=L.near=ce,X.far=N.far=L.far=Ee,(C!==X.near||z!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),C=X.near,z=X.far),X.layers.mask=Z.layers.mask|6,L.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let Ne=Z.parent,re=X.cameras;W(X,Ne);for(let we=0;we<re.length;we++)W(re[we],Ne);X.projectionMatrix.copy(L.projectionMatrix),X.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,X,Ne)};function ee(Z,ce,Ee){Ee===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(Ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(Z){return d[Z]};let te=null;function Ae(Z,ce){if(h=ce.getViewerPose(l||a),g=ce,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;Ee.length!==X.cameras.length&&(X.cameras.length=0,Ne=!0);for(let Ie=0;Ie<Ee.length;Ie++){let Be=Ee[Ie],qe=null;if(f!==null)qe=f.getViewport(Be);else{let ue=p.getViewSubImage(u,Be);qe=ue.viewport,Ie===0&&(e.setRenderTargetTextures(M,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(M))}let j=k[Ie];j===void 0&&(j=new kt,j.layers.enable(Ie),j.viewport=new pt,k[Ie]=j),j.matrix.fromArray(Be.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Be.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(qe.x,qe.y,qe.width,qe.height),Ie===0&&(X.matrix.copy(j.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ne===!0&&X.cameras.push(j)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Ie=p.getDepthInformation(Ee[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(re&&re.includes("camera-access")&&S){e.state.unbindTexture(),p=n.getBinding();for(let Ie=0;Ie<Ee.length;Ie++){let Be=Ee[Ie].camera;if(Be){let qe=d[Be];qe||(qe=new Cs,d[Be]=qe);let j=p.getCameraImage(Be);qe.sourceTexture=j}}}}for(let Ee=0;Ee<A.length;Ee++){let Ne=w[Ee],re=A[Ee];Ne!==null&&re!==void 0&&re.update(Ne,ce,l||a)}te&&te(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Fe=new kh;Fe.setAnimationLoop(Ae),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}},s0=new lt,$h=new Ve;$h.set(-1,0,0,0,1,0,0,0,1);o0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;ro=class{constructor(e={}){let{canvas:t=oh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=f,m=new Set([Ea,Ta,ba]),d=new Set([Yt,fn,ns,bi,Sa,Ma]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,N=!1,k=null,X=null,C=null,z=null;this._outputColorSpace=Gt;let V=0,O=0,ie=null,W=-1,ee=null,te=new pt,Ae=new pt,Fe=null,Z=new He(0),ce=0,Ee=t.width,Ne=t.height,re=1,we=null,je=null,Ie=new pt(0,0,Ee,Ne),Be=new pt(0,0,Ee,Ne),qe=!1,j=new ei,ue=new Jr,de=!1,Te=!1,ge=new lt,ke=new D,De=new pt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Je(){return ie===null?re:1}let I=n;function mt(v,P){return t.getContext(v,P)}let Ze,st,le,dt,Y,pe,b,x,U,ne,$,se,ae,K,J,he,R,Q,q,_e,fe,me,Ue;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){let P="webgl2";if(I=mt(P,v),I===null)throw mt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(v){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ge("WebGLRenderer: "+v.message),v}function $e(){Ze=new vm(I),Ze.init(),fe=new t0(I,Ze),st=new lm(I,Ze,e,fe),le=new jg(I,Ze),st.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),X=I.createFramebuffer(),C=I.createFramebuffer(),z=I.createFramebuffer(),dt=new Mm(I),Y=new zg,pe=new e0(I,Ze,le,Y,st,fe,dt),b=new xm(L),x=new bd(I),me=new am(I,x),U=new ym(I,x,dt,me),ne=new Tm(I,U,x,me,dt),Q=new bm(I,st,pe),J=new cm(Y),$=new Bg(L,b,Ze,st,me,J),se=new r0(L,Y),ae=new kg,K=new Yg(Ze),R=new rm(L,b,le,ne,g,c),he=new Qg(L,ne,st),Ue=new a0(I,dt,st,le),q=new om(I,Ze,dt),_e=new Sm(I,Ze,dt),dt.programs=$.programs,L.capabilities=st,L.extensions=Ze,L.properties=Y,L.renderLists=ae,L.shadowMap=he,L.state=le,L.info=dt}S!==Yt&&(F=new Am(S,t.width,t.height,o,s,r));let oe=new zl(L,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=Ze.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ze.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(v){v!==void 0&&(re=v,this.setSize(Ee,Ne,!1))},this.getSize=function(v){return v.set(Ee,Ne)},this.setSize=function(v,P,H=!0){if(oe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=v,Ne=P,t.width=Math.floor(v*re),t.height=Math.floor(P*re),H===!0&&(t.style.width=v+"px",t.style.height=P+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(Ee*re,Ne*re).floor()},this.setDrawingBufferSize=function(v,P,H){Ee=v,Ne=P,re=H,t.width=Math.floor(v*H),t.height=Math.floor(P*H),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(S===Yt){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(te)},this.getViewport=function(v){return v.copy(Ie)},this.setViewport=function(v,P,H,B){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,P,H,B),le.viewport(te.copy(Ie).multiplyScalar(Je()).round())},this.getScissor=function(v){return v.copy(Be)},this.setScissor=function(v,P,H,B){v.isVector4?Be.set(v.x,v.y,v.z,v.w):Be.set(v,P,H,B),le.scissor(Ae.copy(Be).multiplyScalar(Je()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(v){le.setScissorTest(qe=v)},this.setOpaqueSort=function(v){we=v},this.setTransparentSort=function(v){je=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,H=!0){let B=0;if(v){let G=!1;if(ie!==null){let ye=ie.texture.format;G=m.has(ye)}if(G){let ye=ie.texture.type,Re=d.has(ye),ve=R.getClearColor(),be=R.getClearAlpha(),Le=ve.r,We=ve.g,tt=ve.b;Re?(y[0]=Le,y[1]=We,y[2]=tt,y[3]=be,I.clearBufferuiv(I.COLOR,0,y)):(T[0]=Le,T[1]=We,T[2]=tt,T[3]=be,I.clearBufferiv(I.COLOR,0,T))}else B|=I.COLOR_BUFFER_BIT}P&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),R.dispose(),ae.dispose(),K.dispose(),pe.dispose(),Y.dispose(),b.dispose(),ne.dispose(),U.dispose(),me.dispose(),Ue.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Hl),oe.removeEventListener("sessionend",Wl),hi.stop()};function Oe(v){v.preventDefault(),Ml("WebGLRenderer: Context Lost."),N=!0}function Xe(){Ml("WebGLRenderer: Context Restored."),N=!1;let v=dt.autoReset,P=he.enabled,H=he.autoUpdate,B=he.needsUpdate,G=he.type;$e(),dt.autoReset=v,he.enabled=P,he.autoUpdate=H,he.needsUpdate=B,he.type=G}function Se(v){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ct(v){let P=v.target;P.removeEventListener("dispose",ct),wt(P)}function wt(v){qn(v),Y.remove(v)}function qn(v){let P=Y.get(v).programs;P!==void 0&&(P.forEach(function(H){$.releaseProgram(H)}),v.isShaderMaterial&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,H,B,G,ye){P===null&&(P=Ye);let Re=G.isMesh&&G.matrixWorld.determinantAffine()<0,ve=lu(v,P,H,B,G);le.setMaterial(B,Re);let be=H.index,Le=1;if(B.wireframe===!0){if(be=U.getWireframeAttribute(H),be===void 0)return;Le=2}let We=H.drawRange,tt=H.attributes.position,Ce=We.start*Le,nt=(We.start+We.count)*Le;ye!==null&&(Ce=Math.max(Ce,ye.start*Le),nt=Math.min(nt,(ye.start+ye.count)*Le)),be!==null?(Ce=Math.max(Ce,0),nt=Math.min(nt,be.count)):tt!=null&&(Ce=Math.max(Ce,0),nt=Math.min(nt,tt.count));let vt=nt-Ce;if(vt<0||vt===1/0)return;me.setup(G,B,ve,H,be);let ut,ht=q;if(be!==null&&(ut=x.get(be),ht=_e,ht.setIndex(ut)),G.isMesh)B.wireframe===!0?(le.setLineWidth(B.wireframeLinewidth*Je()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(G.isLine){let Dt=B.linewidth;Dt===void 0&&(Dt=1),le.setLineWidth(Dt*Je()),G.isLineSegments?ht.setMode(I.LINES):G.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else G.isPoints?ht.setMode(I.POINTS):G.isSprite&&ht.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Dt=G._multiDrawStarts,Pe=G._multiDrawCounts,zt=G._multiDrawCount,at=be?x.get(be).bytesPerElement:1,ui=Y.get(B).currentProgram.getUniforms();for(let Ut=0;Ut<zt;Ut++)ui.setValue(I,"_gl_DrawID",Ut),ht.render(Dt[Ut]/at,Pe[Ut])}else if(G.isInstancedMesh)ht.renderInstances(Ce,vt,G.count);else if(H.isInstancedBufferGeometry){let Dt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Pe=Math.min(H.instanceCount,Dt);ht.renderInstances(Ce,vt,Pe)}else ht.render(Ce,vt)};function Vl(v,P,H,B){k!==null&&v.isNodeMaterial&&k.setObject(B,v),de===!0&&J.setState(v,H,!1),v.transparent===!0&&v.side===Xt&&v.forceSinglePass===!1?(v.side=qt,v.needsUpdate=!0,cs(v,P,B),v.side=oi,v.needsUpdate=!0,cs(v,P,B),v.side=Xt):cs(v,P,B)}this.compile=function(v,P,H=null){H===null&&(H=v),k!==null&&k.renderStart(v,P,H),w=K.get(H),w.init(P),E.push(w),H.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),v!==H&&v.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Te=this.localClippingEnabled,de=J.init(this.clippingPlanes,Te),de===!0&&J.setGlobalState(this.clippingPlanes,P),k!==null&&he.render(w.state.shadowsArray,H,P);let B=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ye=G.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let ve=ye[Re];Vl(ve,H,P,G),B.add(ve)}else Vl(ye,H,P,G),B.add(ye)}),w=E.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(v,P,H=null){let B=this.compile(v,P,H);return new Promise(G=>{function ye(){if(B.forEach(function(Re){let be=Y.get(Re).currentProgram;(be===void 0||be.isReady())&&B.delete(Re)}),B.size===0){G(v);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let mo=null;function au(v){mo&&mo(v)}function Hl(){hi.stop()}function Wl(){hi.start()}let hi=new kh;hi.setAnimationLoop(au),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(v){mo=v,oe.setAnimationLoop(v),v===null?hi.stop():hi.start()},oe.addEventListener("sessionstart",Hl),oe.addEventListener("sessionend",Wl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(v,P);let H=oe.enabled===!0&&oe.isPresenting===!0,B=F!==null&&(ie===null||H)&&F.begin(L,ie);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(P),P=oe.getCamera()),v.isScene===!0&&v.onBeforeRender(L,v,P,ie),w=K.get(v,E.length),w.init(P),w.state.textureUnits=pe.getTextureUnits(),E.push(w),ge.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ue.setFromArrayCamera(P):j.setFromProjectionMatrix(ge,nn,P.reversedDepth),Te=this.localClippingEnabled,de=J.init(this.clippingPlanes,Te),A=ae.get(v,_.length),A.init(),_.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Re=L.xr.getDepthSensingMesh();Re!==null&&go(Re,P,-1/0,L.sortObjects)}go(v,P,0,L.sortObjects),A.finish(),k!==null&&k.updateLights(w.state.lightsArray),L.sortObjects===!0&&A.sort(we,je),Ke=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ke&&R.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),de===!0&&J.beginShadows();let G=w.state.shadowsArray;if(he.render(G,v,P),de===!0&&J.endShadows(),(B&&F.hasRenderPass())===!1){let Re=A.opaque,ve=A.transmissive;if(w.setupLights(),P.isArrayCamera){let be=P.cameras;if(ve.length>0)for(let Le=0,We=be.length;Le<We;Le++){let tt=be[Le];Xl(Re,ve,v,tt)}Ke&&R.render(v);for(let Le=0,We=be.length;Le<We;Le++){let tt=be[Le];ql(A,v,tt,tt.viewport)}}else ve.length>0&&Xl(Re,ve,v,P),Ke&&R.render(v),ql(A,v,P)}ie!==null&&O===0&&(pe.updateMultisampleRenderTarget(ie),pe.updateRenderTargetMipmap(ie)),B&&F.end(L),v.isScene===!0&&v.onAfterRender(L,v,P),me.resetDefaultState(),W=-1,ee=null,E.pop(),E.length>0?(w=E[E.length-1],pe.setTextureUnits(w.state.textureUnits),de===!0&&J.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,k!==null&&k.renderEnd()};function go(v,P,H,B){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let Re=P.isArrayCamera?ue:j;if(!v.frustumCulled||v.intersectsFrustum(Re)){B&&De.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ge);let ve=ne.update(v),be=v.material;be.visible&&A.push(v,ve,be,H,De.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Re=P.isArrayCamera?ue:j;if(!v.frustumCulled||v.intersectsFrustum(Re)){let ve=ne.update(v),be=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),De.copy(v.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),De.copy(ve.boundingSphere.center)),De.applyMatrix4(v.matrixWorld).applyMatrix4(ge)),Array.isArray(be)){let Le=ve.groups;for(let We=0,tt=Le.length;We<tt;We++){let Ce=Le[We],nt=be[Ce.materialIndex];nt&&nt.visible&&A.push(v,ve,nt,H,De.z,Ce,P)}}else be.visible&&A.push(v,ve,be,H,De.z,null,P)}}}let ye=v.children;for(let Re=0,ve=ye.length;Re<ve;Re++)go(ye[Re],P,H,B)}function ql(v,P,H,B){let{opaque:G,transmissive:ye,transparent:Re}=v;w.setupLightsView(H),de===!0&&J.setGlobalState(L.clippingPlanes,H),B&&le.viewport(te.copy(B)),G.length>0&&lr(G,P,H),ye.length>0&&lr(ye,P,H),Re.length>0&&lr(Re,P,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Xl(v,P,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Ce=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Qt(1,1,{generateMipmaps:!0,type:Ce?mn:Yt,minFilter:kn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let ye=w.state.transmissionRenderTarget[B.id],Re=B.viewport||te;ye.setSize(Re.z*L.transmissionResolutionScale,Re.w*L.transmissionResolutionScale);let ve=L.getRenderTarget(),be=L.getActiveCubeFace(),Le=L.getActiveMipmapLevel();L.setRenderTarget(ye),L.getClearColor(Z),ce=L.getClearAlpha(),ce<1&&L.setClearColor(16777215,.5),L.clear(),Ke&&R.render(H);let We=L.toneMapping;L.toneMapping=En;let tt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),de===!0&&J.setGlobalState(L.clippingPlanes,B),lr(v,H,B),pe.updateMultisampleRenderTarget(ye),pe.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let nt=0,vt=P.length;nt<vt;nt++){let ut=P[nt],{object:ht,geometry:Dt,material:Pe,group:zt}=ut;if(Pe.side===Xt&&ht.layers.test(B.layers)){let at=Pe.side;Pe.side=qt,Pe.needsUpdate=!0,Yl(ht,H,B,Dt,Pe,zt),Pe.side=at,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(pe.updateMultisampleRenderTarget(ye),pe.updateRenderTargetMipmap(ye))}L.setRenderTarget(ve,be,Le),L.setClearColor(Z,ce),tt!==void 0&&(B.viewport=tt),L.toneMapping=We}function lr(v,P,H){let B=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ye=v.length;G<ye;G++){let Re=v[G],{object:ve,geometry:be,group:Le}=Re,We=Re.material;We.allowOverride===!0&&B!==null&&(We=B),ve.layers.test(H.layers)&&Yl(ve,P,H,be,We,Le)}}function Yl(v,P,H,B,G,ye){k!==null&&G.isNodeMaterial&&k.setObject(v,G),v.onBeforeRender(L,P,H,B,G,ye),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(L,P,H,B,v,ye),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,L.renderBufferDirect(H,P,B,G,v,ye),G.side=oi,G.needsUpdate=!0,L.renderBufferDirect(H,P,B,G,v,ye),G.side=Xt):L.renderBufferDirect(H,P,B,G,v,ye),v.onAfterRender(L,P,H,B,G,ye)}function Kl(v){let P=0;for(let H of v)H.texture!==null&&P++;return P}function cs(v,P,H){P.isScene!==!0&&(P=Ye);let B=Y.get(v),G=w.state.lights,ye=w.state.shadowsArray,Re=G.state.version,ve=$.getParameters(v,G.state,ye,P,H,w.state.lightProbeGridArray),be=$.getProgramCacheKey(ve),Le=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let We=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=b.get(v.envMap||B.environment,We),B.envMapRotation=B.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Le===void 0&&(v.addEventListener("dispose",ct),Le=new Map,B.programs=Le,B.programVariants=new Map);let tt=Le.get(be);if(tt!==void 0){if(B.currentProgram===tt&&B.lightsStateVersion===Re)return Zl(v,ve),tt}else ve.uniforms=$.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,H,ve),v.onBeforeCompile(ve,L),tt=$.acquireProgram(ve,be),Le.set(be,tt),B.uniforms=ve.uniforms;let Ce=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ce.clippingPlanes=J.uniform),Zl(v,ve),B.needsLights=hu(v),B.lightsStateVersion=Re,B.needsLights&&(Ce.ambientLightColor.value=G.state.ambient,Ce.lightProbe.value=G.state.probe,Ce.sunLights.value=G.state.sun,Ce.sunLightShadows.value=G.state.sunShadow,Ce.directionalLights.value=G.state.directional,Ce.directionalLightShadows.value=G.state.directionalShadow,Ce.spotLights.value=G.state.spot,Ce.spotLightShadows.value=G.state.spotShadow,Ce.rectAreaLights.value=G.state.rectArea,Ce.ltc_1.value=G.state.rectAreaLTC1,Ce.ltc_2.value=G.state.rectAreaLTC2,Ce.pointLights.value=G.state.point,Ce.pointLightShadows.value=G.state.pointShadow,Ce.hemisphereLights.value=G.state.hemi,Ce.sunShadowMatrix.value=G.state.sunShadowMatrix,Ce.sunShadowCascade.value=G.state.sunShadowCascade,Ce.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ce.spotLightMatrix.value=G.state.spotLightMatrix,Ce.spotLightMap.value=G.state.spotLightMap,Ce.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Kl(w.state.lightProbeGridArray),B.currentProgram=tt,B.uniformsList=null,tt}function ou(v,P,H,B,G){let ye=Y.get(v),Re=ye.currentProgram.id+","+B+","+G,ve=ye.programVariants.get(Re);return ve===void 0?(ve=cs(v,P,H),ye.programVariants.set(Re,ve)):(ye.currentProgram=ve,ye.uniformsList=null,ye.outputColorSpace=B,ye.toneMapping=G),ve}function Jl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=ss.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function Zl(v,P){let H=Y.get(v);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function lu(v,P,H,B,G){P.isScene!==!0&&(P=Ye),pe.resetTextureUnits();let ye=P.fog,Re=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ve=ie===null?L.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:it.workingColorSpace,be=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Le=b.get(B.envMap||Re,be),We=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,tt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!H.morphAttributes.position,nt=!!H.morphAttributes.normal,vt=!!H.morphAttributes.color,ut=En;B.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ut=L.toneMapping);let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Dt=ht!==void 0?ht.length:0,Pe=Y.get(B),zt=w.state.lights;if(de===!0&&(Te===!0||v!==ee)){let gt=v===ee&&B.id===W;J.setState(B,v,gt)}let at=!1,ui=!1;B.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==zt.state.version||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==Le||B.fog===!0&&Pe.fog!==ye||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==We||Pe.vertexTangents!==tt||Pe.morphTargets!==Ce||Pe.morphNormals!==nt||Pe.morphColors!==vt||Pe.morphTargetsCount!==Dt||Pe.numLightProbeGrids!==Kl(w.state.lightProbeGridArray)?at=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==ut)&&(ui=!0):(at=!0,Pe.__version=B.version);let Ut=Pe.currentProgram;(at===!0||ui===!0)&&(Ut=ui===!0?ou(B,P,G,ve,ut):cs(B,P,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Ut,Pe));let cr=!1,Xn=!1,di=!1,rt=Ut.getUniforms(),Lt=Pe.uniforms;if(le.useProgram(Ut.program)&&(cr=!0,Xn=!0,di=!0),B.id!==W&&(W=B.id,Xn=!0),cr||ee!==v){le.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),rt.setValue(I,"projectionMatrix",v.projectionMatrix),rt.setValue(I,"viewMatrix",v.matrixWorldInverse);let Rt=rt.map.cameraPosition;Rt!==void 0&&Rt.setValue(I,ke.setFromMatrixPosition(v.matrixWorld)),st.logarithmicDepthBuffer&&rt.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&rt.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),ee!==v&&(ee=v,Xn=!0,di=!0)}if(Pe.needsLights&&(zt.state.sunShadowMap.length>0&&rt.setValue(I,"sunShadowMap",zt.state.sunShadowMap,pe),zt.state.directionalShadowMap.length>0&&rt.setValue(I,"directionalShadowMap",zt.state.directionalShadowMap,pe),zt.state.spotShadowMap.length>0&&rt.setValue(I,"spotShadowMap",zt.state.spotShadowMap,pe),zt.state.pointShadowMap.length>0&&rt.setValue(I,"pointShadowMap",zt.state.pointShadowMap,pe)),G.isSkinnedMesh){rt.setOptional(I,G,"bindMatrix"),rt.setOptional(I,G,"bindMatrixInverse");let gt=G.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(I,"boneTexture",gt.boneTexture,pe))}G.isBatchedMesh&&(rt.setOptional(I,G,"batchingTexture"),rt.setValue(I,"batchingTexture",G._matricesTexture,pe),rt.setOptional(I,G,"batchingIdTexture"),rt.setValue(I,"batchingIdTexture",G._indirectTexture,pe),rt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(I,"batchingColorTexture",G._colorsTexture,pe));let ln=H.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&Q.update(G,H,Ut),(Xn||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,rt.setValue(I,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Lt.envMapIntensity.value=P.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=l0()),Xn){if(rt.setValue(I,"toneMappingExposure",L.toneMappingExposure),Pe.needsLights&&cu(Lt,di),ye&&B.fog===!0&&se.refreshFogUniforms(Lt,ye),se.refreshMaterialUniforms(Lt,B,re,Ne,w.state.transmissionRenderTarget[v.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let gt=M,Rt=0;for(let Pn of w.state.lightProbeGridArray)Pn.texture!==null&&(gt.textures[Rt]=Pn.texture,gt.min[Rt]=Pn.boundingBox.min,gt.max[Rt]=Pn.boundingBox.max,gt.resolution[Rt]=Pn.resolution,Rt++);for(let Pn in gt)gt[Pn].length=Rt;Lt.probesSH.value=gt.textures,Lt.probesMin.value=gt.min,Lt.probesMax.value=gt.max,Lt.probesResolution.value=gt.resolution}ss.upload(I,Jl(Pe),Lt,pe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ss.upload(I,Jl(Pe),Lt,pe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&rt.setValue(I,"center",G.center),rt.setValue(I,"modelViewMatrix",G.modelViewMatrix),rt.setValue(I,"normalMatrix",G.normalMatrix),rt.setValue(I,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let gt=B.uniformsGroups;for(let Rt=0,Pn=gt.length;Rt<Pn;Rt++){let Ql=gt[Rt];Ue.update(Ql,Ut),Ue.bind(Ql,Ut)}}return Ut}function cu(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function hu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(v,P,H){let B=Y.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Y.get(v.texture).__webglTexture=P,Y.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let H=Y.get(v);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,H=0){ie=v,V=P,O=H;let B=null,G=!1,ye=!1;if(v){let ve=Y.get(v);if(ve.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(I.FRAMEBUFFER,ve.__webglFramebuffer),te.copy(v.viewport),Ae.copy(v.scissor),Fe=v.scissorTest,le.viewport(te),le.scissor(Ae),le.setScissorTest(Fe),W=-1;return}else if(ve.__webglFramebuffer===void 0)pe.setupRenderTarget(v);else if(ve.__hasExternalTextures)pe.rebindTextures(v,Y.get(v.texture).__webglTexture,Y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let We=v.depthTexture;if(ve.__boundDepthTexture!==We){if(We!==null&&Y.has(We)&&(v.width!==We.image.width||v.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(v)}}let be=v.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ye=!0);let Le=Y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?B=Le[P][H]:B=Le[P],G=!0):v.samples>0&&pe.useMultisampledRTT(v)===!1?B=Y.get(v).__webglMultisampledFramebuffer:Array.isArray(Le)?B=Le[H]:B=Le,te.copy(v.viewport),Ae.copy(v.scissor),Fe=v.scissorTest}else te.copy(Ie).multiplyScalar(re).floor(),Ae.copy(Be).multiplyScalar(re).floor(),Fe=qe;if(H!==0&&(B=X),le.bindFramebuffer(I.FRAMEBUFFER,B)&&le.drawBuffers(v,B),le.viewport(te),le.scissor(Ae),le.setScissorTest(Fe),G){let ve=Y.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,ve.__webglTexture,H)}else if(ye){let ve=P;for(let be=0;be<v.textures.length;be++){let Le=Y.get(v.textures[be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+be,Le.__webglTexture,H,ve)}}else if(v!==null&&H!==0){let ve=Y.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,H)}W=-1};function $l(v){let P=Y.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=st.textureFormatReadable(v.format),P.__typeReadable=st.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,H,B,G,ye,Re,ve=0){if(!(v&&v.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be){le.bindFramebuffer(I.FRAMEBUFFER,be);try{let Le=v.textures[ve],We=Le.format,tt=Le.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Ce=$l(Le);if(Ce.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-B&&H>=0&&H<=v.height-G&&I.readPixels(P,H,B,G,fe.convert(We),fe.convert(tt),ye)}finally{let Le=ie!==null?Y.get(ie).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(v,P,H,B,G,ye,Re,ve=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(be=be[Re],Array.isArray(be)&&(be=be[0])),be)if(P>=0&&P<=v.width-B&&H>=0&&H<=v.height-G){le.bindFramebuffer(I.FRAMEBUFFER,be);let Le=v.textures[ve],We=Le.format,tt=Le.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Ce=$l(Le);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.bufferData(I.PIXEL_PACK_BUFFER,ye.byteLength,I.STREAM_READ),I.readPixels(P,H,B,G,fe.convert(We),fe.convert(tt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let vt=ie!==null?Y.get(ie).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,vt);let ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ch(I,ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ye),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(nt),I.deleteSync(ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,H=0){let B=Math.pow(2,-H),G=Math.floor(v.image.width*B),ye=Math.floor(v.image.height*B),Re=P!==null?P.x:0,ve=P!==null?P.y:0;pe.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,Re,ve,G,ye),le.unbindTexture()},this.copyTextureToTexture=function(v,P,H=null,B=null,G=0,ye=0){let Re,ve,be,Le,We,tt,Ce,nt,vt,ut=v.isCompressedTexture?v.mipmaps[ye]:v.image;if(H!==null)Re=H.max.x-H.min.x,ve=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,Le=H.min.x,We=H.min.y,tt=H.isBox3?H.min.z:0;else{let rt=Math.pow(2,-G);Re=Math.floor(ut.width*rt),ve=Math.floor(ut.height*rt),v.isDataArrayTexture?be=ut.depth:v.isData3DTexture?be=Math.floor(ut.depth*rt):be=1,Le=0,We=0,tt=0}B!==null?(Ce=B.x,nt=B.y,vt=B.z):(Ce=0,nt=0,vt=0);let ht=fe.convert(P.format),Dt=fe.convert(P.type),Pe;P.isData3DTexture?(pe.setTexture3D(P,0),Pe=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(pe.setTexture2DArray(P,0),Pe=I.TEXTURE_2D_ARRAY):(pe.setTexture2D(P,0),Pe=I.TEXTURE_2D),le.activeTexture(I.TEXTURE0),le.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),le.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),le.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);let zt=le.getParameter(I.UNPACK_ROW_LENGTH),at=le.getParameter(I.UNPACK_IMAGE_HEIGHT),ui=le.getParameter(I.UNPACK_SKIP_PIXELS),Ut=le.getParameter(I.UNPACK_SKIP_ROWS),cr=le.getParameter(I.UNPACK_SKIP_IMAGES);le.pixelStorei(I.UNPACK_ROW_LENGTH,ut.width),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ut.height),le.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(I.UNPACK_SKIP_ROWS,We),le.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Xn=v.isDataArrayTexture||v.isData3DTexture,di=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let rt=Y.get(v),Lt=Y.get(P),ln=Y.get(rt.__renderTarget),gt=Y.get(Lt.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,ln.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let Rt=0;Rt<be;Rt++)Xn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(v).__webglTexture,G,tt+Rt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Y.get(P).__webglTexture,ye,vt+Rt)),I.blitFramebuffer(Le,We,Le+Re,We+ve,Ce,nt,Ce+Re,nt+ve,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Y.has(v)){let rt=Y.get(v),Lt=Y.get(P);le.bindFramebuffer(I.READ_FRAMEBUFFER,C),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,z);for(let ln=0;ln<be;ln++)Xn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rt.__webglTexture,G,tt+ln):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rt.__webglTexture,G),di?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,ye,vt+ln):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,ye),G!==0?I.blitFramebuffer(Le,We,Le+Re,We+ve,Ce,nt,Ce+Re,nt+ve,I.COLOR_BUFFER_BIT,I.NEAREST):di?I.copyTexSubImage3D(Pe,ye,Ce,nt,vt+ln,Le,We,Re,ve):I.copyTexSubImage2D(Pe,ye,Ce,nt,Le,We,Re,ve);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else di?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Pe,ye,Ce,nt,vt,Re,ve,be,ht,Dt,ut.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Pe,ye,Ce,nt,vt,Re,ve,be,ht,ut.data):I.texSubImage3D(Pe,ye,Ce,nt,vt,Re,ve,be,ht,Dt,ut):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ye,Ce,nt,Re,ve,ht,Dt,ut.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ye,Ce,nt,ut.width,ut.height,ht,ut.data):I.texSubImage2D(I.TEXTURE_2D,ye,Ce,nt,Re,ve,ht,Dt,ut);le.pixelStorei(I.UNPACK_ROW_LENGTH,zt),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at),le.pixelStorei(I.UNPACK_SKIP_PIXELS,ui),le.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),le.pixelStorei(I.UNPACK_SKIP_IMAGES,cr),ye===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&I.generateMipmap(Pe),le.unbindTexture()},this.initRenderTarget=function(v){Y.get(v).__webglFramebuffer===void 0&&pe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?pe.setTextureCube(v,0):v.isData3DTexture?pe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?pe.setTexture2DArray(v,0):pe.setTexture2D(v,0),le.unbindTexture()},this.resetState=function(){V=0,O=0,ie=null,le.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}});function on(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ar.copy(e),ar[n]=0,ar.normalize();let l=.5*a/(a+o),h=1-ar.angleTo(i)/c;return Math.sign(ar[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ar,or,Qh=hs(()=>{Gl();ar=new D;or=class i extends ti{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new D,l=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=p.length/6,S=new D,m=.5/a;for(let d=0,y=0;d<p.length;d+=3,y+=2)switch(c.fromArray(p,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),p[d+0]=h.x*Math.sign(c.x)+l.x*r,p[d+1]=h.y*Math.sign(c.y)+l.y*r,p[d+2]=h.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/g)){case 0:S.set(1,0,0),f[y+0]=on(S,l,"z","y",r,n),f[y+1]=1-on(S,l,"y","z",r,t);break;case 1:S.set(-1,0,0),f[y+0]=1-on(S,l,"z","y",r,n),f[y+1]=1-on(S,l,"y","z",r,t);break;case 2:S.set(0,1,0),f[y+0]=1-on(S,l,"x","z",r,e),f[y+1]=on(S,l,"z","x",r,n);break;case 3:S.set(0,-1,0),f[y+0]=1-on(S,l,"x","z",r,e),f[y+1]=1-on(S,l,"z","x",r,n);break;case 4:S.set(0,0,1),f[y+0]=1-on(S,l,"x","y",r,e),f[y+1]=1-on(S,l,"y","x",r,t);break;case 5:S.set(0,0,-1),f[y+0]=on(S,l,"x","y",r,e),f[y+1]=1-on(S,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}}});var eu,jh=hs(()=>{eu="data:image/webp;base64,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"});var nu,tu=hs(()=>{nu="data:image/webp;base64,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"});var S0=uu(()=>{Gl();Qh();jh();tu();var{PI:xt,min:Wn,max:su,abs:Ei,exp:lo}=Math,Cn=Math.SQRT1_2,Ai=(i,e=0,t=1)=>Wn(t,su(e,i)),ci=(i,e,t)=>i+(e-i)*t,co=(i,e,t)=>{let n=Ai((t-i)/(e-i));return n*n*(3-2*n)},iu=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),At=(i,e,t)=>new D(i,e,t),bt=(i,e,t)=>new Ht().setFromEuler(new sn(e,t,i,"ZXY")),_n=-75,Rn=-57,os=41,Nt=25,d0=37.3,uo=13.71,fo=5.08,kl=-uo*3.5,po=3,f0=(i,e)=>({x:kl+i*uo,y:Nt-Cn*(po+e*fo),z:_n-Cn*(po+e*fo)}),ls=(i,e,t=.35,n=2)=>new Bs(i,{depth:e-t*2,bevelEnabled:t>0,bevelSize:t,bevelOffset:-t,bevelThickness:t,bevelSegments:n,curveSegments:40}).translate(0,0,t),ho=i=>new rn(i.map(e=>new xe(...e)));function p0(i){let e=new $t,t=(d,y)=>{let T=new Mt(d,i);return y&&y(T),T.updateMatrix(),d.applyMatrix4(T.matrix),T.position.set(0,0,0),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.castShadow=T.receiveShadow=!0,e.add(T),T},n=(d,y,T,M)=>t(ls(d,y,M),A=>{A.rotation.x=-xt/2,A.position.y=T}),s=ho([[-51,-os],[51,-os],[51,97],[-51,97]]),r=new ni;r.absarc(0,-13,18,0,xt*2,!0),s.holes.push(r),n(s,2,0,.2);for(let d of[-1,1]){let y=new rn;y.moveTo(d*48.6,0),y.lineTo(d*49,0),y.lineTo(d*52.5,5),y.lineTo(d*52.5,21.6),y.quadraticCurveTo(d*52.5,Nt,d*49.1,Nt),y.lineTo(d*41,Nt),y.lineTo(d*41,22.8),y.lineTo(d*48,22.8),y.lineTo(d*50,20.8),y.lineTo(d*50,2),y.closePath(),t(ls(y,os-Rn+1,.2),A=>{A.position.z=Rn-1});let T=new rn;T.moveTo(d*41,0),T.lineTo(d*49,0),T.lineTo(d*52.5,5),T.lineTo(d*52.5,21.6),T.quadraticCurveTo(d*52.5,Nt,d*49.1,Nt),T.lineTo(d*41,Nt),T.lineTo(d*41,21.4),T.lineTo(d*43.2,21.2),T.lineTo(d*43.2,20.5),T.lineTo(d*41,20.3),T.closePath(),t(ls(T,2.2,.2),A=>{A.position.z=os-2});let M=ho([[d*47.6,-Rn-2],[d*48.8,-Rn-2],[d*42.6,-os+1],[d*41.2,-os+1]]);n(M,18.6,2,0),t(ls(ho([[-Rn,0],[-_n+Nt-1,0],[-_n,Nt-1],[-Rn,Nt-1]]),2.4,.2),A=>{A.rotation.y=xt/2,A.position.x=d>0?50:-52.4}),t(ls(ho([[-Rn,Nt],[-_n,Nt],[-_n+5,Nt-5]]),3,0),A=>{A.rotation.y=xt/2,A.position.x=d>0?52:-55})}let a=new rn,o=-Rn;a.moveTo(-55,-_n),a.lineTo(55,-_n),a.lineTo(55,o);let c=d=>{a.lineTo(d+2.6,o),a.lineTo(d+1.3,o+1.4),a.lineTo(d+1.3,o+2.6),a.absarc(d,o+4.8,2.6,-xt/3,xt*4/3,!1),a.lineTo(d-1.3,o+1.4),a.lineTo(d-2.6,o)};c(36.4);let l=16,h=3.6,p=Math.asin(h/l);a.lineTo(l*Math.cos(p),o),a.absarc(0,o-h,l,p,xt-p,!1),c(-36.4),a.lineTo(-55,o),a.closePath(),n(a,2.6,Nt-2.6,.3);let u=new rn,f=d0,g=9;u.moveTo(-55,0),u.lineTo(55,0),u.lineTo(55,-f+g),u.quadraticCurveTo(55,-f,55-g,-f),u.lineTo(-55+g,-f),u.quadraticCurveTo(-55,-f,-55,-f+g),u.closePath();let S=(d,y)=>{let T=new ni,M=4.5,A=1.7;T.moveTo(d-M,y),T.lineTo(d,y-A),T.lineTo(d+M,y),T.lineTo(d,y+A),T.closePath(),u.holes.push(T)};for(let d=0;d<5;d++){for(let y=0;y<8;y++)S(kl+y*uo,-po-d*fo);for(let y=0;y<7;y++)S(kl+(y+.5)*uo,-po-(d+.5)*fo)}let m=ls(u,1.7,.18,1).translate(0,0,-1.7);return m.applyMatrix4(new lt().set(1,0,0,0,0,1,-1,0,0,0,1,0,0,0,0,1)),m.applyMatrix4(new lt().set(-1,0,0,0,0,Cn,Cn,Nt,0,Cn,-Cn,_n,0,0,0,1)),m.computeVertexNormals(),t(m),e}var xn={cutColor:{value:new He(15753247)},heat:{value:0},cut:{value:0},time:{value:0},fade:{value:1}},m0=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position;`)};function g0(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createImageData(256,256);for(let a=0;a<n.data.length;a+=4){let o=90+Math.random()*120+(Math.random()>.985?45:0);n.data[a]=n.data[a+1]=n.data[a+2]=o,n.data[a+3]=255}t.putImageData(n,0,0);let s=new ws(e);s.wrapS=s.wrapT=Vi,s.repeat.set(.045,.045),s.anisotropy=8;let r=new Gn({color:2829360,roughness:.62,metalness:.05,bumpMap:s,bumpScale:.9,side:Xt,clippingPlanes:[i],clipShadows:!0,shadowSide:Xt});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,{cutColor:xn.cutColor,heat:xn.heat,cut:xn.cut}),m0(a),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; uniform vec3 cutColor; uniform float heat, cut;
float shade(vec3 p){
  float into = dot(p - vec3(0., ${Nt.toFixed(1)}, ${_n.toFixed(1)}), vec3(0., -.7071, .7071));      // depth behind the sloped panel
  float vent = mix(.05, 1.3, exp(-max(into, 0.) * 1.15));
  float inHead = smoothstep(${(Rn+10).toFixed(1)}, ${(Rn-6).toFixed(1)}, p.z) * step(.6, into);
  float below = step(p.y, 22.3) * step(abs(p.x), 50.4) * step(.6, into);
  float wall = mix(.34, 1., smoothstep(50., 34., abs(p.x)));                                             // floor darkens toward the rails
  float o = mix(1., wall, below);
  o = mix(o, min(vent + .02, .16), inHead * step(p.y, 22.5) * step(abs(p.x), 50.4));
  return (into > .05 && into < 3.6 && p.z < ${(_n+2).toFixed(1)}) ? vent : o; }`).replace("#include <opaque_fragment>",`float ao = shade(vB); outgoingLight *= ao;
outgoingLight += vec3(1., .22, .03) * heat * .035 * smoothstep(40., -50., vB.z) * step(vB.y, 22.5) * step(abs(vB.x), 50.4);
if (!gl_FrontFacing) outgoingLight = mix(vec3(.004), cutColor, cut);
#include <opaque_fragment>`)},r}function _0(i){let e=new It(i);e.anisotropy=12,e.needsUpdate=!0;let t=new Vs({map:e,roughness:.4,metalness:.1,clearcoat:1,clearcoatRoughness:.1,ior:1.5});return t.onBeforeCompile=n=>{n.uniforms.heat=xn.heat,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float heat;`).replace("#include <map_fragment>","float e = texture2D(map, vMapUv).r; diffuseColor.rgb = mix(vec3(.0045, .0075, .020), vec3(.74, .77, .82), e);").replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(.36, .5, e);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(.15, .55, e);").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat *= 1. - e * .85;`).replace("#include <opaque_fragment>",`float hot = 1. - smoothstep(.05, .78, length((vMapUv - vec2(.5, .46)) * vec2(1., .95)));
outgoingLight += mix(vec3(.42, .02, .015), vec3(1.15, .27, .03), hot * hot) * heat * (.05 + .95 * hot) * (1. - e * .5);
#include <opaque_fragment>`)},t}var ru=bt(.13,1.79,0).premultiply(bt(0,0,-.5));function x0(i){let e=new Yi;e.background=new He(723982);let t=(c,l,h,p,u,f)=>{let g=new Mt(new Tn(c,l),new xi({color:new He(f,f,f*1.03),side:Xt}));g.position.set(h,p,u),g.lookAt(0,0,0),e.add(g)};t(9,5,-3,8,3,7),t(2.2,9,-9,1,2,6),t(1.6,8,9,2,-1,8),t(8,2,2,5,10,.45),t(12,4,0,-9,2,.7),t(5,5,7,6,6,2.2);let n=At(0,1,0).applyQuaternion(ru),s=At(.12,.02,-1).normalize().reflect(n),r=new Mt(new Tn(3.2,12),new xi({color:new He(1.5,1.75,2.5),side:Xt}));r.position.copy(s).multiplyScalar(10),r.lookAt(0,0,0),r.rotateZ(.42),r.translateX(-1.75),e.add(r);let a=new rs(i),o=a.fromScene(e,.012).texture;return a.dispose(),o}function v0(){let i=new $t,e=t=>new an({transparent:!0,depthWrite:!1,blending:Ys,uniforms:{time:xn.time,heat:xn.heat,k:{value:t}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 u; uniform float time, heat, k; void main(){ float c = fract(u.x * 1.5 - time * .34 + k); float a = pow(c, 2.6) * smoothstep(1., .93, c) + .10; a *= smoothstep(0., .14, u.x) * smoothstep(1., .62, u.x); gl_FragColor = vec4(mix(vec3(1., .62, .22), vec3(1., .25, .05), u.x), a * heat * .95); }"});for(let t=0;t<8;t++)for(let n of[0,2,4]){if((t+n/2)%2)continue;let s=f0(t,n),r=s.x*.78,a=new Zi([At(r,23.6,26-t%3*8),At(r,23,-20),At(ci(r,s.x,.4),21.6,-46),At(s.x,s.y,-66),At(s.x,s.y,s.z),At(s.x*1.03,s.y+5,s.z-16),At(s.x*1.1,s.y+24+n*2,s.z-33)]);i.add(new Mt(new Gs(a,70,.62,6),e((t*.37+n*.21)%1)))}return i}var y0=(()=>{let i=new Ht(-.345,-.13528,-.16741,.91359),e=new Ht().setFromRotationMatrix(new lt().set(-1,0,0,0,0,Cn,Cn,0,0,Cn,-Cn,0,0,0,0,1)),t=i.clone().multiply(e),n=At(-16.386,-6.8,-551.011),s=At(0,12,-25).sub(At(0,Nt,_n)).applyQuaternion(t).add(n);return{q:t,c:s,f:1950.4,w:1153,h:768}})();window.FoxStage=async function(i,e){let[t,n]=await Promise.all([iu(eu),iu(nu)]),s=new ro({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.toneMapping=Ks,s.toneMappingExposure=1.12,s.localClippingEnabled=!0,s.shadowMap.enabled=!0,s.shadowMap.type=ai;let r=new Yi,a=new kt;a.matrixAutoUpdate=!1,r.environment=x0(s),r.environmentIntensity=.85;let o=new Qi(16774378,2.5);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.radius=26,o.shadow.blurSamples=25,o.shadow.bias=-4e-4,o.shadow.normalBias=.5,Object.assign(o.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:60,far:900}),r.add(o,o.target);let c=new Qi(14477567,1.5);r.add(c,c.target);let l=new ks({opacity:.3}),h=new Mt(new Tn(1600,1600),l);h.receiveShadow=!0,r.add(h);let p=new Zt(At(-1,0,0),60),u=new $t;r.add(u);let f=p0(g0(p));u.add(f);let g=new Gn({color:13225686,roughness:.28,metalness:.95}),S=new $t;u.add(S);let m=new Mt(new or(80,1.6,80,3,.35),g);m.castShadow=m.receiveShadow=!0,S.add(m);let d=new Mt(new Tn(79.5,79.5),_0(t));d.rotation.x=-xt/2,d.position.y=.83,d.receiveShadow=!0,S.add(d);let y=new $t;u.add(y);let T=new Gn({color:1513499,roughness:.5,metalness:.1,transparent:!0}),M=Y=>{Y.uniforms.heat=xn.heat,Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
uniform float heat;`).replace("#include <opaque_fragment>",`outgoingLight += vec3(.85, .11, .015) * heat * (.16 + .5 * pow(1. - abs(normal.z), 1.5) + .3 * smoothstep(-.2, .9, normal.y));
#include <opaque_fragment>`)};T.onBeforeCompile=M;let A=new Mt(new or(80,16,80,6,6.5),T);A.castShadow=A.receiveShadow=!0,y.add(A);let w=new It(n);w.colorSpace=Gt,w.anisotropy=8,w.needsUpdate=!0;let _=6.5,E=35,F=new rn;F.moveTo(-E+_,-E),F.absarc(E-_,-E+_,_,-xt/2,0),F.absarc(E-_,E-_,_,0,xt/2),F.absarc(-E+_,E-_,_,xt/2,xt),F.absarc(-E+_,-E+_,_,xt,xt*1.5);let L=new zs(F,10),N=L.attributes.uv;for(let Y=0;Y<N.count;Y++)N.setXY(Y,(N.getX(Y)+E)/(2*E),(N.getY(Y)+E)/(2*E));let k=new Gn({map:w,roughness:.5,transparent:!0}),X=new Mt(L,k);X.rotation.x=-xt/2,X.position.y=8.06,X.receiveShadow=!0,y.add(X);let C=v0();u.add(C);let z=1,V=1,O=!0,ie={x:.5,y:.5,z:520,s:1,px:.5,py:.5,cy:12,cz:-25,e:0,tb:0,cut:60,heat:0,paper:.3,gap:62};function W(){let Y=Wn(V/900,z/1440),pe=Wn(z/390,V/844),b=O?{x:.715,y:.525,s:4.75*Y,q:ru}:{x:.53,y:V<740?.475:z>600?.46:.44,s:(z>600?2.5:V<740?1.9:2.02)*pe,q:bt(.12,1.82,0).premultiply(bt(0,0,-.42))},x=y0,U=O?V:V*.6,ne=su(z/x.w,U/x.h),$=O?.5:.4,se=(z-x.w*ne)*$,ae=(U-x.h*ne)*.5,K=x.f*ne,J=-x.c.z,he=se+x.w*ne/2,R=ae+x.h*ne/2,Q={q:x.q,z:J,s:K/J,px:he/z,py:R/V,x:(he+K*x.c.x/J)/z,y:(R-K*x.c.y/J)/V,tb:1,paper:0};return[b,O?{x:.66,y:.54,s:4.3*Y,q:bt(0,.48,-.62),cy:62,cz:-14,e:1,tb:1,z:640,gap:130,paper:.2}:{x:.335,y:.55,s:1.6*pe,q:bt(0,.56,-.6),cy:62,cz:-8,e:1,tb:1,z:640,gap:130,paper:.2},O?{x:.3,y:.54,s:4*Y,q:bt(-.1,.86,.62),cz:12,e:.5,tb:1,z:620,gap:80,paper:.26}:{x:.48,y:.35,s:2*pe,q:bt(-.08,.9,.55),cz:12,e:.5,tb:1,z:620,gap:80,paper:.26},O?{x:.66,y:.55,s:5.7*Y,q:bt(0,.4,-2.05),cz:-38,cy:14,tb:1,cut:22,heat:1,paper:0}:{x:.49,y:.37,s:2.02*pe,q:bt(0,.46,-2.02),cz:-38,cy:14,tb:1,cut:22,heat:1,paper:0},Q].map(q=>({...ie,...q}))}let ee=()=>{let Y=Wn(V/900,z/1440),pe=Wn(z/390,V/844),b=O?Y:pe*.5,x=O?{x:.71,y:.54}:{x:.5,y:.455};return{vents:{...x,s:6.4*b,q:bt(.06,2.3,0).premultiply(bt(0,0,-.36)),cy:12,cz:O?-80:-60},grooves:{...x,s:12*b,q:bt(.1,1.45,0).premultiply(bt(0,0,.5)),cx:-36,cy:22,cz:-60},finger:{...x,x:O?.75:.5,s:7*b,q:bt(-.08,1.5,0).premultiply(bt(0,0,.42)),cy:22,cz:-58},plate:{...x,y:O?.54:.475,s:(O?6.2:4.5)*b,q:bt(-.06,1.5,0).premultiply(bt(0,0,-.3)),cy:20,cz:8}}},te,Ae,Fe=["x","y","z","s","px","py","cx","cy","cz","e","tb","cut","heat","paper","gap"],Z=(Y,pe,b)=>{let x={q:Y.q.clone().slerp(pe.q,b)};for(let U of Fe)x[U]=ci(Y[U]||0,pe[U]||0,b);return x},ce=0,Ee=0,Ne=null,re=null,we=0,je=0,Ie=0,Be=0,qe=!1,j=0,ue=0,de=!0,Te=!1;function ge(){let Y=Wn(te.length-1,Math.floor(ce)),pe=co(0,1,ce-Y),b=te[Y],x=te[Wn(te.length-1,Y+1)];Ne&&Y===0&&(b={...te[0],...Ae[Ne]});let U=Z(b,x,pe);return ce>1&&ce<3&&(U.e=ci(ci(1,.5,co(1,2,ce)),0,Ee)),ce>=2&&(U.cz=ci(U.cz,ce<3?ci(te[2].cz,-25,Ee):U.cz,1-Ai(ce-2))),U}let ke=At(0,0,0),De=new lt,Ye=new Ht,Ke=At(0,0,0),Je=At(0,0,0),I={holder:At(-47,25,36),plate:At(-39,1,30),tbox:At(-40,0,26)};function mt(){let Y=re,pe=Y.z*Y.s,b=Y.px*z,x=Y.py*V,U=60;a.projectionMatrix.makePerspective(-b/pe*U,(z-b)/pe*U,x/pe*U,-(V-x)/pe*U,U,2400),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),Ye.setFromEuler(new sn(je,we,0,"XYZ")),u.quaternion.copy(Ye).multiply(Y.q);let $=(Y.x*z-b)/Y.s,se=-(Y.y*V-x)/Y.s;ke.set(Y.cx||0,Y.cy,Y.cz).applyQuaternion(u.quaternion),u.position.set($,se,-Y.z).sub(ke),u.updateMatrixWorld(!0);let ae=co(.5,1,Y.e),K=co(0,.5,Y.e),J=96*K-96*ae;if(S.position.set(0,20.4+ae*92,J),y.position.set(0,11.2+ae*46,J),y.visible=Y.tb>.01,T.opacity=k.opacity=Ai(Y.tb),T.depthWrite=k.depthWrite=Y.tb>.9,A.castShadow=Y.tb>.6,Ke.set(-1,0,0).applyQuaternion(u.quaternion),p.normal.copy(Ke),Je.set(Y.cut,0,0).applyMatrix4(u.matrixWorld),p.constant=-Ke.dot(Je),xn.heat.value=Y.heat,xn.cut.value=Ai((57-Y.cut)/6),C.visible=Y.heat>.02,o.target.position.set($,se,-Y.z),o.position.set($-150,se+240,-Y.z+300),c.target.position.copy(o.target.position),c.position.set($+260,se+120,-Y.z-60),o.target.updateMatrixWorld(),c.target.updateMatrixWorld(),h.position.set($,se,-Y.z-Y.gap),l.opacity=Y.paper,h.visible=Y.paper>.01,s.render(r,a),e.onframe){let he={};for(let R in I)Je.copy(I[R]).applyMatrix4((R==="holder"?u:R==="plate"?S:y).matrixWorld),he[R]=[b+pe*Je.x/-Je.z,x-pe*Je.y/-Je.z];e.onframe(he,Y)}}function Ze(Y){if(j=0,!de||Te||z<2)return;let pe=Wn(.05,(Y-ue)/1e3||.016);ue=Y;let b=ge(),x=!1;if(e.still()||!re)re=b;else{let ne=1-lo(-pe*(Ne?5:8)),$=Z(re,b,ne),se=1-Ei(re.q.dot(b.q));for(let ae of Fe)se+=Ei((re[ae]||0)-(b[ae]||0))*(ae==="z"||ae[0]==="c"?.01:1);se<2e-5?re=b:(re=$,x=!0)}let U=ce>.25||Ne!==null;if(!qe&&(we+=Ie*pe,je+=Be*pe,Ie*=lo(-pe*3.2),Be*=lo(-pe*3.2),Ei(Ie)+Ei(Be)>.01?x=!0:Ie=Be=0,U&&st)){let ne=e.still()?1:1-lo(-pe*4);we-=we*ne,je-=je*ne,Ei(we)+Ei(je)>.001?x=!0:(we=je=0,st=!1)}je=Ai(je,-.75,.75),re.heat>.02&&!e.still()?(xn.time.value+=pe,x=!0):e.still()&&(xn.time.value=1.3),mt(),x&&le()}let st=!1,le=()=>{!j&&de&&(j=requestAnimationFrame(Ze))},dt=()=>{let Y=i.parentElement.getBoundingClientRect();Y.width<2||(z=Y.width,V=Y.height,O=z>=900&&z/V>1,s.setPixelRatio(Wn(e.small?1.75:2,devicePixelRatio||1)),s.setSize(z,V,!1),te=W(),Ae=ee(),re&&(re=ge()),le())};return new ResizeObserver(dt).observe(i.parentElement),dt(),i.addEventListener("webglcontextlost",Y=>{Y.preventDefault(),Te=!0,e.onlost&&e.onlost()}),re=ge(),e.still()||(re.q=bt(.5,1.2,0).premultiply(bt(0,0,-1.9)),re.y+=.16,re.s*=.82,re.paper=0),ue=performance.now(),s.compile(r,a),mt(),le(),{scroll(Y,pe){if(Ei(Y-ce)>1e-4&&(we||je)){let b=xt*2;we=((we+xt)%b+b)%b-xt,st=!0}ce=Y,Ee=pe,le()},detail(Y){Ne=Y;let pe=xt*2;we=((we+xt)%pe+pe)%pe-xt,st=!0,Ie=Be=0,le()},grab(){qe=!0,st=!1,Ie=Be=0},turn(Y,pe,b){we+=Y,je=Ai(je+pe,-.75,.75),b&&(Ie=ci(Ie,Y/b,.5),Be=ci(Be,pe/b,.5)),le()},drop(){qe=!1,e.still()&&(Ie=Be=0),le()},nudge(Y,pe){st=!1,e.still()?(we+=Y,je=Ai(je+pe,-.75,.75)):(Ie+=Y*3.2,Be+=pe*3.2),le()},run(Y){de=Y,Y&&(ue=performance.now(),le())},get busy(){return!!j}}}});S0();})();
