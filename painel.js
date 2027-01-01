var sp=Object.defineProperty;var ap=(n,e)=>{for(var t in e)sp(n,t,{get:e[t],enumerable:!0})};var Et={};ap(Et,{RPC_PROGRESSAO:()=>sd,abrirCanalSala:()=>w0,admin:()=>ne,agoraServidor:()=>od,ajustarRelogio:()=>zo,alterarNick:()=>Og,aoMudarSessao:()=>Fo,baixarMusicaAmigo:()=>m0,batida:()=>Ug,bauGuardar:()=>a0,bauRetirar:()=>o0,canalGigante:()=>b0,canalPainel:()=>Nr,chamarProgressao:()=>Xg,competicoesAbertas:()=>qg,conferirTicket:()=>h0,configurado:()=>No,construir:()=>i0,conteudoBau:()=>Yg,cozinhar:()=>c0,criarConta:()=>Rg,criarPerfil:()=>Ig,definirAntesDeAnunciar:()=>Ho,desbloquearRegiao:()=>Zg,desligarTransmissoes:()=>Vo,economiaTabela:()=>Jg,entrar:()=>ko,equiparSkin:()=>Lg,equiparTag:()=>Dg,estadoGigante:()=>y0,fecharSala:()=>f0,gemasDiaria:()=>Bg,inscreverCompeticao:()=>Wg,ligarTransmissoes:()=>v0,melhorarConstrucao:()=>s0,meuPerfil:()=>Bo,minhasCapturas:()=>jg,minhasConstrucoes:()=>Kg,mod:()=>g0,moverConstrucao:()=>r0,pagarGemas:()=>Hg,pedirTicket:()=>d0,perfisPublicos:()=>l0,pescaServidor:()=>Pg,progressoDaConta:()=>kg,recompensaDiaria:()=>Fg,registrarSala:()=>u0,reportarConquista:()=>Gg,resgatarDrop:()=>$g,resgatarGift:()=>Vg,responderQuiz:()=>zg,sair:()=>Cg,sairDaqui:()=>$s,salvarProgresso:()=>Ng,salvarProgressoV2:()=>Qg,semRede:()=>Gs,sessaoAtual:()=>Uo,temServidor:()=>Ag,textoErro:()=>We,torneioEstado:()=>_0,usarSessao:()=>Tg,venderAssados:()=>n0,venderPeixes:()=>e0,venderTodos:()=>t0,visualDosOwners:()=>p0});function El(n){let e=new Map,t=new Map;function i(r){let s={ch:null,pronto:!1,ouvintes:new Set};e.set(r,s);let a=()=>{e.get(r)===s&&(s.ch=n.channel("sala-"+r,{config:{broadcast:{self:!1}}}).on("broadcast",{event:"r"},c=>{for(let l of[...s.ouvintes])l(c.payload)}).subscribe(c=>s.pronto=c==="SUBSCRIBED"))},o=t.get(r);return o?o.then(a):a(),s}return(r,s)=>{let a=e.get(r)||i(r),o=l=>s(l),c=!1;return a.ouvintes.add(o),{get pronto(){return!c&&a.pronto},enviar:l=>{!c&&a.pronto&&Promise.resolve(a.ch.send({type:"broadcast",event:"r",payload:l})).catch(()=>{})},sair(){if(c||(c=!0,a.ouvintes.delete(o),a.ouvintes.size)||(a.pronto=!1,e.delete(r),!a.ch))return;let l=Promise.resolve(n.removeChannel(a.ch)).catch(()=>{}).then(()=>{t.get(r)===l&&t.delete(r)});t.set(r,l)}}}}var op=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Ml(){return globalThis[op]}function Al(n,e,t,i){function r(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(u){try{l(i.next(u))}catch(d){a(d)}}function c(u){try{l(i.throw(u))}catch(d){a(d)}}function l(u){u.done?s(u.value):r(u.value).then(o,c)}l((i=i.apply(n,e||[])).next())})}var Tl=n=>n?(...e)=>n(...e):(...e)=>fetch(...e);var ai=class extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}toJSON(){return{name:this.name,message:this.message,context:this.context}}},cr=class extends ai{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}},oi=class extends ai{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}},ci=class extends ai{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}},lr;(function(n){n.Any="any",n.ApNortheast1="ap-northeast-1",n.ApNortheast2="ap-northeast-2",n.ApSouth1="ap-south-1",n.ApSoutheast1="ap-southeast-1",n.ApSoutheast2="ap-southeast-2",n.CaCentral1="ca-central-1",n.EuCentral1="eu-central-1",n.EuWest1="eu-west-1",n.EuWest2="eu-west-2",n.EuWest3="eu-west-3",n.SaEast1="sa-east-1",n.UsEast1="us-east-1",n.UsWest1="us-west-1",n.UsWest2="us-west-2"})(lr||(lr={}));var ur=class{constructor(e,{headers:t={},customFetch:i,region:r=lr.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=Tl(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Al(this,arguments,void 0,function*(t,i={}){var r,s;let a,o,c;try{let{headers:l,method:u,body:d,signal:h,timeout:f}=i,p={},{region:m}=i;m||(m=this.region);let g=new URL(`${this.url}/${t}`);m&&m!=="any"&&(p["x-region"]=m,g.searchParams.set("forceFunctionRegion",m));let _,S=!!l&&Object.keys(l).some(A=>A.toLowerCase()==="content-type");d&&!S?typeof Blob<"u"&&d instanceof Blob||d instanceof ArrayBuffer?(p["Content-Type"]=d.type||"application/octet-stream",_=d):typeof d=="string"?(p["Content-Type"]="text/plain",_=d):typeof FormData<"u"&&d instanceof FormData?_=d:(p["Content-Type"]="application/json",_=JSON.stringify(d)):d&&typeof d!="string"&&!(typeof Blob<"u"&&d instanceof Blob)&&!(d instanceof ArrayBuffer)&&!(typeof FormData<"u"&&d instanceof FormData)?_=JSON.stringify(d):_=d;let M=h;f&&(o=new AbortController,a=setTimeout(()=>o.abort(),f),h?(M=o.signal,c=()=>o.abort(),h.addEventListener("abort",c)):M=o.signal);let O=yield this.fetch(g.toString(),{method:u||"POST",headers:Object.assign(Object.assign(Object.assign({},p),this.headers),l),body:_,signal:M}).catch(A=>{throw new cr(A)}),b=O.headers.get("x-relay-error");if(b&&b==="true")throw new oi(O);if(!O.ok)throw new ci(O);let C=((r=O.headers.get("Content-Type"))!==null&&r!==void 0?r:"text/plain").split(";")[0].trim().toLowerCase(),P;return C==="application/json"?P=yield O.json():C==="application/octet-stream"||C==="application/pdf"?P=yield O.blob():C==="text/event-stream"?P=O:C==="multipart/form-data"?P=yield O.formData():P=yield O.text(),{data:P,error:null,response:O}}catch(l){return{data:null,error:l,response:l instanceof ci||l instanceof oi?l.context:void 0}}finally{a&&clearTimeout(a),c&&((s=i.signal)===null||s===void 0||s.removeEventListener("abort",c))}})}};var Ln=class extends Error{constructor(n){super(n.message),this.name="PostgrestError",this.details=n.details,this.hint=n.hint,this.code=n.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}},Dl=3,Rl=n=>Math.min(1e3*2**n,3e4),cp=[520,503],Nl=["GET","HEAD","OPTIONS"];function dr(n){"@babel/helpers - typeof";return dr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},dr(n)}function lp(n,e){if(dr(n)!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var i=t.call(n,e||"default");if(dr(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function up(n){var e=lp(n,"string");return dr(e)=="symbol"?e:e+""}function dp(n,e,t){return(e=up(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function Cl(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);e&&(i=i.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),t.push.apply(t,i)}return t}function On(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Cl(Object(t),!0).forEach(function(i){dp(n,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):Cl(Object(t)).forEach(function(i){Object.defineProperty(n,i,Object.getOwnPropertyDescriptor(t,i))})}return n}function Pl(n,e){return new Promise(t=>{if(e?.aborted){t();return}let i=setTimeout(()=>{e?.removeEventListener("abort",r),t()},n);function r(){clearTimeout(i),t()}e?.addEventListener("abort",r)})}function hp(n,e,t,i){return!(!i||t>=Dl||!Nl.includes(n)||!cp.includes(e))}async function Ul(n,e,t,i){let r=0;for(;;){let c=On({},t.headers);r>0&&(c["X-Retry-Count"]=String(r));let l;try{l=await n(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(u){var s;if(u?.name==="AbortError"||u?.code==="ABORT_ERR"||u?.name==="TimeoutError"&&(!((s=t.signal)===null||s===void 0)&&s.aborted)||!Nl.includes(t.method))throw u;if(i&&r<Dl){let d=Rl(r);r++,await Pl(d,t.signal);continue}throw u}if(hp(t.method,l.status,r,i)){var a,o;let u=(a=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&a!==void 0?a:null,d=u!==null?Math.max(0,parseInt(u,10)||0)*1e3:Rl(r);await l.text(),r++,await Pl(d,t.signal);continue}return l}}var fp=class{constructor(n){var e,t,i,r,s;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=n.method,this.url=n.url,this.headers=new Headers(n.headers),this.schema=n.schema,this.body=n.body,this.shouldThrowOnError=(e=n.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=n.signal,this.isMaybeSingle=(t=n.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(i=n.shouldStripNulls)!==null&&i!==void 0?i:!1,this.urlLengthLimit=(r=n.urlLengthLimit)!==null&&r!==void 0?r:8e3,this.retryEnabled=(s=n.retry)!==null&&s!==void 0?s:!0,n.fetch?this.fetch=n.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(n,e){return this.headers=new Headers(this.headers),this.headers.set(n,e),this}retry(n){return this.retryEnabled=n,this}then(n,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){let a=this.headers.get("Accept");a==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!a||a==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}let i=this.fetch,s=(async()=>{let a={};t.headers.forEach((c,l)=>{a[l]=c});let o=await Ul(i,t.url.toString(),{method:t.method,headers:a,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(s=s.catch(a=>{var o;let c="",l="",u="",d=a?.cause;if(d){var h,f,p,m;let S=(h=d?.message)!==null&&h!==void 0?h:"",M=(f=d?.code)!==null&&f!==void 0?f:"";c=`${(p=a?.name)!==null&&p!==void 0?p:"FetchError"}: ${a?.message}`,c+=`

Caused by: ${(m=d?.name)!==null&&m!==void 0?m:"Error"}: ${S}`,M&&(c+=` (${M})`),d?.stack&&(c+=`
${d.stack}`)}else{var g;c=(g=a?.stack)!==null&&g!==void 0?g:""}let _=this.url.toString().length;return a?.name==="AbortError"||a?.code==="ABORT_ERR"?(u="",l="Request was aborted (timeout or manual cancellation)",_>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${_} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(d?.name==="HeadersOverflowError"||d?.code==="UND_ERR_HEADERS_OVERFLOW")&&(u="",l="HTTP headers exceeded server limits (typically 16KB)",_>this.urlLengthLimit&&(l+=`. Your request URL is ${_} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=a?.name)!==null&&o!==void 0?o:"FetchError"}: ${a?.message}`,details:c,hint:l,code:u},data:null,count:null,status:0,statusText:""}})),s.then(n,e)}async processResponse(n){var e=this;let t=null,i=null,r=null,s=n.status,a=n.statusText;if(n.ok){var o,c;if(e.method!=="HEAD"){var l;let f=await n.text();if(f!=="")if(e.headers.get("Accept")==="text/csv")i=f;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))i=f;else try{i=JSON.parse(f)}catch{if(t={message:f},i=null,e.shouldThrowOnError)throw new Ln({message:f,details:"",hint:"",code:""})}}let d=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),h=(c=n.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(d&&h&&h.length>1&&(r=parseInt(h[1])),e.isMaybeSingle&&Array.isArray(i))if(i.length>1){if(t={code:"PGRST116",details:`Results contain ${i.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},i=null,r=null,s=406,a="Not Acceptable",e.shouldThrowOnError){var u;throw new Ln(On(On({},t),{},{hint:(u=t.hint)!==null&&u!==void 0?u:""}))}}else i.length===1?i=i[0]:i=null}else{let d=await n.text();try{t=JSON.parse(d),Array.isArray(t)&&n.status===404&&(i=[],t=null,s=200,a="OK")}catch{n.status===404&&d===""?(s=204,a="No Content"):t={message:d}}if(t&&e.shouldThrowOnError)throw new Ln(t)}return{success:t===null,error:t,data:i,count:r,status:s,statusText:a}}returns(){return this}overrideTypes(){return this}};function Il(n){let e=n.indexOf("=");return e===-1?null:n.slice(0,e)}function pp(n){return(n??"").split(",").map(e=>e.trim()).filter(e=>e!=="")}function Ja(n,e){if(e.length===0)return;let t=new Set(e.map(Il)),i=pp(n.get("Prefer")).filter(r=>!t.has(Il(r)));n.set("Prefer",[...i,...e].join(", "))}var mp=class extends fp{throwOnError(){return super.throwOnError()}select(n){let e=!1,t=(n??"*").split("").map(i=>/\s/.test(i)&&!e?"":(i==='"'&&(e=!e),i)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(n,{ascending:e=!0,nullsFirst:t,foreignTable:i,referencedTable:r=i}={}){let s=r?`${r}.order`:"order",a=this.url.searchParams.get(s);return this.url.searchParams.set(s,`${a?`${a},`:""}${n}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(n,{foreignTable:e,referencedTable:t=e}={}){let i=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(i,`${n}`),this}range(n,e,{foreignTable:t,referencedTable:i=t}={}){let r=typeof i>"u"?"offset":`${i}.offset`,s=typeof i>"u"?"limit":`${i}.limit`;return this.url.searchParams.set(r,`${n}`),this.url.searchParams.set(s,`${e-n+1}`),this}abortSignal(n){return this.signal=n,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:n=!1,verbose:e=!1,settings:t=!1,buffers:i=!1,wal:r=!1,format:s="text"}={}){var a;let o=[n?"analyze":null,e?"verbose":null,t?"settings":null,i?"buffers":null,r?"wal":null].filter(Boolean).join("|"),c=(a=this.headers.get("Accept"))!==null&&a!==void 0?a:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${s}; for="${c}"; options=${o};`),s==="json"?this:this}rollback(){return Ja(this.headers,["tx=rollback"]),this}returns(){return this}maxAffected(n){return Ja(this.headers,["handling=strict",`max-affected=${n}`]),this}},Ol=new RegExp("[,()]"),li=class extends mp{throwOnError(){return super.throwOnError()}eq(n,e){return this.url.searchParams.append(n,`eq.${e}`),this}neq(n,e){return this.url.searchParams.append(n,`neq.${e}`),this}gt(n,e){return this.url.searchParams.append(n,`gt.${e}`),this}gte(n,e){return this.url.searchParams.append(n,`gte.${e}`),this}lt(n,e){return this.url.searchParams.append(n,`lt.${e}`),this}lte(n,e){return this.url.searchParams.append(n,`lte.${e}`),this}like(n,e){return this.url.searchParams.append(n,`like.${e}`),this}likeAllOf(n,e){return this.url.searchParams.append(n,`like(all).{${e.join(",")}}`),this}likeAnyOf(n,e){return this.url.searchParams.append(n,`like(any).{${e.join(",")}}`),this}ilike(n,e){return this.url.searchParams.append(n,`ilike.${e}`),this}ilikeAllOf(n,e){return this.url.searchParams.append(n,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(n,e){return this.url.searchParams.append(n,`ilike(any).{${e.join(",")}}`),this}regexMatch(n,e){return this.url.searchParams.append(n,`match.${e}`),this}regexIMatch(n,e){return this.url.searchParams.append(n,`imatch.${e}`),this}is(n,e){return this.url.searchParams.append(n,`is.${e}`),this}isDistinct(n,e){return this.url.searchParams.append(n,`isdistinct.${e}`),this}in(n,e){let t=Array.from(new Set(e)).map(i=>typeof i=="string"&&Ol.test(i)?`"${i}"`:`${i}`).join(",");return this.url.searchParams.append(n,`in.(${t})`),this}notIn(n,e){let t=Array.from(new Set(e)).map(i=>typeof i=="string"&&Ol.test(i)?`"${i}"`:`${i}`).join(",");return this.url.searchParams.append(n,`not.in.(${t})`),this}contains(n,e){return typeof e=="string"?this.url.searchParams.append(n,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(n,`cs.{${e.join(",")}}`):this.url.searchParams.append(n,`cs.${JSON.stringify(e)}`),this}containedBy(n,e){return typeof e=="string"?this.url.searchParams.append(n,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(n,`cd.{${e.join(",")}}`):this.url.searchParams.append(n,`cd.${JSON.stringify(e)}`),this}rangeGt(n,e){return this.url.searchParams.append(n,`sr.${e}`),this}rangeGte(n,e){return this.url.searchParams.append(n,`nxl.${e}`),this}rangeLt(n,e){return this.url.searchParams.append(n,`sl.${e}`),this}rangeLte(n,e){return this.url.searchParams.append(n,`nxr.${e}`),this}rangeAdjacent(n,e){return this.url.searchParams.append(n,`adj.${e}`),this}overlaps(n,e){return typeof e=="string"?this.url.searchParams.append(n,`ov.${e}`):this.url.searchParams.append(n,`ov.{${e.join(",")}}`),this}textSearch(n,e,{config:t,type:i}={}){let r="";i==="plain"?r="pl":i==="phrase"?r="ph":i==="websearch"&&(r="w");let s=t===void 0?"":`(${t})`;return this.url.searchParams.append(n,`${r}fts${s}.${e}`),this}match(n){return Object.entries(n).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(n,e,t){return this.url.searchParams.append(n,`not.${e}.${t}`),this}or(n,{foreignTable:e,referencedTable:t=e}={}){let i=t?`${t}.or`:"or";return this.url.searchParams.append(i,`(${n})`),this}filter(n,e,t){return this.url.searchParams.append(n,`${e}.${t}`),this}},gp=class{constructor(n,{headers:e={},schema:t,fetch:i,urlLengthLimit:r=8e3,retry:s}){this.url=n,this.headers=new Headers(e),this.schema=t,this.fetch=i,this.urlLengthLimit=r,this.retry=s}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(n,e){let{head:t=!1,count:i}=e??{},r=t?"HEAD":"GET",s=!1,a=(n??"*").split("").map(l=>/\s/.test(l)&&!s?"":(l==='"'&&(s=!s),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",a),i&&c.append("Prefer",`count=${i}`),new li({method:r,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(n,{count:e,defaultToNull:t=!0}={}){var i;let r="POST",{url:s,headers:a}=this.cloneRequestState();if(e&&a.append("Prefer",`count=${e}`),t||a.append("Prefer","missing=default"),Array.isArray(n)){let o=n.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){let c=[...new Set(o)].map(l=>`"${l}"`);s.searchParams.set("columns",c.join(","))}}return new li({method:r,url:s,headers:a,schema:this.schema,body:n,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(n,{onConflict:e,ignoreDuplicates:t=!1,count:i,defaultToNull:r=!0}={}){var s;let a="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),i&&c.append("Prefer",`count=${i}`),r||c.append("Prefer","missing=default"),Array.isArray(n)){let l=n.reduce((u,d)=>u.concat(Object.keys(d)),[]);if(l.length>0){let u=[...new Set(l)].map(d=>`"${d}"`);o.searchParams.set("columns",u.join(","))}}return new li({method:a,url:o,headers:c,schema:this.schema,body:n,fetch:(s=this.fetch)!==null&&s!==void 0?s:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(n,{count:e}={}){var t;let i="PATCH",{url:r,headers:s}=this.cloneRequestState();return e&&s.append("Prefer",`count=${e}`),new li({method:i,url:r,headers:s,schema:this.schema,body:n,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:n}={}){var e;let t="DELETE",{url:i,headers:r}=this.cloneRequestState();return n&&r.append("Prefer",`count=${n}`),new li({method:t,url:i,headers:r,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function vp(n,e){try{let a=JSON.parse(n);if(a&&typeof a=="object"&&!Array.isArray(a)){var t,i,r,s;return new Ln({message:String((t=a.message)!==null&&t!==void 0?t:n),details:(i=a.details)!==null&&i!==void 0?i:"",hint:(r=a.hint)!==null&&r!==void 0?r:"",code:(s=a.code)!==null&&s!==void 0?s:""})}}catch{}return new Ln({message:n||e,details:"",hint:"",code:""})}function Ll(n,e,t){var i;let r=n;return{success:!1,error:new Ln({message:`${(i=r?.name)!==null&&i!==void 0?i:"FetchError"}: ${r?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function _p(n,e){return e===void 0||e<=0?n:(t,i)=>{let r=new AbortController,s=setTimeout(()=>r.abort(),e),a=i?.signal;if(a){if(a.aborted)return clearTimeout(s),n(t,i);let o=()=>{clearTimeout(s),r.abort()};return a.addEventListener("abort",o,{once:!0}),n(t,On(On({},i),{},{signal:r.signal})).finally(()=>{clearTimeout(s),a.removeEventListener("abort",o)})}return n(t,On(On({},i),{},{signal:r.signal})).finally(()=>clearTimeout(s))}}var kl=class Fl{constructor(e,{headers:t={},schema:i,fetch:r,timeout:s,urlLengthLimit:a=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=i,this.urlLengthLimit=a,this.timeout=s,this.wrapFetch=c,this.baseFetch=r??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return _p(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var i,r;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new gp(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(i=t?.urlLengthLimit)!==null&&i!==void 0?i:this.urlLengthLimit,retry:(r=t?.retry)!==null&&r!==void 0?r:this.retry})}schema(e){return new Fl(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;let i=new Headers(e.headers);i.set("Accept","application/openapi+json"),e.schemaName&&i.set("Accept-Profile",e.schemaName);let r={};i.forEach((l,u)=>{r[u]=l});let s=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch,a;try{var o;a=await Ul(s,`${e.url}/`,{method:"GET",headers:r},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Ll(l,0,"")}let c;try{c=await a.text()}catch(l){return Ll(l,a.status,a.statusText)}if(a.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:a.status,statusText:a.statusText}}catch{}return{success:!1,error:vp(c,a.statusText),data:null,count:null,status:a.status,statusText:a.statusText}}rpc(e,t={},{head:i=!1,get:r=!1,count:s}={}){var a;let o,c=new URL(`${this.url}/rpc/${e}`),l,u=p=>p!==null&&typeof p=="object"&&(!Array.isArray(p)||p.some(u)),d=i&&Object.values(t).some(u);d?(o="POST",l=t):i||r?(o=i?"HEAD":"GET",Object.entries(t).filter(([p,m])=>m!==void 0).map(([p,m])=>[p,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([p,m])=>{c.searchParams.append(p,m)})):(o="POST",l=t);let h=new Headers(this.headers),f=[];return s&&f.push(`count=${s}`),d&&f.push("return=minimal"),Ja(h,f),new li({method:o,url:c,headers:h,schema:this.schemaName,body:l,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};var Ka=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};let i=typeof global<"u"?global:void 0;if(i&&typeof i.WebSocket<"u")return{type:"native",wsConstructor:i.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let r=globalThis.process;if(r){let s=r.versions;if(s&&s.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},Ya=Ka;var Bl="2.120.1";var zl=`realtime-js/${Bl}`,fs="1.0.0",Za="2.0.0",Vl=Za;var Hl=1e4,Gl=15e3,$l=1e4;var Wl=100;var Dt={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},ps={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var hr={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var ms=class n{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=n.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??n.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let i=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(i))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,i;let r=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,r)}_encodeJsonUserBroadcastPush(e){var t,i;let r=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:{},a=new TextEncoder().encode(JSON.stringify(r)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,i){var r,s;let a=new TextEncoder,o=a.encode(e.topic),c=a.encode((r=e.ref)!==null&&r!==void 0?r:""),l=a.encode((s=e.join_ref)!==null&&s!==void 0?s:""),u=a.encode(e.payload.event),d=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},h=a.encode(Object.keys(d).length===0?"":JSON.stringify(d));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(u.length>255)throw new Error(`userEvent length ${u.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`metadata length ${h.length} exceeds maximum of 255`);let f=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+u.length+h.length,p=new ArrayBuffer(this.HEADER_LENGTH+f),m=new DataView(p),g=new Uint8Array(p),_=0;m.setUint8(_++,this.KINDS.userBroadcastPush),m.setUint8(_++,l.length),m.setUint8(_++,c.length),m.setUint8(_++,o.length),m.setUint8(_++,u.length),m.setUint8(_++,h.length),m.setUint8(_++,t),g.set(l,_),_+=l.length,g.set(c,_),_+=c.length,g.set(o,_),_+=o.length,g.set(u,_),_+=u.length,g.set(h,_),_+=h.length;var S=new Uint8Array(p.byteLength+i.byteLength);return S.set(new Uint8Array(p),0),S.set(new Uint8Array(i),p.byteLength),S.buffer}decode(e,t){if(this._isArrayBuffer(e)){let i=this._binaryDecode(e);return t(i)}if(typeof e=="string"){let i=JSON.parse(e),[r,s,a,o,c]=i;return t({join_ref:r,ref:s,topic:a,event:o,payload:c})}return t({})}_binaryDecode(e){let t=new DataView(e),i=t.getUint8(0),r=new TextDecoder;if(i===this.KINDS.userBroadcast)return this._decodeUserBroadcast(e,t,r)}_decodeUserBroadcast(e,t,i){let r=t.getUint8(1),s=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),c=this.HEADER_LENGTH+4,l=i.decode(e.slice(c,c+r));c=c+r;let u=i.decode(e.slice(c,c+s));c=c+s;let d=i.decode(e.slice(c,c+a));c=c+a;let h=e.slice(c,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(i.decode(h)):h,p={type:this.BROADCAST_EVENT,event:u,payload:f};return a>0&&(p.meta=JSON.parse(d)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([i])=>t.includes(i)))}};ms.DEFAULT_METADATA_KEYS=["persist"];var ql=ms;var Ae;(function(n){n.abstime="abstime",n.bool="bool",n.date="date",n.daterange="daterange",n.float4="float4",n.float8="float8",n.int2="int2",n.int4="int4",n.int4range="int4range",n.int8="int8",n.int8range="int8range",n.json="json",n.jsonb="jsonb",n.money="money",n.numeric="numeric",n.oid="oid",n.reltime="reltime",n.text="text",n.time="time",n.timestamp="timestamp",n.timestamptz="timestamptz",n.timetz="timetz",n.tsrange="tsrange",n.tstzrange="tstzrange"})(Ae||(Ae={}));var eo=(n,e,t={})=>{var i;let r=(i=t.skipTypes)!==null&&i!==void 0?i:[];return e?Object.keys(e).reduce((s,a)=>(s[a]=yp(a,n,e,r),s),{}):{}},yp=(n,e,t,i)=>{let r=e.find(o=>o.name===n),s=r?.type,a=t[n];return s&&!i.includes(s)?jl(s,a):Qa(a)},jl=(n,e)=>{if(n.charAt(0)==="_"){let t=n.slice(1,n.length);return Sp(e,t)}switch(n){case Ae.bool:return bp(e);case Ae.float4:case Ae.float8:case Ae.int2:case Ae.int4:case Ae.int8:case Ae.numeric:case Ae.oid:return xp(e);case Ae.json:case Ae.jsonb:return wp(e);case Ae.timestamp:return Ep(e);case Ae.abstime:case Ae.date:case Ae.daterange:case Ae.int4range:case Ae.int8range:case Ae.money:case Ae.reltime:case Ae.text:case Ae.time:case Ae.timestamptz:case Ae.timetz:case Ae.tsrange:case Ae.tstzrange:return Qa(e);default:return Qa(e)}},Qa=n=>n,bp=n=>{switch(n){case"t":return!0;case"f":return!1;default:return n}},xp=n=>{if(typeof n=="string"){let e=parseFloat(n);if(!Number.isNaN(e))return e}return n},wp=n=>{if(typeof n=="string")try{return JSON.parse(n)}catch{return n}return n},Sp=(n,e)=>{if(typeof n!="string")return n;let t=n.length-1,i=n[t];if(n[0]==="{"&&i==="}"){let s,a=n.slice(1,t);try{s=JSON.parse("["+a+"]")}catch{s=a?a.split(","):[]}return s.map(o=>jl(e,o))}return n},Ep=n=>typeof n=="string"?n.replace(" ","T"):n,gs=n=>{let e=new URL(n);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var hi=n=>typeof n=="function"?n:function(){return n},Ap=typeof self<"u"?self:null,di=typeof window<"u"?window:null,Nt=Ap||di||globalThis,Tp="2.0.0",Rp=1e4,Cp=1e3,Pp=100,Ut={connecting:0,open:1,closing:2,closed:3},it={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Zt={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},to={longpoll:"longpoll",websocket:"websocket"},Ip={complete:4},no="base64url.bearer.phx.",vs=class{constructor(n,e,t,i){this.channel=n,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=i,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(n){this.timeout=n,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(n,e){return this.hasReceived(n)&&e(this.receivedResp.response),this.recHooks.push({status:n,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:n,response:e,_ref:t}){this.recHooks.filter(i=>i.status===n).forEach(i=>i.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,n=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=n,this.matchReceive(n)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(n){return this.receivedResp&&this.receivedResp.status===n}trigger(n,e){this.channel.trigger(this.refEvent,{status:n,response:e})}},Xl=class{constructor(n,e){this.callback=n,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Op=class{constructor(n,e,t){this.state=it.closed,this.topic=n,this.params=hi(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new vs(this,Zt.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Xl(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=it.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(i=>i.send()),this.pushBuffer=[]}),this.joinPush.receive("error",i=>{this.state=it.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=it.closed,this.socket.remove(this)}),this.onError(i=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.isJoining()&&this.joinPush.reset(),this.state=it.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new vs(this,Zt.leave,hi({}),this.timeout).send(),this.state=it.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Zt.reply,(i,r)=>{this.trigger(this.replyEventName(r),i)})}join(n=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=n,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(n=>n.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=it.closed,this.bindings=[]}onClose(n){this.on(Zt.close,n)}onError(n){return this.on(Zt.error,e=>n(e))}on(n,e){let t=this.bindingRef++;return this.bindings.push({event:n,ref:t,callback:e}),t}off(n,e){this.bindings=this.bindings.filter(t=>!(t.event===n&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(n,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${n}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let i=new vs(this,n,function(){return e},t);return this.canPush()?i.send():(i.startTimeout(),this.pushBuffer.push(i)),i}leave(n=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=it.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Zt.close,"leave")},t=new vs(this,Zt.leave,hi({}),n);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(n,e,t){return e}filterBindings(n,e,t){return!0}isMember(n,e,t,i){return this.topic!==n?!1:i&&i!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:n,event:e,payload:t,joinRef:i}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(n=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=it.joining,this.joinPush.resend(n))}trigger(n,e,t,i){let r=this.onMessage(n,e,t,i);if(e&&!r)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let s=this.bindings.filter(a=>a.event===n&&this.filterBindings(a,e,t));for(let a=0;a<s.length;a++)s[a].callback(r,t,i||this.joinRef())}replyEventName(n){return`chan_reply_${n}`}isClosed(){return this.state===it.closed}isErrored(){return this.state===it.errored}isJoined(){return this.state===it.joined}isJoining(){return this.state===it.joining}isLeaving(){return this.state===it.leaving}},ys=class{static request(n,e,t,i,r,s,a){if(Nt.XDomainRequest){let o=new Nt.XDomainRequest;return this.xdomainRequest(o,n,e,i,r,s,a)}else if(Nt.XMLHttpRequest){let o=new Nt.XMLHttpRequest;return this.xhrRequest(o,n,e,t,i,r,s,a)}else{if(Nt.fetch&&Nt.AbortController)return this.fetchRequest(n,e,t,i,r,s,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(n,e,t,i,r,s,a){let o={method:n,headers:t,body:i},c=null;if(r){c=new AbortController;let l=setTimeout(()=>c.abort(),r);o.signal=c.signal}return Nt.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>a&&a(l)).catch(l=>{l.name==="AbortError"&&s?s():a&&a(null)}),c}static xdomainRequest(n,e,t,i,r,s,a){return n.timeout=r,n.open(e,t),n.onload=()=>{let o=this.parseJSON(n.responseText);a&&a(o)},s&&(n.ontimeout=s),n.onprogress=()=>{},n.send(i),n}static xhrRequest(n,e,t,i,r,s,a,o){n.open(e,t,!0),n.timeout=s;for(let[c,l]of Object.entries(i))n.setRequestHeader(c,l);return n.onerror=()=>o&&o(null),n.onreadystatechange=()=>{if(n.readyState===Ip.complete&&o){let c=this.parseJSON(n.responseText);o(c)}},a&&(n.ontimeout=a),n.send(r),n}static parseJSON(n){if(!n||n==="")return null;try{return JSON.parse(n)}catch{return console&&console.log("failed to parse JSON response",n),null}}static serialize(n,e){let t=[];for(var i in n){if(!Object.prototype.hasOwnProperty.call(n,i))continue;let r=e?`${e}[${i}]`:i,s=n[i];typeof s=="object"?t.push(this.serialize(s,r)):t.push(encodeURIComponent(r)+"="+encodeURIComponent(s))}return t.join("&")}static appendParams(n,e){if(Object.keys(e).length===0)return n;let t=n.match(/\?/)?"&":"?";return`${n}${t}${this.serialize(e)}`}},Lp=n=>{let e="",t=new Uint8Array(n),i=t.byteLength;for(let r=0;r<i;r++)e+=String.fromCharCode(t[r]);return btoa(e)},ui=class{constructor(n,e){e&&e.length===2&&e[1].startsWith(no)&&(this.authToken=atob(e[1].slice(no.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(n),this.readyState=Ut.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(n){return n.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+to.websocket),"$1/"+to.longpoll)}endpointURL(){return ys.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(n,e,t){this.close(n,e,t),this.readyState=Ut.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Ut.open||this.readyState===Ut.connecting}poll(){let n={Accept:"application/json"};this.authToken&&(n["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",n,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:i,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=i}else t=0;switch(t){case 200:r.forEach(s=>{setTimeout(()=>this.onmessage({data:s}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Ut.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(n){typeof n!="string"&&(n=Lp(n)),this.currentBatch?this.currentBatch.push(n):this.awaitingBatchAck?this.batchBuffer.push(n):(this.currentBatch=[n],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(n,e=0){this.awaitingBatchAck=!0;let t=e+Pp,i=n.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},i.join(`
`),()=>this.onerror("timeout"),r=>{!r||r.status!==200?(this.awaitingBatchAck=!1,this.onerror(r&&r.status),this.closeAndRetry(1011,"internal server error",!1)):t<n.length?this.batchSend(n,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(n,e,t){for(let r of this.reqs)r.abort();this.readyState=Ut.closed;let i=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:n,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",i)):this.onclose(i)}ajax(n,e,t,i,r){let s,a=()=>{this.reqs.delete(s),i()};s=ys.request(n,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(s),this.isActive()&&r(o)}),this.reqs.add(s)}},Jl=class fr{constructor(e,t={}){let i=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(i.state,r=>{let{onJoin:s,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=fr.syncState(this.state,r,s,a),this.pendingDiffs.forEach(c=>{this.state=fr.syncDiff(this.state,c,s,a)}),this.pendingDiffs=[],o()}),this.channel.on(i.diff,r=>{let{onJoin:s,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(r):(this.state=fr.syncDiff(this.state,r,s,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return fr.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,i,r){let s=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(s,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let u=s[c];if(u){let d=l.metas.map(m=>m.phx_ref),h=u.metas.map(m=>m.phx_ref),f=l.metas.filter(m=>h.indexOf(m.phx_ref)<0),p=u.metas.filter(m=>d.indexOf(m.phx_ref)<0);f.length>0&&(a[c]=l,a[c].metas=f),p.length>0&&(o[c]=this.clone(u),o[c].metas=p)}else a[c]=l}),this.syncDiff(s,{joins:a,leaves:o},i,r)}static syncDiff(e,t,i,r){e=this.toNullProtoObj(e);let{joins:s,leaves:a}=this.clone(t);return i||(i=function(){}),r||(r=function(){}),this.map(s,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let u=e[o].metas.map(h=>h.phx_ref),d=l.metas.filter(h=>u.indexOf(h.phx_ref)<0);e[o].metas.unshift(...d)}i(o,l,c)}),this.map(a,(o,c)=>{let l=e[o];if(!l)return;let u=c.metas.map(d=>d.phx_ref);l.metas=l.metas.filter(d=>u.indexOf(d.phx_ref)<0),r(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(i,r){return r}),this.map(e,(i,r)=>t(i,r))}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(i=>{t[i]=e[i]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},_s={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(n,e){if(n.payload.constructor===ArrayBuffer)return e(this.binaryEncode(n));{let t=[n.join_ref,n.ref,n.topic,n.event,n.payload];return e(JSON.stringify(t))}},decode(n,e){if(n.constructor===ArrayBuffer)return e(this.binaryDecode(n));{let[t,i,r,s,a]=JSON.parse(n);return e({join_ref:t,ref:i,topic:r,event:s,payload:a})}},binaryEncode(n){let{join_ref:e,ref:t,event:i,topic:r,payload:s}=n,a=new TextEncoder,o=a.encode(e),c=a.encode(t),l=a.encode(r),u=a.encode(i);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(u.byteLength,"event");let d=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+u.byteLength,h=new ArrayBuffer(this.HEADER_LENGTH+d),f=new Uint8Array(h),p=new DataView(h),m=0;p.setUint8(m++,this.KINDS.push),p.setUint8(m++,o.byteLength),p.setUint8(m++,c.byteLength),p.setUint8(m++,l.byteLength),p.setUint8(m++,u.byteLength),f.set(o,m),m+=o.byteLength,f.set(c,m),m+=c.byteLength,f.set(l,m),m+=l.byteLength,f.set(u,m),m+=u.byteLength;var g=new Uint8Array(h.byteLength+s.byteLength);return g.set(f,0),g.set(new Uint8Array(s),h.byteLength),g.buffer},assertFieldSize(n,e){if(n>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${n} bytes`)},binaryDecode(n){let e=new DataView(n),t=e.getUint8(0),i=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(n,e,i);case this.KINDS.reply:return this.decodeReply(n,e,i);case this.KINDS.broadcast:return this.decodeBroadcast(n,e,i)}},decodePush(n,e,t){let i=e.getUint8(1),r=e.getUint8(2),s=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(n.slice(a,a+i));a=a+i;let c=t.decode(n.slice(a,a+r));a=a+r;let l=t.decode(n.slice(a,a+s));a=a+s;let u=n.slice(a,n.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:u}},decodeReply(n,e,t){let i=e.getUint8(1),r=e.getUint8(2),s=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(n.slice(o,o+i));o=o+i;let l=t.decode(n.slice(o,o+r));o=o+r;let u=t.decode(n.slice(o,o+s));o=o+s;let d=t.decode(n.slice(o,o+a));o=o+a;let h=n.slice(o,n.byteLength),f={status:d,response:h};return{join_ref:c,ref:l,topic:u,event:Zt.reply,payload:f}},decodeBroadcast(n,e,t){let i=e.getUint8(1),r=e.getUint8(2),s=this.HEADER_LENGTH+2,a=t.decode(n.slice(s,s+i));s=s+i;let o=t.decode(n.slice(s,s+r));s=s+r;let c=n.slice(s,n.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:c}}},Kl=class{constructor(n,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||Rp,this.transport=e.transport||Nt.WebSocket||ui,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Nt&&Nt.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=_s.encode.bind(_s),this.defaultDecoder=_s.decode.bind(_s),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==ui?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let i=null;di&&di.addEventListener&&(di.addEventListener("pagehide",r=>{this.conn&&(this.disconnect(),i=this.connectClock)}),di.addEventListener("pageshow",r=>{i===this.connectClock&&(i=null,this.connect())}),di.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=r=>e.rejoinAfterMs?e.rejoinAfterMs(r):[1e3,2e3,5e3][r-1]||1e4,this.reconnectAfterMs=r=>e.reconnectAfterMs?e.reconnectAfterMs(r):[10,50,100,150,200,250,500,1e3,2e3][r-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(r,s,a)=>{console.log(`${r}: ${s}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=hi(e.params||{}),this.endPoint=`${n}/${to.websocket}`,this.vsn=e.vsn||Tp,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Xl(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&hi(e.authToken)}getLongPollTransport(){return ui}replaceTransport(n){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=n}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let n=ys.appendParams(ys.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return n.charAt(0)!=="/"?n:n.charAt(1)==="/"?`${this.protocol()}:${n}`:`${this.protocol()}://${location.host}${n}`}disconnect(n,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,n&&n()},e,t)}connect(n){n&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=hi(n)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==ui?this.connectWithFallback(ui,this.longPollFallbackMs):this.transportConnect())}log(n,e,t){this.logger&&this.logger(n,e,t)}hasLogger(){return this.logger!==null}onOpen(n){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,n]),e}onClose(n){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,n]),e}onError(n){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,n]),e}onMessage(n){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,n]),e}onHeartbeat(n){this.heartbeatCallback=n}ping(n){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let i=this.onMessage(r=>{r.ref===e&&(this.off([i]),n(Date.now()-t))});return!0}transportName(n){return n===ui?"LongPoll":n.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let n;this.authToken&&(n=["phoenix",`${no}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),n),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(n){return this.sessionStore&&this.sessionStore.getItem(n)}storeSession(n,e){this.sessionStore&&this.sessionStore.setItem(n,e)}connectWithFallback(n,e=2500){clearTimeout(this.fallbackTimer);let t=!1,i=!0,r,s,a=this.transportName(n),o=c=>{this.log("transport",`falling back to ${a}...`,c),this.off([r,s]),i=!1,this.replaceTransport(n),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),s=this.onError(c=>{this.log("transport","error",c),i&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!i){let c=this.transportName(n);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(n){this.log("error","error in heartbeat callback",n)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Cp,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(n,e,t){if(!this.conn)return n&&n();let i=this.conn;this.waitForBufferDone(i,()=>{e?i.close(e,t||""):i.close(),this.waitForSocketClosed(i,()=>{this.conn===i&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),n&&n()})})}waitForBufferDone(n,e,t=1){if(t===5||!n.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(n,e,t+1)},150*t)}waitForSocketClosed(n,e,t=1){if(t===5||n.readyState===Ut.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(n,e,t+1)},150*t)}onConnClose(n){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",n),this.triggerChanError(n),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",n)}onConnError(n){this.hasLogger()&&this.log("transport","error",n);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",n,e,t),(e===this.transport||t>0)&&this.triggerChanError(n)}triggerChanError(n){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(Zt.error,n)})}connectionState(){switch(this.conn&&this.conn.readyState){case Ut.connecting:return"connecting";case Ut.open:return"open";case Ut.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(n){this.off(n.stateChangeRefs),this.channels=this.channels.filter(e=>e!==n)}off(n){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>n.indexOf(t)===-1)}channel(n,e={}){let t=new Op(n,e,this);return this.channels.push(t),t}push(n){if(this.hasLogger()){let{topic:e,event:t,payload:i,ref:r,join_ref:s}=n;this.log("push",`${e} ${t} (${s}, ${r})`,i)}this.isConnected()?this.encode(n,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(n,e=>this.conn.send(e)))}makeRef(){let n=this.ref+1;return n===this.ref?this.ref=0:this.ref=n,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(n){this.log("error","error in heartbeat callback",n)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(n){this.log("error","error in heartbeat callback",n)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(n=>n()),this.sendBuffer=[])}onConnMessage(n){this.decode(n.data,e=>{let{topic:t,event:i,payload:r,ref:s,join_ref:a}=e;if(s&&s===this.pendingHeartbeatRef){let o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${r.status||""} ${t} ${i} ${s&&"("+s+")"||""}`.trim(),r);for(let o=0;o<this.channels.length;o++){let c=this.channels[o];c.isMember(t,i,r,a)&&c.trigger(i,r,s,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(n,...e){try{this.stateChangeCallbacks[n].forEach(([t,i])=>{try{i(...e)}catch(r){this.log("error",`error in ${n} callback`,r)}})}catch(t){this.log("error",`error triggering ${n} callbacks`,t)}}leaveOpenTopic(n){let e=this.channels.find(t=>t.topic===n&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${n}"`),e.leave())}};var pr=class n{constructor(e,t){let i=Np(t);this.presence=new Jl(e.getChannel(),i),this.presence.onJoin((r,s,a)=>{let o=n.onJoinPayload(r,s,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((r,s,a)=>{let o=n.onLeavePayload(r,s,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return n.transformState(this.presence.state)}static transformState(e){return e=Dp(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{let r=e[i];return t[i]=bs(r),t},{})}static onJoinPayload(e,t,i){let r=Yl(t),s=bs(i);return{event:"join",key:e,currentPresences:r,newPresences:s}}static onLeavePayload(e,t,i){let r=Yl(t),s=bs(i);return{event:"leave",key:e,currentPresences:r,leftPresences:s}}};function bs(n){return n.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),i=Object.defineProperties({},t);return i.presence_ref=i.phx_ref,delete i.phx_ref,delete i.phx_ref_prev,i})}function Dp(n){return JSON.parse(JSON.stringify(n))}function Np(n){return n?.events&&{events:n.events}}function Yl(n){return n?.metas?bs(n):[]}var io;(function(n){n.SYNC="sync",n.JOIN="join",n.LEAVE="leave"})(io||(io={}));var fi=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new pr(this.channel.channelAdapter,t)}};function Zl(n){if(n instanceof Error)return n;if(typeof n=="string")return new Error(n);if(n&&typeof n=="object"){let e=n;if(typeof e.code=="number"){let t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:n})}return new Error("channel error: transport failure",{cause:n})}return new Error("channel error: connection lost")}var mr=class{constructor(e,t,i){let r=Up(i);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,i){let r;try{r=this.channel.push(e,t,i)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Wl){let s=this.channel.pushBuffer.shift();s.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${s.event}`,s.payload())}return r}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Dt.joined}isJoined(){return this.state===Dt.joined}isJoining(){return this.state===Dt.joining}isClosed(){return this.state===Dt.closed}isLeaving(){return this.state===Dt.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function Up(n){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},n.config)}}var kp=/[,()"\\]/,Fp=n=>kp.test(n)||n!==n.trim(),Bp=n=>`"${n.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Ql=n=>{let e=n===null?"null":String(n);return Fp(e)?Bp(e):e},zp=n=>n===null?"null":String(n),Vp=(n,e)=>{if(n==="in"){let t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(r=>Ql(r)).join(",")})`}return n==="is"?`is.${zp(e)}`:`${n}.${Ql(e)}`},pi=class{constructor(){this.filters=[]}add(e,t,i,r=!1){let s=r?"not.":"";return this.filters.push(`${e}=${s}${Vp(t,i)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,i){return this.add(e,t,i,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var ro;(function(n){n.ALL="*",n.INSERT="INSERT",n.UPDATE="UPDATE",n.DELETE="DELETE"})(ro||(ro={}));var fn;(function(n){n.BROADCAST="broadcast",n.PRESENCE="presence",n.POSTGRES_CHANGES="postgres_changes",n.SYSTEM="system"})(fn||(fn={}));var kt;(function(n){n.SUBSCRIBED="SUBSCRIBED",n.TIMED_OUT="TIMED_OUT",n.CLOSED="CLOSED",n.CHANNEL_ERROR="CHANNEL_ERROR"})(kt||(kt={}));var mi=class n{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},i){var r,s;if(this.topic=e,this.params=t,this.socket=i,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new mr(this.socket.socketAdapter,e,this.params),this.presence=new fi(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=gs(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((s=(r=this.params.config)===null||r===void 0?void 0:r.broadcast)===null||s===void 0)&&s.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var i,r,s,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:o,presence:c,private:l,postgres_changes_options:u}}=this.params,d=(r=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(g=>g.filter))!==null&&r!==void 0?r:[],h=!!this.bindings[fn.PRESENCE]&&this.bindings[fn.PRESENCE].length>0||((s=this.params.config.presence)===null||s===void 0?void 0:s.enabled)===!0,f={},p=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:h}),postgres_changes:d,private:l},u?{postgres_changes_options:u}:{});this.socket.accessTokenValue&&(f.access_token=this.socket.accessTokenValue),this._onError(g=>{e?.(kt.CHANNEL_ERROR,Zl(g))}),this._onClose(()=>e?.(kt.CLOSED)),this.updateJoinPayload(Object.assign({config:p},f)),this._updateFilterMessage();let m=u?.wait&&d.length>0?Math.max(t,((a=u.timeout)!==null&&a!==void 0?a:Gl)+$l):t;this.channelAdapter.subscribe(m).receive("ok",async({postgres_changes:g})=>{if(this.socket._isManualToken()||this.socket.setAuth(),g===void 0){e?.(kt.SUBSCRIBED);return}this._updatePostgresBindings(g,e)}).receive("error",g=>{this.state=Dt.errored;let _=Object.values(g).join(", ")||"error";e?.(kt.CHANNEL_ERROR,new Error(_,{cause:g}))}).receive("timeout",()=>{e?.(kt.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var i;let r=this.bindings.postgres_changes,s=(i=r?.length)!==null&&i!==void 0?i:0,a=[];for(let o=0;o<s;o++){let c=r[o],{filter:{event:l,schema:u,table:d,filter:h}}=c,f=e&&e[o];if(f&&f.event===l&&n.isFilterValueEqual(f.schema,u)&&n.isFilterValueEqual(f.table,d)&&n.isFilterValueEqual(f.filter,h))a.push(Object.assign(Object.assign({},c),{id:f.id}));else{this.unsubscribe(),this.state=Dt.errored,t?.(kt.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=Dt.errored&&t&&t(kt.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){let r=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),s=e===fn.PRESENCE||e===fn.POSTGRES_CHANGES;if(r&&s)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,i)}async httpSend(e,t,i={}){var r;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));let s=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":s?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);let o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),i.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let d=typeof i.persist=="object"?i.persist.ttl:void 0;d===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(d))}let c={method:"POST",headers:a,body:s?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(r=i.timeout)!==null&&r!==void 0?r:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let u=l.statusText;try{let d=await l.json();u=d.error||d.message||u}catch{}return Promise.reject(new Error(u))}async send(e,t={}){var i,r;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===fs)){let s=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",s):console.error(s),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let s="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",s):console.warn(s);let{event:a,payload:o}=e;if(e.persist){let u="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",u):console.error(u),"error"}let c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);let l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{let u=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((r=u.body)===null||r===void 0?void 0:r.cancel()),u.ok?"ok":"error"}catch(u){return u instanceof Error&&u.name==="AbortError"?"timed out":"error"}}else return new Promise(s=>{var a,o,c,l;let u=this.channelAdapter.push(e.type,e,(a=t.timeout)!==null&&a!==void 0?a:this.timeout);e.type==="broadcast"&&!(!((l=(c=(o=this.params)===null||o===void 0?void 0:o.config)===null||c===void 0?void 0:c.broadcast)===null||l===void 0)&&l.ack)&&s("ok"),u.receive("ok",()=>s("ok")),u.receive("error",d=>s(e.persist&&typeof d?.error=="string"?d.error:"error")),u.receive("timeout",()=>s("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,i){let r=new AbortController,s=setTimeout(()=>r.abort(),i),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(s),a}_on(e,t,i){var r;let s=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof pi||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),s===fn.POSTGRES_CHANGES&&((r=this.bindings[s])===null||r===void 0?void 0:r.find(u=>n.isSamePostgresFilter(u.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;let o=this.channelAdapter.on(e,i),c={type:s,filter:t,callback:i,ref:o};return this.bindings[s]?this.bindings[s].push(c):this.bindings[s]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,i)=>{var r,s,a,o,c,l,u;let d=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(d,i))return!1;let h=(r=this.bindings[d])===null||r===void 0?void 0:r.find(f=>f.ref===e.ref);if(!h)return!0;if(["broadcast","presence","postgres_changes"].includes(d))if("id"in h){let f=h.id,p=(s=h.filter)===null||s===void 0?void 0:s.event;return f&&((a=t.ids)===null||a===void 0?void 0:a.includes(f))&&(p==="*"||p?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{let f=(l=(c=h?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return f==="*"||f===((u=t?.event)===null||u===void 0?void 0:u.toLocaleLowerCase())}else return h.type.toLocaleLowerCase()===d})}_notThisChannelEvent(e,t){let{close:i,error:r,leave:s,join:a}=ps;return t&&[i,r,s,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,i)=>{if(typeof t=="object"&&"ids"in t){let r=t.data,{schema:s,table:a,commit_timestamp:o,type:c,errors:l}=r;return Object.assign(Object.assign({},{schema:s,table:a,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(r))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let t in e.bindings)for(let i of e.bindings[t])this._on(i.type,i.filter,i.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var i,r,s,a;let o=(r=(i=e?.select)===null||i===void 0?void 0:i.join())!==null&&r!==void 0?r:void 0,c=(a=(s=t?.select)===null||s===void 0?void 0:s.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&n.isFilterValueEqual(e?.schema,t?.schema)&&n.isFilterValueEqual(e?.table,t?.table)&&n.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=eo(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=eo(e.columns,e.old_record)),t}};var gr=class{constructor(e,t){this.socket=new Kl(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,i,r=1e4){return new Promise(s=>{setTimeout(()=>s("timeout"),r),this.socket.disconnect(()=>{e(),s("ok")},t,i)})}push(e){this.socket.push(e)}log(e,t,i){this.socket.log(e,t,i)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==hr.connecting}isDisconnecting(){return this.socket.connectionState()==hr.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var eu={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},Gp=[1e3,2e3,5e3,1e4],$p=1e4;function Wp(){let n=new Map;return{get length(){return n.size},clear(){n.clear()},getItem(e){return n.has(e)?n.get(e):null},key(e){var t;return(t=Array.from(n.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){n.delete(e)},setItem(e,t){n.set(e,String(t))}}}function qp(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Wp()}var jp=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,gi=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var i;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new ql,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=s=>s?(...a)=>s(...a):(...a)=>fetch(...a),!(!((i=t?.params)===null||i===void 0)&&i.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;let r=this._initializeOptions(t);this.socketAdapter=new gr(e,r),this.httpEndpoint=gs(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async i=>{let r=await i.unsubscribe();return i.teardown(),r}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,i){this.socketAdapter.log(e,t,i)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||hr.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let i=`realtime:${e}`,r=this.getChannels().find(s=>s.topic===i);if(r)return r;{let s=new mi(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(s),s}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,i=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=i);try{await i}finally{this._authPromise===i&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let i,r=!1;if(e)i=e,r=!0;else if(this.accessToken)try{i=await this.accessToken()}catch(s){this.log("error","Error fetching access token from callback",s),i=this.accessTokenValue}else i=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:r&&(this._manuallySetToken=!0),this.accessTokenValue!=i&&(this.accessTokenValue=i,this.channels.forEach(s=>{let a={access_token:i,version:zl};s.updateJoinPayload(a),s.joinedOnce&&s.channelAdapter.isJoined()&&s.channelAdapter.push(ps.access_token,{access_token:i})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,i)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,i))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let i=new Blob([jp],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}_initializeOptions(e){var t,i,r,s,a,o,c,l,u,d,h,f;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(i=e?.accessToken)!==null&&i!==void 0?i:null;let p={};p.timeout=(r=e?.timeout)!==null&&r!==void 0?r:Hl,p.heartbeatIntervalMs=(s=e?.heartbeatIntervalMs)!==null&&s!==void 0?s:eu.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:eu.HEARTBEAT_INTERVAL),p.transport=(c=e?.transport)!==null&&c!==void 0?c:Ya.getWebSocketConstructor(),p.params=e?.params,p.logger=e?.logger,p.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),p.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:qp(),p.reconnectAfterMs=(u=e?.reconnectAfterMs)!==null&&u!==void 0?u:(S=>Gp[S-1]||$p);let m,g,_=(d=e?.vsn)!==null&&d!==void 0?d:Vl;switch(_){case fs:m=(S,M)=>M(JSON.stringify(S)),g=(S,M)=>M(JSON.parse(S));break;case Za:m=this.serializer.encode.bind(this.serializer),g=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${_}`)}if(p.vsn=_,p.encode=(h=e?.encode)!==null&&h!==void 0?h:m,p.decode=(f=e?.decode)!==null&&f!==void 0?f:g,p.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,p.params=Object.assign(Object.assign({},p.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,p.autoSendHeartbeat=!this.worker}return p}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var vr=class extends Error{constructor(n,e){super(n),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Xp(n,e,t){let i=new URL(e,n);if(t)for(let[r,s]of Object.entries(t))s!==void 0&&i.searchParams.set(r,s);return i.toString()}async function Jp(n){return!n||n.type==="none"?{}:n.type==="bearer"?{Authorization:`Bearer ${n.token}`}:n.type==="header"?{[n.name]:n.value}:n.type==="custom"?await n.getHeaders():{}}function Kp(n){let e=n.fetchImpl??globalThis.fetch;return{async request({method:t,path:i,query:r,body:s,headers:a}){let o=Xp(n.baseUrl,i,r),c=await Jp(n.auth),l=await e(o,{method:t,headers:{...s?{"Content-Type":"application/json"}:{},...c,...a},body:s?JSON.stringify(s):void 0}),u=await l.text(),d=(l.headers.get("content-type")||"").includes("application/json"),h=d&&u?JSON.parse(u):u;if(!l.ok){let f=d?h:void 0,p=f?.error;throw new vr(p?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:p?.type,icebergCode:p?.code,details:f})}return{status:l.status,headers:l.headers,data:h}}}}function xs(n){return n.join("")}var Yp=class{constructor(n,e=""){this.client=n,this.prefix=e}async listNamespaces(n){let e=n?{parent:xs(n.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(i=>({namespace:i}))}async createNamespace(n,e){let t={namespace:n.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(n){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${xs(n.namespace)}`})}async loadNamespaceMetadata(n){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${xs(n.namespace)}`})).data.properties}}async namespaceExists(n){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${xs(n.namespace)}`}),!0}catch(e){if(e instanceof vr&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(n,e){try{return await this.createNamespace(n,e)}catch(t){if(t instanceof vr&&t.status===409)return;throw t}}};function vi(n){return n.join("")}var Zp=class{constructor(n,e="",t){this.client=n,this.prefix=e,this.accessDelegation=t}async listTables(n){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables`})).data.identifiers}async createTable(n,e){let t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(n,e){let t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables/${n.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(n,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables/${n.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(n){let e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables/${n.name}`,headers:e})).data.metadata}async tableExists(n){let e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${vi(n.namespace)}/tables/${n.name}`,headers:e}),!0}catch(t){if(t instanceof vr&&t.status===404)return!1;throw t}}async createTableIfNotExists(n,e){try{return await this.createTable(n,e)}catch(t){if(t instanceof vr&&t.status===409)return await this.loadTable({namespace:n.namespace,name:e.name});throw t}}},tu=class{constructor(n){let e="v1";n.catalogName&&(e+=`/${n.catalogName}`);let t=n.baseUrl.endsWith("/")?n.baseUrl:`${n.baseUrl}/`;this.client=Kp({baseUrl:t,auth:n.auth,fetchImpl:n.fetch}),this.accessDelegation=n.accessDelegation?.join(","),this.namespaceOps=new Yp(this.client,e),this.tableOps=new Zp(this.client,e,this.accessDelegation)}async listNamespaces(n){return this.namespaceOps.listNamespaces(n)}async createNamespace(n,e){return this.namespaceOps.createNamespace(n,e)}async dropNamespace(n){await this.namespaceOps.dropNamespace(n)}async loadNamespaceMetadata(n){return this.namespaceOps.loadNamespaceMetadata(n)}async listTables(n){return this.tableOps.listTables(n)}async createTable(n,e){return this.tableOps.createTable(n,e)}async updateTable(n,e){return this.tableOps.updateTable(n,e)}async dropTable(n,e){await this.tableOps.dropTable(n,e)}async loadTable(n){return this.tableOps.loadTable(n)}async namespaceExists(n){return this.namespaceOps.namespaceExists(n)}async tableExists(n){return this.tableOps.tableExists(n)}async createNamespaceIfNotExists(n,e){return this.namespaceOps.createNamespaceIfNotExists(n,e)}async createTableIfNotExists(n,e){return this.tableOps.createTableIfNotExists(n,e)}};function yr(n){"@babel/helpers - typeof";return yr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},yr(n)}function Qp(n,e){if(yr(n)!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var i=t.call(n,e||"default");if(yr(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function em(n){var e=Qp(n,"string");return yr(e)=="symbol"?e:e+""}function tm(n,e,t){return(e=em(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function nu(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);e&&(i=i.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),t.push.apply(t,i)}return t}function ie(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?nu(Object(t),!0).forEach(function(i){tm(n,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):nu(Object(t)).forEach(function(i){Object.defineProperty(n,i,Object.getOwnPropertyDescriptor(t,i))})}return n}var br=class extends Error{constructor(n,e="storage",t,i){super(n),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=i}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function oo(n){return typeof n=="object"&&n!==null&&"__isStorageError"in n}var ws=class extends br{constructor(n,e,t,i="storage",r){super(n,i,e,t),this.name=i==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=r}toJSON(){return ie(ie({},super.toJSON()),{},{code:this.code})}},nm=class extends br{constructor(n,e,t="storage"){super(n,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function Ss(n,e,t){let i=ie({},n),r=e.toLowerCase();for(let s of Object.keys(i))s.toLowerCase()===r&&delete i[s];return i[r]=t,i}function im(n){let e={};for(let[t,i]of Object.entries(n))e[t.toLowerCase()]=i;return e}var rm=n=>n?(...e)=>n(...e):(...e)=>fetch(...e),sm=n=>{if(typeof n!="object"||n===null)return!1;let e=Object.getPrototypeOf(n);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in n)&&!(Symbol.iterator in n)},ao=n=>{if(Array.isArray(n))return n.map(t=>ao(t));if(typeof n=="function"||n!==Object(n))return n;let e={};return Object.entries(n).forEach(([t,i])=>{let r=t.replace(/([-_][a-z])/gi,s=>s.toUpperCase().replace(/[-_]/g,""));e[r]=ao(i)}),e},am=n=>!n||typeof n!="string"||n.length===0||n.length>100||n.trim()!==n||n.includes("/")||n.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(n),Es=n=>n.split("/").map(encodeURIComponent).join("/"),iu=n=>{if(typeof n=="object"&&n!==null){let e=n;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){let t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(n)},om=async(n,e,t,i)=>{if(n!==null&&typeof n=="object"&&"json"in n&&typeof n.json=="function"){let r=n,s=parseInt(String(r.status),10);Number.isFinite(s)||(s=500),r.json().then(a=>{let o=a?.statusCode||a?.code||s+"";e(new ws(iu(a),s,o,i,a?.code))}).catch(()=>{let a=s+"";e(new ws(r.statusText||`HTTP ${s} error`,s,a,i))})}else e(new nm(iu(n),n,i))},cm=(n,e,t,i)=>{let r={method:n,headers:e?.headers||{}};if(n==="GET"||n==="HEAD"||!i)return ie(ie({},r),t);if(sm(i)){var s;let a=e?.headers||{},o;for(let[c,l]of Object.entries(a))c.toLowerCase()==="content-type"&&(o=l);r.headers=Ss(a,"Content-Type",(s=o)!==null&&s!==void 0?s:"application/json"),r.body=JSON.stringify(i)}else r.body=i;return e?.duplex&&(r.duplex=e.duplex),ie(ie({},r),t)};async function _r(n,e,t,i,r,s,a){return new Promise((o,c)=>{n(t,cm(e,i,r,s)).then(l=>{if(!l.ok)throw l;if(i?.noResolveJson)return l;if(a==="vectors"){let u=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!u||!u.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>om(l,c,i,a))})}function au(n="storage"){return{get:async(e,t,i,r)=>_r(e,"GET",t,i,r,void 0,n),post:async(e,t,i,r,s)=>_r(e,"POST",t,r,s,i,n),put:async(e,t,i,r,s)=>_r(e,"PUT",t,r,s,i,n),head:async(e,t,i,r)=>_r(e,"HEAD",t,ie(ie({},i),{},{noResolveJson:!0}),r,void 0,n),remove:async(e,t,i,r,s)=>_r(e,"DELETE",t,r,s,i,n)}}var lm=au("storage"),{get:_i,post:St,put:Ms,head:Nw,remove:yi}=lm,dt=au("vectors"),bi=class{constructor(n,e={},t,i="storage"){this.shouldThrowOnError=!1,this.url=n,this.headers=im(e),this.fetch=rm(t),this.namespace=i}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(n,e){return this.headers=Ss(this.headers,n,e),this}async handleOperation(n){var e=this;try{return{data:await n(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(oo(t))return{data:null,error:t};throw t}}},ou;ou=Symbol.toStringTag;var um=class{constructor(n,e){this.downloadFn=n,this.shouldThrowOnError=e,this[ou]="StreamDownloadBuilder",this.promise=null}then(n,e){return this.getPromise().then(n,e)}catch(n){return this.getPromise().catch(n)}finally(n){return this.getPromise().finally(n)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var n=this;try{return{data:(await n.downloadFn()).body,error:null}}catch(e){if(n.shouldThrowOnError)throw e;if(oo(e))return{data:null,error:e};throw e}}},cu;cu=Symbol.toStringTag;var dm=class{constructor(n,e){this.downloadFn=n,this.shouldThrowOnError=e,this[cu]="BlobDownloadBuilder",this.promise=null}asStream(){return new um(this.downloadFn,this.shouldThrowOnError)}then(n,e){return this.getPromise().then(n,e)}catch(n){return this.getPromise().catch(n)}finally(n){return this.getPromise().finally(n)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var n=this;try{return{data:await(await n.downloadFn()).blob(),error:null}}catch(e){if(n.shouldThrowOnError)throw e;if(oo(e))return{data:null,error:e};throw e}}};function ru(n,e){let t=new URL(n),i=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(i))throw new br("Object path escapes the intended bucket endpoint");return t.href}var so={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},hm={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function su(n){let e=Object.fromEntries(Object.entries(n??{}).filter(([,t])=>t!==void 0));return ie(ie({},hm),e)}var fm=class extends bi{constructor(n,e={},t,i){super(n,e,i,"storage"),this.bucketId=t}async uploadOrUpdate(n,e,t,i){var r=this;return r.handleOperation(async()=>{let s,a=su(i),o=ie(ie({},r.headers),n==="POST"&&{"x-upsert":String(a.upsert)}),c=a.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?s=r.prepareUploadFormData(t,a):(s=t,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,a.contentEncoding&&(o["content-encoding"]=a.contentEncoding),c&&(o["x-metadata"]=r.toBase64(r.encodeMetadata(c))),(typeof ReadableStream<"u"&&s instanceof ReadableStream||s&&typeof s=="object"&&"pipe"in s&&typeof s.pipe=="function")&&!a.duplex&&(a.duplex="half")),i?.headers)for(let[d,h]of Object.entries(i.headers))o=Ss(o,d,h);let l=r._removeEmptyFolders(e),u=await(n=="PUT"?Ms:St)(r.fetch,r._getRequestUrl("object",l),s,ie({headers:o},a?.duplex?{duplex:a.duplex}:{}));return{path:l,id:u.Id,fullPath:u.Key}})}async upload(n,e,t){return this.uploadOrUpdate("POST",n,e,t)}async uploadToSignedUrl(n,e,t,i){var r=this;let s=r._removeEmptyFolders(n);return r.handleOperation(async()=>{let a=new URL(r._getRequestUrl("object/upload/sign",s));a.searchParams.set("token",e);let o,c=su(i),l=ie(ie({},r.headers),{"x-upsert":String(c.upsert)}),u=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=r.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),u&&(l["x-metadata"]=r.toBase64(r.encodeMetadata(u))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),i?.headers)for(let[d,h]of Object.entries(i.headers))l=Ss(l,d,h);return{path:s,fullPath:(await Ms(r.fetch,a.toString(),o,ie({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(n,e){var t=this;return t.handleOperation(async()=>{let i=ie({},t.headers);e?.upsert&&(i["x-upsert"]="true");let r=await St(t.fetch,t._getRequestUrl("object/upload/sign",n),{},{headers:i}),s=new URL(t.url+r.url),a=s.searchParams.get("token");if(!a)throw new br("No token returned by API");return{signedUrl:s.toString(),path:n,token:a}})}async update(n,e,t){return this.uploadOrUpdate("PUT",n,e,t)}async move(n,e,t){var i=this;return i.handleOperation(async()=>await St(i.fetch,`${i.url}/object/move`,{bucketId:i.bucketId,sourceKey:n,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:i.headers}))}async copy(n,e,t){var i=this;return i.handleOperation(async()=>{let r=t;return{path:(await St(i.fetch,`${i.url}/object/copy`,{bucketId:i.bucketId,sourceKey:n,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof r?.copyMetadata=="boolean"?r.copyMetadata:void 0,metadata:r?.copyMetadata===!1?r.metadata:void 0},{headers:i.headers})).Key}})}async createSignedUrl(n,e,t){var i=this;return i.handleOperation(async()=>{let r=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0,s=await St(i.fetch,i._getRequestUrl("object/sign",n),ie(ie({expiresIn:e},r?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:i.headers}),a=new URLSearchParams;t?.download&&a.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&a.set("cacheNonce",String(t.cacheNonce));let o=a.toString();return{signedUrl:encodeURI(`${i.url}${s.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(n,e,t){var i=this;return i.handleOperation(async()=>{let r=await St(i.fetch,`${i.url}/object/sign/${i.bucketId}`,{expiresIn:e,paths:n},{headers:i.headers}),s=new URLSearchParams;t?.download&&s.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&s.set("cacheNonce",String(t.cacheNonce));let a=s.toString();return r.map(o=>ie(ie({},o),{},{signedUrl:o.signedURL?encodeURI(`${i.url}${o.signedURL}${a?`&${a}`:""}`):null}))})}download(n,e,t){let i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",r=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));let s=r.toString(),a=()=>_i(this.fetch,this._getRequestUrl(i,n,{queryString:s}),{headers:this.headers,noResolveJson:!0},t);return new dm(a,this.shouldThrowOnError)}async info(n,e){var t=this;let i=new URLSearchParams;e?.versionId!=null&&i.set("versionId",String(e.versionId));let r=i.toString();return t.handleOperation(async()=>ao(await _i(t.fetch,t._getRequestUrl("object/info",n,{queryString:r}),{headers:t.headers})))}async exists(n){let{error:e}=await this.info(n);if(!e)return{data:!0,error:null};if(e instanceof ws&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(n,e){let t=this._getFinalPath(n),i=new URLSearchParams;e?.download&&i.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(i,e.transform),e?.cacheNonce!=null&&i.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&i.set("versionId",String(e.versionId));let r=i.toString(),s=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${s}/public/${t}`)+(r?`?${r}`:"")}}}async remove(n){var e=this;return e.handleOperation(async()=>await yi(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:n},{headers:e.headers}))}async purgeCache(n,e,t){var i=this;return i.handleOperation(async()=>{let r=new URLSearchParams;e?.transformations&&r.set("transformations","true");let s=r.toString();return await yi(i.fetch,i._getRequestUrl("cdn",n,{encodePath:!0,queryString:s}),{},{headers:i.headers},t)})}async list(n,e,t){var i=this;return i.handleOperation(async()=>{let r=e?.sortBy?ie(ie({},so.sortBy),e.sortBy):so.sortBy,s=ie(ie(ie({},so),e),{},{sortBy:r,prefix:n||""});return await St(i.fetch,`${i.url}/object/list/${i.bucketId}`,s,{headers:i.headers},t)})}async listV2(n,e){var t=this;return t.handleOperation(async()=>{let i=ie({},n);return await St(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,i,{headers:t.headers},e)})}prepareUploadFormData(n,e){let t=new FormData,i=[];n instanceof FormData?n.forEach((r,s)=>{typeof r=="string"?t.append(s,r):i.push([s,r])}):i.push(["",n]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(let[r,s]of i)t.append(r,s);return t}encodeMetadata(n){return JSON.stringify(n)}toBase64(n){return typeof Buffer<"u"?Buffer.from(n).toString("base64"):btoa(n)}_getRequestUrl(n,e,{encodePath:t=!1,queryString:i=""}={}){let r=this._getFinalPath(e),s=t?Es(String(this.bucketId)):this.bucketId,a=`${this.url}/${n}/${t?Es(r):r}${i?`?${i}`:""}`,o=new URL(`${this.url}/${n}/`),c=ru(a,o),l=new URL(`${this.url}/${n}/${s}/`);if(l.pathname.startsWith(o.pathname)){let u=l.pathname.slice(o.pathname.length).split("/")[0];u&&(l.pathname=`${o.pathname}${u}/`)}return ru(c,l)}_getFinalPath(n){return`${this.bucketId}/${n.replace(/^\/+/,"")}`}_removeEmptyFolders(n){return n.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(n,e){return e.width&&n.set("width",e.width.toString()),e.height&&n.set("height",e.height.toString()),e.resize&&n.set("resize",e.resize),e.format&&n.set("format",e.format),e.quality&&n.set("quality",e.quality.toString()),n}},pm="2.120.1",xr={"X-Client-Info":`storage-js/${pm}`},mm=class extends bi{constructor(n,e={},t,i){let r=new URL(n);i?.useNewHostname&&/supabase\.(co|in|red)$/.test(r.hostname)&&!r.hostname.includes("storage.supabase.")&&(r.hostname=r.hostname.replace("supabase.","storage.supabase."));let s=r.href.replace(/\/$/,""),a=ie(ie({},xr),e);super(s,a,t,"storage")}async listBuckets(n){var e=this;return e.handleOperation(async()=>{let t=e.listBucketOptionsToQueryString(n);return await _i(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(n){var e=this;return e.handleOperation(async()=>await _i(e.fetch,`${e.url}/bucket/${n}`,{headers:e.headers}))}async createBucket(n,e={public:!1}){var t=this;return t.handleOperation(async()=>await St(t.fetch,`${t.url}/bucket`,{id:n,name:n,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(n,e){var t=this;return t.handleOperation(async()=>await Ms(t.fetch,`${t.url}/bucket/${n}`,{id:n,name:n,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(n){var e=this;return e.handleOperation(async()=>await St(e.fetch,`${e.url}/bucket/${n}/empty`,{},{headers:e.headers}))}async deleteBucket(n){var e=this;return e.handleOperation(async()=>await yi(e.fetch,`${e.url}/bucket/${n}`,{},{headers:e.headers}))}async getBucketLifecycle(n){var e=this;return e.handleOperation(async()=>await _i(e.fetch,e.bucketLifecycleUrl(n),{headers:e.headers}))}async updateBucketLifecycle(n,e){var t=this;return t.handleOperation(async()=>await Ms(t.fetch,t.bucketLifecycleUrl(n),e,{headers:t.headers}))}async deleteBucketLifecycle(n){var e=this;return e.handleOperation(async()=>await yi(e.fetch,e.bucketLifecycleUrl(n),{},{headers:e.headers}))}async purgeBucketCache(n,e,t){var i=this;return i.handleOperation(async()=>{let r=new URLSearchParams;e?.transformations&&r.set("transformations","true");let s=r.toString();return await yi(i.fetch,`${i.url}/cdn/${Es(n)}${s?`?${s}`:""}`,{},{headers:i.headers},t)})}bucketLifecycleUrl(n){return`${this.url}/bucket/${Es(n)}/lifecycle`}listBucketOptionsToQueryString(n){let e={};return n&&("limit"in n&&(e.limit=String(n.limit)),"offset"in n&&(e.offset=String(n.offset)),n.search&&(e.search=n.search),n.sortColumn&&(e.sortColumn=n.sortColumn),n.sortOrder&&(e.sortOrder=n.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},gm=class extends bi{constructor(n,e={},t){let i=n.replace(/\/$/,""),r=ie(ie({},xr),e);super(i,r,t,"storage")}async createBucket(n){var e=this;return e.handleOperation(async()=>await St(e.fetch,`${e.url}/bucket`,{name:n},{headers:e.headers}))}async listBuckets(n){var e=this;return e.handleOperation(async()=>{let t=new URLSearchParams;n?.limit!==void 0&&t.set("limit",n.limit.toString()),n?.offset!==void 0&&t.set("offset",n.offset.toString()),n?.sortColumn&&t.set("sortColumn",n.sortColumn),n?.sortOrder&&t.set("sortOrder",n.sortOrder),n?.search&&t.set("search",n.search);let i=t.toString(),r=i?`${e.url}/bucket?${i}`:`${e.url}/bucket`;return await _i(e.fetch,r,{headers:e.headers})})}async deleteBucket(n){var e=this;return e.handleOperation(async()=>await yi(e.fetch,`${e.url}/bucket/${n}`,{},{headers:e.headers}))}from(n){var e=this;if(!am(n))throw new br("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");let t=new tu({baseUrl:this.url,catalogName:n,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),i=this.shouldThrowOnError;return new Proxy(t,{get(r,s){let a=r[s];return typeof a!="function"?a:async(...o)=>{try{return{data:await a.apply(r,o),error:null}}catch(c){if(i)throw c;return{data:null,error:c}}}}})}},vm=class extends bi{constructor(n,e={},t){let i=n.replace(/\/$/,""),r=ie(ie({},xr),{},{"Content-Type":"application/json"},e);super(i,r,t,"vectors")}async createIndex(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/CreateIndex`,n,{headers:e.headers})||{})}async getIndex(n,e){var t=this;return t.handleOperation(async()=>await dt.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:n,indexName:e},{headers:t.headers}))}async listIndexes(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/ListIndexes`,n,{headers:e.headers}))}async deleteIndex(n,e){var t=this;return t.handleOperation(async()=>await dt.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:n,indexName:e},{headers:t.headers})||{})}},_m=class extends bi{constructor(n,e={},t){let i=n.replace(/\/$/,""),r=ie(ie({},xr),{},{"Content-Type":"application/json"},e);super(i,r,t,"vectors")}async putVectors(n){var e=this;if(n.vectors.length<1||n.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/PutVectors`,n,{headers:e.headers})||{})}async getVectors(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/GetVectors`,n,{headers:e.headers}))}async listVectors(n){var e=this;if(n.segmentCount!==void 0){if(n.segmentCount<1||n.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(n.segmentIndex!==void 0&&(n.segmentIndex<0||n.segmentIndex>=n.segmentCount))throw new Error(`segmentIndex must be between 0 and ${n.segmentCount-1}`)}return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/ListVectors`,n,{headers:e.headers}))}async queryVectors(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/QueryVectors`,n,{headers:e.headers}))}async deleteVectors(n){var e=this;if(n.keys.length<1||n.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/DeleteVectors`,n,{headers:e.headers})||{})}},ym=class extends bi{constructor(n,e={},t){let i=n.replace(/\/$/,""),r=ie(ie({},xr),{},{"Content-Type":"application/json"},e);super(i,r,t,"vectors")}async createBucket(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:n},{headers:e.headers})||{})}async getBucket(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:n},{headers:e.headers}))}async listBuckets(n={}){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/ListVectorBuckets`,n,{headers:e.headers}))}async deleteBucket(n){var e=this;return e.handleOperation(async()=>await dt.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:n},{headers:e.headers})||{})}},bm=class extends ym{constructor(n,e={}){super(n,e.headers||{},e.fetch)}from(n){return new xm(this.url,this.headers,n,this.fetch)}async createBucket(n){var e=()=>super.createBucket,t=this;return e().call(t,n)}async getBucket(n){var e=()=>super.getBucket,t=this;return e().call(t,n)}async listBuckets(n={}){var e=()=>super.listBuckets,t=this;return e().call(t,n)}async deleteBucket(n){var e=()=>super.deleteBucket,t=this;return e().call(t,n)}},xm=class extends vm{constructor(n,e,t,i){super(n,e,i),this.vectorBucketName=t}async createIndex(n){var e=()=>super.createIndex,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(n={}){var e=()=>super.listIndexes,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(n){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,n)}async deleteIndex(n){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,n)}index(n){return new wm(this.url,this.headers,this.vectorBucketName,n,this.fetch)}},wm=class extends _m{constructor(n,e,t,i,r){super(n,e,r),this.vectorBucketName=t,this.indexName=i}async putVectors(n){var e=()=>super.putVectors,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(n){var e=()=>super.getVectors,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(n={}){var e=()=>super.listVectors,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(n){var e=()=>super.queryVectors,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(n){var e=()=>super.deleteVectors,t=this;return e().call(t,ie(ie({},n),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},lu=class extends mm{constructor(n,e={},t,i){super(n,e,t,i)}from(n){return new fm(this.url,this.headers,n,this.fetch)}get vectors(){return new bm(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new gm(this.url+"/iceberg",this.headers,this.fetch)}};function Dn(n,e){var t={};for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&e.indexOf(i)<0&&(t[i]=n[i]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,i=Object.getOwnPropertySymbols(n);r<i.length;r++)e.indexOf(i[r])<0&&Object.prototype.propertyIsEnumerable.call(n,i[r])&&(t[i[r]]=n[i[r]]);return t}var As="2.120.1";var Ft=30*1e3,xi=3,Ts=xi*Ft,uu=2*Ft,du="http://localhost:9999",hu="supabase.auth.token";var fu={"X-Client-Info":`gotrue-js/${As}`};var wr="X-Supabase-Api-Version",co={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},pu=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Qt="sb_flow_id",mu=5,gu=600*1e3;var pn=class extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}};function $(n){return typeof n=="object"&&n!==null&&"__isAuthError"in n}var Rs=class extends pn{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}};function lo(n){return $(n)&&n.name==="AuthApiError"}var Xe=class extends pn{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}},_t=class extends pn{constructor(e,t,i,r){super(e,i,r),this.name=t,this.status=i}},Le=class extends _t{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function Ar(n){return $(n)&&n.name==="AuthSessionMissingError"}var en=class extends _t{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},Nn=class extends _t{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},Un=class extends _t{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}};function vu(n){return $(n)&&n.name==="AuthImplicitGrantRedirectError"}var Sr=class extends _t{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}},Cs=class extends _t{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}};var kn=class extends _t{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}};function wi(n){return $(n)&&n.name==="AuthRetryableFetchError"}var Er=class extends _t{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}};function uo(n){return $(n)&&n.name==="AuthRefreshDiscardedError"}var Mr=class extends _t{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}};var tn=class extends _t{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}};var Ps="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),_u=` 	
\r=`.split(""),Sm=(()=>{let n=new Array(128);for(let e=0;e<n.length;e+=1)n[e]=-1;for(let e=0;e<_u.length;e+=1)n[_u[e].charCodeAt(0)]=-2;for(let e=0;e<Ps.length;e+=1)n[Ps[e].charCodeAt(0)]=e;return n})();function yu(n,e,t){if(n!==null)for(e.queue=e.queue<<8|n,e.queuedBits+=8;e.queuedBits>=6;){let i=e.queue>>e.queuedBits-6&63;t(Ps[i]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){let i=e.queue>>e.queuedBits-6&63;t(Ps[i]),e.queuedBits-=6}}function bu(n,e,t){let i=Sm[n];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(n)}"`)}}function ho(n){let e=[],t=a=>{e.push(String.fromCodePoint(a))},i={utf8seq:0,codepoint:0},r={queue:0,queuedBits:0},s=a=>{Am(a,i,t)};for(let a=0;a<n.length;a+=1)bu(n.charCodeAt(a),r,s);return e.join("")}function Em(n,e){if(n<=127){e(n);return}else if(n<=2047){e(192|n>>6),e(128|n&63);return}else if(n<=65535){e(224|n>>12),e(128|n>>6&63),e(128|n&63);return}else if(n<=1114111){e(240|n>>18),e(128|n>>12&63),e(128|n>>6&63),e(128|n&63);return}throw new Error(`Unrecognized Unicode codepoint: ${n.toString(16)}`)}function Mm(n,e){for(let t=0;t<n.length;t+=1){let i=n.charCodeAt(t);if(i>55295&&i<=56319){let r=(i-55296)*1024&65535;i=(n.charCodeAt(t+1)-56320&65535|r)+65536,t+=1}Em(i,e)}}function Am(n,e,t){if(e.utf8seq===0){if(n<=127){t(n);return}for(let i=1;i<6;i+=1)if((n>>7-i&1)===0){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=n&31;else if(e.utf8seq===3)e.codepoint=n&15;else if(e.utf8seq===4)e.codepoint=n&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(n<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|n&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function mn(n){let e=[],t={queue:0,queuedBits:0},i=r=>{e.push(r)};for(let r=0;r<n.length;r+=1)bu(n.charCodeAt(r),t,i);return new Uint8Array(e)}function xu(n){let e=[];return Mm(n,t=>e.push(t)),new Uint8Array(e)}function nn(n){let e=[],t={queue:0,queuedBits:0},i=r=>{e.push(r)};return n.forEach(r=>yu(r,t,i)),yu(null,t,i),e.join("")}function Is(n){return Math.round(Date.now()/1e3)+n}function wu(){return Symbol("auth-callback")}var Ve=()=>typeof window<"u"&&typeof document<"u",Fn={tested:!1,writable:!1},Os=()=>{if(!Ve())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Fn.tested)return Fn.writable;let n=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(n,n),globalThis.localStorage.removeItem(n),Fn.tested=!0,Fn.writable=!0}catch{Fn.tested=!0,Fn.writable=!1}return Fn.writable};function fo(n){let e={},t=new URL(n);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((r,s)=>{e[s]=r})}catch{}return t.searchParams.forEach((i,r)=>{e[r]=i}),e}var Ls=n=>n?(...e)=>n(...e):(...e)=>fetch(...e),Su=n=>typeof n=="object"&&n!==null&&"status"in n&&"ok"in n&&"json"in n&&typeof n.json=="function",Bt=async(n,e,t)=>{await n.setItem(e,JSON.stringify(t))},$e=async(n,e)=>{let t=await n.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},Ze=async(n,e)=>{await n.removeItem(e)},Tr=class n{constructor(){this.promise=new n.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};Tr.promiseConstructor=Promise;function Cr(n){let e=n.split(".");if(e.length!==3)throw new tn("Invalid JWT structure");for(let s=0;s<e.length;s++)if(!pu.test(e[s]))throw new tn("JWT not in base64url format");let t,i;try{t=JSON.parse(ho(e[0])),i=JSON.parse(ho(e[1]))}catch{throw new tn("JWT header or payload is not valid JSON")}return{header:t,payload:i,signature:mn(e[2]),raw:{header:e[0],payload:e[1]}}}async function Eu(n){return await new Promise(e=>{setTimeout(()=>e(null),n)})}function Mu(n,e){return new Promise((i,r)=>{(async()=>{for(let s=0;s<1/0;s++)try{let a=await n(s);if(!e(s,null,a)){i(a);return}}catch(a){if(!e(s,a)){r(a);return}}})()})}function Au(n){return("0"+n.toString(16)).substr(-2)}function Tm(){let e=new Uint32Array(56);if(typeof crypto>"u"){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length,r="";for(let s=0;s<56;s++)r+=t.charAt(Math.floor(Math.random()*i));return r}return crypto.getRandomValues(e),Array.from(e,Au).join("")}async function Rm(n){let t=new TextEncoder().encode(n),i=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(i);return Array.from(r).map(s=>String.fromCharCode(s)).join("")}async function Cm(n){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),n;let t=await Rm(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}var Pm=/^[a-zA-Z0-9_-]{8,64}$/;function Pr(n){return typeof n=="string"&&Pm.test(n)?n:null}function Im(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){let e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,Au).join("")}let n="";for(let e=0;e<32;e++)n+=Math.floor(Math.random()*16).toString(16);return n}var Bn=(n,e)=>`${n}-flow-${e}-code-verifier`,Rr=n=>`${n}-flows-code-verifier`;async function po(n,e){let t=await $e(n,Rr(e));return Array.isArray(t)?t.filter(i=>Pr(i)!==null):[]}async function Om(n,e,t,i,r){await Bt(n,Bn(e,t),i);let s=(await po(n,e)).filter(a=>a!==t);for(s.push(t);s.length>mu;){let a=s.shift();await Ze(n,Bn(e,a)),r?.(a)}await Bt(n,Rr(e),s),await Bt(n,`${e}-code-verifier`,i)}async function Tu(n,e,t){if(t){let r=await $e(n,Bn(e,t));return{verifier:typeof r=="string"?r:null,flowId:t}}let i=await $e(n,`${e}-code-verifier`);return{verifier:typeof i=="string"?i:null,flowId:null}}async function yt(n,e,t){let i=`${e}-code-verifier`;if(!t){await Ze(n,i);return}let r=Bn(e,t),s=await $e(n,r);await Ze(n,r);let a=await po(n,e),o=a.filter(c=>c!==t);o.length!==a.length&&(o.length>0?await Bt(n,Rr(e),o):await Ze(n,Rr(e))),s!=null&&s===await $e(n,i)&&await Ze(n,i)}async function Ru(n,e){let t=await po(n,e);for(let i of t)await Ze(n,Bn(e,i));await Ze(n,Rr(e)),await Ze(n,`${e}-code-verifier`)}function Cu(n,e){let t=n.indexOf("#"),i=t===-1?n:n.slice(0,t),r=t===-1?"":n.slice(t),s=i.indexOf("?");if(s!==-1){let o=i.slice(0,s),c=i.slice(s+1).split("&").filter(l=>l!==""&&l!==Qt&&!l.startsWith(`${Qt}=`));i=c.length>0?`${o}?${c.join("&")}`:o}let a=i.includes("?")?"&":"?";return`${i}${a}${Qt}=${encodeURIComponent(e)}${r}`}async function Pu(n,e,t=!1,i){let r=Tm(),s=r;t&&(s+="/recovery");let a=Im();await Om(n,e,a,s,i);let o=await Cm(r);return[o,r===o?"plain":"s256",a]}var Lm=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Iu(n){let e=n.headers.get(wr);if(!e||!e.match(Lm))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function Ou(n){if(!n)throw new Error("Missing exp claim");let e=Math.floor(Date.now()/1e3);if(n<=e)throw new Error("JWT has expired")}function Lu(n){switch(n){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}var Dm=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function zt(n){if(!Dm.test(n))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Si(n){if(!n.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Ds(){let n={};return new Proxy(n,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){let i=t.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function Du(n,e){return new Proxy(n,{get:(t,i,r)=>{if(i==="__isInsecureUserWarningProxy")return!0;if(typeof i=="symbol"){let s=i.toString();if(s==="Symbol(Symbol.toPrimitive)"||s==="Symbol(Symbol.toStringTag)"||s==="Symbol(util.inspect.custom)"||s==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,i,r)}return!e.value&&typeof i=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,i,r)}})}function mo(n){return JSON.parse(JSON.stringify(n))}var zn=n=>{if(typeof n=="object"&&n!==null){let e=n;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(n)},Nu=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function Uu(n){var e;if(!Su(n))throw new kn(zn(n),0);let t;try{t=await n.json()}catch(s){throw Nu.includes(n.status)?new kn(n.statusText||`HTTP ${n.status}`,n.status):new Xe(zn(s),s)}if(Nu.includes(n.status))throw new kn(zn(t),n.status);let i,r=Iu(n);if(r&&r.getTime()>=co["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new Mr(zn(t),n.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new Le}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((s,a)=>s&&typeof a=="string",!0))throw new Mr(zn(t),n.status,t.weak_password.reasons);throw new Rs(zn(t),n.status||500,i)}var Nm=(n,e,t,i)=>{let r={method:n,headers:e?.headers||{}};return n==="GET"?r:(r.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),r.body=JSON.stringify(i),Object.assign(Object.assign({},r),t))};async function Y(n,e,t,i){var r;let s=Object.assign({},i?.headers);s[wr]||(s[wr]=co["2024-01-01"].name),i?.jwt&&(s.Authorization=`Bearer ${i.jwt}`);let a=(r=i?.query)!==null&&r!==void 0?r:{};i?.redirectTo&&(a.redirect_to=i.redirectTo);let o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",c=await Um(n,e,t+o,{headers:s,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(c):{data:Object.assign({},c),error:null}}async function Um(n,e,t,i,r,s){let a=Nm(e,i,r,s),o;try{o=await n(t,Object.assign({},a))}catch(c){throw new kn(zn(c),0)}if(o.ok||await Uu(o),i?.noResolveJson)return o;try{return await o.json()}catch(c){await Uu(c)}}function ht(n){var e;let t=null;km(n)&&(t=Object.assign({},n),n.expires_at||(t.expires_at=Is(n.expires_in)));let i=(e=n.user)!==null&&e!==void 0?e:typeof n?.id=="string"?n:null;return{data:{session:t,user:i},error:null}}function go(n){let e=ht(n);return!e.error&&n.weak_password&&typeof n.weak_password=="object"&&Array.isArray(n.weak_password.reasons)&&n.weak_password.reasons.length&&n.weak_password.message&&typeof n.weak_password.message=="string"&&n.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=n.weak_password),e}function rn(n){var e;return{data:{user:(e=n.user)!==null&&e!==void 0?e:n},error:null}}function ku(n){return{data:n,error:null}}function Fu(n){let{action_link:e,email_otp:t,hashed_token:i,redirect_to:r,verification_type:s}=n,a=Dn(n,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:i,redirect_to:r,verification_type:s},c=Object.assign({},a);return{data:{properties:o,user:c},error:null}}function vo(n){return n}function km(n){return!!n.access_token&&!!n.refresh_token&&!!n.expires_in}var Ns=["global","local","others"];var Vn=class{constructor({url:e="",headers:t={},fetch:i,experimental:r}){this.url=e,this.headers=t,this.fetch=Ls(i),this.experimental=r??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ns[0]){if(Ns.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Ns.join(", ")}`);try{return await Y(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if($(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await Y(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:rn})}catch(i){if($(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{let{options:t}=e,i=Dn(e,["options"]),r=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(r.new_email=i?.newEmail,delete r.newEmail),await Y(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:Fu,redirectTo:t?.redirectTo})}catch(t){if($(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:rn})}catch(t){if($(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,r,s,a,o,c;try{let l={nextPage:null,lastPage:0,total:0},u=await Y(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(s=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&s!==void 0?s:""},xform:vo});if(u.error)throw u.error;let d=await u.json(),h=(a=u.headers.get("x-total-count"))!==null&&a!==void 0?a:0,f=(c=(o=u.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return f.length>0&&(f.forEach(p=>{let m=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(p.split(";")[1].split("=")[1]);l[`${g}Page`]=m}),l.total=parseInt(h)),{data:Object.assign(Object.assign({},d),l),error:null}}catch(l){if($(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){zt(e);try{return await Y(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:rn})}catch(t){if($(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){zt(e);try{return await Y(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:rn})}catch(i){if($(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){zt(e);try{let{data:i,error:r}=await this.getUserById(e);return r?{data:{user:null},error:r}:(await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:i,error:null})}catch(i){if($(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){zt(e.userId);try{let{data:t,error:i}=await Y(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:r=>({data:{factors:r},error:null})});return{data:t,error:i}}catch(t){if($(t))return{data:null,error:t};throw t}}async _deleteFactor(e){zt(e.userId),zt(e.id);try{return{data:await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,i,r,s,a,o,c;try{let l={nextPage:null,lastPage:0,total:0},u=await Y(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(s=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&s!==void 0?s:""},xform:vo});if(u.error)throw u.error;let d=await u.json(),h=(a=u.headers.get("x-total-count"))!==null&&a!==void 0?a:0,f=(c=(o=u.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return f.length>0&&(f.forEach(p=>{let m=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(p.split(";")[1].split("=")[1]);l[`${g}Page`]=m}),l.total=parseInt(h)),{data:Object.assign(Object.assign({},d),l),error:null}}catch(l){if($(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await Y(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await Y(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:i=>({data:i,error:null})})}catch(i){if($(i))return{data:null,error:i};throw i}}async _deleteOAuthClient(e){try{return await Y(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{let t={};return e?.type&&(t.type=e.type),await Y(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:i=>{var r;return{data:{providers:(r=i?.providers)!==null&&r!==void 0?r:[]},error:null}}})}catch(t){if($(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await Y(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await Y(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:i=>({data:i,error:null})})}catch(i){if($(i))return{data:null,error:i};throw i}}async _deleteCustomProvider(e){try{return await Y(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){zt(e.userId);try{return await Y(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){zt(e.userId),zt(e.passkeyId);try{return await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}};function _o(n={}){return{getItem:e=>n[e]||null,setItem:(e,t)=>{n[e]=t},removeItem:e=>{delete n[e]}}}var Fm={debug:!!(globalThis&&Os()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},Us=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}};function Bu(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function yo(n){if(!/^0x[a-fA-F0-9]{40}$/.test(n))throw new Error(`@supabase/auth-js: Address "${n}" is invalid.`);return n.toLowerCase()}function zu(n){return parseInt(n,16)}function Vu(n){let e=new TextEncoder().encode(n);return"0x"+Array.from(e,i=>i.toString(16).padStart(2,"0")).join("")}function Hu(n){var e;let{chainId:t,domain:i,expirationTime:r,issuedAt:s=new Date,nonce:a,notBefore:o,requestId:c,resources:l,scheme:u,uri:d,version:h}=n;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!i)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(a&&a.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!d)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(h!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${h}`);if(!((e=n.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${n.statement}`)}let f=yo(n.address),p=u?`${u}://${i}`:i,m=n.statement?`${n.statement}
`:"",g=`${p} wants you to sign in with your Ethereum account:
${f}

${m}`,_=`URI: ${d}
Version: ${h}
Chain ID: ${t}${a?`
Nonce: ${a}`:""}
Issued At: ${s.toISOString()}`;if(r&&(_+=`
Expiration Time: ${r.toISOString()}`),o&&(_+=`
Not Before: ${o.toISOString()}`),c&&(_+=`
Request ID: ${c}`),l){let S=`
Resources:`;for(let M of l){if(!M||typeof M!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${M}`);S+=`
- ${M}`}_+=S}return`${g}
${_}`}var Ie=class extends Error{constructor({message:e,code:t,cause:i,name:r}){var s;super(e,{cause:i}),this.__isWebAuthnError=!0,this.name=(s=r??(i instanceof Error?i.name:void 0))!==null&&s!==void 0?s:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}},Hn=class extends Ie{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}};function Gu({error:n,options:e}){var t,i,r;let{publicKey:s}=e;if(!s)throw Error("options was missing required publicKey property");if(n.name==="AbortError"){if(e.signal instanceof AbortSignal)return new Ie({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:n})}else if(n.name==="ConstraintError"){if(((t=s.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new Ie({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:n});if(e.mediation==="conditional"&&((i=s.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new Ie({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:n});if(((r=s.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new Ie({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:n})}else{if(n.name==="InvalidStateError")return new Ie({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:n});if(n.name==="NotAllowedError")return new Ie({message:n.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:n});if(n.name==="NotSupportedError")return s.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new Ie({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:n}):new Ie({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:n});if(n.name==="SecurityError"){let a=window.location.hostname;if(bo(a)){if(s.rp.id!==a)return new Ie({message:`The RP ID "${s.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:n})}else return new Ie({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:n})}else if(n.name==="TypeError"){if(s.user.id.byteLength<1||s.user.id.byteLength>64)return new Ie({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:n})}else if(n.name==="UnknownError")return new Ie({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:n})}return new Ie({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:n})}function $u({error:n,options:e}){let{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(n.name==="AbortError"){if(e.signal instanceof AbortSignal)return new Ie({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:n})}else{if(n.name==="NotAllowedError")return new Ie({message:n.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:n});if(n.name==="SecurityError"){let i=window.location.hostname;if(bo(i)){if(t.rpId!==i)return new Ie({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:n})}else return new Ie({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:n})}else if(n.name==="UnknownError")return new Ie({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:n})}return new Ie({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:n})}var xo=class{createNewAbortSignal(){if(this.controller){let t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}},Bs=new xo;function wo(n){if(!n)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(n);let{challenge:e,user:t,excludeCredentials:i}=n,r=Dn(n,["challenge","user","excludeCredentials"]),s=mn(e).buffer,a=Object.assign(Object.assign({},t),{id:mn(t.id).buffer}),o=Object.assign(Object.assign({},r),{challenge:s,user:a});if(i&&i.length>0){o.excludeCredentials=new Array(i.length);for(let c=0;c<i.length;c++){let l=i[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:mn(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function So(n){if(!n)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(n);let{challenge:e,allowCredentials:t}=n,i=Dn(n,["challenge","allowCredentials"]),r=mn(e).buffer,s=Object.assign(Object.assign({},i),{challenge:r});if(t&&t.length>0){s.allowCredentials=new Array(t.length);for(let a=0;a<t.length;a++){let o=t[a];s.allowCredentials[a]=Object.assign(Object.assign({},o),{id:mn(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return s}function Eo(n){var e;if("toJSON"in n&&typeof n.toJSON=="function")return n.toJSON();let t=n;return{id:n.id,rawId:n.id,response:{attestationObject:nn(new Uint8Array(n.response.attestationObject)),clientDataJSON:nn(new Uint8Array(n.response.clientDataJSON))},type:"public-key",clientExtensionResults:n.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Mo(n){var e;if("toJSON"in n&&typeof n.toJSON=="function")return n.toJSON();let t=n,i=n.getClientExtensionResults(),r=n.response;return{id:n.id,rawId:n.id,response:{authenticatorData:nn(new Uint8Array(r.authenticatorData)),clientDataJSON:nn(new Uint8Array(r.clientDataJSON)),signature:nn(new Uint8Array(r.signature)),userHandle:r.userHandle?nn(new Uint8Array(r.userHandle)):void 0},type:"public-key",clientExtensionResults:i,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function bo(n){return n==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(n)}function Ir(){var n,e;return!!(Ve()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((n=navigator?.credentials)===null||n===void 0?void 0:n.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Ao(n){try{let e=await navigator.credentials.create(n);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Hn("Browser returned unexpected credential type",e)}:{data:null,error:new Hn("Empty credential response",e)}}catch(e){return{data:null,error:Gu({error:e,options:n})}}}async function To(n){try{let e=await navigator.credentials.get(n);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Hn("Browser returned unexpected credential type",e)}:{data:null,error:new Hn("Empty credential response",e)}}catch(e){return{data:null,error:$u({error:e,options:n})}}}var Bm={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},zm={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function ks(...n){let e=r=>r!==null&&typeof r=="object"&&!Array.isArray(r),t=r=>r instanceof ArrayBuffer||ArrayBuffer.isView(r),i={};for(let r of n)if(r)for(let s in r){let a=r[s];if(a!==void 0)if(Array.isArray(a))i[s]=a;else if(t(a))i[s]=a;else if(e(a)){let o=i[s];e(o)?i[s]=ks(o,a):i[s]=ks(a)}else i[s]=a}return i}function Vm(n,e){return ks(Bm,n,e||{})}function Hm(n,e){return ks(zm,n,e||{})}var Fs=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:i,signal:r},s){var a;try{let{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};let l=r??Bs.createNewAbortSignal();if(o.webauthn.type==="create"){let{user:u}=o.webauthn.credential_options.publicKey;if(!u.name){let d=i;if(d)u.name=`${u.id}:${d}`;else{let f=(await this.client.getUser()).data.user,p=((a=f?.user_metadata)===null||a===void 0?void 0:a.name)||f?.email||f?.id||"User";u.name=`${u.id}:${p}`}}u.displayName||(u.displayName=u.name)}switch(o.webauthn.type){case"create":{let u=Vm(o.webauthn.credential_options.publicKey,s?.create),{data:d,error:h}=await Ao({publicKey:u,signal:l});return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:h}}case"request":{let u=Hm(o.webauthn.credential_options.publicKey,s?.request),{data:d,error:h}=await To(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:u,signal:l}));return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:h}}}}catch(o){return $(o)?{data:null,error:o}:{data:null,error:new Xe("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:i}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:i})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},s){if(!t)return{data:null,error:new pn("rpId is required for WebAuthn authentication")};try{if(!Ir())return{data:null,error:new Xe("Browser does not support WebAuthn",null)};let{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:i},signal:r},{request:s});if(!a)return{data:null,error:o};let{webauthn:c}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:i,credential_response:c.credential_response}})}catch(a){return $(a)?{data:null,error:a}:{data:null,error:new Xe("Unexpected error in authenticate",a)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},s){if(!t)return{data:null,error:new pn("rpId is required for WebAuthn registration")};try{if(!Ir())return{data:null,error:new Xe("Browser does not support WebAuthn",null)};let{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(u=>{var d;return(d=u.data)===null||d===void 0?void 0:d.all.find(h=>h.factor_type==="webauthn"&&h.friendly_name===e&&h.status==="unverified")}).then(u=>u?this.client.mfa.unenroll({factorId:u?.id}):void 0),{data:null,error:o};let{data:c,error:l}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:i},signal:r},{create:s});return c?this._verify({factorId:a.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:i,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(a){return $(a)?{data:null,error:a}:{data:null,error:new Xe("Unexpected error in register",a)}}}};Bu();var Gm={url:du,storageKey:hu,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:fu,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}};var Ei={},Wu=!1,zs=class n{get jwks(){var e,t;return(t=(e=Ei[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){Ei[this.storageKey]=Object.assign(Object.assign({},Ei[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=Ei[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){Ei[this.storageKey]=Object.assign(Object.assign({},Ei[this.storageKey]),{cachedAt:e})}constructor(e){var t,i,r;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let s=Object.assign(Object.assign({},Gm),e);if(this.storageKey=s.storageKey,this.instanceID=(t=n.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,n.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.instanceID>0&&Ve()){let a=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(a),this.logDebugMessages&&console.trace(a)}if(this.persistSession=s.persistSession,this.autoRefreshToken=s.autoRefreshToken,this.experimental=(i=s.experimental)!==null&&i!==void 0?i:{},this.admin=new Vn({url:s.url,headers:s.headers,fetch:s.fetch,experimental:this.experimental}),this.url=s.url,this.headers=s.headers,this.fetch=Ls(s.fetch),this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,this.throwOnError=s.throwOnError,this.lockAcquireTimeout=s.lockAcquireTimeout,s.lock!=null&&(this.lock=s.lock,Wu||(Wu=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Fs(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(s.storage?this.storage=s.storage:Os()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=_o(this.memoryStorage)),s.userStorage&&(this.userStorage=s.userStorage)):(this.memoryStorage={},this.storage=_o(this.memoryStorage)),Ve()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(r=this.broadcastChannel)===null||r===void 0||r.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),(a.data.event==="TOKEN_REFRESHED"||a.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}s.skipAutoInitialize||this.initialize().catch(a=>{this._debug("#initialize()","error",a)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${As}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();let t=await this.initializePromise,i=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(let r of i)await this._notifyAllSubscribers(r.event,r.session,r.broadcast);return t}async _initialize(){var e;try{let t={},i="none";if(Ve()&&(t=fo(window.location.href),this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce")),Ve()&&this.detectSessionInUrl&&i!=="none"){let{data:r,error:s}=await this._getSessionFromURL(t,i);if(s){if(this._debug("#_initialize()","error detecting session from URL",s),vu(s)){let c=(e=s.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:s}}return{error:s}}let{session:a,redirectType:o}=r;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return $(t)?this._returnResult({error:t}):this._returnResult({error:new Xe("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,r;try{let s=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}},xform:ht}),{data:a,error:o}=s;if(o||!a)return this._returnResult({data:{user:null,session:null},error:o});let c=a.session,l=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(s){if($(s))return this._returnResult({data:{user:null,session:null},error:s});throw s}}async signUp(e){var t,i,r;let s=null;try{let a;if("email"in e){let{email:d,password:h,options:f}=e,p=null,m=null;this.flowType==="pkce"&&([p,m,s]=await this._getCodeChallengeAndMethod()),a=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(f?.emailRedirectTo,s),body:{email:d,password:h,data:(t=f?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:f?.captchaToken},code_challenge:p,code_challenge_method:m},xform:ht})}else if("phone"in e){let{phone:d,password:h,options:f}=e;a=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:h,data:(i=f?.data)!==null&&i!==void 0?i:{},channel:(r=f?.channel)!==null&&r!==void 0?r:"sms",gotrue_meta_security:{captcha_token:f?.captchaToken}},xform:ht})}else throw new Nn("You must provide either an email or phone number and a password");let{data:o,error:c}=a;if(c||!o)return await yt(this.storage,this.storageKey,s),this._returnResult({data:{user:null,session:null},error:c});let l=o.session,u=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:u,session:l},error:null})}catch(a){if(await yt(this.storage,this.storageKey,s),$(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async signInWithPassword(e){try{let t;if("email"in e){let{email:s,password:a,options:o}=e;t=await Y(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:s,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:go})}else if("phone"in e){let{phone:s,password:a,options:o}=e;t=await Y(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:s,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:go})}else throw new Nn("You must provide either an email or phone number and a password");let{data:i,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!i||!i.session||!i.user){let s=new en;return this._returnResult({data:{user:null,session:null},error:s})}return i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),this._returnResult({data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:r})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,i,r,s;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(r=e.options)===null||r===void 0?void 0:r.queryParams,skipBrowserRedirect:(s=e.options)===null||s===void 0?void 0:s.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){let{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,i,r,s,a,o,c,l,u,d,h;let f,p;if("message"in e)f=e.message,p=e.signature;else{let{chain:m,wallet:g,statement:_,options:S}=e,M;if(Ve())if(typeof g=="object")M=g;else{let T=window;if("ethereum"in T&&typeof T.ethereum=="object"&&"request"in T.ethereum&&typeof T.ethereum.request=="function")M=T.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof g!="object"||!S?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");M=g}let O=new URL((t=S?.url)!==null&&t!==void 0?t:window.location.href),b=await M.request({method:"eth_requestAccounts"}).then(T=>T).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!b||b.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");let C=yo(b[0]),P=(i=S?.signInWithEthereum)===null||i===void 0?void 0:i.chainId;if(!P){let T=await M.request({method:"eth_chainId"});P=zu(T)}let A={domain:O.host,address:C,statement:_,uri:O.href,version:"1",chainId:P,nonce:(r=S?.signInWithEthereum)===null||r===void 0?void 0:r.nonce,issuedAt:(a=(s=S?.signInWithEthereum)===null||s===void 0?void 0:s.issuedAt)!==null&&a!==void 0?a:new Date,expirationTime:(o=S?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=S?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=S?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(u=S?.signInWithEthereum)===null||u===void 0?void 0:u.resources};f=Hu(A),p=await M.request({method:"personal_sign",params:[Vu(f),C]})}try{let{data:m,error:g}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:f,signature:p},!((d=e.options)===null||d===void 0)&&d.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:ht});if(g)throw g;if(!m||!m.session||!m.user){let _=new en;return this._returnResult({data:{user:null,session:null},error:_})}return m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("SIGNED_IN",m.session)),this._returnResult({data:Object.assign({},m),error:g})}catch(m){if($(m))return this._returnResult({data:{user:null,session:null},error:m});throw m}}async signInWithSolana(e){var t,i,r,s,a,o,c,l,u,d,h,f;let p,m;if("message"in e)p=e.message,m=e.signature;else{let{chain:g,wallet:_,statement:S,options:M}=e,O;if(Ve())if(typeof _=="object")O=_;else{let C=window;if("solana"in C&&typeof C.solana=="object"&&("signIn"in C.solana&&typeof C.solana.signIn=="function"||"signMessage"in C.solana&&typeof C.solana.signMessage=="function"))O=C.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof _!="object"||!M?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");O=_}let b=new URL((t=M?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in O&&O.signIn){let C=await O.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},M?.signInWithSolana),{version:"1",domain:b.host,uri:b.href}),S?{statement:S}:null)),P;if(Array.isArray(C)&&C[0]&&typeof C[0]=="object")P=C[0];else if(C&&typeof C=="object"&&"signedMessage"in C&&"signature"in C)P=C;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in P&&"signature"in P&&(typeof P.signedMessage=="string"||P.signedMessage instanceof Uint8Array)&&P.signature instanceof Uint8Array)p=typeof P.signedMessage=="string"?P.signedMessage:new TextDecoder().decode(P.signedMessage),m=P.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in O)||typeof O.signMessage!="function"||!("publicKey"in O)||typeof O!="object"||!O.publicKey||!("toBase58"in O.publicKey)||typeof O.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");p=[`${b.host} wants you to sign in with your Solana account:`,O.publicKey.toBase58(),...S?["",S,""]:[""],"Version: 1",`URI: ${b.href}`,`Issued At: ${(r=(i=M?.signInWithSolana)===null||i===void 0?void 0:i.issuedAt)!==null&&r!==void 0?r:new Date().toISOString()}`,...!((s=M?.signInWithSolana)===null||s===void 0)&&s.notBefore?[`Not Before: ${M.signInWithSolana.notBefore}`]:[],...!((a=M?.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${M.signInWithSolana.expirationTime}`]:[],...!((o=M?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${M.signInWithSolana.chainId}`]:[],...!((c=M?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${M.signInWithSolana.nonce}`]:[],...!((l=M?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${M.signInWithSolana.requestId}`]:[],...!((d=(u=M?.signInWithSolana)===null||u===void 0?void 0:u.resources)===null||d===void 0)&&d.length?["Resources:",...M.signInWithSolana.resources.map(P=>`- ${P}`)]:[]].join(`
`);let C=await O.signMessage(new TextEncoder().encode(p),"utf8");if(!C||!(C instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");m=C}}try{let{data:g,error:_}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:p,signature:nn(m)},!((h=e.options)===null||h===void 0)&&h.captchaToken?{gotrue_meta_security:{captcha_token:(f=e.options)===null||f===void 0?void 0:f.captchaToken}}:null),xform:ht});if(_)throw _;if(!g||!g.session||!g.user){let S=new en;return this._returnResult({data:{user:null,session:null},error:S})}return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),this._returnResult({data:Object.assign({},g),error:_})}catch(g){if($(g))return this._returnResult({data:{user:null,session:null},error:g});throw g}}async _exchangeCodeForSession(e,t){let i=t?.flowId!=null,r=i?Pr(t?.flowId):Ve()?Pr(fo(window.location.href)[Qt]):null;i&&!r&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);let{verifier:s,flowId:a}=i&&!r?{verifier:null,flowId:null}:await Tu(this.storage,this.storageKey,r),[o,c]=(s??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Cs;let{data:l,error:u}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:ht});if(await yt(this.storage,this.storageKey,a),u)throw u;if(!l||!l.session||!l.user){let d=new en;return this._returnResult({data:{user:null,session:null,redirectType:null},error:d})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:u})}catch(l){if(await yt(this.storage,this.storageKey,a),$(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{let{options:t,provider:i,token:r,access_token:s,nonce:a}=e,o=await Y(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:r,access_token:s,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:ht}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){let u=new en;return this._returnResult({data:{user:null,session:null},error:u})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,i,r,s,a;let o=null;try{if("email"in e){let{email:c,options:l}=e,u=null,d=null;this.flowType==="pkce"&&([u,d,o]=await this._getCodeChallengeAndMethod());let{error:h}=await Y(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:u,code_challenge_method:d},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:h})}if("phone"in e){let{phone:c,options:l}=e,{data:u,error:d}=await Y(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(r=l?.data)!==null&&r!==void 0?r:{},create_user:(s=l?.shouldCreateUser)!==null&&s!==void 0?s:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:u?.message_id},error:d})}throw new Nn("You must provide either an email or phone number.")}catch(c){if(await yt(this.storage,this.storageKey,o),$(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,i;try{let r,s;"options"in e&&(r=(t=e.options)===null||t===void 0?void 0:t.redirectTo,s=(i=e.options)===null||i===void 0?void 0:i.captchaToken);let{data:a,error:o}=await Y(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:s}}),redirectTo:r,xform:ht});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");let c=a.session,l=a.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(r){if($(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signInWithSSO(e){var t,i,r,s;let a=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,a]=await this._getCodeChallengeAndMethod());let l=await Y(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,a)}),!((i=e?.options)===null||i===void 0)&&i.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:ku});return!((r=l.data)===null||r===void 0)&&r.url&&Ve()&&!(!((s=e.options)===null||s===void 0)&&s.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await yt(this.storage,this.storageKey,a),$(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new Le;let{error:r}=await Y(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if($(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{let i=`${this.url}/resend`;if("email"in e){let{email:r,type:s,options:a}=e,o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());let{error:l}=await Y(this.fetch,"POST",i,{headers:this.headers,body:{email:r,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return l&&await yt(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){let{phone:r,type:s,options:a}=e,{data:o,error:c}=await Y(this.fetch,"POST",i,{headers:this.headers,body:{phone:r,type:s,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new Nn("You must provide either an email or phone number and a type")}catch(i){if(await yt(this.storage,this.storageKey,t),$(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),r=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await r}catch{}})()),r}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){let r=[...this.pendingInLock];await Promise.all(r),this.pendingInLock.splice(0,r.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,t=await $e(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let i=e.expires_at?e.expires_at*1e3-Date.now()<Ts:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i)return{data:{session:await this._hydrateSessionUser(e)},error:null};let{data:r,error:s}=await this._callRefreshToken(e.refresh_token);if(s){let a=await $e(this.storage,this.storageKey);return a&&this._isValidSession(a)&&a.expires_at&&a.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(a)},error:null}):this._returnResult({data:{session:null},error:s})}return this._returnResult({data:{session:r},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){let t=await $e(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Ds()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let t={value:this.suppressGetSessionWarning};e.user=Du(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await Y(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:rn}):await this._useSession(async t=>{var i,r,s;let{data:a,error:o}=t;if(o)throw o;return!(!((i=a.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Le}:await Y(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(s=(r=a.session)===null||r===void 0?void 0:r.access_token)!==null&&s!==void 0?s:void 0,xform:rn})})}catch(t){if($(t))return Ar(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let i=null;try{return await this._useSession(async r=>{let{data:s,error:a}=r;if(a)throw a;if(!s.session)throw new Le;let o=s.session,c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,i]=await this._getCodeChallengeAndMethod());let{data:u,error:d}=await Y(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,i),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:rn});if(d)throw d;return o.user=u.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(r){if(await yt(this.storage,this.storageKey,i),$(r))return this._returnResult({data:{user:null},error:r});throw r}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new Le;let t=Date.now()/1e3,i=t,r=!0,s=null,{payload:a}=Cr(e.access_token);if(a.exp&&(i=a.exp,r=i<=t),r){let{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};s=o}else{let{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});s={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(s),await this._notifyAllSubscribers("SIGNED_IN",s)}return this._returnResult({data:{user:s.user,session:s},error:null})}catch(t){if($(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){let{data:a,error:o}=t;if(o)throw o;e=(i=a.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new Le;let{data:r,error:s}=await this._callRefreshToken(e.refresh_token);return s?this._returnResult({data:{user:null,session:null},error:s}):r?this._returnResult({data:{user:r.user,session:r},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var i;try{if(!Ve())throw new Un("No browser detected.");if(e.error||e.error_description||e.error_code)throw new Un(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Sr("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new Un("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Sr("No code detected.");let{data:M,error:O}=await this._exchangeCodeForSession(e.code,{flowId:e[Qt]});if(O)throw O;let b=new URL(window.location.href);return b.searchParams.delete("code"),b.searchParams.delete(Qt),window.history.replaceState(window.history.state,"",b.toString()),{data:{session:M.session,redirectType:(i=M.redirectType)!==null&&i!==void 0?i:null},error:null}}let{provider_token:r,provider_refresh_token:s,access_token:a,refresh_token:o,expires_in:c,expires_at:l,token_type:u}=e;if(!a||!c||!o||!u)throw new Un("No session defined in URL");let d=Math.round(Date.now()/1e3),h=parseInt(c),f=d+h;l&&(f=parseInt(l));let p=f-d;p*1e3<=Ft&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${h}s`);let m=f-h;d-m>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",m,f,d):d-m<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",m,f,d);let{data:g,error:_}=await this._getUser(a);if(_)throw _;let S={provider_token:r,provider_refresh_token:s,access_token:a,expires_in:h,expires_at:f,refresh_token:o,token_type:u,user:g.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:S,redirectType:e.type},error:null})}catch(r){if($(r))return this._returnResult({data:{session:null,redirectType:null},error:r});throw r}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;let t=Pr(e[Qt]);return t&&await $e(this.storage,Bn(this.storageKey,t))?!0:!!await $e(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var i;let r=async()=>{await this._removeSession()},{data:s,error:a}=t;if(a&&!Ar(a))return e==="local"&&wi(a)&&await r(),this._returnResult({error:a});let o=(i=s.session)===null||i===void 0?void 0:i.access_token,c=null,l=u=>{if(c)throw c.thrown;return u};if(e==="local")try{await r()}catch(u){c={thrown:u}}if(o){let{error:u}=await this.admin.signOut(o,e);if(u&&!(lo(u)&&(u.status===404||u.status===401||u.status===403)||Ar(u)))return l(this._returnResult({error:u}))}return e==="global"&&await r(),l(this._returnResult({error:null}))})}onAuthStateChange(e){let t=wu(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,r;try{let{data:{session:s},error:a}=t;if(a)throw a;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",s)),this._debug("INITIAL_SESSION","callback id",e,"session",s)}catch(s){if(await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",s),uo(s))return;Ar(s)||wi(s)||lo(s)&&(s.code==="refresh_token_not_found"||s.code==="refresh_token_already_used"||s.code==="session_expired")?console.warn(s):console.error(s)}})}async resetPasswordForEmail(e,t={}){let i=null,r=null,s=null;this.flowType==="pkce"&&([i,r,s]=await this._getCodeChallengeAndMethod(!0));try{return await Y(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,s)})}catch(a){if(await yt(this.storage,this.storageKey,s),$(a))return this._returnResult({data:null,error:a});throw a}}async getUserIdentities(){var e;try{let{data:t,error:i}=await this.getUser();if(i)throw i;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let i=null;try{let{data:r,error:s}=await this._useSession(async a=>{var o,c,l,u,d;let{data:h,error:f}=a;if(f)throw f;let{url:p,flowId:m}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return i=m,await Y(this.fetch,"GET",p,{headers:this.headers,jwt:(d=(u=h.session)===null||u===void 0?void 0:u.access_token)!==null&&d!==void 0?d:void 0})});if(s)throw s;return Ve()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(r?.url),this._returnResult({data:{provider:e.provider,url:r?.url,flowId:i},error:null})}catch(r){if($(r))return this._returnResult({data:{provider:e.provider,url:null,flowId:i},error:r});throw r}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var i;try{let{error:r,data:{session:s}}=t;if(r)throw r;let{options:a,provider:o,token:c,access_token:l,nonce:u}=e,d=await Y(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(i=s?.access_token)!==null&&i!==void 0?i:void 0,body:{provider:o,id_token:c,access_token:l,nonce:u,link_identity:!0,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:ht}),{data:h,error:f}=d;return f?this._returnResult({data:{user:null,session:null},error:f}):!h||!h.session||!h.user?this._returnResult({data:{user:null,session:null},error:new en}):(h.session&&(await this._saveSession(h.session),await this._notifyAllSubscribers("USER_UPDATED",h.session)),this._returnResult({data:h,error:f}))}catch(r){if(await yt(this.storage,this.storageKey,null),$(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,r;let{data:s,error:a}=t;if(a)throw a;return await Y(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(r=(i=s.session)===null||i===void 0?void 0:i.access_token)!==null&&r!==void 0?r:void 0})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){let t="#_refreshAccessToken()";this._debug(t,"begin");try{let i=Date.now();return await Mu(async r=>(r>0&&await Eu(200*Math.pow(2,r-1)),this._debug(t,"refreshing attempt",r),await Y(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:ht})),(r,s)=>{let a=200*Math.pow(2,r);return s&&wi(s)&&Date.now()+a-i<Ft})}catch(i){if(this._debug(t,"error",i),$(i))return this._returnResult({data:{session:null,user:null},error:i});throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){let{url:i,flowId:r}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),Ve()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i,flowId:r},error:null}}async _recoverAndRefresh(){var e,t;let i="#_recoverAndRefresh()";this._debug(i,"begin");try{let r=await $e(this.storage,this.storageKey);if(r&&this.userStorage){let a=await $e(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:r.user},await Bt(this.userStorage,this.storageKey+"-user",a)),r.user=(e=a?.user)!==null&&e!==void 0?e:Ds()}else if(r&&!r.user&&!r.user){let a=await $e(this.storage,this.storageKey+"-user");a&&a?.user?(r.user=a.user,await Ze(this.storage,this.storageKey+"-user"),await Bt(this.storage,this.storageKey,r)):r.user=Ds()}if(this._debug(i,"session from storage",r),!this._isValidSession(r)){this._debug(i,"session is not valid"),r!==null&&await this._removeSession();return}let s=((t=r.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<Ts;if(this._debug(i,`session has${s?"":" not"} expired with margin of ${Ts}s`),s){if(this.autoRefreshToken&&r.refresh_token){let{error:a}=await this._callRefreshToken(r.refresh_token);a&&(uo(a)?this._debug(i,"refresh discarded by commit guard",a):this._debug(i,"refresh failed",a))}}else if(r.user&&r.user.__isUserNotAvailableProxy===!0)try{let{data:a,error:o}=await this._getUser(r.access_token);!o&&a?.user?(r.user=a.user,await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)):this._debug(i,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(i,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",r)}catch(r){this._debug(i,"error",r),wi(r)?console.warn(r):console.error(r);return}finally{this._debug(i,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new Le;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;let r="#_callRefreshToken()";this._debug(r,"begin");try{this.refreshingDeferred=new Tr,this.refreshingDeferred.promise.then(void 0,()=>{});let s=await $e(this.storage,this.storageKey),{data:a,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!a.session)throw new Le;let c=await $e(this.storage,this.storageKey);if(s!==null&&(c===null||c.refresh_token!==s.refresh_token)){this._debug(r,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});let h={data:null,error:new Er};return this.refreshingDeferred.resolve(h),h}let u=this._sessionRemovalEpoch;if(await this._saveSession(a.session),this._sessionRemovalEpoch!==u){this._debug(r,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await Ze(this.storage,this.storageKey),this.userStorage&&await Ze(this.userStorage,this.storageKey+"-user");let h={data:null,error:new Er};return this.refreshingDeferred.resolve(h),h}await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);let d={data:a.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(d),d}catch(s){if(this._debug(r,"error",s),$(s)){let a={data:null,error:s};if(!wi(s)){let o=await $e(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(r,"proactive refresh failed, access token still valid \u2014 preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:a,expiresAt:Date.now()+uu},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(s),s}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,i=!0){if(this._pendingInitNotifications!==null&&i){this._pendingInitNotifications.push({event:e,session:t,broadcast:i});return}let r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});let s=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){s.push(c)}});if(await Promise.all(a),s.length>0){for(let o=0;o<s.length;o+=1)console.error(s[o]);throw s[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;let t=Object.assign({},e),i=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!i&&t.user&&await Bt(this.userStorage,this.storageKey+"-user",{user:t.user});let r=Object.assign({},t);delete r.user;let s=mo(r);await Bt(this.storage,this.storageKey,s)}else{let r=mo(t);await Bt(this.storage,this.storageKey,r)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await Ze(this.storage,this.storageKey),await Ru(this.storage,this.storageKey),await Ze(this.storage,this.storageKey+"-user"),this.userStorage&&await Ze(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&Ve()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),Ft);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);let t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let r=Math.floor((i.expires_at*1e3-e)/Ft);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${Ft}ms, refresh threshold is ${xi} ticks`),r<=xi&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof Us)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{let e=Date.now();try{await this._useSession(async t=>{let{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let r=Math.floor((i.expires_at*1e3-e)/Ft);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${Ft}ms, refresh threshold is ${xi} ticks`),r<=xi&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!Ve()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){let r=i?.redirectTo,s=null,a=null,o=null;this.flowType==="pkce"&&([s,a,o]=await this._getCodeChallengeAndMethod(),r=this._maybeAppendFlowIdToRedirect(r,o));let c=[`provider=${encodeURIComponent(t)}`];if(r&&c.push(`redirect_to=${encodeURIComponent(r)}`),i?.scopes&&c.push(`scopes=${encodeURIComponent(i.scopes)}`),s!=null&&a!=null){let l=new URLSearchParams({code_challenge:`${encodeURIComponent(s)}`,code_challenge_method:`${encodeURIComponent(a)}`});c.push(l.toString())}if(i?.queryParams){let l=new URLSearchParams(i.queryParams);c.push(l.toString())}return i?.skipBrowserRedirect&&c.push(`skip_http_redirect=${i.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:Cu(e,t)}async _getCodeChallengeAndMethod(e=!1){return Pu(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var i;let{data:r,error:s}=t;return s?this._returnResult({data:null,error:s}):await Y(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,r;let{data:s,error:a}=t;if(a)return this._returnResult({data:null,error:a});let o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await Y(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(i=s?.session)===null||i===void 0?void 0:i.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((r=c?.totp)===null||r===void 0)&&r.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){let t=async()=>{try{return await this._useSession(async i=>{var r;let{data:s,error:a}=i;if(a)return this._returnResult({data:null,error:a});let o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?Eo(e.webauthn.credential_response):Mo(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await Y(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(r=s?.session)===null||r===void 0?void 0:r.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){let t=async()=>{try{return await this._useSession(async i=>{var r;let{data:s,error:a}=i;if(a)return this._returnResult({data:null,error:a});let o=await Y(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(r=s?.session)===null||r===void 0?void 0:r.access_token});if(o.error)return o;let{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:wo(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:So(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){let{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?this._returnResult({data:null,error:i}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;let{data:{user:t},error:i}=await this.getUser();if(i)return{data:null,error:i};let r={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(let s of(e=t?.factors)!==null&&e!==void 0?e:[])r.all.push(s),s.status==="verified"&&s.factor_type in r&&Array.isArray(r[s.factor_type])&&r[s.factor_type].push(s);return{data:r,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,i,r,s;if(e)try{let{payload:f}=Cr(e),p=null;f.aal&&(p=f.aal);let m=p,{data:{user:g},error:_}=await this.getUser(e);if(_)return this._returnResult({data:null,error:_});((i=(t=g?.factors)===null||t===void 0?void 0:t.filter(O=>O.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(m="aal2");let M=f.amr||[];return{data:{currentLevel:p,nextLevel:m,currentAuthenticationMethods:M},error:null}}catch(f){if($(f))return this._returnResult({data:null,error:f});throw f}let{data:{session:a},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!a)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:c}=Cr(a.access_token),l=null;c.aal&&(l=c.aal);let u=l;((s=(r=a.user.factors)===null||r===void 0?void 0:r.filter(f=>f.status==="verified"))!==null&&s!==void 0?s:[]).length>0&&(u="aal2");let h=c.amr||[];return{data:{currentLevel:l,nextLevel:u,currentAuthenticationMethods:h},error:null}}async _getRecoveryCodesStatus(){Si(this.experimental);try{return await this._useSession(async e=>{var t;let{data:i,error:r}=e;if(r)return this._returnResult({data:null,error:r});let{data:s,error:a}=await Y(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:s,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Si(this.experimental);try{return await this._useSession(async t=>{var i;let{data:r,error:s}=t;if(s)return this._returnResult({data:null,error:s});let{data:a,error:o}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:a,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){Si(this.experimental);let t=async()=>{try{return await this._useSession(async i=>{var r;let{data:s,error:a}=i;if(a)return this._returnResult({data:null,error:a});let{data:o,error:c}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(r=s?.session)===null||r===void 0?void 0:r.access_token});if(c)return this._returnResult({data:null,error:c});let l=Object.assign({expires_at:Is(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){Si(this.experimental);try{return await this._useSession(async e=>{var t;let{data:i,error:r}=e;if(r)return this._returnResult({data:null,error:r});let{data:s,error:a}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:s,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Si(this.experimental);try{return await this._useSession(async e=>{var t;let{data:i,error:r}=e;if(r)return this._returnResult({data:null,error:r});let{data:s,error:a}=await Y(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:s,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{let{data:{session:i},error:r}=t;return r?this._returnResult({data:null,error:r}):i?await Y(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:i.access_token,xform:s=>({data:s,error:null})}):this._returnResult({data:null,error:new Le})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async i=>{let{data:{session:r},error:s}=i;if(s)return this._returnResult({data:null,error:s});if(!r)return this._returnResult({data:null,error:new Le});let a=await Y(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&Ve()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}}async _denyAuthorization(e,t){try{return await this._useSession(async i=>{let{data:{session:r},error:s}=i;if(s)return this._returnResult({data:null,error:s});if(!r)return this._returnResult({data:null,error:new Le});let a=await Y(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&Ve()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:t},error:i}=e;return i?this._returnResult({data:null,error:i}):t?await Y(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:r=>({data:r,error:null})}):this._returnResult({data:null,error:new Le})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{let{data:{session:i},error:r}=t;return r?this._returnResult({data:null,error:r}):i?(await Y(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:i.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new Le})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(o=>o.kid===e);if(i)return i;let r=Date.now();if(i=this.jwks.keys.find(o=>o.kid===e),i&&this.jwks_cached_at+gu>r)return i;let{data:s,error:a}=await Y(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!s.keys||s.keys.length===0||(this.jwks=s,this.jwks_cached_at=r,i=s.keys.find(o=>o.kid===e),!i)?null:i}async getClaims(e,t={}){try{let i=e;if(!i){let{data:f,error:p}=await this.getSession();if(p||!f.session)return this._returnResult({data:null,error:p});i=f.session.access_token}let{header:r,payload:s,signature:a,raw:{header:o,payload:c}}=Cr(i);if(!t?.allowExpired)try{Ou(s.exp)}catch(f){throw new tn(f instanceof Error?f.message:"JWT validation failed")}let l=!r.alg||r.alg.startsWith("HS")||!r.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){let{error:f}=await this.getUser(i);if(f)throw f;return{data:{claims:s,header:r,signature:a},error:null}}let u=Lu(r.alg),d=await crypto.subtle.importKey("jwk",l,u,!0,["verify"]);if(!await crypto.subtle.verify(u,d,a,xu(`${o}.${c}`)))throw new tn("Invalid JWT signature");return{data:{claims:s,header:r,signature:a},error:null}}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}}async signInWithPasskey(e){var t,i,r,s;try{if(!Ir())return this._returnResult({data:null,error:new Xe("Browser does not support WebAuthn",null)});let{data:a,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!a)return this._returnResult({data:null,error:o});let c=So(a.options),l=(r=(i=e?.options)===null||i===void 0?void 0:i.signal)!==null&&r!==void 0?r:Bs.createNewAbortSignal(),{data:u,error:d}=await To({publicKey:c,signal:l,mediation:(s=e?.options)===null||s===void 0?void 0:s.mediation});if(d||!u)return this._returnResult({data:null,error:d??new Xe("WebAuthn ceremony failed",null)});let h=Mo(u);return this._verifyPasskeyAuthentication({challengeId:a.challenge_id,credential:h})}catch(a){if($(a))return this._returnResult({data:null,error:a});throw a}}async registerPasskey(e){var t,i;try{if(!Ir())return this._returnResult({data:null,error:new Xe("Browser does not support WebAuthn",null)});let{data:r,error:s}=await this._startPasskeyRegistration();if(s||!r)return this._returnResult({data:null,error:s});let a=wo(r.options),o=(i=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&i!==void 0?i:Bs.createNewAbortSignal(),{data:c,error:l}=await Ao({publicKey:a,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new Xe("WebAuthn ceremony failed",null)});let u=Eo(c);return this._verifyPasskeyRegistration({challengeId:r.challenge_id,credential:u})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{let{data:{session:t},error:i}=e;if(i)return this._returnResult({data:null,error:i});if(!t)return this._returnResult({data:null,error:new Le});let{data:r,error:s}=await Y(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return s?this._returnResult({data:null,error:s}):this._returnResult({data:r,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{let{data:{session:i},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!i)return this._returnResult({data:null,error:new Le});let{data:s,error:a}=await Y(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:i.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:s,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{let{data:i,error:r}=await Y(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return r?this._returnResult({data:null,error:r}):this._returnResult({data:i,error:null})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}}async _verifyPasskeyAuthentication(e){try{let{data:t,error:i}=await Y(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:ht});return i?this._returnResult({data:null,error:i}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{let{data:{session:t},error:i}=e;if(i)return this._returnResult({data:null,error:i});if(!t)return this._returnResult({data:null,error:new Le});let{data:r,error:s}=await Y(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:a=>({data:a,error:null})});return s?this._returnResult({data:null,error:s}):this._returnResult({data:r,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{let{data:{session:i},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!i)return this._returnResult({data:null,error:new Le});let{data:s,error:a}=await Y(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:i.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:s,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{let{data:{session:i},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!i)return this._returnResult({data:null,error:new Le});let{error:s}=await Y(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:i.access_token,noResolveJson:!0});return s?this._returnResult({data:null,error:s}):this._returnResult({data:null,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}};zs.nextInstanceID={};var Ro=zs;var $m=Ro,Co=$m;var Wm="2.120.1";function Or(n){"@babel/helpers - typeof";return Or=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Or(n)}function qm(n,e){if(Or(n)!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var i=t.call(n,e||"default");if(Or(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function jm(n){var e=qm(n,"string");return Or(e)=="symbol"?e:e+""}function Xm(n,e,t){return(e=jm(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function qu(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);e&&(i=i.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),t.push.apply(t,i)}return t}function Ee(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?qu(Object(t),!0).forEach(function(i){Xm(n,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):qu(Object(t)).forEach(function(i){Object.defineProperty(n,i,Object.getOwnPropertyDescriptor(t,i))})}return n}function Mi(n){return typeof n=="string"&&n.length>0?n:void 0}function Jm(n){return typeof n.EdgeRuntime=="object"&&n.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:Mi(n.SUPABASE_VERSION)}:typeof n.Netlify<"u"?{platform:"netlify-edge"}:{}}function Km(n){var e;let t=n==null||(e=n.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Zu(n=globalThis){var e;return((e=n.navigator)===null||e===void 0?void 0:e.userAgent)==="Cloudflare-Workers"}function Ym(n=globalThis){var e,t,i,r,s;let a=Mi((e=n.navigator)===null||e===void 0?void 0:e.userAgent);if(Zu(n))return{platform:"cloudflare-workers"};if(typeof n.Deno<"u"){var o;return Ee(Ee({},Jm(n)),{},{runtime:"deno",runtimeVersion:Mi((o=n.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof n.Bun<"u")return{runtime:"bun",runtimeVersion:Mi(n.Bun.version)};if(typeof n.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=n.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof n.document<"u"||typeof n.WorkerGlobalScope<"u")return Ee({platform:"browser"},Km(a));let c=(i=n.process)===null||i===void 0?void 0:i.versions,l=Mi(c?.electron);return Ee({runtime:"node",runtimeVersion:(r=Mi((s=n.process)===null||s===void 0?void 0:s.version))===null||r===void 0?void 0:r.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function Zm(n){return[["platform",n.platform],["platform-version",n.platformVersion],["runtime",n.runtime],["runtime-version",n.runtimeVersion],["framework",n.framework],["framework-version",n.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}var Lo="X-Client-Info",Qm={[Lo]:[`supabase-js/${Wm}`,...Zm(Ym())].join("; ")},eg={headers:Qm},tg={schema:"public"},ng={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},ig={},rg={enabled:!1,respectSamplingDecision:!0};function sg(n){if(!n||typeof n!="string")return null;let e=n.split("-");if(e.length!==4)return null;let[t,i,r,s]=e;if(t.length!==2||i.length!==32||r.length!==16||s.length!==2)return null;let a=/^[0-9a-f]+$/i;return!a.test(t)||!a.test(i)||!a.test(r)||!a.test(s)||i==="00000000000000000000000000000000"||r==="0000000000000000"?null:{version:t,traceId:i,parentId:r,traceFlags:s,isSampled:(parseInt(s,16)&1)===1}}function ag(n,e){if(!n||!e||e.length===0)return!1;let t;if(n instanceof URL)t=n;else try{t=new URL(n)}catch{return!1}for(let i of e)try{if(typeof i=="string"){if(og(t.hostname,i))return!0}else if(i instanceof RegExp){if(i.test(t.hostname))return!0}else if(typeof i=="function"&&i(t))return!0}catch{continue}return!1}function og(n,e){if(e===n)return!0;if(e.startsWith("*.")){let t=e.slice(2);if(n.endsWith(t)&&(n===t||n.endsWith("."+t)))return!0}return!1}function cg(n){let e=[];try{let t=new URL(n);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}var Oo=n=>{let e=n??((...t)=>fetch(...t));return Zu()?(t,i)=>{var r;let s=new Headers((r=i?.headers)!==null&&r!==void 0?r:t instanceof Request?t.headers:void 0);return s.has("Accept-Encoding")||s.set("Accept-Encoding","gzip"),e(t,Ee(Ee({},i),{},{headers:s}))}:(...t)=>e(...t)},lg=()=>Headers,Qu=n=>n.startsWith("sb_publishable_")||n.startsWith("sb_secret_"),ug="sb_temp_",ju=new Set,dg=n=>{var e,t;if(!n.startsWith("sb_")||Qu(n)||n.startsWith(ug))return;let i=(e=(t=n.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";ju.has(i)||(ju.add(i),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Po=(n,e,t,i,r,s)=>{let a=Oo(i),o=lg(),c=r?.enabled===!0,l=r?.respectSamplingDecision!==!1,u=c?cg(e):null,d=!(s?.omitApiKeyAsBearer&&Qu(n));return async(h,f)=>{let p=await t(),m=new o(f?.headers);if(m.has("apikey")||m.set("apikey",n),!m.has("Authorization")){let g=p??(d?n:null);g&&m.set("Authorization",`Bearer ${g}`)}if(u){let g=hg(h,u,l);g&&(g.traceparent&&!m.has("traceparent")&&m.set("traceparent",g.traceparent),g.tracestate&&!m.has("tracestate")&&m.set("tracestate",g.tracestate),g.baggage&&!m.has("baggage")&&m.set("baggage",g.baggage))}return a(h,Ee(Ee({},f),{},{headers:m}))}},Xu=!1,Ju=!1;function hg(n,e,t){let i=Ml();if(!i)return Xu||(Xu=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!ag(typeof n=="string"||n instanceof URL?n:n.url,e))return null;let r=i();if(!r||!r.traceparent){var s;if(!(r==null||(s=r.carrierKeys)===null||s===void 0)&&s.length&&!Ju){Ju=!0;let a=r.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${r.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+a)}return null}if(t){let a=sg(r.traceparent);if(a&&!a.isSampled)return{traceparent:r.traceparent}}return r}function Ku(n){return typeof n=="boolean"?{enabled:n}:n}function fg(n){return n.endsWith("/")?n:n+"/"}var Yu=!1;function pg(n){Yu||typeof n!="object"||n===null||!("schema"in n)||n.schema===void 0||(Yu=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}var Io=n=>n.toLowerCase()===Lo.toLowerCase(),mg=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function gg(n){return n.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function vg(n){let e=new Set;for(let t of n.split(";").slice(1)){let i=t.split("=")[0].trim().toLowerCase();i&&e.add(i)}return e}function _g(n,e,t){var i,r;let s=Object.entries(t);if(s.length===0)return n;let a=Object.keys(e??{}).reverse().find(Io),o=Object.keys(n).reverse().find(Io),c=String((i=(r=a!==void 0?e?.[a]:void 0)!==null&&r!==void 0?r:o!==void 0?n[o]:void 0)!==null&&i!==void 0?i:""),l=vg(c);for(let[d,h]of s){if(!/^[A-Za-z0-9_-]+$/.test(d))throw new Error(`Invalid global.clientInfo key "${d}": expected only letters, numbers, underscores or hyphens.`);if(mg.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": this parameter is reserved by the SDK.`);if(l.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": the X-Client-Info header already has this parameter.`);if(typeof h!="string"||h.trim()==="")throw new Error(`Invalid global.clientInfo value for "${d}": must be a non-empty string.`);l.add(d.toLowerCase()),c+=`; ${d}=${gg(h.trim())}`}let u={};for(let[d,h]of Object.entries(n))Io(d)||(u[d]=h);return u[Lo]=c,u}function yg(n,e){var t,i,r,s,a,o,c;let{db:l,auth:u,realtime:d,global:h}=n,{db:f,auth:p,realtime:m,global:g}=e,_=Ku(n.tracePropagation),S=Ku(e.tracePropagation),M={db:Ee(Ee({},f),l),auth:Ee(Ee({},p),u),realtime:Ee(Ee({},m),d),storage:{},global:Ee(Ee(Ee({},g),h),{},{headers:_g(Ee(Ee({},(t=g?.headers)!==null&&t!==void 0?t:{}),(i=h?.headers)!==null&&i!==void 0?i:{}),h?.headers,(r=h?.clientInfo)!==null&&r!==void 0?r:{})}),tracePropagation:{enabled:(s=(a=_?.enabled)!==null&&a!==void 0?a:S?.enabled)!==null&&s!==void 0?s:!1,respectSamplingDecision:(o=(c=_?.respectSamplingDecision)!==null&&c!==void 0?c:S?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return n.accessToken?M.accessToken=n.accessToken:delete M.accessToken,M}function bg(n){let e=n?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(fg(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var xg=class extends Co{constructor(n){super(n)}},wg=class{constructor(n,e,t){var i,r;this.supabaseUrl=n,this.supabaseKey=e;let s=bg(n);if(!e)throw new Error("supabaseKey is required.");dg(e),pg(t),this.realtimeUrl=new URL("realtime/v1",s),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",s),this.storageUrl=new URL("storage/v1",s),this.functionsUrl=new URL("functions/v1",s);let a=`sb-${s.hostname.split(".")[0]}-auth-token`,o={db:tg,realtime:ig,auth:Ee(Ee({},ng),{},{storageKey:a}),global:eg,tracePropagation:rg},c=yg(t??{},o);if(this.settings=c,this.storageKey=(i=c.auth.storageKey)!==null&&i!==void 0?i:"",this.headers=(r=c.global.headers)!==null&&r!==void 0?r:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(u,d)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(d)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,Oo(c.global.fetch))}this.fetch=Po(e,n,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Po(e,n,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(Ee({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(u=>this.realtime.setAuth(u)).catch(u=>console.warn("Failed to set initial Realtime auth token:",u)),this.rest=new kl(new URL("rest/v1",s).href,{headers:this.headers,schema:c.db.schema,fetch:Oo(c.global.fetch),wrapFetch:u=>Po(e,n,this._getSessionToken.bind(this),u,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new lu(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new ur(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(n,e){return this.rest.from(n,e)}schema(n){return this.rest.schema(n)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(n,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(n,e,t)}channel(n,e={config:{}}){return this.realtime.channel(n,e)}getChannels(){return this.realtime.getChannels()}removeChannel(n){return this.realtime.removeChannel(n)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var n=this,e,t;if(n.accessToken)return await n.accessToken();let{data:i}=await n.auth.getSession();return(e=(t=i.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var n=this,e;return(e=await n._getSessionToken())!==null&&e!==void 0?e:n.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:n,persistSession:e,detectSessionInUrl:t,storage:i,userStorage:r,storageKey:s,flowType:a,lock:o,debug:c,throwOnError:l,experimental:u,lockAcquireTimeout:d,skipAutoInitialize:h},f,p){let m={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new xg({url:this.authUrl.href,headers:Ee(Ee({},m),f),storageKey:s,autoRefreshToken:n,persistSession:e,detectSessionInUrl:t,storage:i,userStorage:r,flowType:a,lock:o,debug:c,throwOnError:l,experimental:u,fetch:p,lockAcquireTimeout:d,skipAutoInitialize:h,hasCustomAuthorizationHeader:Object.keys(this.headers).some(g=>g.toLowerCase()==="authorization")})}_initRealtimeClient(n){return new gi(this.realtimeUrl.href,Ee(Ee({},n),{},{params:Ee(Ee({},{apikey:this.supabaseKey}),n?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((n,e)=>{this._handleTokenChanged(n,"CLIENT",e?.access_token)})}_handleTokenChanged(n,e,t){(n==="TOKEN_REFRESHED"||n==="SIGNED_IN"||n==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):n==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}},ed=(n,e,t)=>new wg(n,e,t);function Sg(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;let n=globalThis.process;if(!n)return!1;let e=n.version;if(e==null)return!1;let t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}Sg()&&console.warn("\u26A0\uFE0F  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");var td=n=>{try{return Number(JSON.parse(n)?.expires_at)||0}catch{return 0}};function nd(n=()=>globalThis.localStorage){let e=new Map,t=new Set,i=new Map,r=s=>{try{let a=n().getItem(s);return a!==null&&i.get(s)===a?null:a}catch{return null}};return{getItem(s){let a=r(s),o=e.get(s)??null;return o===null||a===o?a:a===null?t.has(s)?o:null:td(o)>td(a)?o:a},setItem(s,a){e.set(s,a),i.delete(s);try{n().setItem(s,a)}catch(o){console.warn("sess\xE3o: o aparelho n\xE3o gravou",o.name)}r(s)===a?t.delete(s):t.add(s)},removeItem(s){e.delete(s),t.delete(s);try{n().removeItem(s)}catch{}let a=r(s);a!==null&&i.set(s,a)}}}var Gn="https://jdksltwgedhyywzqpvmi.supabase.co",Vs="sb_publishable_GPcgrJVQbK5eb-ffZnZjTA_xDQGkevk";var No=!!(Gn&&Vs),Eg=document.documentElement.dataset.sessao||"birdisle-sessao",oe=No?ed(Gn,Vs,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1,storageKey:Eg,storage:nd()},realtime:{params:{eventsPerSecond:10}}}):null,Mg={FORA_DE_ILHA:"Entre no jogo e fique em cima de uma ilha sua.","Could not find the function":"O servidor ainda n\xE3o tem essa fun\xE7\xE3o. Falta aplicar a atualiza\xE7\xE3o dele.",NICK_TAMANHO:"O nickname precisa ter de 3 a 16 caracteres.",NICK_CARACTERES:"Use s\xF3 letras, n\xFAmeros e _ no nickname.",NICK_RESERVADO:"Esse nickname n\xE3o pode ser usado.",NICK_EM_USO:"Esse nickname j\xE1 \xE9 de outro jogador.",SEM_LOGIN:"Sua sess\xE3o expirou. Entre de novo.",SEM_PERFIL:"Seu perfil ainda n\xE3o foi criado.",SEM_PERMISSAO:"Sem permiss\xE3o para isso.",EMERGENCIA:"O jogo est\xE1 em modo de emerg\xEAncia. Tente mais tarde.",BANIDO:"Sua conta est\xE1 bloqueada.",DROP_ESGOTADO:"Esse drop j\xE1 acabou.",DROP_EXPIRADO:"Esse drop expirou.",DROP_JA_RESGATADO:"Voc\xEA j\xE1 pegou esse drop.",DROP_INEXISTENTE:"Esse drop n\xE3o existe mais.",SKIN_ESGOTADA:"Todas as unidades dessa skin j\xE1 foram entregues.",SKIN_INEXISTENTE:"Skin ID n\xE3o encontrado.",SKIN_SO_DIRETA:"Essa skin \xE9 exclusiva: envie direto para o jogador.",SKIN_JA_TEM:"J\xE1 tem! \xC9 um por jogador.",SKIN_NAO_E_SUA:"Essa skin n\xE3o \xE9 sua.",BETA_SEM_CONFIG:"O servidor ainda n\xE3o tem o controle da beta.",TAG_INEXISTENTE:"Tag n\xE3o encontrada.",BIRD_ID_INEXISTENTE:"Bird ID n\xE3o encontrado.",SALA_INEXISTENTE:"Sala n\xE3o encontrada.",SALA_EM_USO:"Esse c\xF3digo de sala j\xE1 est\xE1 em uso.",TICKET_INVALIDO:"Entrada na sala n\xE3o confirmada pelo servidor.",COMPETICAO_FECHADA:"Essa competi\xE7\xE3o n\xE3o est\xE1 aberta.",ESCALA_INVALIDA:"A escala precisa ficar entre 1 e 1000.",VELOCIDADE_INVALIDA:"A velocidade precisa ficar entre 0,1 e 10.",ACAO_INVALIDA:"Essa a\xE7\xE3o n\xE3o pode ser agendada.",EMOTE_INVALIDO:"Esse emote n\xE3o existe.",TORNEIO_ABERTO:"J\xE1 tem uma competi\xE7\xE3o acontecendo. Encerre essa antes.",QUIZ_ABERTO:"J\xE1 tem um quiz no ar. Espere ele acabar.",QUIZ_INVALIDO:"Confira a pergunta e as respostas do quiz: elas precisam ser diferentes.",QUIZ_JA_RESPONDEU:"Voc\xEA j\xE1 respondeu esse quiz.",QUIZ_ENCERRADO:"Esse quiz j\xE1 acabou.",PACOTE_INVALIDO:"Esse pacote n\xE3o existe.",PAGAMENTO_DESLIGADO:"A venda de gemas ainda n\xE3o est\xE1 ligada.",CODIGO_INVALIDO:"Esse c\xF3digo n\xE3o existe. Confira as letras e os n\xFAmeros.",CODIGO_USADO:"Esse c\xF3digo j\xE1 foi usado.",MUITAS_TENTATIVAS:"Muitos c\xF3digos errados. Tente de novo daqui a uma hora.",PAGAMENTO_FORA:"O pagamento n\xE3o abriu. Tente de novo daqui a pouco.",MUITOS_PEDIDOS:"Muitos pedidos seguidos. Tente de novo daqui a uma hora.",JOGO_FECHADO:"O seu jogo fechou. Tente de novo em alguns segundos.",JOGO_SEM_RESPOSTA:"O jogo n\xE3o respondeu. Veja se ele continua aberto.",MUSICA_SEM_CONFIRMACAO:"Marque que o seu amigo fez a m\xFAsica do zero e deixou tocar no jogo.",MUSICA_DADOS:"Confira o nome da m\xFAsica e o nome de quem fez.",MUSICA_SEM_ARQUIVO:"O arquivo n\xE3o chegou ao servidor. Tente salvar de novo.","exceeded the maximum":"O arquivo \xE9 grande demais. O limite \xE9 20 MB.","mime type":"O arquivo precisa ser um MP3.","Bucket not found":"O servidor ainda n\xE3o guarda m\xFAsicas. Falta aplicar a atualiza\xE7\xE3o dele.",PRESET_MUDOU:"Este preset foi mudado em outro aparelho depois que voc\xEA abriu. Aperte Descartar mudan\xE7as para ver o novo.",PRESET_DADOS:"O servidor n\xE3o aceitou este preset. Confira o nome dele.",PRESET_MUITOS:"J\xE1 s\xE3o 50 presets. Apague um para salvar outro.",FAIXA_INVALIDA:"Essa m\xFAsica n\xE3o existe no jogo.",CLIMA_INVALIDO:"O servidor ainda n\xE3o aceita esse clima. Falta aplicar a atualiza\xE7\xE3o dele.",TAG_ID_INVALIDO:"O id da tag s\xF3 pode ter letras min\xFAsculas, n\xFAmeros e _ (de 2 a 30).",SKIN_ID_INVALIDO:"O id da skin s\xF3 pode ter letras min\xFAsculas, n\xFAmeros e _ (de 3 a 40).",DATA_NO_PASSADO:"Essa hora j\xE1 passou. Escolha uma hora no futuro.",VALOR_INVALIDO:"Esse valor passa do limite permitido.",TAG_SO_DO_CARGO:"A tag MOD vem com o cargo. Use Tornar mod, na aba Jogadores.",JA_E_OWNER:"Essa conta j\xE1 \xE9 Owner.",ALVO_PROTEGIDO:"Voc\xEA n\xE3o pode tirar o Owner, outro Mod ou voc\xEA mesmo.",ESPERE_ANUNCIO:"Espere 15 segundos entre um an\xFAncio e outro.",ANUNCIO_VAZIO:"Escreva a mensagem do an\xFAncio.",NAO_PODE_SE_BANIR:"Voc\xEA n\xE3o pode banir a sua pr\xF3pria conta.","duplicate key":"J\xE1 existe um com esse nome. Escolha outro.","out of range":"Um dos n\xFAmeros \xE9 grande demais.","invalid input syntax":"Um dos campos est\xE1 com um valor que n\xE3o serve. Confira os n\xFAmeros.","permission denied for":"Sua conta n\xE3o est\xE1 conectada. Entre de novo no Perfil.",JWT:"Sua sess\xE3o expirou. Entre de novo no Perfil.",SEM_PEIXES:"Faltam peixes para isso.",LIMITE_CABANA_ILHA:"Voc\xEA j\xE1 tem uma cabana nesta ilha.",LIMITE:"Voc\xEA j\xE1 chegou ao limite dessa constru\xE7\xE3o.",FORA_DA_ILHA:"Construa em cima de uma ilha.",REGIAO_BLOQUEADA:"Essa regi\xE3o ainda est\xE1 fechada para voc\xEA.",REGIAO_FECHADA:"Essa regi\xE3o ainda n\xE3o pode ser aberta.",AMIZADE_INSUFICIENTE:"Complete a amizade exigida antes de abrir essa regi\xE3o.",REGIAO_INEXISTENTE:"Regi\xE3o desconhecida.",POSICAO_INVALIDA:"Posi\xE7\xE3o inv\xE1lida.",TIPO_INVALIDO:"Essa constru\xE7\xE3o n\xE3o existe.",NAO_ENCONTRADA:"Essa constru\xE7\xE3o n\xE3o existe mais.",NAO_MELHORAVEL:"S\xF3 a cabana pode ser melhorada.",JA_MELHORADA:"Essa cabana j\xE1 est\xE1 no n\xEDvel m\xE1ximo.",BAU_CHEIO:"O ba\xFA est\xE1 cheio.",NAO_E_BAU:"Isso n\xE3o \xE9 um ba\xFA.",NAO_E_FOGUEIRA:"Precisa de uma fogueira sua para cozinhar.",PEIXE_INDISPONIVEL:"Esse peixe n\xE3o est\xE1 mais na sua mochila.",ITEM_INVALIDO:"Item desconhecido.",NADA_A_VENDER:"Nada para vender.",NADA_PARA_GUARDAR:"Escolha o que guardar.",NADA_PARA_RETIRAR:"Escolha o que retirar.",PEDIDO_OBRIGATORIO:"Pedido sem identifica\xE7\xE3o. Tente de novo.",PEDIDO_INVALIDO:"Pedido repetido de outra a\xE7\xE3o. Tente de novo.",RPC_DESCONHECIDA:"A\xE7\xE3o desconhecida.",DADOS_GRANDES:"Dados grandes demais para salvar.",PROGRESSO_INVALIDO:"Progresso inv\xE1lido.",CUSTO_INVALIDO:"Custo inv\xE1lido na configura\xE7\xE3o do servidor.",LISTA_GRANDE:"Escolha menos peixes de uma vez.",MUNDO_SEM_CONFIG:"O servidor ainda n\xE3o tem a troca de mundo.","function public.admin_mundo":"O servidor ainda n\xE3o tem a troca de mundo.",VIDEO_SEM_CONFIRMACAO:"Marque que o v\xEDdeo \xE9 original ou que voc\xEA tem permiss\xE3o para usar.",VIDEO_DADOS:"O v\xEDdeo precisa ter de 5 segundos a 5 minutos.",VIDEO_SEM_ARQUIVO:"O v\xEDdeo n\xE3o chegou ao servidor. Envie de novo.",FILME_NO_AR:"O filme j\xE1 est\xE1 passando.",FILME_INVALIDO:"A dura\xE7\xE3o do filme n\xE3o \xE9 v\xE1lida.",PENDENTE:"Sem conex\xE3o: vamos tentar de novo sozinhos.","Invalid login credentials":"E-mail ou senha errados.","Email not confirmed":"Confirme seu e-mail pelo link que enviamos antes de entrar.",EMAIL_EM_USO:"Esse e-mail j\xE1 tem conta. Use ENTRAR.","User already registered":"Esse e-mail j\xE1 tem conta. Use ENTRAR.","Password should be":"A senha precisa ter pelo menos 6 caracteres.","not authorized":"O servidor n\xE3o conseguiu mandar o e-mail de confirma\xE7\xE3o. Avise quem te convidou.","sending confirmation email":"O servidor n\xE3o conseguiu mandar o e-mail de confirma\xE7\xE3o. Avise quem te convidou.","Unable to validate email":"Esse e-mail n\xE3o parece v\xE1lido.","invalid format":"Esse e-mail n\xE3o parece v\xE1lido.","rate limit":"Muitas tentativas. Espere um pouco e tente de novo."},Gs=n=>n?.name==="AuthRetryableFetchError"||/Failed to fetch|NetworkError|fetch failed|Load failed/i.test(String(n?.message||n||""));function We(n){if(n?.texto)return n.texto;let e=String(n?.message||n||"");for(let[t,i]of Object.entries(Mg))if(e.includes(t))return i;return Gs(n)?"Sem conex\xE3o com o servidor. Confira a internet.":"Algo deu errado no servidor. Tente de novo."}async function G(n,e={}){if(!oe)throw new Error("SERVIDOR_NAO_CONFIGURADO");let{data:t,error:i}=await oe.rpc(n,e);if(i)throw new Error(i.message||i.code);return t}async function Uo(){if(!oe)return null;let{data:n,error:e}=await oe.auth.getSession();if(!n.session&&e&&Gs(e))throw e;return n.session||null}var $s=()=>oe?.auth.signOut({scope:"local"}),Ag=()=>fetch(Gn+"/auth/v1/health",{mode:"no-cors",cache:"no-store"}).then(()=>!0,()=>!1);async function Tg({access_token:n,refresh_token:e}){let{data:t,error:i}=await oe.auth.setSession({access_token:n,refresh_token:e});if(i&&Gs(i))throw i;return t.session||null}async function ko(n,e){if(!oe)throw new Error("SERVIDOR_NAO_CONFIGURADO");let{data:t,error:i}=await oe.auth.signInWithPassword({email:n,password:e});if(i)throw i;return t.session}async function Rg(n,e){if(!oe)throw new Error("SERVIDOR_NAO_CONFIGURADO");let{data:t,error:i}=await oe.auth.signUp({email:n,password:e});if(i)throw i;if(t.user&&Array.isArray(t.user.identities)&&t.user.identities.length===0)throw new Error("EMAIL_EM_USO");return t.session}async function Cg(){try{await G("sair_online")}catch{}Vo(),Dr?.sair(),oe&&await oe.auth.signOut({scope:"local"})}function Fo(n){return oe?.auth.onAuthStateChange((e,t)=>n(t))}var Pg=(n,e)=>G(n,e),Bo=()=>G("meu_perfil"),Ig=n=>G("criar_perfil",{p_nick:n}),Og=n=>G("alterar_nick",{p_nick:n}),Lg=n=>G("equipar_skin",{p_instancia:n}),Dg=n=>G("equipar_tag",{p_tag:n}),Ng=(n,e)=>G("salvar_progresso",{p_progresso:n,p_estatisticas:e}),Ug=n=>G("batida",{p_sala:n||null});async function kg({soAparelho:n=!1}={}){let e=(await oe.auth.getSession()).data.session?.user?.id;if(!e)return null;let{data:t,error:i}=await oe.from("player_state").select(n?"aparelho:progresso->aparelho":"progresso").eq("user_id",e).limit(1);if(i)throw i;return t?.[0]||null}var Fg=()=>G("recompensa_diaria"),Bg=()=>G("gemas_diaria"),zg=(n,e)=>G("responder_quiz",{p_quiz:n,p_opcao:e});async function Vg(n){let e=await G("resgatar_gift_card",{p_codigo:n});if(!e?.ganhou)throw new Error(e?.erro||"CODIGO_INVALIDO");return e.ganhou}async function Hg(n){let{data:e,error:t}=await oe.functions.invoke("gemas",{body:{pacote:n}}),i=e?.url;if(t||!/^https:\/\/([a-z0-9-]+\.)*(pagbank\.com\.br|pagseguro\.uol\.com\.br|pagseguro\.com(\.br)?)\//.test(i||""))throw new Error(e?.erro||"PAGAMENTO_FORA");return i}var Gg=n=>G("reportar_conquista",{p_conquista:n}),$g=n=>G("resgatar_drop",{p_drop:n}),Wg=n=>G("inscrever_competicao",{p_comp:n});async function qg(){let{data:n,error:e}=await oe.from("competicoes").select("id,nome,descricao,estado,termina_em,recompensas").eq("estado","aberta").order("id",{ascending:!1});if(e)throw e;return n}var id=!1;async function jg({incluirBau:n=!1}={}){if(!oe)return null;let e=(await oe.auth.getSession()).data.session?.user?.id;if(!e)return null;if(!id){let r=oe.from("capturas").select("id,peixe_id,tamanho_cm,em,bau").eq("user_id",e).is("consumida_em",null);n||(r=r.is("bau",null));let{data:s,error:a}=await r.order("id",{ascending:!0}).limit(5e3);if(!a)return s;if(!/consumida_em|bau|42703|does not exist/i.test(String(a.message||a.code)))throw a;id=!0}let{data:t,error:i}=await oe.from("capturas").select("id,peixe_id,tamanho_cm,em").eq("user_id",e).order("id",{ascending:!0}).limit(5e3);if(i)throw i;return t}var sd=new Set(["economia_tabela","vender_peixes","vender_todos","vender_assados","construir","mover_construcao","melhorar_construcao","minhas_construcoes","minerar","cortar_arvore","bau_guardar","bau_retirar","conteudo_bau","cozinhar","comer","desbloquear_regiao","salvar_progresso_v2","premiar_missao","premiar_voo","premiar_tesouro","admin_dar_recursos","loja_estado","comprar_item","vestir_itens","minhas_varas","fabricar_vara","usar_vara"]);function Xg(n,e={}){return sd.has(n)?G(n,e):Promise.reject(new Error("RPC_DESCONHECIDA:"+n))}var Jg=()=>G("economia_tabela"),Kg=()=>G("minhas_construcoes"),Yg=n=>G("conteudo_bau",{p_bau:n}),Zg=n=>G("desbloquear_regiao",{p_regiao:n}),Qg=(n,e)=>G("salvar_progresso_v2",{p_progresso:n??null,p_versao_base:e??null}),e0=(n,e)=>G("vender_peixes",{p_pedido:n,p_capturas:e}),t0=n=>G("vender_todos",{p_pedido:n}),n0=(n,e)=>G("vender_assados",{p_pedido:n,p_itens:e}),i0=(n,e,t,i,r,s)=>G("construir",{p_pedido:n,p_tipo:e,p_x:t,p_y:i,p_z:r,p_rot:s}),r0=(n,e,t,i,r,s)=>G("mover_construcao",{p_pedido:n,p_id:e,p_x:t,p_y:i,p_z:r,p_rot:s}),s0=(n,e)=>G("melhorar_construcao",{p_pedido:n,p_id:e}),a0=(n,e,t)=>G("bau_guardar",{p_pedido:n,p_bau:e,p_capturas:t}),o0=(n,e,t)=>G("bau_retirar",{p_pedido:n,p_bau:e,p_capturas:t}),c0=(n,e,t)=>G("cozinhar",{p_pedido:n,p_captura:e,p_fogueira:t});async function l0(n){if(!n.length)return[];let{data:e,error:t}=await oe.from("players").select("bird_id,nickname,tag_equipada,skin_equipada").in("bird_id",n);if(t)throw t;return e}var u0=n=>G("registrar_sala",{p_codigo:n}),d0=n=>G("pedir_ticket",{p_codigo:n}),h0=(n,e)=>G("conferir_ticket",{p_codigo:n,p_ticket:e}),f0=n=>G("fechar_sala",{p_codigo:n}),p0=()=>G("visual_dos_owners"),Do="musicas-amigos";async function m0(n){let{data:e,error:t}=await oe.storage.from(Do).download(n+".mp3");if(t)throw t;return e.arrayBuffer()}var g0={anunciar:n=>G("mod_anunciar",{p_texto:n}),jogadores:(n,e=!0)=>G("mod_jogadores",{p_busca:n||null,p_so_online:e}),expulsar:(n,e)=>G("mod_expulsar",{p_bird_id:n,p_motivo:e||null})},ne={anunciar:(n,e=8)=>(cd?.(),G("admin_anunciar",{p_texto:n,p_segundos:e})),musica:(n,e=3)=>G("admin_musica",{p_faixa:n,p_atraso_s:e}),musicasAmigos:()=>G("admin_musicas_amigos"),async salvarMusicaAmigo({arquivo:n,nome:e,autor:t,dura:i,confirmo:r}){let s=crypto.randomUUID(),a=oe.storage.from(Do),{error:o}=await a.upload(s+".mp3",new Blob([n],{type:"audio/mpeg"}),{contentType:"audio/mpeg",cacheControl:"86400"});if(o)throw o;try{await G("admin_salvar_musica_amigo",{p_id:s,p_nome:e,p_autor:t,p_dura:i,p_confirmo:r})}catch(c){throw await a.remove([s+".mp3"]).catch(()=>{}),c}return s},async tirarMusicaAmigo(n){await G("admin_tirar_musica_amigo",{p_id:n});let{error:e}=await oe.storage.from(Do).remove([n+".mp3"]);e&&console.warn("arquivo da m\xFAsica",e)},presets:()=>G("admin_presets"),salvarPreset:(n,e,t,i)=>G("admin_salvar_preset",{p_id:n,p_nome:e,p_dados:t,p_versao:i}),tirarPreset:n=>G("admin_tirar_preset",{p_id:n}),verVideo:()=>G("admin_ver_video"),async salvarVideo({arquivo:n,nome:e,dura:t,confirmo:i},r){let s=crypto.randomUUID(),a=oe.storage.from("cutscene"),o=(await oe.auth.getSession()).data.session?.access_token;await new Promise((l,u)=>{let d=new XMLHttpRequest;d.open("POST",`${Gn}/storage/v1/object/cutscene/${s}.mp4`);for(let[h,f]of Object.entries({apikey:Vs,authorization:"Bearer "+o,"content-type":"video/mp4","cache-control":"max-age=31536000"}))d.setRequestHeader(h,f);d.upload.onprogress=h=>h.lengthComputable&&r?.(h.loaded/h.total),d.onload=()=>d.status<300?l():u(Object.assign(new Error("envio "+d.status),{texto:d.status===413?"O servidor recusou: o v\xEDdeo passa de 50 MB.":"O servidor recusou o v\xEDdeo. Saia, entre de novo e tente outra vez."})),d.onerror=()=>u(Object.assign(new Error("envio"),{texto:"O envio parou. Confira a internet e tente de novo."})),d.send(new Blob([n],{type:"video/mp4"}))});let c=l=>l&&a.remove([l+".mp4"]).then(({error:u})=>u&&console.warn("arquivo do v\xEDdeo",u),()=>{});try{await c((await G("admin_video",{p_id:s,p_nome:e,p_dura:t,p_confirmo:i}))?.id)}catch(l){throw await c(s),l}return s},async tirarVideo(){let n=await G("admin_video",{p_id:null});n?.id&&await oe.storage.from("cutscene").remove([n.id+".mp4"]).catch(e=>console.warn("arquivo do v\xEDdeo",e))},teleportar:(n,e,t,i)=>G("admin_teleportar",{p_bird_id:n||null,p_x:e,p_y:t,p_z:i}),clima:n=>G("admin_clima",{p_modo:n}),emote:(n,e=8)=>G("admin_emote",{p_emote:n,p_segundos:e}),torneio:(n,e,t="peso")=>G("admin_torneio",{p_minutos:n,p_premios:e,p_modo:t}),quiz:(n,e,t,i,r,s)=>G("admin_quiz",{p_pergunta:n,p_opcoes:e,p_segundos:t,p_tipo:i,p_valor:r,p_vagas:s}),loja:()=>G("admin_loja"),darGemas:(n,e)=>G("admin_dar_gemas",{p_bird_id:n,p_valor:Number(e)}),gemasDia:n=>G("admin_gemas_diaria",{p_diaria:n}),itemLoja:(n,e,t)=>G("admin_item_loja",{p_item:n,p_preco:e,p_liberado:t}),pacoteGemas:(n,e)=>G("admin_pacote_gemas",{p_pacote:n,p_centavos:e}),vendas:n=>G("admin_gemas_vendas",{p_ligar:n}),encerrarTorneio:()=>G("admin_encerrar_torneio"),moonwalk:(n=6)=>G("admin_moonwalk_global",{p_segundos:n}),drop:(n,e,t,i)=>G("admin_criar_drop",{p_tipo:n,p_valor:String(e),p_max:t,p_segundos:i}),conceder:(n,e,t)=>G("admin_conceder",{p_bird_id:n,p_tipo:e,p_valor:String(t)}),criarSkin:(n,e,t,i,r,s)=>G("admin_criar_skin",{p_skin_id:n,p_nome:e,p_ave:t,p_numerada:i,p_limite:r,p_efeitos:s||{}}),criarTag:(n,e,t,i)=>G("admin_criar_tag",{p_tag_id:n,p_rotulo:e,p_cor:t,p_og:i}),criarCompeticao:(n,e,t,i)=>G("admin_criar_competicao",{p_nome:n,p_descricao:e,p_recompensas:t,p_termina_em:i||null}),encerrarCompeticao:(n,e)=>G("admin_encerrar_competicao",{p_comp:n,p_vencedores:e}),economia:(n,e)=>G("admin_economia",{p_multiplicador:n,p_diaria:e}),verEconomia:()=>G("admin_ver_economia"),agendar:(n,e,t)=>G("admin_agendar",{p_executar_em:n,p_acao:e,p_dados:t}),cancelarEvento:n=>G("admin_cancelar_evento",{p_evento:n}),jogadores:(n,e=!1)=>G("admin_jogadores",{p_busca:n||null,p_so_online:e}),banir:(n,e,t)=>G("admin_banir",{p_bird_id:n,p_banir:e,p_motivo:t||null}),expulsar:(n,e)=>G("admin_expulsar",{p_bird_id:n,p_motivo:e||null}),resetarNick:(n,e)=>G("admin_resetar_nick",{p_bird_id:n,p_novo:e}),mod:(n,e)=>G("admin_mod",{p_bird_id:n,p_ligar:e}),mods:()=>G("admin_mods"),beta:(n=null)=>G("admin_beta",{p_aberta:n}),mundo:(n=null,e=null)=>G("admin_mundo",{p_acao:n,p_segundos:e}),historico:(n=100)=>G("admin_historico",{p_limite:n}),emergencia:(n,e)=>G("admin_emergencia",{p_ativar:n,p_mensagem:e||""}),gigante:(n,e=null,t=null)=>G("admin_gigante",{p_escala:n,p_colisao:e??null,p_velocidade:t??null}),async eventos(){let{data:n,error:e}=await oe.from("eventos_agendados").select("*").order("executar_em",{ascending:!0}).limit(50);if(e)throw e;return n},async skins(){let{data:n,error:e}=await oe.from("skins").select("*").order("criada_em");if(e)throw e;return n},async tags(){let{data:n,error:e}=await oe.from("tags").select("*").order("criada_em");if(e)throw e;return n},async competicoes(){let{data:n,error:e}=await oe.from("competicoes").select("*").order("id",{ascending:!1}).limit(30);if(e)throw e;return n}},Hs=null,ad=0;function zo(n){n&&(ad=new Date(n).getTime()-Date.now())}var od=()=>Date.now()+ad,Lr=0;async function v0(n){if(!oe)return;Vo();let e=Lr;await rd(n),e===Lr&&(Hs=oe.channel("birdisle-transmissoes").on("postgres_changes",{event:"INSERT",schema:"public",table:"transmissoes"},t=>e===Lr&&n(t.new,!1)).subscribe(t=>{t==="SUBSCRIBED"&&e===Lr&&rd(n).catch(i=>console.warn("transmiss\xF5es",i))}))}async function rd(n){let{data:e}=await oe.from("transmissoes").select("*").gt("expira_em",new Date(od()).toISOString()).in("tipo",["musica","parar_musica","drop","quiz","clima"]).order("id",{ascending:!1}).limit(20);for(let t of(e||[]).reverse())n(t,!0)}function Vo(){Lr++,Hs&&oe.removeChannel(Hs),Hs=null}var _0=()=>G("torneio_estado"),y0=()=>G("estado_gigante"),cd=null,Ho=n=>cd=n;function Nr(n,e){let t=null,i=!1,r=!1;return(async()=>{let s=(await oe.auth.getSession()).data.session?.access_token;if(!s)return e?.("SEM_SESSAO");await oe.realtime.setAuth(s),!i&&(t=oe.channel("painel",{config:{private:!0,broadcast:{self:!1}}}).on("broadcast",{event:"p"},a=>n(a.payload)).subscribe(a=>{r=a==="SUBSCRIBED",e?.(a)}))})().catch(s=>{console.warn("canal do painel",s),e?.("ERRO")}),{get pronto(){return r},enviar(s){return r&&Promise.resolve(t.send({type:"broadcast",event:"p",payload:s})).catch(()=>{}),r},sair(){i=!0,r=!1,t&&oe.removeChannel(t),t=null}}}var Dr=null;function b0({aoReceber:n,aoRobo:e,aoAdm:t,aoShow:i,aoVoo:r,aoEstado:s}={}){if(!oe)return null;Dr?.sair();let a=null,o=!1,c=!1,l={enviar(u,d="pos"){return!a||!c?!1:(Promise.resolve(a.send({type:"broadcast",event:d,payload:u})).catch(()=>{}),!0)},sair(){o=!0,c=!1,a&&oe.removeChannel(a),a=null,Dr===l&&(Dr=null)},get pronto(){return c}};return Dr=l,(async()=>{let{data:u}=await oe.auth.getSession(),d=u.session?.access_token;if(!d)return s?.("SEM_SESSAO");await oe.realtime.setAuth(d),!o&&(a=oe.channel("gigante",{config:{private:!0,broadcast:{self:!1}}}).on("broadcast",{event:"pos"},h=>n?.(h.payload)).on("broadcast",{event:"robo"},h=>e?.(h.payload)).on("broadcast",{event:"adm"},h=>t?.(h.payload)).on("broadcast",{event:"show"},h=>i?.(h.payload)).on("broadcast",{event:"voo"},h=>r?.(h.payload)).subscribe((h,f)=>{c=h==="SUBSCRIBED",s?.(h,f)}))})().catch(u=>s?.("ERRO",u)),l}window.__birdIsleServidor={sb:oe,configurado:No,rpc:G};var x0=null;function w0(n,e){return oe?(x0||=El(oe))(n,e):null}var Ws=Object.freeze({floresta:Object.freeze(["Brasil","Floresta03","Floresta02","Floresta01","MeiaLua"]),deserto:Object.freeze(["Lagoa02","Lagoa04","Lagoa03","Lagoa01","Sol"]),gelo:Object.freeze(["Gelo02","Gelo04","Gelo03","Gelo05","Gelo01"]),outono:Object.freeze(["Outono02","Outono04","Outono03","Outono05","Outono01"])}),TE=Object.freeze(["Brasil"]);var Vt=n=>({Brasil:"Ilha Brasil",MeiaLua:"Meia-Lua",Sol:"Ilha do Sol"})[n]||n.replace(/(\d+)$/," $1");var Ue=[{id:"yURRmWtbTbo",dura:254,bpm:119,fora:"abuse_nightclub.mp3"},{id:"Zi_XLOBDo_Y",dura:296,bpm:117,fora:"abuse_disco.mp3"},{id:"h_D3VFfhvs4",dura:566,bpm:118,fora:"abuse_funked_up.mp3"},{id:"oRdxUFDoQe0",dura:299,bpm:139,fora:"abuse_the_rush.mp3"},{id:"dsUXAEzaC3Q",dura:260,bpm:114,fora:"abuse_funky_house.mp3"},{id:"cE0wfjsybIQ",dura:193,bpm:125,fora:"abuse_party_sector.mp3"},{id:"kdByoaqpL0Q",dura:93,bpm:120,fora:"abuse_disco_bits.mp3"}];Ue.forEach((n,e)=>n.nome="M\xFAsica "+(e+1));var CE=Object.fromEntries(Ue.map(n=>[n.id,n])),Go=(n,e)=>Number.isFinite(e)&&Math.abs(e-n.dura)<5;var gn=[{id:"cheguei_cedo",rotulo:"CHEGUEI CEDO",cor:"#ffc93c",brinde:"bone_cria"},{id:"levei_pedrada",rotulo:"LEVEI PEDRADA",cor:"#8f3d12",brinde:"corrente_meteoro"},{id:"nem_pisquei",rotulo:"NEM PISQUEI",cor:"#9be7ff",brinde:"oculos_pixel"},{id:"sobrei_eu",rotulo:"S\xD3 SOBREI EU",cor:"#b8281f",brinde:"capa_brasa"},{id:"ultimo_baile",rotulo:"\xDALTIMO BAILE",cor:"#3a2266",brinde:"bucket_baile"},{id:"patrao",rotulo:"PATR\xC3O",cor:"#8fe36b",brinde:"gravata_patrao"},{id:"cria_do_espaco",rotulo:"CRIA DO ESPA\xC7O",cor:"#ff7a2f",brinde:"lupa_cria"},{id:"cabecada",rotulo:"CABE\xC7ADA",cor:"#ff4fa0",brinde:"faixa_luta"}],ld={"Primeiras estrelas":["tag","cheguei_cedo",100,45],"Chuva de meteoros":["tag","levei_pedrada",100,80],Est\u00E1tua:["tag","nem_pisquei",100,60],"Tempestade de meteoros":["tag","sobrei_eu",100,80],"Ele est\xE1 chegando":["tag","ultimo_baile",100,50],"O rob\xF4 mandou":["tag","patrao",100,90],"Tornados no deserto":["tag","cria_do_espaco",100,90],"Luta de gigantes":["tag","cabecada",100,70],"Casca Quente":["skin","casca_quente",50,40],"O Pombo":["skin","pombo",50,55],"\xDAltimo drop":["skin","barao_cratera",30,60]};var dd=[{id:"estrelas",clima:"meteoros",emotes:["passinho"],ceu:{estrelas:"branca"},conta:"As primeiras estrelas cadentes. Todos dan\xE7am o passinho"},{id:"brilho",clima:"meteoros",emotes:["giro"],ceu:{estrelas:"branca",gigante:[.02,.14]},conta:"Um brilho aparece no c\xE9u e come\xE7a a crescer"},{id:"chuva",clima:"meteoros",emotes:[],ceu:{gigante:[.14,.24],meteoros:1.3},conta:"Meteoros caem na praia. Quem fica no c\xEDrculo vermelho \xE9 jogado para o alto"},{id:"quiz",clima:"meteoros",emotes:[],ceu:{estrelas:"branca",gigante:[.24,.27]},conta:"O meteoro gigante espera a resposta"},{id:"resposta",clima:"meteoros",emotes:[],ceu:{estrelas:"branca",gigante:[.27,.28]},conta:"Uma pausa"},{id:"estatua",clima:"meteoros",emotes:[],estatua:!0,ceu:{gigante:[.28,.32]},conta:"Verde anda, vermelho para. Quem se mexe no vermelho \xE9 jogado para o alto"},{id:"lua",clima:"aurora",emotes:[],ceu:{gigante:[.32,.4],flutua:!0},conta:"Gravidade de lua: pedras flutuam, e todos voam sem cansar e caem bem devagar"},{id:"tempestade",clima:"sangue",emotes:[],ceu:{gigante:[.4,.72],meteoros:.75},conta:"A tempestade: o dobro de meteoros na praia"},{id:"chegando",clima:"sangue",emotes:["coreografia"],ceu:{gigante:[.72,1]},conta:"O meteoro toma o c\xE9u, e todos dan\xE7am com o rob\xF4"},{id:"batalha",clima:"sangue",emotes:[],ceu:{gigante:[1,1],mira:!0,explode:21},conta:"O rob\xF4 acerta o meteoro com o laser at\xE9 ele explodir"},{id:"silencio",clima:"meteoros",emotes:[],ceu:{estrelas:"branca"},conta:"O c\xE9u fica quieto, e a cutscene come\xE7a"},{id:"vitoria",clima:"fogos",emotes:["mortal"],fogos:!0,ceu:{estrelas:"ouro"},conta:"Estrelas douradas e fogos de artif\xEDcio"},{id:"manda",clima:"disco",emotes:[],jogo:{tipo:"manda",ilha:"Brasil"},ceu:{estrelas:"ouro"},conta:"S\xF3 vale o que o rob\xF4 mandou. Quem obedece \xE0 ordem errada voa"},{id:"aneis",clima:"manha",emotes:[],jogo:{tipo:"aneis",ilha:"Brasil"},ceu:{},conta:"Doze an\xE9is no c\xE9u em volta da ilha. Cada um d\xE1 um embalo, e ningu\xE9m cansa"},{id:"vento",clima:"manha",emotes:[],ceu:{},conta:"Todos voam no vento atr\xE1s do rob\xF4"},{id:"tornados",clima:"poente",emotes:[],jogo:{tipo:"tornado",ilha:"Lagoa03"},ceu:{},conta:"Quatro tornados passeiam pelo deserto e cospem todos l\xE1 para cima"},{id:"pergunta",clima:"meteoros",emotes:[],ceu:{estrelas:"branca"},conta:"O rob\xF4 faz uma pergunta"},{id:"pausa",clima:"meteoros",emotes:["giro"],ceu:{estrelas:"ouro"},conta:"A resposta"},{id:"bolas",clima:"nevasca",emotes:[],jogo:{tipo:"neve",ilha:"Gelo05"},ceu:{},conta:"Bolas de neve gigantes atravessam a ilha, com algu\xE9m preso dentro"},{id:"pesca",clima:"meteoros",emotes:[],ceu:{meteoros:3.2,mar:!0},conta:"As \xFAltimas pedras caem longe, s\xF3 no mar, para n\xE3o atrapalhar a pesca"},{id:"pesca2",clima:"aurora",emotes:[],ceu:{meteoros:2.4,mar:!0},conta:"Mais pedras no mar"},{id:"minuto",clima:"sangue",emotes:[],ceu:{meteoros:1.6,mar:!0},conta:"O c\xE9u fica vermelho"},{id:"campeao",clima:"fogos",emotes:["mortal"],ceu:{estrelas:"ouro"},conta:"Todos d\xE3o o mortal pelo campe\xE3o"},{id:"luz",clima:"apagao",emotes:[],jogo:{tipo:"luz",ilha:"Floresta03"},ceu:{},conta:"Apag\xE3o na floresta: a luz anda e encolhe, e quem fica no escuro voa"},{id:"laser",clima:"neon",emotes:[],ceu:{},conta:"O rob\xF4 corta a ilha ao meio com o laser"},{id:"lava",clima:"sangue",emotes:[],jogo:{tipo:"lava",ilha:"Brasil"},ceu:{},conta:"O ch\xE3o vira quadrados de quatro cores, e s\xF3 uma n\xE3o vira lava"},{id:"bolhas",clima:"meteoros",emotes:[],jogo:{tipo:"golem",ilha:"Brasil",fase:"mar",calado:!0},ceu:{estrelas:"branca"},conta:"Alguma coisa grande espia do mar"},{id:"golem",clima:"sangue",emotes:[],jogo:{tipo:"golem",ilha:"Brasil",fase:"acorda",calado:!0},ceu:{meteoros:1.5},conta:"O Golem acorda de mau humor e joga pedras na praia"},{id:"luta",clima:"sangue",emotes:[],lasers:[3,27,51],jogo:{tipo:"golem",ilha:"Brasil",fase:"luta"},ceu:{meteoros:3},conta:"O laser do rob\xF4 contra o Golem, e todos ajudam com cabe\xE7adas"},{id:"desculpas",clima:"ouro",emotes:["passinho"],pedrinha:!0,ceu:{estrelas:"ouro"},conta:"Sobrou s\xF3 o Pedrinha, que queria dan\xE7ar"},{id:"festa",clima:"disco",emotes:["parafuso","passinho"],pedrinha:!0,ceu:{estrelas:"ouro"},conta:"Festa disco debaixo das estrelas douradas"},{id:"raro",clima:"aurora",emotes:["estrela"],pedrinha:!0,ceu:{estrelas:"ouro"},conta:"O c\xE9u brilha para a Casca Quente"},{id:"pombo",clima:"fogos",emotes:["passinho"],fogos:!0,pedrinha:!0,ceu:{estrelas:"ouro"},conta:"Fogos para o Pombo"},{id:"barao",clima:"sangue",emotes:["coreografia"],pedrinha:!0,ceu:{meteoros:1.6,mar:!0},conta:"O c\xE9u fica vermelho para o vil\xE3o: as pedras caem s\xF3 no mar"},{id:"danca",clima:"neon",emotes:["coreografia"],pedrinha:!0,ceu:{estrelas:"ouro"},conta:"O rob\xF4, o Pedrinha e a galera fazem a mesma coreografia"},{id:"fogos",clima:"fogos",emotes:["mortal","estrela"],fogos:!0,pedrinha:!0,ceu:{estrelas:"ouro"},conta:"Fogos at\xE9 o fim"}],qs=600,js={bid:"BI-000007",em:180},Ti={id:"meteoro",rotulo:"METEORO",cor:"#ff7a2f"};function hd({a:n,robo:e,br:t,parte:i,cena:r,musica:s,diz:a,drop:o,quiz:c,competir:l,viagem:u,cutscene:d,criarTags:h,praca:f,moedas:p}){let m=g=>o(...ld[g]);i(50,"Primeiras estrelas","O rob\xF4 chega, as ilhas se abrem e sai a tag CHEGUEI CEDO com o Bon\xE9 aba reta, para 100 pessoas",r("estrelas"),s("abuse_midnight.mp3"),()=>e?.chamar(f,!0),()=>h(gn),m("Primeiras estrelas"),a("NOITE DOS METEOROS! Venham para a praia da Ilha Brasil e olhem para o c\xE9u!",12)),i(75,"Um brilho no c\xE9u",`Drop de ${t(p)} moedas para 200 pessoas`,r("brilho"),s("abuse_nightclub.mp3"),o("moedas",p,200,60),a("TEM ALGO BRILHANDO NO C\xC9U... e est\xE1 chegando mais perto.",9)),i(94,"Chuva de meteoros","Desvie dos c\xEDrculos vermelhos. Tag LEVEI PEDRADA com a Corrente de meteoro, para 100 pessoas",r("chuva"),s("abuse_the_rush.mp3"),m("Chuva de meteoros"),a("DESVIE DOS METEOROS! Saia de dentro dos c\xEDrculos vermelhos!",9)),c(10,"abuse_funky_house.mp3","Quiz do meteoro",[r("quiz"),r("resposta")]),i(66,"Est\xE1tua","Verde anda, vermelho para. Quem se mexer voa. Tag NEM PISQUEI com os \xD3culos pixelados, para 100 pessoas",r("estatua"),s("abuse_party_sector.mp3"),m("Est\xE1tua"),a("EST\xC1TUA! No VERDE pode andar. No VERMELHO, ningu\xE9m se mexe!",8)),i(75,"Gravidade de lua","Drop de 10 gemas para 200 pessoas",r("lua"),s("abuse_disco_bits.mp3"),o("gemas",10,200,60),a("A GRAVIDADE SUMIU! Pule e voe: ningu\xE9m cansa e todo mundo flutua.",9)),i(90,"Tempestade de meteoros","O dobro de meteoros, e o gigante quase chegando. Tag S\xD3 SOBREI EU com a Capa de sobrevivente, para 100 pessoas",r("tempestade"),s("abuse_sewer.ogg"),m("Tempestade de meteoros"),a("A TEMPESTADE CHEGOU! Quem consegue ficar no ch\xE3o at\xE9 o fim?",9)),i(60,"Ele est\xE1 chegando","A \xFAltima dan\xE7a antes da batalha. Tag \xDALTIMO BAILE com o Bucket espelhado, para 100 pessoas",r("chegando"),s("abuse_funked_up.mp3"),m("Ele est\xE1 chegando"),a("O METEORO GIGANTE VAI CAIR! Cheguem perto do rob\xF4 e dancem com ele!",10)),i(36,"O rob\xF4 contra o meteoro","Laser no meteoro gigante at\xE9 ele explodir",r("batalha"),s("abuse_the_rush.mp3"),a("OLHEM PARA O C\xC9U! O ROB\xD4 VAI ENFRENTAR O METEORO!",7)),d("Cutscene e mundo novo","O filme passa para todos e, no fim, o mundo j\xE1 \xE9 o novo",r("silencio"),s("abuse_midnight.mp3")),i(75,"Chuva de estrelas",`${t(p*2)} moedas para 200 pessoas`,r("vitoria"),s("abuse_funky_victory.mp3"),o("moedas",p*2,200,70),a("BEM-VINDOS AO MUNDO NOVO! Peguem o pr\xEAmio e comemorem!",9)),i(103,"O rob\xF4 mandou","S\xF3 vale quando o rob\xF4 manda. Tag PATR\xC3O com a Gravata de patr\xE3o, para 100 pessoas",r("manda"),s("abuse_party_sector.mp3"),m("O rob\xF4 mandou"),a('O ROB\xD4 MANDOU! S\xF3 obede\xE7a se a frase come\xE7ar com "O rob\xF4 mandou".',8)),i(120,"Corrida dos an\xE9is","Uma volta na ilha por dentro dos an\xE9is, sem cansar",r("aneis"),s("abuse_winning_the_race.ogg"),a("CORRIDA DOS AN\xC9IS! Voe por dentro deles. Cada anel d\xE1 um embalo!",8)),u("Lagoa03","O SHOW VAI PARA O DESERTO!","abuse_the_rush.mp3",r("vento")),i(100,"Tornados no deserto","Fuja dos tornados, ou entre num deles. Tag CRIA DO ESPA\xC7O com a Lupa de cria, para 100 pessoas",r("tornados"),s("abuse_sewer.ogg"),m("Tornados no deserto"),a("TORNADOS! Quem encostar vai ver a ilha de cima.",8)),c(10,"abuse_funky_house.mp3","Quiz do deserto",[r("pergunta"),r("pausa")]),u("Gelo05","O SHOW VAI PARA O GELO!","abuse_the_rush.mp3",r("vento")),i(100,"Bolas de neve","Desvie das bolas gigantes. O rastro no ch\xE3o mostra por onde elas v\xEAm",r("bolas"),s("abuse_funked_up.mp3"),a("BOLAS DE NEVE! Saia do caminho. Tem algu\xE9m preso numa delas!",8)),l("peso",[r("pesca"),r("pesca2"),r("minuto"),r("campeao")],["abuse_dance_field.mp3","abuse_disco_bits.mp3"]),u("Floresta03","O SHOW VAI PARA A FLORESTA!","abuse_the_rush.mp3",r("vento")),i(113,"Siga a luz","Apag\xE3o: quem ficar fora da luz voa. Drop de 10 gemas para 200 pessoas",r("luz"),s("abuse_midnight.mp3"),o("gemas",10,200,90),a("ACABOU A LUZ! Fiquem dentro do clar\xE3o. Ele anda, e est\xE1 encolhendo.",8)),i(60,"Laser corta a floresta",`O rob\xF4 corta a ilha ao meio. ${t(p)} moedas para 200 pessoas`,r("laser"),s("abuse_nightclub.mp3"),()=>e?.cortar(),o("moedas",p,200,55),a("O ROB\xD4 ACHOU O INTERRUPTOR! Cuidado com o laser!",8)),u("Brasil","HORA DE VOLTAR PARA A PRAIA!","abuse_the_rush.mp3",r("vento")),i(123,"Ch\xE3o de lava","Quatro cores no ch\xE3o, e s\xF3 uma n\xE3o vira lava",r("lava"),s("abuse_funked_up.mp3"),a("CH\xC3O DE LAVA! Corra para a cor que o rob\xF4 falar.",8)),c(15,"abuse_funky_house.mp3","Quiz da praia",[r("pergunta"),r("pausa")]),i(60,"Tem algo no mar","Algu\xE9m grande espia a praia e se esconde",r("bolhas"),s("abuse_midnight.mp3"),a("Gente... aquela ilhinha ali no mar j\xE1 estava ali?",8)),i(95,"O Golem acorda","Ele estava dormindo, e a festa acordou ele. Desvie das pedras",r("golem"),s("abuse_sewer.ogg"),a("O GOLEM ACORDOU! Ele reclamou do barulho. DESVIE DAS PEDRAS!",9)),i(80,"Luta de gigantes","O rob\xF4 contra o Golem. Todos ajudam com cabe\xE7adas. Tag CABE\xC7ADA com a Faixa de lutador, para 100 pessoas",r("luta"),s("abuse_the_rush.mp3"),m("Luta de gigantes"),a("AJUDEM O ROB\xD4! Voem at\xE9 o Golem e deem cabe\xE7ada nele!",9)),i(75,"Pedido de desculpas",`Sobrou o Pedrinha, que s\xF3 queria dan\xE7ar. ${t(p*2)} moedas para 200 pessoas`,r("desculpas"),s("abuse_funky_victory.mp3"),o("moedas",p*2,200,70),a("ELE S\xD3 QUERIA DAN\xC7AR! Este \xE9 o PEDRINHA, e ele trouxe moedas para pedir desculpas.",10)),i(75,"Tag METEORO","Drop da tag laranja para 200 pessoas",r("festa"),s("abuse_disco.mp3"),()=>h([Ti]),o("tag",Ti.id,200,70)),i(45,"Casca Quente","A skin Casca Quente, a ave de pedra e lava, para 50 pessoas",r("raro"),s("abuse_funky_victory.mp3"),m("Casca Quente"),a("SKIN NOVA! CASCA QUENTE, a ave que caiu junto com o meteoro. S\xE3o 50!",8)),i(60,"O Pombo","O Pombo, p\xE1ssaro novo que s\xF3 existe em drop, para 50 pessoas",r("pombo"),s("abuse_party_sector.mp3"),m("O Pombo"),a("CHEGOU O POMBO! \xC9 um p\xE1ssaro novo, e s\xF3 voa com ele quem pegar agora!",10)),i(70,"\xDAltimo drop","O Bar\xE3o Cratera, a skin do vil\xE3o, s\xF3 para 30 pessoas",r("barao"),s("abuse_the_rush.mp3"),m("\xDAltimo drop"),a("\xDALTIMO DROP! O BAR\xC3O CRATERA, o vil\xE3o do meteoro. S\xF3 30 pessoas levam!",10)),i(75,"Dan\xE7a com o rob\xF4","O rob\xF4, o Pedrinha e todos fazem a mesma coreografia",r("danca"),s("abuse_nightclub.mp3"),a("\xDALTIMA DAN\xC7A! Cheguem perto do rob\xF4 e do Pedrinha.",8)),i(60,"Fogos da noite","Fogos de artif\xEDcio e mortal geral",r("fogos"),s("abuse_funky_victory.mp3"),a("OLHEM PARA O C\xC9U! Obrigado por virem.",8)),i(0,"Encerramento da noite","Tudo volta ao normal",a("Obrigado por jogar Bird Isle! At\xE9 a pr\xF3xima Noite dos Meteoros!",12),()=>n.clima("auto"),()=>n.musica(null),()=>e?.dispensar())}var Ai=7,$o=4,ud=5;function fd(n,e){let t=n-ud,i=Math.floor(t/(Ai+$o));if(t<0||ud+(i+1)*(Ai+$o)>e)return null;let r=t-i*(Ai+$o);return{vez:i,para:r>=Ai,t:r>=Ai?r-Ai:r}}var rt=[{clima:"disco",emotes:["coreografia"],fogos:!0,conta:"Clima disco. Todos dan\xE7am a coreografia juntos, com fogos de artif\xEDcio"},{clima:"palco",emotes:["moonwalk"],conta:"Clima palco. Todos fazem o moonwalk no mesmo passo"},{clima:"neon",emotes:["inclinada","giro"],conta:"Clima neon. Inclinada e giro na ponta, todos juntos"},{clima:"tempestade",emotes:["mortal"],robo:!0,laser:!0,conta:"Tempestade. O rob\xF4 gigante solta o laser do mar, e todos d\xE3o o mortal"},{clima:"sangue",emotes:["moonwalk"],robo:!0,corte:!0,conta:"C\xE9u vermelho. Passo do Rei, e o rob\xF4 corta a ilha com o laser"},{clima:"limpo",emotes:["passinho"],caranguejos:!0,conta:"C\xE9u limpo. Passinho, com caranguejos dan\xE7ando na praia"},{clima:"ouro",emotes:["parafuso"],tacos:!0,fogosNoFim:!0,conta:"Clima ouro. Parafuso, chuva de tacos e fogos no fim"}],sn=[...rt,...dd],Qe=4,Wo=3e3,S0=1e4,E0=2500,M0=12e4,A0=12e4,Ur="birdisle.show.v2",qo="birdisle.musicas.tempos.v1",pd={padrao:[24,12],moonwalk:[8,10]},T0=3,R0=12,C0=14,Jo=/^amigo:[A-Za-z0-9_-]{1,64}$/,vd=/^yt:([A-Za-z0-9_-]{11})$/,P0=/^[a-z0-9_]{1,60}\.(mp3|ogg)$/,_d=20,bt=(n,e,t)=>typeof n=="number"&&Number.isFinite(n)&&n>=e&&n<=t,yd=n=>typeof n=="string"&&(Jo.test(n)||vd.test(n)||P0.test(n));function md(n){if(!n||typeof n!="object"||!bt(n.id,1,1e15)||!bt(n.n,0,1e6)||!bt(n.d,5,3600)||!bt(n.em,1,1e15)||!Number.isInteger(n.i)||n.i<0||n.i>=(n.pt===!0&&n.f!=null?sn:rt).length||n.f!=null&&!(n.pt===!0?yd(n.f):Jo.test(n.f)))return null;let e=n.f??null,t=(i,r)=>e&&typeof i=="string"?i.slice(0,r):null;return{...n.c&&typeof n.c=="object"&&{c:bd(n.c)},id:n.id,n:n.n,i:n.i,f:e,nome:t(n.nome,60),autor:t(n.autor,40),d:n.d,em:n.em,p:bt(n.p,-10,3600)?n.p:null,mudo:n.mudo===!0,so:n.so===!0,pt:n.pt===!0,...bt(n.v,5,3600)&&{v:n.v},...n.pt===!0&&bt(n.h,0,3600)&&{h:n.h},...n.pt===!0&&bt(n.fe,1,1e15)&&bt(n.fs,5,900)&&{fe:n.fe,fs:n.fs,...n.fv&&typeof n.fv=="object"&&{fv:{id:String(n.fv.id).slice(0,40),dura:Number(n.fv.dura)}}},...n.vf===!0&&{vf:!0},fim:n.fim===!0}}var bd=n=>({repetir:n.repetir===!0,automatico:n.automatico!==!1,espera:n.espera===!0,avulsa:n.avulsa===!0,fila:(Array.isArray(n.fila)?n.fila:[]).slice(0,_d).flatMap(e=>{try{return[Xo(e)]}catch{return[]}})});function Xo(n){if(!Jo.test(n?.faixa||"")||!bt(n.dura,5,3600))throw new Error("Esta m\xFAsica n\xE3o serve.");return{faixa:n.faixa,dura:n.dura,nome:String(n.nome||"M\xFAsica de amigo").slice(0,60),autor:String(n.autor||"").slice(0,40)}}var I0=(n,e)=>n.p??(e-n.em)/1e3;function jo(n,e,t){let[i,r]=pd[n.emotes[0]]||pd.padrao,s=e-T0,a=Math.floor(s/(i+r));if(s<0||e>t-1||!n.emotes.length)return null;let o=s-a*(i+r),c=Math.min(i-o,t-e);return c>0?{id:n.emotes[a%n.emotes.length],t:o,falta:c,vez:a}:null}function gd(n,e,t){return n.fogos?Math.max(0,Math.floor((e-6)/R0)+1):n.fogosNoFim?Math.max(0,Math.floor((e-(t-C0))/2)+1):0}function O0(n,e){let t=n.robo?[[1,"chamar"]]:[];if(n.laser)for(let i=12;i<e-24;i+=40)t.push([i,"laser"]);n.ceu?.mira&&t.push([2,"laser"]);for(let i of n.lasers||[])t.push([i,"laser"]);if(n.corte)for(let i=14;i<e-45;i+=110)t.push([i,"cortar"]);return t}function xd(n){let e=n.guarda??globalThis.localStorage,t=n.relogio??globalThis,i=new Set,r=null,s=!1,a=0,o=0,c=-1/0,l=0,u=0,d=!1,h=!0,f=!1,p=[],m=!1,g="",_=!1,S=null,M=()=>I0(r,n.hora()),O=()=>!!r&&!r.fim,b=()=>r.pt||!(r.f||r.so)?sn[r.i]:null,C=U=>{try{return JSON.parse(e.getItem(U))}catch{return null}},P=(U,w)=>{try{w?e.setItem(U,JSON.stringify(w)):e.removeItem(U)}catch{}},A=()=>{for(let U of i)U()},T=U=>{let w=Ue[U],v=C(qo)?.[w.id];return Go(w,v)?Math.ceil(v):w.dura},I=()=>({repetir:d,automatico:h,espera:f,avulsa:m,fila:p}),z=U=>({repetir:d,automatico:h,espera:f,avulsa:m,fila:p}=bd(U||{}));function q(){o=Date.now(),n.enviar?.(r.pt?r:{...r,c:I()})}function J(U){r={...r,...U,n:(r?.n??0)+1},q(),P(Ur,s&&O()&&!r.pt?{st:r,...I()}:null),A()}function ee(){s||(r={id:Math.max(Math.floor(n.hora()),(r?.id??0)+1),n:0,i:0,f:null,nome:null,autor:null,d:0,em:0,p:null,mudo:!!r?.mudo&&!r.fim,so:!1,pt:!1,fim:!0},s=!0,t.clearInterval(a),a=t.setInterval(F,500))}let le=0,pe=!1;function me(U,w=!1,v=null){let x=!s||r.fim;v?x&&(m=!0):m=!1,ee(),f=!1,g="",x&&Promise.resolve(n.limpo?.(w||!!v)).catch(()=>{}),!x&&!_e(v||w?null:rt[U])&&n.robo?.()?.dispensar(),le=0,J({i:U,so:w,pt:!1,v:void 0,h:void 0,fe:void 0,fs:void 0,fv:void 0,vf:void 0,f:v?.faixa??null,nome:v?.nome??null,autor:v?.autor??null,d:v?.dura??T(U),em:n.hora()+Qe*1e3,p:null,fim:!1})}function se({i:U,faixa:w,dura:v,voltaS:x,nome:y=null,autor:R=null,mudo:L=!1,some:X=0,filme:j=null,vemFilme:B=!1}){if(!sn[U]||!yd(w)||!bt(v,5,3600))throw new Error("Esta m\xFAsica n\xE3o serve.");let K=!s||r.fim;ee(),p=[],m=f=!1,g="",K&&Promise.resolve(n.limpo?.(!0)).catch(()=>{}),le=0,J({i:U,so:!1,pt:!0,f:w==="yt:"+Ue[U]?.id?null:w,nome:y,autor:R,d:v,v:bt(x,5,v-5)?x:void 0,h:X>Qe?X-Qe:void 0,fe:j?.em,fs:j?.s,fv:j?.video||void 0,vf:B||void 0,em:n.hora()+Qe*1e3,p:null,mudo:!!L,fim:!1})}let _e=U=>!r||r.so||!!U?.robo||!(r.i>=0&&!r.f&&rt[r.i].robo);function ve(){r&&!r.so&&!r.pt&&!r.f&&rt[r.i].robo&&n.robo?.()?.dispensar()}function we(){!s||!r||(r.fim||ve(),p=[],f=!1,g="",J({fim:!0}),setTimeout(()=>{r?.fim&&(t.clearInterval(a),a=0,s=!1)},Wo*2+500))}function ke(){if(r.pt)return;if(p.length)return me(r.i,r.so,p.shift());if(m)return we();let U=r.i+1;if(!h&&!r.so)return f?void 0:(ve(),f=!0,g=`${ye(r)} acabou. Aperte Pr\xF3ximo preset para seguir.`,A());if(U<rt.length)return me(U,r.so);if(r.so||d)return me(0,r.so);we()}let ye=U=>U.f?U.nome||(U.pt?"M\xFAsica do show":"M\xFAsica de amigo"):Ue[U.i].nome;function F(){if(!s||(Date.now()-o>Wo&&q(),r.fim))return;if(!n.dono())return we();let U=M();if(r.p===null&&U>=r.d)return ke();let w=b();if(!w||r.p!==null)return;let v=O0(w,r.d);for(;le<v.length&&U>=v[le][0];le++){let[y,R]=v[le],L=n.robo?.();if(R==="chamar"&&r.pt&&L?.meu||R!=="chamar"&&U-y>8)continue;let X=R==="chamar"?L?.chamar(n.praca):R==="laser"?L?.raios(20):L?.cortar();X?.ok===!1&&(g=X.mensagem,A())}let x=jo(w,U,r.d);x&&(w.robo||r.pt)&&F.vez!==r.n+":"+x.vez&&(F.vez=r.n+":"+x.vez,n.robo?.()?.emote(x.id,x.falta))}let E={parte:U=>(se(U||{}),"A parte come\xE7a em 4 segundos."),sequencia:()=>(me(0),"A sequ\xEAncia come\xE7a em 4 segundos."),preset:U=>{if(!rt[U])throw new Error("Escolha um preset de 1 a 7.");return me(U),`${Ue[U].nome} come\xE7a em 4 segundos.`},proximo:()=>{k();let U=(r.i+1)%rt.length;return me(U,r.so),`${Ue[U].nome} come\xE7a em 4 segundos.`},anterior:()=>{k();let U=Math.max(0,r.i-1);return me(U,r.so),`${Ue[U].nome} come\xE7a em 4 segundos.`},pausar(){if(k(),f)throw new Error("A m\xFAsica j\xE1 acabou. Aperte Pr\xF3ximo preset.");return r.p===null?J({p:Math.min(r.d,+M().toFixed(2))}):J({em:n.hora()-r.p*1e3,p:null}),r.p===null?"O show continua.":"Pausado para todos."},mudo:()=>(k(),J({mudo:!r.mudo}),r.mudo?"M\xFAsica silenciada para todos.":"O som voltou para todos."),repetir:()=>(N(),d=!d,H(),d?"A sequ\xEAncia recome\xE7a quando acabar.":"A sequ\xEAncia toca uma vez s\xF3."),automatico:()=>(N(),h=!h,H(),h?"Um preset entra depois do outro.":"Cada preset espera voc\xEA apertar Pr\xF3ximo."),encerrar:()=>(N(),we(),"Evento encerrado. O clima voltou ao normal."),intercalar(U){if(N(),U==null)return p=[],H(),"A fila ficou vazia.";let w=Xo(U);if(!O()||f)return me(r?.i??0,!!r?.so&&O(),w),`${w.nome} come\xE7a em 4 segundos.`;if(p.length>=_d)throw new Error("A fila est\xE1 cheia.");return k(),p.push(w),H(),`${w.nome} entrou na fila.`},tirar:U=>{N();let w=p.findIndex(v=>v.faixa===U);return w>=0&&p.splice(w,1),H(),"Saiu da fila."},agora(U){let w=Xo(U);return O()&&k(),me(r?.i??0,!!r?.so&&O(),w),`${w.nome} come\xE7a em 4 segundos.`}},N=()=>{O()&&!s&&V()};function k(){if(!O())throw new Error("Comece a sequ\xEAncia ou escolha um preset primeiro.");N()}function V(){let{c:U,...w}=r;ee(),r={...w,id:r.id,n:w.n},U&&z(U),le=0}function H(){s&&O()&&(P(Ur,{st:r,...I()}),q()),A()}function re(){let U=C(Ur),w=md(U?.st);return O()||!w||w.fim||!n.dono()?O():w.p===null&&n.hora()-w.em>w.d*1e3+A0?(P(Ur,null),!1):(r=w,V(),z(U),J({}),!0)}function Se(U){let w=md(U);if(!w||r&&(w.id<r.id||w.id===r.id&&(s||w.n<r.n)))return;s&&(ve(),t.clearInterval(a),a=0,s=!1,P(Ur,null)),l=Date.now();let v=r&&r.id===w.id&&r.n===w.n&&JSON.stringify(r.c)===JSON.stringify(w.c);r=w,v||A()}let de={chave:"",volta:0,clima:null,p:null,mudo:!1,vez:-1,salva:0,danca:null};function ae(){S&&(S.f?n.pararFaixa?.():S.yt&&n.youtube.id===S.yt&&n.youtube.parar(),S.mudo&&n.mudo(!1),S.clima&&n.clima(null),n.efeitos(null),he(null),S=null)}function he(U){let w=U&&`${r.em}:${U.vez}`;S.danca!==w&&(S.danca&&n.emote(null),S.danca=w),U&&n.emote(U)}function te(){let U=Date.now();if(U-u>E0&&(l=U),u=U,!_&&!r&&n.dono()&&(_=!0,re()),!O())return ae();!s&&r.c&&!r.so&&!r.pt&&U-l>S0&&n.dono()&&(V(),J({})),r.fe&&n.hora()<r.fe+r.fs*1e3&&n.filme?.({inicio:r.fe,fim:r.fe+r.fs*1e3,video:r.fv}),r.vf&&!pe&&(pe=!0,n.adiantarFilme?.());let w=M();if(!s&&Date.now()-l>(r.p===null?Wo*3:M0)&&(r.p!==null||w>r.d+Qe)&&(r={...r,fim:!0}),r.fim||w>=r.d)return ae();let v=r.pt?`${r.i}:${r.f}`:r.f||`${r.i}:${r.so}`,x=r.f?vd.exec(r.f)?.[1]:Ue[r.i].id;if(!S||S.chave!==v||r.p===null&&S.p===null&&Math.abs(r.em-S.em)>1500){let K=S;K&&he(null),(!K||K.f)&&n.pararFaixa?.(),S={...de,chave:v,f:x?null:r.f,em:r.em,clima:K?.clima??null,mudo:K?.mudo??!1,yt:x},x?n.youtube.tocar(S.yt,-w,!0):(n.youtube.parar(!0),n.tocarFaixa?.({faixa:r.f,nome:r.nome,autor:r.autor,dura:r.d},-w)),S.salva=b()?gd(b(),w,r.d):0}let y=S,R=b(),L=r.v?Math.max(0,Math.floor(w/r.v)):0;if(L!==y.volta){y.volta=L;let K=L*r.v-w;y.f?n.tocarFaixa?.({faixa:r.f,nome:r.nome,autor:r.autor,dura:r.v},K):n.youtube.tocar(y.yt,K,!0)}y.p===null!=(r.p===null)&&(y.f?n.pausarFaixa?.(r.p!==null,w,y.f):n.youtube.pausar(r.p!==null,w),y.p=r.p,y.em=r.em);let X=R?.estatua?fd(w,r.d):null,j=X?.para?"sangue":R?.clima??null;if(y.mudo!==r.mudo&&n.mudo(y.mudo=r.mudo),y.clima!==j&&n.clima(y.clima=j),n.efeitos(R&&(R.caranguejos||R.tacos||R.ceu)?{caranguejos:!!R.caranguejos,tacos:!!R.tacos,...R.ceu&&{ceu:R.ceu,jogo:R.jogo,pedrinha:R.pedrinha,i:r.i,estatua:X,pausado:r.p!==null},pos:w,d:r.d}:null),he(R&&r.p===null?jo(R,w,r.d):null),!R||r.p!==null||w<0)return;let B=gd(R,w,r.d);B>y.salva&&n.fogos(y.salva=B,!!R.fogosNoFim)}return{executar(U,w){if(!Object.hasOwn(E,U))return{ok:!1,mensagem:"Comando desconhecido."};if(!n.dono())return{ok:!1,mensagem:"S\xF3 o Owner comanda o show."};try{return{ok:!0,mensagem:E[U](w)}}catch(v){return{ok:!1,mensagem:v.message}}},estado(){let U=O(),{repetir:w,automatico:v,espera:x,fila:y}=!s&&U&&r.c?r.c:I();return{ativo:U,i:U?r.i:-1,musica:U?ye(r):"",falta:U?Math.max(0,Math.ceil(r.d-Math.max(0,M()))):0,pausado:U&&r.p!==null,mudo:U&&r.mudo,repetir:w,automatico:v,espera:x,so:U&&r.so,fila:y.map(R=>({...R})),amigo:U&&r.f?{faixa:r.f,nome:r.nome,autor:r.autor,dura:r.d}:null,aviso:g}},aoMudar(U){return i.add(U),()=>i.delete(U)},soMusicas(){if(!n.dono())throw new Error("S\xF3 o Owner comanda o show.");if(!O()||!r.f)return me(0,!0);k(),m=!1,J({so:!0,i:rt.length-1})},retomar:re,receber:Se,atualizar:te,largar(){!s&&O()&&(r={...r,fim:!0})},mediu(U,w){let v=Ue.findIndex(y=>y.id===U);if(v<0||!Go(Ue[v],w))return;let x=C(qo)||{};x[U]!==w&&P(qo,{...x,[U]:w}),s&&O()&&!r.f&&r.i===v&&r.d!==Math.ceil(w)&&J({d:Math.ceil(w)})},acabou(U){s&&O()&&!r.f&&!f&&Ue[r.i].id===U&&M()<r.d&&J({d:Math.max(5,+M().toFixed(1))})},falhou(U,w){s&&O()&&Ue[r.i]?.id===U&&(g=`${ye(r)}: ${w} A sequ\xEAncia continua com a m\xFAsica do jogo.`,A())},get ativo(){return O()},get falta(){return O()&&r.h&&M()<(r.h<r.d?r.h:1/0)?js.bid:null},get meu(){return s&&O()},get emote(){let U=O()&&r.p===null&&b();return U?jo(U,M(),r.d):null},paraSala(){if(!(!s||!r||Date.now()-c<2e3))return c=Date.now(),r},passo:F}}var kr=class extends Error{},Re=n=>{throw new kr(n)},Xs=n=>n.toLocaleString("pt-BR"),Te=n=>String(n??"").trim(),Ko=n=>Te(n).normalize("NFD").replace(/[\u0300-\u036f]/g,""),xe={unidades:[1,1e3],segundos:[10,3600],moedasDrop:[1,1e5],moedasEntrega:[-1e9,1e9],limiteSkin:[1,1e6],multiplicador:[0,10],diaria:[0,1e4],posicao:[-1e5,1e5],gemasDrop:[1,1e3],gemasEntrega:[-1e5,1e5],gemasDia:[0,1e3],precoItem:[0,1e5],pacoteReais:[1,1e3],torneioMinutos:[1,60],quizSegundos:[10,120],recursoMoedas:[0,1e5],recursoPedra:[0,999],recursoPeixes:[0,50]},wd=["auto","limpo","chuva","tempestade","palco","disco","neon","aurora","sangue","ouro","fogos"];function L0(n){let e=Te(n).replace(/\s/g,"");return/^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(e)&&(e=e.replace(/\./g,"")),e=e.replace(",","."),/^[+-]?(\d+\.?\d*|\.\d+)$/.test(e)?Number(e):NaN}function De(n,e,t,[i,r],{padrao:s,inteiro:a=!0}={}){if(Te(t)===""&&s!==void 0)return s;let o=L0(t);return Number.isNaN(o)&&Re(`${e}: digite um n\xFAmero de ${Xs(i)} a ${Xs(r)}.`),a&&(o=Math.trunc(o)),o>r?(n.push(`${e}: m\xE1x. ${Xs(r)}.`),r):o<i?(n.push(`${e}: m\xEDn. ${Xs(i)}.`),i):o||0}var Fr=(n,e)=>Ko(n).toLowerCase().replace(/[^a-z0-9]+/g,"_").slice(0,e).replace(/^_+|_+$/g,"");function Sd(n,e,t,i,r,s,a){let o=Fr(e,s)||Fr(t,s);return o.length<r&&Re(`O id da ${a} precisa ter pelo menos ${r} letras ou n\xFAmeros.`),i.includes(o)&&Re(`J\xE1 existe uma ${a} com o id "${o}". Escolha outro.`),o!==Te(e)&&n.push(`Id usado: ${o}.`),o}function Ri(n){let e=/^(?:BI)?[\s-]*0*(\d{1,12})$/i.exec(Te(n));return e||Re("Digite o Bird ID do jogador, por exemplo BI-000001. Ele aparece na aba Jogadores."),"BI-"+e[1].padStart(6,"0")}function Yo(n,e,t,i,r,s){let a=Ko(e).toLowerCase().replace(/^moeda$/,"moedas").replace(/^tags$/,"tag").replace(/^skins$/,"skin").replace(/^gema$/,"gemas");if(a==="moedas")return{tipo:a,valor:String(De(n,"Moedas",t,r))};if(a==="gemas"&&s)return{tipo:a,valor:String(De(n,"Gemas",t,s)||Re("Gemas: o valor n\xE3o pode ser zero."))};a!=="tag"&&a!=="skin"&&Re(`O pr\xEAmio precisa ser tag, skin${s?", moedas ou gemas":" ou moedas"}.`);let o=Te(t),c=a+"_id",l=a==="tag"?"rotulo":"nome",u=Fr(o,40);o||Re(a==="tag"?"Escolha uma tag.":"Escolha uma skin. Se a lista estiver vazia, crie uma primeiro.");let d=(a==="tag"?i.tags:i.skins)||[],h=d.find(f=>f[c]===o)||d.find(f=>f[c]===u||Fr(f[l],40)===u);return a==="tag"&&h?.tag_id==="mod"&&Re("A tag MOD vem com o cargo. Use Tornar mod, na aba Jogadores."),(!h||h[c]==="owner")&&Re(`${a==="tag"?"A tag":"A skin"} "${o}" n\xE3o existe. Veja os ids na aba Drops.`),{tipo:a,valor:h[c]}}function D0(n,e){return n.tipo==="skin"&&e.skins.find(t=>t.skin_id===n.valor)?.efeitos?.entrega==="direta"&&Re("Essa skin \xE9 exclusiva. Use Enviar skin, na aba Drops, para escolher quem recebe."),n}var qe=n=>(...e)=>{let t=[];return{v:n(t,...e),avisos:t}},Zo=qe((n,e)=>({texto:Te(e).slice(0,200)||Re("Escreva a mensagem do an\xFAncio.")})),Qo=qe((n,e,t,i,r,s)=>({...D0(Yo(n,e,t,s,xe.moedasDrop,xe.gemasDrop),s),max:De(n,"Unidades",i,xe.unidades,{padrao:1}),segundos:De(n,"Segundos",r,xe.segundos,{padrao:60})})),Ed=qe((n,e,t,i,r)=>({birdId:Ri(e),...Yo(n,t,i,r,xe.moedasEntrega,xe.gemasEntrega)})),Md=qe((n,e,t,i,r)=>{let s=Te(t)||Te(e)||Re("Escreva o texto da tag.");s.length>16&&n.push("O texto da tag foi cortado em 16 letras.");let a=/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(Te(i));return a||n.push("A cor n\xE3o era v\xE1lida e usei a dourada."),{id:Sd(n,e,s,(r||[]).map(o=>o.tag_id),2,30,"tag"),rotulo:s.slice(0,16).trim(),cor:a?"#"+a[1].toLowerCase():"#f2c14e"}}),Ad=qe((n,e,t,i,r,s,a)=>{let o=(Te(t)||Te(e)||Re("Escreva o nome da skin.")).slice(0,40),c=Fr(i||"calopsita",40);return a.includes(c)||Re(`A ave base "${Te(i)}" n\xE3o existe. Use: ${a.join(", ")}.`),{id:Sd(n,e,o,(s||[]).map(l=>l.skin_id),3,40,"skin"),nome:o,ave:c,limite:De(n,"Limite",r,xe.limiteSkin,{padrao:null})}}),Td=qe((n,e,t,i,r)=>({nome:Te(e).slice(0,80)||Re("D\xEA um nome para a competi\xE7\xE3o."),descricao:Te(t).slice(0,500),recompensas:i.map((s,a)=>{if(!Te(s))return null;let[o,...c]=s.split(":");return c.length||Re(`O pr\xEAmio do ${a+1}\xBA lugar precisa ser tipo:valor, por exemplo moedas:500.`),{posicao:a+1,...Yo(n,o,c.join(":"),r,xe.moedasDrop)}}).filter(Boolean)})),Rd=qe((n,e)=>[...new Set(Te(e).split(/[,;\n]+|\s+(?=BI)|(?<=\d)\s+/i).map(Te).filter(Boolean).map(Ri))]),Cd=qe((n,e,t)=>({multiplicador:De(n,"Multiplicador",e,xe.multiplicador,{inteiro:!1}),diaria:De(n,"Recompensa di\xE1ria",t,xe.diaria)})),ec=qe((n,e,t,i)=>{let r=(s,a)=>De(n,s,a,xe.posicao,{inteiro:!1});return{x:r("X",e),y:r("Y",t),z:r("Z",i)}}),Pd=qe((n,e,t,i)=>({moedas:De(n,"Moedas",e,xe.recursoMoedas,{padrao:0}),pedra:De(n,"Pedras",t,xe.recursoPedra,{padrao:0}),peixes:De(n,"Peixes",i,xe.recursoPeixes,{padrao:0})})),Id=qe((n,e,t)=>({birdId:Ri(e),valor:De(n,"Gemas",t,xe.gemasEntrega)||Re("Gemas: o valor n\xE3o pode ser zero.")})),Od=qe((n,e)=>De(n,"Gemas por dia",e,xe.gemasDia)),Ld=qe((n,e)=>De(n,"Pre\xE7o",e,xe.precoItem)),Dd=qe((n,e)=>Math.round(De(n,"Pre\xE7o em reais",Te(e).replace(/^R\$\s*/i,""),xe.pacoteReais,{inteiro:!1})*100)),Nd=qe((n,e,t,i,r)=>{let s=De(n,"Moedas",i,xe.recursoMoedas,{padrao:0}),a=De(n,"Gemas",r,[0,1e3],{padrao:0}),o=[1,.5,.25];return{modo:e,minutos:De(n,"Minutos",t,xe.torneioMinutos,{padrao:5}),premios:o.flatMap((c,l)=>[["moedas",s],["gemas",a]].map(([u,d])=>({posicao:l+1,tipo:u,valor:String(Math.round(d*c))}))).filter(c=>c.valor!=="0")}}),Ud=qe((n,e,t,i,r,s,a)=>{let o=Te(e).slice(0,160),c=t.map(l=>Te(l).slice(0,60)).filter(Boolean);return o&&(o.length<3&&Re("Escreva a pergunta do quiz."),(c.length<2||!Te(t[0]))&&Re("Escreva a resposta certa e pelo menos uma errada."),new Set(c).size!==c.length&&Re("As respostas do quiz precisam ser diferentes.")),{pergunta:o||null,opcoes:o?c:null,segundos:De(n,"Segundos",i,xe.quizSegundos,{padrao:30}),tipo:r,valor:De(n,"Pr\xEAmio",s,r==="gemas"?xe.gemasDrop:xe.moedasDrop,{padrao:10}),vagas:De(n,"Ganhadores",a,xe.unidades,{padrao:100})}}),tc=qe((n,e,t,i,r,s,a=Date.now())=>{let o=new Date(e||NaN);Number.isNaN(o.getTime())&&Re("Escolha o dia e a hora do evento."),o.getTime()<=a&&Re("Essa hora j\xE1 passou. Escolha uma hora no futuro.");let c=u=>(n.push(...u.avisos),u.v),l={};if(t==="anuncio")l=c(Zo(i));else if(t==="musica"){let u=Te(i)||s[0];s.includes(u)||Re("Essa m\xFAsica n\xE3o existe. Use: "+s.join(", ")+"."),l={faixa:u}}else if(t==="clima"){let u=Ko(i).toLowerCase()||"chuva";wd.includes(u)||Re("Esse clima n\xE3o existe. Use: "+wd.join(", ")+"."),l={modo:u}}else if(t==="drop"){let[u,d,h,f]=Te(i).split(":");l=c(Qo(u,d,h,f,r))}else if(t==="teleporte_todos"){let u=Te(i).split(/[,;]\s*/);u.length!==3&&Re("Digite a posi\xE7\xE3o como x,y,z. Exemplo: 0,5,0."),l=c(ec(...u))}else if(t==="gigante"){let[u,d]=Te(i).toLowerCase().split(":").map(h=>h.trim());l={escala:!u||u==="reset"?1:De(n,"Tamanho",u.replace(/x$/,""),[1,1e3],{inteiro:!1}),colisao:d?!["off","0","nao","n\xE3o","desligada"].includes(d):!0}}return{quando:o.toISOString(),dados:l}});var Mc=0,U0=1;var kd=1;var Fd=100;var Bd=204,zd=205;var Vd=0,Hd=1,Gd=2,_a=3,$d=4,Wd=5,qd=6,jd=7,k0=0;var Mh=300;var Xd=1e3,Js=1001,Jd=1002,Kd=1003;var F0=1006;var B0=1008;var z0=1009;var Ah=1015;var V0=1023;var H0=1028;var Th=2201;var ya=2300,Ac=2301,nc=2302,Yd=2400,Zd=2401,Qd=2402;var Rh="",wn="srgb",jc="srgb-linear",G0="display-p3",Ch="display-p3-linear",Tc="linear",eh="srgb",th="rec709",nh="p3";var Ci=7680;var ih=519;var Rc=35044;var Ks=2e3,rh=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kE=Math.PI/180,FE=180/Math.PI;function En(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[e&255]+Je[e>>8&255]+"-"+Je[e>>16&15|64]+Je[e>>24&255]+"-"+Je[t&63|128]+Je[t>>8&255]+"-"+Je[t>>16&255]+Je[t>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function $0(n,e){return(n%e+e)%e}function ic(n,e,t){return(1-t)*n+t*e}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],m=r[0],g=r[3],_=r[6],S=r[1],M=r[4],O=r[7],b=r[2],C=r[5],P=r[8];return s[0]=a*m+o*S+c*b,s[3]=a*g+o*M+c*C,s[6]=a*_+o*O+c*P,s[1]=l*m+u*S+d*b,s[4]=l*g+u*M+d*C,s[7]=l*_+u*O+d*P,s[2]=h*m+f*S+p*b,s[5]=h*g+f*M+p*C,s[8]=h*_+f*O+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,f=l*s-a*c,p=t*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*l-u*i)*m,e[2]=(o*i-r*a)*m,e[3]=h*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-o*t)*m,e[6]=f*m,e[7]=(i*c-l*t)*m,e[8]=(a*t-i*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new fe;function W0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var ah=new fe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),oh=new fe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Br={[jc]:{transfer:Tc,primaries:th,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[wn]:{transfer:eh,primaries:th,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ch]:{transfer:Tc,primaries:nh,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(oh),fromReference:n=>n.applyMatrix3(ah)},[G0]:{transfer:eh,primaries:nh,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(oh),fromReference:n=>n.applyMatrix3(ah).convertLinearToSRGB()}},q0=new Set([jc,Ch]),Mt={enabled:!0,_workingColorSpace:jc,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!q0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Br[e].toReference,r=Br[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Br[n].primaries},getTransfer:function(n){return n===Rh?Tc:Br[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Br[e].luminanceCoefficients)}};function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Pi,Cc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=sh("canvas")),Pi.width=e.width,Pi.height=e.height;let i=Pi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sh("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j0=0,Pc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ac(r[a].image)):s.push(ac(r[a]))}else s=ac(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X0=0,Ji=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Js,r=Js,s=F0,a=B0,o=V0,c=z0,l=n.DEFAULT_ANISOTROPY,u=Rh){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=En(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xd:e.x=e.x-Math.floor(e.x);break;case Js:e.x=e.x<0?0:1;break;case Jd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xd:e.y=e.y-Math.floor(e.y);break;case Js:e.y=e.y<0?0:1;break;case Jd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ji.DEFAULT_IMAGE=null;Ji.DEFAULT_MAPPING=Mh;Ji.DEFAULT_ANISOTROPY=1;var Jr=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],m=c[2],g=c[6],_=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,O=(f+1)/2,b=(_+1)/2,C=(u+h)/4,P=(d+m)/4,A=(p+g)/4;return M>O&&M>b?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=C/i,s=P/i):O>b?O<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(O),i=C/r,s=A/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=P/s,r=A/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(d-m)/S,this.z=(h-u)/S,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var mt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],p=s[a+2],m=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||c!==h||l!==f||u!==p){let g=1-o,_=c*h+l*f+u*p+d*m,S=_>=0?1:-1,M=1-_*_;if(M>Number.EPSILON){let b=Math.sqrt(M),C=Math.atan2(b,_*S);g=Math.sin(g*C)/b,o=Math.sin(o*C)/b}let O=o*S;if(c=c*g+h*O,l=l*g+f*O,u=u*g+p*O,d=d*g+m*O,g===1-o){let b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-o*f,e[t+2]=l*p+u*f+o*h-c*d,e[t+3]=u*p-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),f=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new D,ch=new mt,ct=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(At.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(At.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=At.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,At):At.fromBufferAttribute(s,a),At.applyMatrix4(e.matrixWorld),this.expandByPoint(At);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ys.copy(i.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,At),At.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Zs.subVectors(this.max,zr),Ii.subVectors(e.a,zr),Oi.subVectors(e.b,zr),Li.subVectors(e.c,zr),vn.subVectors(Oi,Ii),_n.subVectors(Li,Oi),$n.subVectors(Ii,Li);let t=[0,-vn.z,vn.y,0,-_n.z,_n.y,0,-$n.z,$n.y,vn.z,0,-vn.x,_n.z,0,-_n.x,$n.z,0,-$n.x,-vn.y,vn.x,0,-_n.y,_n.x,0,-$n.y,$n.x,0];return!cc(t,Ii,Oi,Li,Zs)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,Ii,Oi,Li,Zs))?!1:(Qs.crossVectors(vn,_n),t=[Qs.x,Qs.y,Qs.z],cc(t,Ii,Oi,Li,Zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,At).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(At).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(an),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},an=[new D,new D,new D,new D,new D,new D,new D,new D],At=new D,Ys=new ct,Ii=new D,Oi=new D,Li=new D,vn=new D,_n=new D,$n=new D,zr=new D,Zs=new D,Qs=new D,Wn=new D;function cc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Wn.fromArray(n,s);let o=r.x*Math.abs(Wn.x)+r.y*Math.abs(Wn.y)+r.z*Math.abs(Wn.z),c=e.dot(Wn),l=t.dot(Wn),u=i.dot(Wn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var J0=new ct,Vr=new D,lc=new D,Mn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):J0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(lc)),this.expandByPoint(Vr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new D,uc=new D,ea=new D,yn=new D,dc=new D,ta=new D,hc=new D,Ic=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,on)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=on.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(on.copy(this.origin).addScaledVector(this.direction,t),on.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){uc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),yn.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=yn.dot(this.direction),c=-yn.dot(ea),l=yn.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*c-o,h=a*o-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(uc).addScaledVector(ea,h),f}intersectSphere(e,t){on.subVectors(e.center,this.origin);let i=on.dot(this.direction),r=on.dot(on)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,on)!==null}intersectTriangle(e,t,i,r,s){dc.subVectors(t,e),ta.subVectors(i,e),hc.crossVectors(dc,ta);let a=this.direction.dot(hc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yn.subVectors(this.origin,e);let c=o*this.direction.dot(ta.crossVectors(yn,ta));if(c<0)return null;let l=o*this.direction.dot(dc.cross(yn));if(l<0||c+l>a)return null;let u=-o*yn.dot(hc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class n{constructor(e,t,i,r,s,a,o,c,l,u,d,h,f,p,m,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,f,p,m,g)}set(e,t,i,r,s,a,o,c,l,u,d,h,f,p,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Di.setFromMatrixColumn(e,0).length(),s=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,m=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-m*l,t[9]=-o*c,t[2]=m-h*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h+m*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=m+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h-m*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=m-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,m=o*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+m,t[1]=c*d,t[5]=m*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=a*c,f=a*l,p=o*c,m=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+m,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,Y0)}lookAt(e,t,i){let r=this.elements;return ft.subVectors(e,t),ft.lengthSq()===0&&(ft.z=1),ft.normalize(),bn.crossVectors(i,ft),bn.lengthSq()===0&&(Math.abs(i.z)===1?ft.x+=1e-4:ft.z+=1e-4,ft.normalize(),bn.crossVectors(i,ft)),bn.normalize(),na.crossVectors(ft,bn),r[0]=bn.x,r[4]=na.x,r[8]=ft.x,r[1]=bn.y,r[5]=na.y,r[9]=ft.y,r[2]=bn.z,r[6]=na.z,r[10]=ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],m=i[6],g=i[10],_=i[14],S=i[3],M=i[7],O=i[11],b=i[15],C=r[0],P=r[4],A=r[8],T=r[12],I=r[1],z=r[5],q=r[9],J=r[13],ee=r[2],le=r[6],pe=r[10],me=r[14],se=r[3],_e=r[7],ve=r[11],we=r[15];return s[0]=a*C+o*I+c*ee+l*se,s[4]=a*P+o*z+c*le+l*_e,s[8]=a*A+o*q+c*pe+l*ve,s[12]=a*T+o*J+c*me+l*we,s[1]=u*C+d*I+h*ee+f*se,s[5]=u*P+d*z+h*le+f*_e,s[9]=u*A+d*q+h*pe+f*ve,s[13]=u*T+d*J+h*me+f*we,s[2]=p*C+m*I+g*ee+_*se,s[6]=p*P+m*z+g*le+_*_e,s[10]=p*A+m*q+g*pe+_*ve,s[14]=p*T+m*J+g*me+_*we,s[3]=S*C+M*I+O*ee+b*se,s[7]=S*P+M*z+O*le+b*_e,s[11]=S*A+M*q+O*pe+b*ve,s[15]=S*T+M*J+O*me+b*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],_=e[15];return p*(+s*c*d-r*l*d-s*o*h+i*l*h+r*o*f-i*c*f)+m*(+t*c*f-t*l*h+s*a*h-r*a*f+r*l*u-s*c*u)+g*(+t*l*d-t*o*f-s*a*d+i*a*f+s*o*u-i*l*u)+_*(-r*o*u-t*c*d+t*o*h+r*a*d-i*a*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],_=e[15],S=d*g*l-m*h*l+m*c*f-o*g*f-d*c*_+o*h*_,M=p*h*l-u*g*l-p*c*f+a*g*f+u*c*_-a*h*_,O=u*m*l-p*d*l+p*o*f-a*m*f-u*o*_+a*d*_,b=p*d*c-u*m*c-p*o*h+a*m*h+u*o*g-a*d*g,C=t*S+i*M+r*O+s*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=S*P,e[1]=(m*h*s-d*g*s-m*r*f+i*g*f+d*r*_-i*h*_)*P,e[2]=(o*g*s-m*c*s+m*r*l-i*g*l-o*r*_+i*c*_)*P,e[3]=(d*c*s-o*h*s-d*r*l+i*h*l+o*r*f-i*c*f)*P,e[4]=M*P,e[5]=(u*g*s-p*h*s+p*r*f-t*g*f-u*r*_+t*h*_)*P,e[6]=(p*c*s-a*g*s-p*r*l+t*g*l+a*r*_-t*c*_)*P,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*f+t*c*f)*P,e[8]=O*P,e[9]=(p*d*s-u*m*s-p*i*f+t*m*f+u*i*_-t*d*_)*P,e[10]=(a*m*s-p*o*s+p*i*l-t*m*l-a*i*_+t*o*_)*P,e[11]=(u*o*s-a*d*s-u*i*l+t*d*l+a*i*f-t*o*f)*P,e[12]=b*P,e[13]=(u*m*r-p*d*r+p*i*h-t*m*h-u*i*g+t*d*g)*P,e[14]=(p*o*r-a*m*r-p*i*c+t*m*c+a*i*g-t*o*g)*P,e[15]=(a*d*r-u*o*r+u*i*c-t*d*c-a*i*h+t*o*h)*P,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,f=s*u,p=s*d,m=a*u,g=a*d,_=o*d,S=c*l,M=c*u,O=c*d,b=i.x,C=i.y,P=i.z;return r[0]=(1-(m+_))*b,r[1]=(f+O)*b,r[2]=(p-M)*b,r[3]=0,r[4]=(f-O)*C,r[5]=(1-(h+_))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(p+M)*P,r[9]=(g-S)*P,r[10]=(1-(h+m))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Di.set(r[0],r[1],r[2]).length(),a=Di.set(r[4],r[5],r[6]).length(),o=Di.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Tt.copy(this);let l=1/s,u=1/a,d=1/o;return Tt.elements[0]*=l,Tt.elements[1]*=l,Tt.elements[2]*=l,Tt.elements[4]*=u,Tt.elements[5]*=u,Tt.elements[6]*=u,Tt.elements[8]*=d,Tt.elements[9]*=d,Tt.elements[10]*=d,t.setFromRotationMatrix(Tt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Ks){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),f,p;if(o===Ks)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===rh)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ks){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(a-s),h=(t+e)*l,f=(i+r)*u,p,m;if(o===Ks)p=(a+s)*d,m=-2*d;else if(o===rh)p=s*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=m,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Di=new D,Tt=new ot,K0=new D(0,0,0),Y0=new D(1,1,1),bn=new D,na=new D,ft=new D,lh=new ot,uh=new mt,An=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var Oc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z0=0,dh=new D,Ni=new mt,cn=new ot,ia=new D,Hr=new D,Q0=new D,ev=new mt,hh=new D(1,0,0),fh=new D(0,1,0),ph=new D(0,0,1),mh={type:"added"},tv={type:"removed"},Ui={type:"childadded",child:null},fc={type:"childremoved",child:null},gt=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new An,i=new mt,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new fe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(Hr,ia,this.up):cn.lookAt(ia,Hr,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),Ni.setFromRotationMatrix(cn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tv),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,ev,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};gt.DEFAULT_UP=new D(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rt=new D,ln=new D,pc=new D,un=new D,ki=new D,Fi=new D,gh=new D,mc=new D,gc=new D,vc=new D,_c=new Jr,yc=new Jr,bc=new Jr,Sn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Rt.subVectors(e,t),r.cross(Rt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Rt.subVectors(r,t),ln.subVectors(i,t),pc.subVectors(e,t);let a=Rt.dot(Rt),o=Rt.dot(ln),c=Rt.dot(pc),l=ln.dot(ln),u=ln.dot(pc),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,p=(a*u-o*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,un.x),c.addScaledVector(a,un.y),c.addScaledVector(o,un.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return _c.setScalar(0),yc.setScalar(0),bc.setScalar(0),_c.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,i),bc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_c,s.x),a.addScaledVector(yc,s.y),a.addScaledVector(bc,s.z),a}static isFrontFacing(e,t,i,r){return Rt.subVectors(i,t),ln.subVectors(e,t),Rt.cross(ln).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rt.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Rt.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ki.subVectors(r,i),Fi.subVectors(s,i),mc.subVectors(e,i);let c=ki.dot(mc),l=Fi.dot(mc);if(c<=0&&l<=0)return t.copy(i);gc.subVectors(e,r);let u=ki.dot(gc),d=Fi.dot(gc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(ki,a);vc.subVectors(e,s);let f=ki.dot(vc),p=Fi.dot(vc);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Fi,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return gh.subVectors(s,r),o=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(gh,o);let _=1/(g+m+h);return a=m*_,o=h*_,t.copy(i).addScaledVector(ki,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},ra={h:0,s:0,l:0};function xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=$0(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=xc(a,s,e+1/3),this.g=xc(a,s,e),this.b=xc(a,s,e-1/3)}return Mt.toWorkingColorSpace(this,r),this}setStyle(e,t=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=Ph[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=sc(e.r),this.g=sc(e.g),this.b=sc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Mt.fromWorkingColorSpace(Ke.copy(this),e),Math.round(at(Ke.r*255,0,255))*65536+Math.round(at(Ke.g*255,0,255))*256+Math.round(at(Ke.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(Ke.copy(this),t);let i=Ke.r,r=Ke.g,s=Ke.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(Ke.copy(this),t),e.r=Ke.r,e.g=Ke.g,e.b=Ke.b,e}getStyle(e=wn){Mt.fromWorkingColorSpace(Ke.copy(this),e);let t=Ke.r,i=Ke.g,r=Ke.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(ra);let i=ic(xn.h,ra.h,t),r=ic(xn.s,ra.s,t),s=ic(xn.l,ra.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Ne;Ne.NAMES=Ph;var nv=0,ba=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=En(),this.name="",this.type="Material",this.blending=kd,this.side=Mc,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=zd,this.blendEquation=Fd,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kd&&(i.blending=this.blending),this.side!==Mc&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bd&&(i.blendSrc=this.blendSrc),this.blendDst!==zd&&(i.blendDst=this.blendDst),this.blendEquation!==Fd&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_a&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=k0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Be=new D,sa=new Oe,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this.updateRanges=[],this.gpuType=Ah,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Be.fromBufferAttribute(this,t),Be.applyMatrix3(e),this.setXYZ(t,Be.x,Be.y,Be.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Be.fromBufferAttribute(this,t),Be.applyMatrix4(e),this.setXYZ(t,Be.x,Be.y,Be.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Be.fromBufferAttribute(this,t),Be.applyNormalMatrix(e),this.setXYZ(t,Be.x,Be.y,Be.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Be.fromBufferAttribute(this,t),Be.transformDirection(e),this.setXYZ(t,Be.x,Be.y,Be.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ht(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Me(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ht(t,this.array)),t}setX(e,t){return this.normalized&&(t=Me(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ht(t,this.array)),t}setY(e,t){return this.normalized&&(t=Me(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ht(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Me(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ht(t,this.array)),t}setW(e,t){return this.normalized&&(t=Me(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var Lc=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dc=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ji=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},iv=0,xt=new ot,wc=new gt,Bi=new D,pt=new ct,Gr=new ct,He=new D,Kr=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W0(e)?Dc:Lc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xt.makeRotationFromQuaternion(e),this.applyMatrix4(xt),this}rotateX(e){return xt.makeRotationX(e),this.applyMatrix4(xt),this}rotateY(e){return xt.makeRotationY(e),this.applyMatrix4(xt),this}rotateZ(e){return xt.makeRotationZ(e),this.applyMatrix4(xt),this}translate(e,t,i){return xt.makeTranslation(e,t,i),this.applyMatrix4(xt),this}scale(e,t,i){return xt.makeScale(e,t,i),this.applyMatrix4(xt),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ji(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];pt.setFromBufferAttribute(s),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,pt.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,pt.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(pt.min),this.boundingBox.expandByPoint(pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(pt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(pt.min,Gr.min),pt.expandByPoint(He),He.addVectors(pt.max,Gr.max),pt.expandByPoint(He)):(pt.expandByPoint(Gr.min),pt.expandByPoint(Gr.max))}pt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)He.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(He));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)He.fromBufferAttribute(o,l),c&&(Bi.fromBufferAttribute(e,l),He.add(Bi)),r=Math.max(r,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new D,c[A]=new D;let l=new D,u=new D,d=new D,h=new Oe,f=new Oe,p=new Oe,m=new D,g=new D;function _(A,T,I){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,I),h.fromBufferAttribute(s,A),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,I),u.sub(l),d.sub(l),f.sub(h),p.sub(h);let z=1/(f.x*p.y-p.x*f.y);isFinite(z)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(z),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(z),o[A].add(m),o[T].add(m),o[I].add(m),c[A].add(g),c[T].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,T=S.length;A<T;++A){let I=S[A],z=I.start,q=I.count;for(let J=z,ee=z+q;J<ee;J+=3)_(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let M=new D,O=new D,b=new D,C=new D;function P(A){b.fromBufferAttribute(r,A),C.copy(b);let T=o[A];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),O.crossVectors(C,T);let z=O.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,z)}for(let A=0,T=S.length;A<T;++A){let I=S[A],z=I.start,q=I.count;for(let J=z,ee=z+q;J<ee;J+=3)P(e.getX(J+0)),P(e.getX(J+1)),P(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new D,s=new D,a=new D,o=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)He.fromBufferAttribute(e,t),He.normalize(),e.setXYZ(t,He.x,He.y,He.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*u;for(let _=0;_<u;_++)h[p++]=l[f++]}return new Gt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new ot,qn=new Ic,aa=new Mn,_h=new D,oa=new D,ca=new D,la=new D,Sc=new D,ua=new D,yh=new D,da=new D,$t=class extends gt{constructor(e=new Kr,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ua.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],d=s[c];u!==0&&(Sc.fromBufferAttribute(d,e),a?ua.addScaledVector(Sc,u):ua.addScaledVector(Sc.sub(t),u))}t.add(ua)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),qn.copy(e.ray).recast(e.near),!(aa.containsPoint(qn.origin)===!1&&(qn.intersectSphere(aa,_h)===null||qn.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(vh.copy(s).invert(),qn.copy(e.ray).applyMatrix4(vh),!(i.boundingBox!==null&&qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qn)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let g=h[p],_=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let O=S,b=M;O<b;O+=3){let C=o.getX(O),P=o.getX(O+1),A=o.getX(O+2);r=ha(this,_,e,i,l,u,d,C,P,A),r&&(r.faceIndex=Math.floor(O/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=p,_=m;g<_;g+=3){let S=o.getX(g),M=o.getX(g+1),O=o.getX(g+2);r=ha(this,a,e,i,l,u,d,S,M,O),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let g=h[p],_=a[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let O=S,b=M;O<b;O+=3){let C=O,P=O+1,A=O+2;r=ha(this,_,e,i,l,u,d,C,P,A),r&&(r.faceIndex=Math.floor(O/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,_=m;g<_;g+=3){let S=g,M=g+1,O=g+2;r=ha(this,a,e,i,l,u,d,S,M,O),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function rv(n,e,t,i,r,s,a,o){let c;if(e.side===U0?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Mc,o),c===null)return null;da.copy(o),da.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(da);return l<t.near||l>t.far?null:{distance:l,point:da.clone(),object:n}}function ha(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,oa),n.getVertexPosition(c,ca),n.getVertexPosition(l,la);let u=rv(n,e,t,i,oa,ca,la,yh);if(u){let d=new D;Sn.getBarycoord(yh,oa,ca,la,d),r&&(u.uv=Sn.getInterpolatedAttribute(r,o,c,l,d,new Oe)),s&&(u.uv1=Sn.getInterpolatedAttribute(s,o,c,l,d,new Oe)),a&&(u.normal=Sn.getInterpolatedAttribute(a,o,c,l,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new D,materialIndex:0};Sn.getNormal(oa,ca,la,h.normal),u.face=h,u.barycoord=d}return u}var Xn=class n extends Kr{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ji(l,3)),this.setAttribute("normal",new ji(u,3)),this.setAttribute("uv",new ji(d,2));function p(m,g,_,S,M,O,b,C,P,A,T){let I=O/P,z=b/A,q=O/2,J=b/2,ee=C/2,le=P+1,pe=A+1,me=0,se=0,_e=new D;for(let ve=0;ve<pe;ve++){let we=ve*z-J;for(let ke=0;ke<le;ke++){let ye=ke*I-q;_e[m]=ye*S,_e[g]=we*M,_e[_]=ee,l.push(_e.x,_e.y,_e.z),_e[m]=0,_e[g]=0,_e[_]=C>0?1:-1,u.push(_e.x,_e.y,_e.z),d.push(ke/P),d.push(1-ve/A),me+=1}}for(let ve=0;ve<A;ve++)for(let we=0;we<P;we++){let ke=h+we+le*ve,ye=h+we+le*(ve+1),F=h+(we+1)+le*(ve+1),E=h+(we+1)+le*ve;c.push(ke,ye,E),c.push(ye,F,E),se+=6}o.addGroup(f,se,T),f+=se,h+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sv(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function st(n){let e={};for(let t=0;t<n.length;t++){let i=sv(n[t]);for(let r in i)e[r]=i[r]}return e}var av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hv=`#ifdef USE_AOMAP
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
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pv=`#ifdef USE_BATCHING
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
#endif`,mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_v=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,bv=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`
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
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jv=`#ifdef USE_GRADIENTMAP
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
}`,Xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yv=`uniform bool receiveShadow;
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
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,r_=`struct PhysicalMaterial {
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
}`,s_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,fy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Oy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:av,alphahash_pars_fragment:ov,alphamap_fragment:cv,alphamap_pars_fragment:lv,alphatest_fragment:uv,alphatest_pars_fragment:dv,aomap_fragment:hv,aomap_pars_fragment:fv,batching_pars_vertex:pv,batching_vertex:mv,begin_vertex:gv,beginnormal_vertex:vv,bsdfs:_v,iridescence_fragment:yv,bumpmap_pars_fragment:bv,clipping_planes_fragment:xv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:Ev,color_fragment:Mv,color_pars_fragment:Av,color_pars_vertex:Tv,color_vertex:Rv,common:Cv,cube_uv_reflection_fragment:Pv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Ov,displacementmap_vertex:Lv,emissivemap_fragment:Dv,emissivemap_pars_fragment:Nv,colorspace_fragment:Uv,colorspace_pars_fragment:kv,envmap_fragment:Fv,envmap_common_pars_fragment:Bv,envmap_pars_fragment:zv,envmap_pars_vertex:Vv,envmap_physical_pars_fragment:Zv,envmap_vertex:Hv,fog_vertex:Gv,fog_pars_vertex:$v,fog_fragment:Wv,fog_pars_fragment:qv,gradientmap_pars_fragment:jv,lightmap_pars_fragment:Xv,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:Kv,lights_pars_begin:Yv,lights_toon_fragment:Qv,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:r_,lights_fragment_begin:s_,lights_fragment_maps:a_,lights_fragment_end:o_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:d_,map_fragment:h_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:v_,morphinstance_vertex:__,morphcolor_vertex:y_,morphnormal_vertex:b_,morphtarget_pars_vertex:x_,morphtarget_vertex:w_,normal_fragment_begin:S_,normal_fragment_maps:E_,normal_pars_fragment:M_,normal_pars_vertex:A_,normal_vertex:T_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:O_,opaque_fragment:L_,packing:D_,premultiplied_alpha_fragment:N_,project_vertex:U_,dithering_fragment:k_,dithering_pars_fragment:F_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:z_,shadowmap_pars_fragment:V_,shadowmap_pars_vertex:H_,shadowmap_vertex:G_,shadowmask_pars_fragment:$_,skinbase_vertex:W_,skinning_pars_vertex:q_,skinning_vertex:j_,skinnormal_vertex:X_,specularmap_fragment:J_,specularmap_pars_fragment:K_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:Q_,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:ry,background_vert:sy,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:cy,cube_vert:ly,cube_frag:uy,depth_vert:dy,depth_frag:hy,distanceRGBA_vert:fy,distanceRGBA_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:vy,linedashed_frag:_y,meshbasic_vert:yy,meshbasic_frag:by,meshlambert_vert:xy,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ey,meshnormal_vert:My,meshnormal_frag:Ay,meshphong_vert:Ty,meshphong_frag:Ry,meshphysical_vert:Cy,meshphysical_frag:Py,meshtoon_vert:Iy,meshtoon_frag:Oy,points_vert:Ly,points_frag:Dy,shadow_vert:Ny,shadow_frag:Uy,sprite_vert:ky,sprite_frag:Fy},Z={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},bh={basic:{uniforms:st([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:st([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:st([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:st([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:st([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:st([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:st([Z.points,Z.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:st([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:st([Z.common,Z.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:st([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:st([Z.sprite,Z.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:st([Z.common,Z.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:st([Z.lights,Z.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bh.physical={uniforms:st([bh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var jn=(1+Math.sqrt(5))/2,zi=1/jn,BE=[new D(-jn,zi,0),new D(jn,zi,0),new D(-zi,0,jn),new D(zi,0,jn),new D(0,jn,-zi),new D(0,jn,zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];var zE=new Float32Array(16),VE=new Float32Array(9),HE=new Float32Array(4);var GE={[Vd]:Hd,[Gd]:qd,[$d]:jd,[_a]:Wd,[Hd]:Vd,[qd]:Gd,[jd]:$d,[Wd]:_a};var Ki=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},et=new D,xa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)et.fromBufferAttribute(this,t),et.applyMatrix4(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)et.fromBufferAttribute(this,t),et.applyNormalMatrix(e),this.setXYZ(t,et.x,et.y,et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)et.fromBufferAttribute(this,t),et.transformDirection(e),this.setXYZ(t,et.x,et.y,et.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ht(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Me(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Me(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Me(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Me(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ht(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ht(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ht(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ht(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array),r=Me(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Me(t,this.array),i=Me(i,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yr=class extends ba{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vi,$r=new D,Hi=new D,Gi=new D,$i=new Oe,Wr=new Oe,Ih=new ot,fa=new D,qr=new D,pa=new D,xh=new Oe,Ec=new Oe,wh=new Oe,wa=class extends gt{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new Kr;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Nc(t,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new xa(i,3,0,!1)),Vi.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=Vi,this.material=e,this.center=new Oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Ih.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Gi.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;ma(fa.set(-.5,-.5,0),Gi,a,Hi,r,s),ma(qr.set(.5,-.5,0),Gi,a,Hi,r,s),ma(pa.set(.5,.5,0),Gi,a,Hi,r,s),xh.set(0,0),Ec.set(1,0),wh.set(1,1);let o=e.ray.intersectTriangle(fa,qr,pa,!1,$r);if(o===null&&(ma(qr.set(-.5,.5,0),Gi,a,Hi,r,s),Ec.set(0,1),o=e.ray.intersectTriangle(fa,pa,qr,!1,$r),o===null))return;let c=e.ray.origin.distanceTo($r);c<e.near||c>e.far||t.push({distance:c,point:$r.clone(),uv:Sn.getInterpolation($r,fa,qr,pa,xh,Ec,wh,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ma(n,e,t,i,r,s){$i.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Wr.x=s*$i.x-r*$i.y,Wr.y=r*$i.x+s*$i.y):Wr.copy($i),n.copy(e),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(Ih)}var Uc=class extends Ji{constructor(e=null,t=1,i=1,r,s,a,o,c,l=Kd,u=Kd,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wi=new ot,Sh=new ot,ga=[],Eh=new ct,By=new ot,jr=new $t,Xr=new Mn,Zr=class extends $t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,By)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wi),Eh.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wi),Xr.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Wi),Sh.multiplyMatrices(i,Wi),jr.matrixWorld=Sh,jr.raycast(e,ga);for(let a=0,o=ga.length;a<o;a++){let c=ga[a];c.instanceId=s,c.object=this,t.push(c)}ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(r*this.count),r,this.count,H0,Ah));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function va(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Yi=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Yi{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zd:s=e,o=2*t-i;break;case Qd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Zd:a=e,c=2*i-t;break;case Qd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),m=p*p,g=m*p,_=-h*g+2*h*m-h*p,S=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,M=(-1-f)*g+(1.5+f)*m+.5*p,O=f*g-f*m;for(let b=0;b!==o;++b)s[b]=_*a[u+b]+S*a[l+b]+M*a[c+b]+O*a[d+b];return s}},Fc=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}},Bc=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ct=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&zy(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ct.prototype.TimeBufferType=Float32Array;Ct.prototype.ValueBufferType=Float32Array;Ct.prototype.DefaultInterpolation=Ac;var Jn=class extends Ct{constructor(e,t,i){super(e,t,i)}};Jn.prototype.ValueTypeName="bool";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ya;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Ct{};zc.prototype.ValueTypeName="color";var Vc=class extends Ct{};Vc.prototype.ValueTypeName="number";var Hc=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)mt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ea=class extends Ct{InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Ct{constructor(e,t,i){super(e,t,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=ya;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Ct{};Gc.prototype.ValueTypeName="vector";var $c=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},Vy=new $c,Wc=class{constructor(e){this.manager=e!==void 0?e:Vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc="\\[\\]\\.:\\/",Hy=new RegExp("["+Xc+"]","g"),Jc="[^"+Xc+"]",Gy="[^"+Xc.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Wy=/(WCOD+)?/.source.replace("WCOD",Gy),qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Xy=new RegExp("^"+$y+Wy+qy+jy+"$"),Jy=["material","materials","bones","map"],qc=class{constructor(e,t,i){let r=i||Ce.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ce=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hy,"")}static parseTrackName(e){let t=Xy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Jy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=qc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $E=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:ce,cos:Lh,PI:Ge,abs:vt,min:Zi,max:Ky}=Math,Wt=n=>n*n*(3-2*n),Aa=(n,e,t)=>{let i=n%e/e;return i<t?i/t:0},Qc={batida:null},Qr=(n,e=.35)=>Math.floor(n)+Wt(Zi(1,(n-Math.floor(n))/e));function Yy(n){let e=((Qc.batida??n*1.97)%32+32)%32,t=e%1,i=.09*vt(ce(e*Ge)),r=ce(Qr(e)*Ge/2),s=Lh(Qr(e)*Ge);if(e<8){let a=Qr(e/2,.6)%2,o=a<1?a:2-a;return{y:i,x:(o-.5)*.7,ry:(o-.5)*.9,rz:.1*s,asaE:.5+1.2*o,asaD:1.7-1.2*o,cab:[0,(.5-o)*.8,.12*s],pivo:0,clipe:"Walk"}}if(e<16){let a=e<12?1:-1,o=Qr(e%4)%2;return{y:i,x:a*.12*s,ry:a*.5,rz:-a*(.12+.06*s),asaE:a>0?2.5-o*1.1:.35,asaD:a<0?2.5-o*1.1:.35,cab:[-.3,a*.25,0],pivo:0,clipe:"Parado"}}if(e<20){let a=e-16,o=Wt(Zi(1,a/2));return a<2?{y:.25*ce(o*Ge),ry:4*Ge*o,asaE:1.4,asaD:1.4,clipe:"Parado"}:{rx:-.16,asaE:2.1,asaD:1,cab:[-.2,.5,0],rz:.14,pivo:0,clipe:"Parado"}}if(e<24){let a=e*Ge;return{y:.06*vt(ce(a)),x:.14*ce(a/2),rz:.2*ce(a/2),rx:.1*ce(a),asaE:1.3+.7*ce(a),asaD:1.3-.7*ce(a),cab:[.12*ce(a),0,-.2*ce(a/2)],pivo:0,clipe:"Parado"}}if(e<28){let a=Qr(e*2,.2)/2,o=Math.floor(a*2)%4;return{ry:.45*ce(a*Ge),asaE:[.2,1.5,1.5,.2][o],asaD:[1.5,1.5,.2,.2][o],cab:[0,.6*r,0],y:.03*(o%2),pivo:0,clipe:"Parado"}}if(e<31){let a=(e-28)%1.5/1.5;return{y:2.2*a*(1-a),rx:-.12,asaE:1.2+1.2*vt(ce(t*Ge*2)),asaD:1.2+1.2*vt(ce(t*Ge*2)),cab:[-.2,0,0],clipe:"Parado"}}return{rx:.1,ry:.5,asaE:2.6,asaD:.6,cab:[-.35,-.3,0],pivo:0,clipe:"Parado"}}var dn={mortal:{nome:"Mortal",fn:n=>{let e=Aa(n,1.25,.72);return{y:4*e*(1-e)*1.7,rx:-2*Ge*Wt(e),clipe:e?"Fly":"Parado"}}},moonwalk:{nome:"Passo do Rei"},giro:{nome:"Giro na ponta",fn:n=>({y:.05+.03*ce(n*12),ry:n*11,rx:-.08,clipe:"Parado"})},inclinada:{nome:"Inclinada",fn:n=>{let e=n%3.2;return{rx:.72*(Wt(Zi(1,e/.7))*Wt(Zi(1,Ky(0,3.2-e)/.6))),pivo:0,clipe:"Parado"}}},passinho:{nome:"Passinho",fn:n=>{let e=n*Ge*2;return{y:.13*vt(ce(e)),x:.16*ce(e/2),ry:.55*ce(e/2),rz:.2*ce(e),pivo:0,clipe:"Walk"}}},parafuso:{nome:"Parafuso",fn:n=>{let e=Aa(n,1.5,.75);return{y:4*e*(1-e)*2.1,ry:4*Ge*Wt(e),rx:.25*ce(e*Ge),clipe:e?"Fly":"Parado"}}},coreografia:{nome:"Coreografia",fn:Yy},estrela:{nome:"Estrela",fn:n=>{let e=Aa(n,1.3,.8),t=Zy(n,1.3)?1:-1;return{y:.45*ce(e*Ge),x:t*.5*Lh(e*Ge),rz:t*2*Ge*Wt(e),clipe:"Parado"}}}};function Zy(n,e){return Math.floor(n/e)%2===0}var Qy={oi:{nome:"Oi!",fn:n=>({rz:.05*ce(n*5),asaE:.1,asaD:2.2+.45*ce(n*10),clipe:"Parado"})},vem:{nome:"Vem c\xE1!",fn:n=>({y:.14*vt(ce(n*5)),rx:.12*ce(n*5),asaE:1.3+.8*ce(n*7),asaD:1.3+.8*ce(n*7),clipe:"Parado"})},valeu:{nome:"Valeu!",fn:n=>({rx:.55*Wt(Zi(1,vt(ce(n*1.96))*1.3)),asaE:.5,asaD:.5,pivo:0,clipe:"Parado"})},dancinha:{nome:"Bora dan\xE7ar!",fn:n=>{let e=n*Ge*2;return{y:.12*vt(ce(e)),rz:.16*ce(e),ry:.35*ce(e/2),asaE:.9+.8*ce(e),asaD:.9-.8*ce(e),pivo:0,clipe:"Parado"}}},ajuda:{nome:"Me ajuda!",fn:n=>({y:.32*vt(ce(n*5.5)),asaE:2.1+.5*ce(n*16),asaD:2.1-.5*ce(n*16),clipe:"Parado"})},tchau:{nome:"Tchau!",fn:n=>({y:.05*vt(ce(n*4)),rz:.09*ce(n*4),asaE:2+.5*ce(n*8),asaD:2-.5*ce(n*8),cab:[0,0,.12*ce(n*4)],pivo:0,clipe:"Parado"})},palmas:{nome:"Mandou bem!",fn:n=>{let e=vt(ce(n*9));return{y:.04*e,rx:-.1,asaE:.5+1.1*e,asaD:.5+1.1*e,cab:[-.15,0,0],clipe:"Parado"}}},naosei:{nome:"N\xE3o sei!",fn:n=>{let e=Wt(Zi(1,vt(ce(n*2))*1.6));return{y:.05*e,asaE:.3+.75*e,asaD:.3+.75*e,cab:[0,.3*ce(n*5),.25*e],clipe:"Parado"}}},uhul:{nome:"Uhul!",fn:n=>{let e=Aa(n,.95,.75);return{y:4*e*(1-e)*.9,ry:2*Ge*Wt(e),asaE:2.3,asaD:2.3,cab:[-.25,0,0],clipe:"Parado"}}},haha:{nome:"Hahaha!",fn:n=>({y:.05*vt(ce(n*15)),rx:-.2+.05*ce(n*15),asaE:.35,asaD:.35,cab:[-.25+.12*ce(n*15),0,0],clipe:"Parado"})}},Dh=n=>(dn[n]||Qy[n])?.fn,el=n=>!!Dh(n);var Kc=new mt,eb=new An,es=new D,Yc=new D,Zc=[],Oh=new WeakMap,tb=new mt,nb=new An;function ib(n,e){let t=Oh.get(n);t||Oh.set(n,t=["Wing_L","Wing_R","Head"].map(r=>n.getObjectByName(r)));let i=[[0,0,e.asaE],[0,0,-e.asaD],e.cab||[0,0,0]];t.forEach((r,s)=>{r&&(Zc.push({osso:r,q:r.quaternion.clone()}),r.quaternion.premultiply(tb.setFromEuler(nb.set(...i[s]))))})}var Nh=(n,e)=>Dh(n)?.(e).clipe??null;function Uh(n,e){Zc.push({raiz:n,p:n.position.clone(),q:n.quaternion.clone()}),e.asaE!==void 0&&ib(n,e),Kc.setFromEuler(eb.set(e.rx||0,e.ry||0,e.rz||0,"YXZ")),Yc.set(0,e.pivo??.5,0),es.copy(Yc).applyQuaternion(Kc).negate().add(Yc),es.x+=e.x||0,es.y+=e.y||0,es.multiply(n.scale).applyQuaternion(n.quaternion),n.position.add(es),n.quaternion.multiply(Kc),Object.assign(Zc.find(t=>t.raiz===n),{p2:n.position.clone(),q2:n.quaternion.clone()})}var kh=n=>n?.filme_em?Date.parse(n.filme_em):NaN,tl=n=>kh(n)+Number(n?.filme_s)*1e3,ts=(n,e)=>e<tl(n)?{inicio:kh(n),fim:tl(n)}:null;function Fh(n,e){return!n||n.modo==="novo"||e>=tl(n)?"novo":n.modo==="antes"||!n.fechada?"antes":"novo"}var Bh="birdisle.falas-filme.v1",zh=()=>{try{return localStorage.getItem(Bh)||""}catch{return""}},Vh=n=>{try{localStorage.setItem(Bh,n)}catch{}};var Qi=(n,e)=>String.fromCharCode(n.getUint8(e),n.getUint8(e+1),n.getUint8(e+2),n.getUint8(e+3)),Hh=async(n,e,t)=>new DataView(await n.slice(e,e+t).arrayBuffer());function Ta(n,e,t){let i=[];for(;e+8<=t;){let r=n.getUint32(e),s=8;if(r===1&&e+16<=t?(r=Number(n.getBigUint64(e+8)),s=16):r===0&&(r=t-e),r<s||e+r>t)break;i.push({tipo:Qi(n,e+4),de:e+s,ate:e+r}),e+=r}return i}async function rb(n){for(let e=0,t=!0;e+8<=n.size;t=!1){let i=await Hh(n,e,16),r=Qi(i,4),s=i.getUint32(0);if(s===1&&i.byteLength===16?s=Number(i.getBigUint64(8)):s===0&&(s=n.size-e),t&&r!=="ftyp"&&r!=="wide"&&r!=="mdat"&&r!=="moov"||s<8)return null;if(r==="moov")return e+s<=n.size&&s<3e7?Hh(n,e,s):null;e+=s}return null}function sb(n,e,t){for(let i=e;i+12<t;i++)if(Qi(n,i)==="esds"){let r=i+8,s=()=>{let d=0,h;do h=n.getUint8(r++),d=d<<7|h&127;while(h&128);return d};if(n.getUint8(r++)!==3)return null;s(),r+=2;let a=n.getUint8(r++);if(a&128&&(r+=2),a&64&&(r+=n.getUint8(r)+1),a&32&&(r+=2),n.getUint8(r++)!==4||(s(),n.getUint8(r)!==64)||(r+=13,n.getUint8(r++)!==5))return null;s();let o=n.getUint16(r),c=o>>11,l=o>>7&15,u=o>>3&15;return l<13&&u>0&&u<8&&[1,2,3,4,5,29].includes(c)?{aac:c>4?2:c,freq:l,canais:u}:null}return null}async function nl(n){let e=await rb(n).catch(()=>null);if(!e)return null;let t={video:null,som:null,pedacos:!1},i=(s,a)=>s&&Ta(e,s.de,s.ate).find(o=>o.tipo===a),r=Ta(e,0,e.byteLength)[0];try{for(let s of Ta(e,r.de,r.ate)){if(s.tipo==="mvex"&&(t.pedacos=!0),s.tipo!=="trak")continue;let a=i(s,"mdia"),o=i(a,"hdlr"),c=i(i(a,"minf"),"stbl"),l=i(c,"stsd");if(!o||!l)continue;let u=l.de+8,d=u+e.getUint32(u),h=Qi(e,u+4),f=Qi(e,o.de+8);if(f==="vide"&&!t.video){let p=0;for(let m=u+86;m+6<d;m++)if(Qi(e,m)==="avcC"){p=e.getUint8(m+5);break}t.video={tipo:h,perfil:p,largura:e.getUint16(u+32),altura:e.getUint16(u+34)}}f==="soun"&&!t.som&&(t.som={tipo:h,aac:h==="mp4a"?sb(e,u,d):null,tabelas:Object.fromEntries(Ta(e,c.de,c.ate).map(p=>[p.tipo,p])),v:e})}}catch{return null}return t}async function il(n){let e=await nl(n),t=e?.som;if(!t?.aac)return null;let{v:i,aac:r,tabelas:{stsz:s,stsc:a,stco:o,co64:c}}=t,l=o||c,u=i.getUint32(s.de+8),d=i.getUint32(s.de+4),h=i.getUint32(l.de+4),f=i.getUint32(a.de+4),p=[];for(let S=0,M=0,O=0;S<h&&O<u;S++){for(;M+1<f&&i.getUint32(a.de+8+(M+1)*12)<=S+1;)M++;let b=o?i.getUint32(l.de+8+S*4):Number(i.getBigUint64(l.de+8+S*8)),C=[],P=b;for(let A=i.getUint32(a.de+12+M*12);A>0&&O<u;A--,O++){let T=d||i.getUint32(s.de+12+O*4);C.push(T),b+=T}p.push({comeca:P,tamanhos:C,total:b-P})}let m=new Uint8Array(p.reduce((S,M)=>S+M.total+7*M.tamanhos.length,0)),g=0,_=await Promise.all(p.map(S=>n.slice(S.comeca,S.comeca+S.total).arrayBuffer()));return p.forEach((S,M)=>{let O=new Uint8Array(_[M]),b=0;for(let C of S.tamanhos){let P=C+7;m.set([255,241,r.aac-1<<6|r.freq<<2|r.canais>>2,(r.canais&3)<<6|P>>11,P>>3&255,(P&7)<<5|31,252],g),m.set(O.subarray(b,b+C),g+7),b+=C,g+=P}}),m.buffer}var ab="assets/filme/";var ob=/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;var Ra=n=>ob.test(n?.id??"")&&Number(n.dura)>=5&&Number(n.dura)<=300?{id:n.id,dura:Number(n.dura)}:null,Gh=n=>`${Gn}/storage/v1/object/public/cutscene/${n}.mp4`;var er=()=>fetch(ab+"filme.json",{cache:"no-cache"}).then(n=>n.json()).then(n=>Number(n.dura));var Yn=8,$h=110,rl=25,cb=30*6e4,lb=3;async function Wh({srv:n,duracao:e=er,espera:t=i=>new Promise(r=>setTimeout(r,i))}){for(let i=1;;i++)try{let r=await n.admin.mundo(),s=Date.parse(r.agora),a=Date.parse(r.filme_em),o=a+r.filme_s*1e3;if(s-o<cb)return{inicio:a,fim:o,ensaio:!1};let c=Ra(r.video),l=Math.ceil(c?c.dura:await e());if(!(l>0))throw new Error("SEM_FILME");if(r.fechada&&r.modo!=="antes")return{inicio:s+Yn*1e3,fim:s+(Yn+l)*1e3,ensaio:!0,video:c};let u=await n.admin.mundo("filme",l),d=ts(u,Date.parse(u.agora));if(!d)throw new Error("SEM_FILME");return globalThis.window?.mundoDoJogo?.receber(u),{...d,ensaio:!1}}catch(r){if(i>=lb)throw r;console.warn("filme do show, de novo",r),await t(1500)}}var ub=["mortal","moonwalk","giro","inclinada","passinho","parafuso","estrela","coreografia"],qh={auto:"Normal do jogo",limpo:"C\xE9u limpo",chuva:"Chuva",tempestade:"Tempestade",palco:"Palco",disco:"Festa disco",neon:"Chuva neon",aurora:"Aurora",sangue:"C\xE9u vermelho",ouro:"Chuva de ouro",fogos:"Fogos de artif\xEDcio"},qt={quantidade:{nome:"Quem pesca mais",regra:"Quem pescar MAIS PEIXES",tag:"rei_da_pesca"},variedade:{nome:"Mais esp\xE9cies",regra:"Quem pescar MAIS ESP\xC9CIES DIFERENTES",tag:"explorador"},peso:{nome:"Peixe mais pesado",regra:"Quem pegar o PEIXE MAIS PESADO",tag:"campeao"}},jh={chamar:"Chega no mar da Ilha Brasil",laser:"Solta o laser",cortar:"Corta a ilha com o laser",embora:"Vai embora"},Kh={moedas:"Moedas",gemas:"Gemas",tag:"Tag",skin:"Skin"},db=Object.values(Ws).flat(),is=n=>Number(n).toLocaleString("pt-BR"),hb=n=>n===1?"1 pessoa":`${is(n)} pessoas`,Xh=n=>n.tipo==="moedas"?`${is(n.valor)} moedas`:n.tipo==="gemas"?`${is(n.valor)} gemas`:`${Kh[n.tipo].toLowerCase()} ${n.rotulo||n.valor}`,Rn={anuncio:{nome:"An\xFAncio",novo:{texto:"",s:8},campos:[["texto","Texto","texto",200],["s","Fica na tela","tempo",[3,60]]],conta:n=>`An\xFAncio: \u201C${n.texto.length>60?n.texto.slice(0,57)+"\u2026":n.texto}\u201D`},drop:{nome:"Drop",novo:{tipo:"moedas",valor:"5000",max:200,s:60},campos:[["tipo","Pr\xEAmio","lista",Kh],["valor","Qual ou quanto","premio"],["max","Para quantas pessoas","numero",xe.unidades],["s","Fica aberto","tempo",xe.segundos]],conta:n=>`Drop: ${Xh(n)} para ${hb(n.max)}`},emote:{nome:"Emote de todos",novo:{id:"passinho",s:12},campos:[["id","Emote","lista",Object.fromEntries(ub.map(n=>[n,dn[n].nome]))],["s","Dura\xE7\xE3o","tempo",[2,20]]],conta:n=>`Todos fazem: ${dn[n.id].nome}`},clima:{nome:"Clima",novo:{modo:"disco"},campos:[["modo","Clima","lista",qh]],conta:n=>`Clima: ${qh[n.modo]}`},quiz:{nome:"Quiz",novo:{tipo:"gemas",valor:"10",max:200,s:30,pergunta:"",respostas:""},campos:[["pergunta","Pergunta (vazia = o jogo sorteia uma)","texto",160],["respostas","Respostas, uma por linha. A primeira \xE9 a certa","linhas",250],["tipo","Pr\xEAmio","lista",{gemas:"Gemas",moedas:"Moedas"}],["valor","Quanto","premio"],["max","Ganhadores","numero",xe.unidades],["s","Tempo para responder","tempo",xe.quizSegundos]],conta:n=>`Quiz: quem acertar ganha ${Xh(n)}`},resposta:{nome:"Mostrar a resposta do quiz",novo:{},campos:[],conta:()=>"A resposta do quiz aparece para todos"},torneio:{nome:"Come\xE7ar competi\xE7\xE3o de pesca",novo:{modo:"quantidade",moedas:2e4,gemas:50},campos:[["modo","Quem ganha","lista",Object.fromEntries(Object.entries(qt).map(([n,e])=>[n,e.nome]))],["moedas","Moedas do 1\xBA","numero",[0,1e5]],["gemas","Gemas do 1\xBA","numero",[0,1e3]]],conta:n=>`Come\xE7a a competi\xE7\xE3o: ${qt[n.modo].nome.toLowerCase()}, valendo tag, ${is(n.moedas)} moedas e ${is(n.gemas)} gemas`},resultado:{nome:"Resultado da competi\xE7\xE3o",novo:{},campos:[],conta:()=>"Acaba a competi\xE7\xE3o e sai o campe\xE3o"},robo:{nome:"Rob\xF4 gigante",novo:{faz:"laser",s:20},campos:[["faz","O que ele faz","lista",jh],["s","Tempo do laser","tempo",[5,60]]],conta:n=>`Rob\xF4: ${jh[n.faz].toLowerCase()}`},vento:{nome:"Vento para outra ilha",novo:{ilha:"Lagoa03"},campos:[["ilha","Ilha","lista",Object.fromEntries(db.map(n=>[n,Vt(n)]))]],conta:n=>`O vento leva todos para ${Vt(n.ilha)}`}},tr=n=>{let e=/^musica([1-7])$/.exec(n||"");if(e)return e[1]-1;let t=n?sn.findIndex(i=>i.id===n):-1;return t<0?null:t},Yh=[{grupo:"Shows das sete m\xFAsicas",itens:rt.map((n,e)=>({id:"musica"+(e+1),conta:n.conta}))},{grupo:"Noite dos Meteoros",itens:sn.slice(rt.length).map(n=>({id:n.id,conta:n.conta}))}],fb={manda:35,luz:35,lava:35,neve:40,tornado:40,aneis:40,mar:50,acorda:40,luta:60},Ca=n=>{let e=sn[tr(n.cena)];return e?.ceu?.explode?e.ceu.explode+Qe+7:e?.jogo?fb[e.jogo.fase||e.jogo.tipo]??40:e?Qe+6:5},Pa=100,sl=12,pb=/^(amigo:[A-Za-z0-9_-]{1,64}|yt:[A-Za-z0-9_-]{11}|[a-z0-9_]{1,60}\.(mp3|ogg))$/,wt=(n,e)=>String(n??"").trim().slice(0,e),ns=(n,[e,t],i=e)=>{let r=typeof n=="number"?n:n===""||n==null?NaN:Number(n);return Number.isFinite(r)?Math.min(t,Math.max(e,Math.round(r))):i};function mb(n){let e=Object.hasOwn(Rn,n?.t??"")&&Rn[n.t];if(!e)return null;let t={t:n.t,em:ns(n.em,[0,3600])};for(let[i,,r,s]of e.campos){let a=n[i]??e.novo[i];if(r==="texto"||r==="linhas")t[i]=wt(a,s);else if(r==="lista")t[i]=Object.hasOwn(s,a)?a:e.novo[i];else if(r==="premio"){let o=t.tipo==="moedas"||t.tipo==="gemas";t[i]=o?String(ns(a,t.tipo==="gemas"?xe.gemasDrop:xe.moedasDrop)):wt(a,40),!o&&n.rotulo&&(t.rotulo=wt(n.rotulo,40))}else t[i]=ns(a,s,e.novo[i])}return t}function gb(n){if(!pb.test(n?.faixa??""))return null;let e=Ue.find(t=>"yt:"+t.id===n.faixa)?.dura??(Number(n.dura)>=1?Math.min(900,Number(n.dura)):null);return{faixa:n.faixa,...e&&{dura:e},...n.nome&&{nome:wt(n.nome,60)},...n.autor&&{autor:wt(n.autor,40)}}}function Pt(n){if(!n||typeof n!="object"||!Array.isArray(n.partes))return null;let e=new Set,t=!1,i=n.partes.slice(0,Pa).filter(s=>s&&typeof s=="object").map(s=>{let a=wt(s.nome,60)||"Parte sem nome",o=wt(s.k,80)||a;for(let d=2;e.has(o);d++)o=`${wt(s.k,80)||a} ${d}`;e.add(o);let c=tr(s.cena)!==null?s.cena:null,l=gb(s.musica)||(c?{faixa:"abuse_disco.mp3"}:null),u={k:o,nome:a,dura:ns(s.dura,[Ca({cena:c}),3600],60),...s.auto&&{auto:!0},...c&&{cena:c},...l&&{musica:l},acoes:(Array.isArray(s.acoes)?s.acoes:[]).slice(0,sl).map(mb).filter(Boolean)};return s.conta&&(u.conta=wt(s.conta,200)),s.filme&&!t&&(u.filme=t=!0),s.fim&&(u.fim=!0),u}),r=i.find(s=>s.fim)||{k:"Encerramento",nome:"Encerramento",acoes:[]};return delete r.cena,delete r.musica,delete r.auto,delete r.filme,{nome:wt(n.nome,40)||"Sem nome",inicio:wt(n.inicio,200)||"O show come\xE7ou!",chega:ns(n.chega,[0,3600]),tags:(Array.isArray(n.tags)?n.tags:[]).slice(0,30).filter(s=>/^[a-z0-9_]{2,30}$/.test(s?.id??"")&&/^#[0-9a-f]{6}$/i.test(s.cor??"")).map(s=>({id:s.id,rotulo:wt(s.rotulo,16)||s.id,cor:s.cor})),partes:[...i.filter(s=>!s.fim),{...r,fim:!0,dura:0}]}}var Zn=(n,e=n.musica)=>n.fim?0:n.auto&&!n.filme&&e?.dura>=5?Math.max(Ca(n),e.dura+Qe):n.dura;function Ia(n){if(n.conta)return n.conta;let e=sn[tr(n.cena)];return[n.filme&&"A cutscene passa para todos e, no fim, o mundo j\xE1 \xE9 o novo",e?.conta,...n.acoes.filter(t=>!/\{\w+\}/.test(t.texto??"")).map(t=>Rn[t.t].conta(t)),n.fim&&"Tudo volta ao normal"].filter(Boolean).join(". ")||"S\xF3 a m\xFAsica"}function Oa(n){let e=0;for(let t of n.partes){if(t.filme)return e+Yn;e+=Zn(t)}return null}var Zh=n=>Math.min(60,Math.max(1,Math.ceil((n-2)/60))),Jh=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;function Qh(n){let e=[],t=0,i=null,r=null,s=null,a=!1,o="Brasil",c=[];for(let l of n.partes){let u=Zn(l),d=`\u201C${l.nome}\u201D`;if(l.filme){s=t;for(let f of c)f.ate>t+Yn&&e.push(`${f.nome}: ${f.oque} ainda est\xE1 aberto quando a cutscene come\xE7a.`);r&&e.push(`${d}: a cutscene passa no meio da competi\xE7\xE3o de pesca.`)}let h=sn[tr(l.cena)];h?.jogo&&h.jogo.ilha!==o&&e.push(`${d}: esta brincadeira s\xF3 acontece em ${Vt(h.jogo.ilha)}, e nesta hora todos est\xE3o em ${Vt(o)}. Ponha o vento para l\xE1 antes.`),(h?.ceu?.mira||h?.lasers)&&!a&&e.push(`${d}: o rob\xF4 ainda n\xE3o chegou, ent\xE3o o laser n\xE3o sai. Ponha \u201CRob\xF4 gigante: chega\u201D antes.`);for(let f of[...l.acoes].sort((p,m)=>p.em-m.em)){let p=t+f.em;!l.fim&&f.em>=u&&e.push(`${d}: ${Rn[f.t].nome.toLowerCase()} aos ${Jh(f.em)} passa do fim da parte, que dura ${Jh(u)}. Vai sair no \xFAltimo segundo.`),f.t==="anuncio"&&!f.texto&&e.push(`${d}: tem um an\xFAncio sem texto.`),f.t==="drop"&&!f.valor&&e.push(`${d}: escolha o pr\xEAmio do drop.`),(f.t==="drop"||f.t==="quiz")&&c.push({nome:d,ate:p+f.s,oque:f.t==="drop"?"o drop":"o quiz"}),f.t==="quiz"&&(i&&p<i&&e.push(`${d}: o quiz de antes ainda est\xE1 no ar.`),f.pergunta&&f.respostas.split(`
`).filter(m=>m.trim()).length<2&&e.push(`${d}: escreva a resposta certa e pelo menos uma errada.`),i=p+f.s),f.t==="resposta"&&(i===null?e.push(`${d}: n\xE3o tem quiz antes desta resposta.`):p<i&&e.push(`${d}: a resposta aparece ${Math.ceil(i-p)} segundos antes de o quiz fechar.`)),f.t==="torneio"&&(r&&e.push(`${d}: j\xE1 tem uma competi\xE7\xE3o aberta. Ponha o resultado dela antes.`),r={em:p,nome:d}),f.t==="resultado"&&(r?p-r.em>3602&&e.push(`${r.nome}: a competi\xE7\xE3o passa de 60 minutos, que \xE9 o m\xE1ximo do servidor.`):e.push(`${d}: n\xE3o tem competi\xE7\xE3o aberta para dar o resultado.`),r=null),f.t==="robo"&&f.faz!=="embora"&&(a||=f.faz==="chamar"||(e.push(`${d}: o rob\xF4 ainda n\xE3o chegou.`),!1)),f.t==="robo"&&f.faz==="embora"&&(a=!1),f.t==="vento"&&(o=f.ilha,a||e.push(`${d}: o rob\xF4 ainda n\xE3o chegou, e \xE9 ele que abre o vento.`),u-f.em<45&&e.push(`${d}: o voo at\xE9 a ilha leva uns 50 segundos, e a parte acaba antes.`))}h?.robo&&(a=!0),t+=u}return r&&e.push(`${r.nome}: a competi\xE7\xE3o n\xE3o tem \u201CResultado da competi\xE7\xE3o\u201D depois.`),t>4*3600&&e.push("O show passa de 4 horas."),[...new Set(e)]}var ef=(n,e)=>n.replace(/\{(regra|minutos|moedas|gemas)\}/g,(t,i)=>e?.[i]??t);var _b=[{id:"Brasil",bioma:"Floresta",x:0,z:0,cx:1.4,cz:-.1,raio:32},{id:"MeiaLua",bioma:"Floresta",x:-150,z:45,cx:-150.1,cz:45,raio:38},{id:"Sol",bioma:"Deserto",x:165,z:-30,cx:165.1,cz:-30.7,raio:19},{id:"Lagoa01",bioma:"Deserto",x:85,z:-115,cx:84.6,cz:-114.1,raio:19},{id:"Lagoa02",bioma:"Deserto",x:55,z:120,cx:55.6,cz:119.8,raio:19},{id:"Lagoa03",bioma:"Deserto",x:-75,z:-125,cx:-75,cz:-124.7,raio:19},{id:"Lagoa04",bioma:"Deserto",x:150,z:90,cx:150.4,cz:90.5,raio:19},{id:"Floresta01",bioma:"Floresta",x:-265,z:-35,cx:-265.8,cz:-35,raio:24},{id:"Floresta02",bioma:"Floresta",x:275,z:65,cx:274.6,cz:65,raio:28},{id:"Floresta03",bioma:"Floresta",x:285,z:-80,cx:285,cz:-80,raio:27},{id:"Gelo01",bioma:"Gelo",x:0,z:-235,cx:.5,cz:-234.1,raio:29},{id:"Gelo02",bioma:"Gelo",x:-115,z:-245,cx:-114.7,cz:-245,raio:28},{id:"Gelo03",bioma:"Gelo",x:-225,z:-185,cx:-225.8,cz:-185.4,raio:24},{id:"Gelo04",bioma:"Gelo",x:110,z:-235,cx:110,cz:-234.4,raio:28},{id:"Gelo05",bioma:"Gelo",x:225,z:-165,cx:225,cz:-163.7,raio:27},{id:"Outono01",bioma:"Outono",x:-40,z:200,cx:-40,cz:200.7,raio:28},{id:"Outono02",bioma:"Outono",x:-145,z:175,cx:-145.3,cz:175,raio:27},{id:"Outono03",bioma:"Outono",x:-245,z:125,cx:-244.1,cz:124.1,raio:24},{id:"Outono04",bioma:"Outono",x:65,z:240,cx:65,cz:241.2,raio:28},{id:"Outono05",bioma:"Outono",x:165,z:180,cx:164.7,cz:181.2,raio:27}],yb={Brasil:[0,0],Floresta03:[310,-90],Floresta02:[330,235],Floresta01:[30,330],MeiaLua:[-300,190],Lagoa02:[-330,-140],Lagoa03:[-30,-330],Lagoa01:[-300,-470],Sol:[-620,-330],Lagoa04:[-640,-10],Gelo02:[-640,-660],Gelo04:[-320,-780],Gelo03:[0,-660],Gelo05:[310,-560],Gelo01:[620,-430],Outono02:[640,-90],Outono04:[650,240],Outono03:[560,560],Outono05:[230,600],Outono01:[-110,620]},tf={Brasil:41,MeiaLua:41,Sol:28,Lagoa01:28,Lagoa02:26,Lagoa03:27,Lagoa04:24,Floresta01:33,Floresta02:37,Floresta03:37,Gelo01:38,Gelo02:35,Gelo03:31,Gelo04:39,Gelo05:34,Outono01:37,Outono02:36,Outono03:32,Outono04:38,Outono05:37},al=_b.map(({x:n,z:e,cx:t,cz:i,...r})=>{let[s,a]=yb[r.id];return{...r,raioServidor:r.raio,raio:tf[r.id],raioNovo:tf[r.id],x:s,z:a,cx:s+t-n,cz:a+i-e,mapa:{x:n,z:e,cx:t,cz:i}}}),Qn=Object.fromEntries(al.map(n=>[n.id,n]));function bb(n,e){let t=null,i=1/0;for(let r of al){let s=Math.hypot(n-r.cx,e-r.cz)-r.raio;s<i&&(i=s,t=r)}return{ilha:t,dist:i}}function rs(n,e,t=15){let{ilha:i,dist:r}=bb(n,e);return r<=t?i:null}var It={x:-2,z:-11},xb=-2.7,nf=2.5,wb={MeiaLua:[4,37],Sol:[20,34],Lagoa01:[23,27],Lagoa02:[11,28],Lagoa03:[19,32],Lagoa04:[1,29],Floresta01:[7,38],Floresta02:[7,41],Floresta03:[1,41],Gelo01:[12,33],Gelo02:[11,36],Gelo03:[9,36],Gelo04:[0,38],Gelo05:[21,36],Outono01:[4,38],Outono02:[1,33],Outono03:[0,32],Outono04:[8,45],Outono05:[12,35]},Sb={x:-24,z:-29},Eb={MeiaLua:[2,33],Sol:[15,28],Lagoa01:[19,27],Lagoa02:[14,33],Lagoa03:[23,26],Lagoa04:[22,32],Floresta01:[4,31],Floresta02:[5,39],Floresta03:[22,46],Gelo01:[15,33],Gelo02:[14,27],Gelo03:[12,26],Gelo04:[3,33],Gelo05:[0,28],Outono01:[2,31],Outono02:[21,30],Outono03:[20,33],Outono04:[10,36],Outono05:[15,35]},Mb={x:20,z:-29};function La(n,e=!1){let t=Qn[n],[i,r]=(e?Eb:wb)[n]||[0,0],s=n==="Brasil"?It:{x:t.cx,z:t.cz};return cl(s,n==="Brasil"?e?Mb:Sb:{x:t.cx+Math.sin(i*Math.PI/12)*r,z:t.cz+Math.cos(i*Math.PI/12)*r})}function ol(n,e){let t=rs(n,e,25);return t?La(t.id):cl({x:n,z:e},{x:n+16,z:e+16})}function Da(n,e){let t=rs(n,e,25),i=ol(n,e),r=t?La(t.id,!0):cl({x:n,z:e},{x:n+16,z:e-8}),[s,,a]=i.pts[0],[o,,c]=r.pts[0],[l,,u]=i.c;return(s-l)*(c-u)-(a-u)*(o-l)>0?{direita:r,esquerda:i}:{direita:i,esquerda:r}}function cl(n,e){let t=Math.hypot(e.x-n.x,e.z-n.z),i=(e.z-n.z)/t*nf,r=(n.x-e.x)/t*nf,s=a=>+a.toFixed(2);return{c:[s(n.x),0,s(n.z)],pts:[1,-1].map(a=>[s(e.x+i*a),xb,s(e.z+r*a)])}}var nr={musicas:{nome:"Show das sete m\xFAsicas",inicio:"O show come\xE7ou! O rob\xF4 gigante est\xE1 no mar da Ilha Brasil."},meteoros:{nome:"Noite dos Meteoros",inicio:"A Noite dos Meteoros come\xE7ou! O rob\xF4 gigante est\xE1 no mar da Ilha Brasil."}},Na=[{id:"bt",rotulo:"BT",cor:"#35d461"},{id:"festa",rotulo:"FESTA",cor:"#ff5fb4"},{id:"noite_epica",rotulo:"NOITE \xC9PICA",cor:"#8f7bff"},{id:"rei_da_pesca",rotulo:"REI DA PESCA",cor:"#4ac8ff"},{id:"explorador",rotulo:"EXPLORADOR",cor:"#ff9d3b"}];var Ab=(n,e=2e4,t=50)=>[{posicao:1,tipo:"tag",valor:qt[n].tag},...[1,2,3].flatMap(i=>[["moedas",e/[1,2,4][i-1]],["gemas",t/[1,2,5][i-1]]].map(([r,s])=>({posicao:i,tipo:r,valor:String(Math.round(s))})))].filter(i=>i.valor!=="0");function ul(n="musicas",{minutos:e=5,conversa:t=5,moedas:i=5e3}={}){let r=T=>T.toLocaleString("pt-BR"),s=[],a=new Map,o={},c=0,l={clima:T=>({t:"clima",modo:T}),anunciar:(T,I=8)=>({t:"anuncio",texto:T,s:I}),emote:(T,I=8)=>({t:"emote",id:T,s:I}),drop:(T,I,z,q)=>({t:"drop",tipo:T,valor:String(I),max:z,s:q}),musica:()=>null},u={chamar:()=>({t:"robo",faz:"chamar"}),raios:(T=20)=>({t:"robo",faz:"laser",s:T}),cortar:()=>({t:"robo",faz:"cortar"}),viajar:T=>({t:"vento",ilha:T}),dispensar:()=>({t:"robo",faz:"embora"}),emote:()=>null},d=T=>l.clima(T),h=T=>({faixa:T}),f=T=>({cena:T}),p=(T,I=8)=>l.anunciar(T,I),m=(T,I=12)=>l.emote(T,I),g=(T,I,z=200,q=80)=>l.drop(T,I,z,q),_=T=>{for(let I of T)a.set(I.id,{id:I.id,rotulo:I.rotulo,cor:I.cor})},S=(T,I,z,...q)=>{let J=o[I]=(o[I]||0)+1,ee=q.map(pe=>typeof pe=="function"?pe():pe).filter(Boolean),le={k:I+(J>1?" "+J:""),nome:I,conta:z,dura:T,musica:ee.find(pe=>pe.faixa),cena:ee.find(pe=>pe.cena)?.cena,acoes:ee.filter(pe=>pe.t)};return s.push(le),le},M=T=>{let I=Ue[T];S(I.dura+Qe,I.nome,rt[T].conta,h("yt:"+I.id),f("musica"+(T+1))).auto=!0},O=(T,I,z="Quiz",q=[])=>{c++,S(34,z,`Quem acertar ganha ${T} gemas`,...I?[h(I)]:[],...q.slice(0,1),{t:"quiz",tipo:"gemas",valor:String(T),max:200,s:30}),S(12,"Resposta do "+z.toLowerCase(),"A resposta aparece para todos",...q[1]?[q[1],h(I)]:[],{t:"resposta"})},b=(T,I,z)=>{let q=qt[T],J=e*60,ee=Math.round(J/2),le=(me,se)=>I[me]?.cena?I[me]:d(I[me]||se),pe=me=>z[me]?[h(z[me])]:[];S(ee,"Competi\xE7\xE3o: "+q.nome,null,{t:"torneio",modo:T,moedas:2e4,gemas:50},le(0),...pe(0),p("COMPETI\xC7\xC3O! {regra} em {minutos} minutos ganha {moedas} moedas, {gemas} gemas e uma tag exclusiva!",12)),S(J-ee-60,"Drop no meio da disputa",null,le(1),...pe(1),g("moedas",Math.round(i/2),200,60)),S(62,"\xDAltimo minuto","C\xE9u vermelho e contagem",p("\xDALTIMO MINUTO DA COMPETI\xC7\xC3O!",6),le(2,"sangue"),h("abuse_the_rush.mp3")),S(28,"Campe\xE3o e fogos","Resultado, fogos e mortal geral",{t:"resultado"},le(3,"fogos"),h("abuse_funky_victory.mp3"),...I[3]?[]:[m("mortal",15)])},C=(T,I,z,q=d("limpo"))=>S(54,"Vento para "+Vt(T),"Todos entram no vento e voam para a pr\xF3xima ilha",u.viajar(T),q,h(z),p(I+" Entre no redemoinho da praia e v\xE1 voando com a galera!",12)),P=(...T)=>{S(Yn+$h+rl,...T).filme=!0},A=(T=0)=>(Object.assign(s.at(-1),{fim:!0,acoes:s.at(-1).acoes.filter(I=>I.t==="anuncio")}),Pt({nome:nr[n].nome,inicio:nr[n].inicio,chega:T,tags:[...a.values()],partes:s}));if(n==="meteoros")return hd({a:l,robo:u,br:r,parte:S,cena:f,musica:h,diz:p,drop:g,quiz:O,competir:b,viagem:C,cutscene:P,criarTags:_,praca:It,moedas:i}),A(js.em);S(24,"Abertura no palco","O palco sobe do mar, o rob\xF4 gigante chega e todas as ilhas se abrem",d("palco"),h("show_penas_de_neon.mp3"),p("ADM ABUSE COME\xC7OU! Todas as ilhas est\xE3o abertas. Venham para o palco na Ilha Brasil, tem vento trazendo todo mundo!",12),()=>u.chamar(It,!0)),M(0),S(30,"Tag BT verde","Drop da tag para 200 pessoas e passinho geral",()=>_(Na),g("tag","bt"),h("show_asas_de_prata.mp3"),m("passinho")),M(1),O(5,"abuse_funky_house.mp3"),M(2),C("Lagoa03","O SHOW VAI PARA O DESERTO!","abuse_the_rush.mp3"),S(60,"Chuva de ouro no deserto",`Drop de ${r(i)} moedas para 200 pessoas`,d("ouro"),h("abuse_funked_up.mp3"),g("moedas",i,200,55),m("moonwalk",8)),S(60,"Laser corta a ilha","O rob\xF4 corta a ilha ao meio com o laser vermelho, e depois ela se fecha",d("neon"),h("abuse_party_sector.mp3"),()=>u.cortar(),p("CUIDADO COM O LASER! O rob\xF4 vai cortar a ilha no meio!",8)),C("Gelo05","O SHOW VAI PARA O GELO!","abuse_the_rush.mp3"),b("quantidade",["neon","aurora"],["abuse_winning_the_race.ogg"]),S(60,"Chuva de gemas no gelo","10 gemas para 200 pessoas",d("aurora"),h("abuse_disco_bits.mp3"),g("gemas",10,200,55),m("estrela")),C("Outono02","O SHOW VAI PARA A ILHA DE OUTONO!","abuse_the_rush.mp3"),S(70,"Tag FESTA","Drop da tag rosa e giro geral",d("disco"),h("abuse_nightclub.mp3"),g("tag","festa"),m("giro")),S(t*60,"Tempo de conversa",`${t} minutos de m\xFAsica calma. Aperte Enter no jogo para falar com todos`,d("limpo"),h("abuse_midnight.mp3"),p("HORA DA CONVERSA! Pousem e cheguem perto do adm.",12)),O(10),b("variedade",["tempestade","ouro"],["abuse_dance_field.mp3"]),C("Floresta03","O SHOW VAI PARA A FLORESTA!","abuse_the_rush.mp3"),S(75,"Tag NOITE \xC9PICA","Drop da tag roxa e inclinada geral",d("neon"),h("abuse_funky_house.mp3"),g("tag","noite_epica"),m("inclinada")),S(60,"Dan\xE7a com o rob\xF4","O rob\xF4 gigante dan\xE7a no mar, ao lado da praia",d("disco"),h("abuse_disco.mp3"),p("CHEGUEM PERTO DO ROB\xD4 GIGANTE! Hora de dan\xE7ar com ele.",10),m("passinho",15)),S(60,"Todos pulam com o rob\xF4","O rob\xF4 e o p\xFAblico fazem os mesmos passos",d("aurora"),h("abuse_funky_house.mp3"),m("parafuso",20),g("moedas",i,200,55)),S(60,"Laser corta a floresta","O rob\xF4 corta mais uma ilha ao meio",d("neon"),h("abuse_party_sector.mp3"),()=>u.cortar(),p("L\xC1 VEM O LASER DE NOVO!",8)),O(15),C("Brasil","HORA DE VOLTAR PARA A ILHA BRASIL!","abuse_the_rush.mp3");for(let T of[3,4,5,6])M(T);return S(75,"Drop final",`${r(i*2)} moedas para 200 pessoas`,d("fogos"),h("show_penas_de_neon.mp3"),g("moedas",i*2,200,70),m("mortal",15)),S(0,"Encerramento","Tudo volta ao normal",p("Obrigado por jogar Bird Isle! At\xE9 o pr\xF3ximo Adm Abuse!",12),d("auto"),()=>l.musica(null),()=>u.dispensar()),A()}function ir({srv:n,robo:e,preset:t=null,qual:i="musicas",minutos:r,conversa:s,moedas:a,escolhas:o={},lembra:c={}}){let l=t||ul(i,{minutos:r,conversa:s,moedas:a}),u=n.admin,d=[],h=0,f=0,p=null,m=new Map([...Na,Ti,...gn,...l.tags].map(b=>[b.id,b])),g=async b=>{let C=m.get(b);C&&!(await u.tags()).some(P=>P.tag_id===b)&&await u.criarTag(C.id,C.rotulo,C.cor,!1)},_={anuncio:(b,C)=>()=>u.anunciar(ef(b.texto,C.valores),b.s),clima:b=>()=>u.clima(b.modo),emote:b=>async()=>{await u.emote(b.id,b.s),e?.emote(b.id,b.s)},drop:b=>async()=>(b.tipo==="tag"&&await g(b.valor),u.drop(b.tipo,b.tipo==="moedas"||b.tipo==="gemas"?Number(b.valor):b.valor,b.max,b.s)),quiz(b){let C=++f,P=b.pergunta?b.respostas.split(`
`).map(A=>A.trim().slice(0,60)).filter(Boolean).slice(0,4):null;return async()=>{try{Object.assign(c,{quiz:C,certa:(await u.quiz(b.pergunta||null,P,b.s,b.tipo,Number(b.valor),b.max)).certa})}catch(A){if(c.quiz!==C||!c.certa||A.message!=="QUIZ_ABERTO")throw A}}},resposta(){let b=f;return()=>u.anunciar(`A resposta certa era: ${c.quiz===b&&c.certa||"surpresa"}!`,8)},torneio:(b,C)=>async()=>(await g(qt[b.modo].tag),u.torneio(C.minutos,Ab(b.modo,b.moedas,b.gemas),b.modo)),resultado:(b,C,P)=>{let A=p&&P<p.em+p.p.minutos*60;return async()=>(A&&await u.encerrarTorneio(),n.torneioEstado())},robo:b=>()=>b.faz==="chamar"?e?.chamar(It,!0):b.faz==="laser"?e?.raios(b.s):b.faz==="cortar"?e?.cortar():e?.dispensar(),vento:b=>()=>e?.viajar(b.ilha)},S=[];for(let b of l.partes)S.push(h),h+=Zn(b,o[b.k]?.faixa?o[b.k]:b.musica);let M=(b,C)=>b.fim||b.filme?0:Math.min(C.em,Math.max(0,Zn(b,o[b.k]?.faixa?o[b.k]:b.musica)-1)),O=(b,C)=>{for(let P=b;P<l.partes.length;P++)for(let A of l.partes[P].acoes)if(A.t==="resultado"&&S[P]+M(l.partes[P],A)>C)return S[P]+M(l.partes[P],A);return S.at(-1)};return l.partes.forEach((b,C)=>{let P=S[C],A={id:b.k,em:P,dura:(S[C+1]??P)-P,nome:b.nome,conta:Ia(b),musica:b.musica?.faixa||null,som:b.musica||null,faz:[],depois:[]},T=tr(b.cena),I=b.acoes.map(q=>[M(b,q),q]).sort((q,J)=>q[0]-J[0]);T!==null&&(A.preset=T);for(let q of["filme","fim"])b[q]&&(A[q]=!0);P<l.chega&&(A.some=l.chega-P);let z=I.find(([,q])=>q.t==="torneio");z&&(A.minutos=Zh(O(C,P+z[0])-P-z[0]),A.valores={regra:qt[z[1].modo].regra,minutos:A.minutos,moedas:z[1].moedas.toLocaleString("pt-BR"),gemas:z[1].gemas},A.abre=!0),(p||z)&&(A.disputa=!0);for(let[q,J]of I){let ee=_[J.t](J,A,P+q);q>0?A.depois.push([q,ee]):A.faz.push(ee),J.t==="torneio"&&(p={em:P+q,p:A}),J.t==="resultado"&&(A.encerra=!0,p=null),J.t==="vento"&&(A.ilha=J.ilha)}b.fim&&A.faz.push(()=>u.clima("auto"),()=>u.musica(null),()=>e?.dispensar()),d.push(A)}),d}var ll="birdisle.abuse.v1",Tb=60*6e4,Rb=20,Cb=3;function Ua({srv:n,robo:e,show:t,aoMudar:i,textoErro:r,guarda:s=globalThis.localStorage,relogio:a=globalThis,filme:o=Wh}){let c=[],l=0,u=0,d=!1,h=0,f=0,p=!1,m=0,g=null,_={},S=!1,M=!1,O=!1,b=null,C=[],P=()=>{try{f?s.setItem(ll,JSON.stringify({feitas:l,opcoes:g,lembra:_,em:Date.now()})):s.removeItem(ll)}catch{}},A=()=>ir({srv:n,robo:e(),...g,lembra:_}),T=E=>{let N=g.escolhas?.[E.id],k=N?.faixa||N&&E.preset==null?N:E.som;return k?.faixa?k:null},I=E=>{let N=c.slice(0,E+1).findLast(T);return N?{dura:N.preset==null?0:N.dura-Qe,...T(N)}:null};async function z(E,N=Cb){b={faixa:E.faixa,dura:E.dura||0,em:performance.now()+N*1e3},S||await n.admin.musica(E.faixa,N)}function q(E,N){let k=t?.()?.executar(E,N);if(k?.ok===!1)throw Object.assign(new Error(k.mensagem),{texto:k.mensagem})}let J=()=>f&&c[l-1]?.preset!=null;function ee(E,N){b=null;let k=T(E);q("parte",{i:E.preset,faixa:k.faixa,dura:E.dura-Qe,voltaS:k.dura,nome:k.nome,autor:k.autor,mudo:S,some:E.some,filme:N,vemFilme:!_.filme&&c.some(V=>V.filme)})}async function le(E,N){for(let k of N)try{let V=await k();if(V?.ok===!1)throw Object.assign(new Error(V.mensagem),{texto:V.mensagem})}catch(V){console.warn("Adm Abuse",E.nome,V),C.push(E.nome+": "+r(V))}}async function pe(){let E=c[l-1],N=E?_e()-E.em:0,k=[];for(;E?.depois?.[u]&&N>=E.depois[u][0];)k.push(E.depois[u++][1]);if(!k.length||d)return void(u-=k.length);d=!0,await le(E,k),d=!1,i?.()}async function me(E,N=-1){p=!0;let k=null;if(E.filme){try{_.filme||(_.filme=k=await o({srv:n}))}catch(re){return se(E,re)}if(!f)return void(p=!1);let H=Math.max(0,(_.filme.fim-n.agoraServidor())/1e3+rl);if(h=performance.now()-(E.em+E.dura-H)*1e3,H<=Qe)return p=!1,P(),void i?.();E={...E,dura:Math.max(Qe+5,H)}}let V=[...E.faz];if(u=0,E.preset!=null)V.unshift(()=>ee(E,k?.ensaio?{em:k.inicio,s:(k.fim-k.inicio)/1e3,video:k.video}:null));else{let H=N>=0&&!E.fim&&I(N);H&&H.faixa!==b?.faixa&&V.unshift(()=>z(H)),V.unshift(()=>t?.()?.estado().ativo&&q("encerrar"))}await le(E,V),p=!1,f&&P(),i?.()}function se(E,N){console.warn("Adm Abuse",E.nome,N),C.push(`A cutscene n\xE3o come\xE7ou: ${r(N)} Aperte Continuar para tentar de novo.`),p=!1,f&&(l--,m=h+E.em*1e3,P(),i?.())}let _e=()=>((m||performance.now())-h)/1e3;function ve(E=!1){if(p||(b?.dura&&performance.now()>b.em+b.dura*1e3&&z(b,1).catch(k=>console.warn("m\xFAsica do show",k)),m))return;if(M||pe(),l>=c.length)return a.clearInterval(f),f=0,g.repetir?F(g,0):(P(),void i?.());let N=_e()-c[l].em;if(M=N>=0&&g.automatico===!1&&E!==!0&&l>0,(M||N>Rb)&&(h+=N*1e3),N>=0&&!M){C.length=0;let k=l++;P(),me(c[k],k)}i?.(!0)}function we(E){!O&&!c.slice(0,E).some(N=>N.filme)&&delete _.filme,l=Math.min(E,c.length-1),b=null,m=0,h=performance.now()-c[l].em*1e3}let ke=E=>E?c.slice(0,E).findLast(N=>N.ilha)?.ilha||"praia":null;function ye(E){let N=ke(E);N==="praia"?e()?.chamar(It,!0):N&&e()?.viajar(N)}function F(E,N,k={}){g=E,_=k,c=A(),C.length=0,O=!0,we(N),O=!1,ye(l),f=a.setInterval(ve,500),ve(!0)}return{get ativo(){return!!f},get opcoes(){return g},get pausado(){return!!m},get mudo(){return!!f&&S},get esperando(){return!!f&&M},get partes(){return c},get feitas(){return l},get erros(){return C},get falta(){return f&&l<c.length?Math.max(0,Math.ceil(c[l].em-_e())):0},get interrompido(){if(f)return null;try{let E=JSON.parse(s.getItem(ll));return E&&Date.now()-E.em<Tb&&E.feitas>0?E:null}catch{return null}},comecar(E){if(!f){let N=E.preset?Pt(E.preset):null;S=!1,F(N?{...E,preset:N,nome:N.nome,marca:Math.random().toString(36).slice(2,10)}:E,0)}},retomar(){let E=this.interrompido;return E&&F(E.opcoes,E.feitas-1,E.lembra),!!E},voltarDoFilme(){let E=this.interrompido;return!E?.lembra?.filme||!ir({srv:n,...E.opcoes})[E.feitas-1]?.filme?!1:(S=!1,this.retomar())},async escolher(E,N){if(!f)return;let{[E]:k,...V}=g.escolhas||{},H=c[l-1],re=H?_e()-H.em:0,Se=H&&T(H)?.faixa;g={...g,escolhas:N?{...V,[E]:N}:V},c=A();let de=c[l-1],ae=H?.id===E&&!H.fim&&T(de),he=ae&&ae.faixa!==Se,te=he&&de.preset!=null;de&&(te&&(m=0),h=(m||performance.now())-(de.em+(te?0:re))*1e3),P(),te?ee(de):he&&await z(ae),i?.()},pausar(){f&&(J()&&!M&&q("pausar"),m?(h+=performance.now()-m,m=0):m=performance.now(),i?.())},async silenciar(){f&&(S=!S,i?.(),J()?q("mudo"):S?await n.admin.musica(null):b&&await z(b))},alternar(E){!f||!["repetir","automatico"].includes(E)||(g={...g,[E]:E==="repetir"?!g.repetir:g.automatico===!1},P(),i?.())},async pular(){if(!f||p||l>=c.length)return;let E=c[l];E.encerra&&await n.admin.encerrarTorneio().catch(()=>{}),m&&(m=0),h=performance.now()-E.em*1e3,ve(!0)},async anterior(){if(!f||p||!l)return;let E=Math.max(0,l-2),N=c[l-1],k=c[E];N.disputa&&(!k.disputa||k.abre)&&await n.admin.encerrarTorneio().catch(()=>{}),E&&ke(E)!==ke(l)&&!k.ilha&&ye(E),we(E),ve(!0)},async encerrar(){a.clearInterval(f),f=0,m=0,P(),b=null;let E=n.admin;c=c.slice(0,l),await me({nome:"Encerrar",faz:[()=>E.encerrarTorneio(),()=>E.clima("auto"),()=>E.musica(null),()=>e()?.dispensar()]})}}}var rf=4e3,Pb=2e3,af=11e3,Ib=8e3,sf={"abuse.comecar":(n,e)=>n.abuse.comecar(e),"abuse.comecarPreset":(n,e)=>n.abuse.comecar(e),"abuse.preset":n=>n.abuse.opcoes?.preset,"abuse.retomar":n=>n.abuse.retomar(),"abuse.pausar":n=>n.abuse.pausar(),"abuse.pular":n=>n.abuse.pular(),"abuse.anterior":n=>n.abuse.anterior(),"abuse.silenciar":n=>n.abuse.silenciar(),"abuse.alternar":(n,e)=>n.abuse.alternar(e),"abuse.encerrar":n=>n.abuse.encerrar(),"abuse.escolher":(n,e,t)=>n.abuse.escolher(e,t),"robo.chamar":(n,e)=>n.robo.chamar(e),"robo.raios":(n,e)=>n.robo.raios(e),"robo.cortar":n=>n.robo.cortar(),"robo.viajar":(n,e)=>n.robo.viajar(e),"robo.dispensar":n=>n.robo.dispensar(),voo:(n,e)=>n.voo.definir(e),emote:(n,e)=>n.emote(e)},Ob=n=>{if(!n?.preset)return n;let{preset:e,...t}=n;return t};function of(n){let e=Math.random().toString(36).slice(2,10),t=null,i=0,r=0,{abuse:s}=n.local;function a(){let l=n.posicao();return{de:e,voo:n.local.voo?.modo,emJogo:n.emJogo(),pos:l&&[l.x,l.y,l.z].map(u=>+u.toFixed(2)),abuse:{ativo:s.ativo,pausado:s.pausado,mudo:s.mudo,esperando:s.esperando,feitas:s.feitas,falta:s.falta,erro:s.erros.at(-1)||null,opcoes:Ob(s.opcoes),interrompido:!!s.interrompido}}}let o=()=>{t&&performance.now()-r<af&&t.enviar({estado:a()})};async function c(l){if(!l?.pedido&&!l?.oi)return;if(r=performance.now(),l.oi)return o();if(l.para!==e||!Object.hasOwn(sf,l.pedido))return;let u;try{u={ok:!0,valor:await sf[l.pedido](n.local,...l.args||[])??null}}catch(d){u={ok:!1,erro:String(d?.message||d),texto:d?.texto}}t?.enviar({resposta:l.n,...u}),o()}return{ligar(l){l!==!!t&&(clearInterval(i),t?.sair(),t=l?n.abrirCanal(c):null,l&&(i=setInterval(o,Pb)))},contar:o}}function cf({abrirCanal:n,srv:e,aoMudar:t,aoConectar:i}){let r=new Map,s=new Map,a=null,o=0,c=0,l=!1,u=[],d=null,h=null,f=null,p=A=>A&&performance.now()-A.em<af,m=()=>[...r.values()].filter(p).sort((A,T)=>g(T.estado)-g(A.estado))[0]?.estado||null,g=A=>(A.abuse.ativo?2:0)+(A.emJogo?1:0);function _(){let A=!!m();A!==l&&(l=A,i?.(A),t?.())}function S(A){if(A?.estado?.de)r.set(A.estado.de,{estado:A.estado,em:performance.now()}),_(),t?.();else if(s.has(A?.resposta)){let{ok:T,falha:I}=s.get(A.resposta);s.delete(A.resposta),A.ok?T(A.valor):I(Object.assign(new Error(A.erro),{texto:A.texto}))}}function M(A,...T){let I=m();if(!I||!a)return Promise.reject(new Error("JOGO_FECHADO"));let z=`${Date.now()}.${++o}`;return new Promise((q,J)=>{s.set(z,{ok:q,falha:J}),setTimeout(()=>s.delete(z)&&J(new Error("JOGO_SEM_RESPOSTA")),Ib),a.enviar({pedido:A,args:T,n:z,para:I.de})||(s.delete(z),J(new Error("JOGO_FECHADO")))})}function O(A){f||(f=M("abuse.preset").then(T=>{T&&(h={marca:A,dados:T}),d=null},T=>console.warn("preset",T)).finally(()=>{setTimeout(()=>f=null,h?.marca===A?0:rf),t?.()}))}let b=(A,T)=>Object.fromEntries(T.map(I=>[I,(...z)=>M(A+"."+I,...z)])),C=()=>m()?.abuse,P=(A,T)=>{for(let[I,z]of Object.entries(T))Object.defineProperty(A,I,{get:z});return A};return{ligar(){a=n(S,A=>A==="SUBSCRIBED"&&a?.enviar({oi:1})),c=setInterval(()=>{a?.enviar({oi:1}),_()},rf)},desligar(){clearInterval(c),a?.sair(),a=null,r.clear(),_()},get conectado(){return!!m()},get pronto(){let A=m();return!!A&&g(A)>0},posicao(){let A=m()?.pos;return A?{x:A[0],y:A[1],z:A[2]}:null},emote:A=>M("emote",A),voo:{definir:A=>M("voo",A),get modo(){return m()?.voo||"normal"}},robo:b("robo",["chamar","raios","cortar","viajar","dispensar"]),abuse:P({...b("abuse",["retomar","pausar","pular","encerrar","escolher","anterior","silenciar","alternar"]),comecar:A=>M("abuse.comecarPreset",A)},{opcoes:()=>C()?.opcoes||null,ativo:()=>!!C()?.ativo,pausado:()=>!!C()?.pausado,mudo:()=>!!C()?.mudo,esperando:()=>!!C()?.esperando,feitas:()=>C()?.feitas||0,falta:()=>C()?.falta||0,erros:()=>C()?.erro?[C().erro]:[],interrompido:()=>C()?.interrompido||null,partes(){let A=C()?.ativo?C().opcoes:null,T=JSON.stringify(A);return A?.marca&&h?.marca!==A.marca?(O(A.marca),[]):(T!==d&&(d=T,u=A?ir({srv:e,...A,preset:A.marca?h.dados:null}):[]),u)}})}}var ze=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`,W=(n,e,...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i};async function Lb(n){if(!n)throw new Error("Escolha o arquivo MP3 da m\xFAsica.");if(!/\.mp3$/i.test(n.name))throw new Error("O arquivo precisa ser um MP3. Pe\xE7a ao seu amigo para exportar em MP3.");if(n.size>20*1048576)throw new Error("O arquivo tem mais de 20 MB. Pe\xE7a uma vers\xE3o menor.");let e=0;try{e=(await new OfflineAudioContext(1,1,44100).decodeAudioData(await n.arrayBuffer())).duration}catch{throw new Error("Este arquivo n\xE3o abriu como m\xFAsica. Ele pode estar com defeito.")}if(e<1||e>900)throw new Error("A m\xFAsica precisa ter at\xE9 15 minutos.");return Math.round(e*10)/10}function lf({srv:n,executar:e,status:t,lista:i,aoSalvar:r,aoApagar:s,aoFechar:a}){let o=W("input",{type:"file",accept:".mp3,audio/mpeg",id:"am-arquivo",className:"amigos-arquivo"}),c=W("span",{className:"amigos-nome-arquivo",textContent:"Nenhum arquivo"}),l=W("input",{className:"campo",id:"am-nome",maxLength:60,placeholder:"Nome da m\xFAsica",autocomplete:"off"}),u=W("input",{className:"campo",id:"am-autor",maxLength:40,placeholder:"Quem fez",autocomplete:"off"}),d=W("input",{type:"checkbox",id:"am-confirmo"}),h=W("button",{className:"botao-pequeno",id:"am-salvar",textContent:"Salvar m\xFAsica"}),f=W("button",{type:"button",className:"botao-pequeno secundario",id:"am-fechar",textContent:"Fechar"}),p=W("ul",{className:"amigos-lista"}),m=W("form",{className:"amigos-form",noValidate:!0},W("div",{className:"linha-acao"},W("label",{className:"botao-pequeno secundario amigos-escolher"},"Escolher MP3",o),c),W("div",{className:"linha-acao"},l,u),W("label",{className:"amigos-confirmo"},d,W("span",{textContent:"Meu amigo fez esta m\xFAsica do zero e deixou tocar no jogo. N\xE3o \xE9 m\xFAsica famosa, vers\xE3o nem remix."})),W("div",{className:"linha-acao"},h,f),p);o.onchange=()=>{let _=o.files[0];c.textContent=_?.name||"Nenhum arquivo",_&&!l.value.trim()&&(l.value=_.name.replace(/\.mp3$/i,"").replace(/_+/g," ").trim().slice(0,60))},f.onclick=()=>a(),m.onsubmit=async _=>{_.preventDefault(),h.disabled=!0;try{if(!o.files[0])throw new Error("Escolha o arquivo MP3 da m\xFAsica.");if(!l.value.trim()||!u.value.trim())throw new Error("Escreva o nome da m\xFAsica e o de quem fez.");if(!d.checked)throw new Error("Marque que o seu amigo fez a m\xFAsica do zero e deixou tocar no jogo.");t("Conferindo o arquivo\u2026");let S=o.files[0],M=await Lb(S),O=l.value.trim(),b=await e("Salvando a m\xFAsica",()=>n.admin.salvarMusicaAmigo({arquivo:S,nome:O,autor:u.value.trim(),dura:M,confirmo:!0}),`${O} est\xE1 salva e escolhida para esta parte.`);b&&(m.reset(),c.textContent="Nenhum arquivo",await r(b))}catch(S){t(S.message,!0)}h.disabled=!1};function g(){p.replaceChildren(...i().map(_=>{let S=!1,M=W("button",{type:"button",className:"botao-pequeno secundario",textContent:"Apagar"});return M.setAttribute("aria-label",`Apagar ${_.nome}`),M.onclick=async()=>{if(!S){S=!0,M.textContent="Apagar mesmo?",M.classList.replace("secundario","perigo");return}M.disabled=!0,await e("Apagar",async()=>(await n.admin.tirarMusicaAmigo(_.id),!0),`${_.nome} foi apagada.`)?s(_.id):M.disabled=!1},W("li",{},W("div",{},W("b",{textContent:_.nome}),W("span",{textContent:`por ${_.autor} \xB7 ${ze(_.dura)}`})),M)}))}return{form:m,pintar:g}}var uf="+",Db=n=>{let e=n.replace(/\.\w+$/,"").replace(/^(abuse|show)_/,"").replace(/_/g," ");return e[0].toUpperCase()+e.slice(1)};function df({srv:n,faixas:e,executar:t,status:i,escolhas:r,escolher:s,editavel:a=()=>!1,ferramentas:o}){let c=null,l=null,u=[],d="",h=null,f=lf({srv:n,executar:t,status:i,lista:()=>l||[],async aoSalvar(C){let P=h;await m();let A=g(C);P&&A&&await s(P,A),p()},async aoApagar(C){for(let{p:P,campo:A}of[...u])A&&_(P)==="amigo:"+C&&await s(P.id,null);await m()},aoFechar:p});function p(){h=null,f.form.remove(),S()}async function m(){try{l=await n.admin.musicasAmigos()}catch(C){l??=[],i("M\xFAsicas dos amigos: "+n.textoErro(C),!0)}f.pintar(),S()}let g=C=>{let P=l.find(A=>A.id===C);return P&&{faixa:"amigo:"+C,dura:P.dura,nome:P.nome,autor:P.autor}},_=C=>{let P=r()[C.id];return P?.faixa||(P&&C.preset==null?"":C.musica||"")};function S(){let C=(A,T)=>W("option",{value:A,textContent:T}),P=(A,...T)=>W("optgroup",{label:A},...T);for(let{p:A,campo:T}of u)if(T){let I=_(A);T.replaceChildren(...A.preset==null?[C("","Continua a de antes")]:[],P("M\xFAsicas dos amigos",...(l||[]).map(z=>C("amigo:"+z.id,`${z.nome} \xB7 ${z.autor} (${ze(z.dura)})`)),C(uf,"Adicionar MP3 de um amigo\u2026")),P("M\xFAsicas do tel\xE3o",...Ue.map(z=>C("yt:"+z.id,`${z.nome} (${ze(z.dura)})`))),P("M\xFAsicas do jogo",...e.map(z=>C(z,Db(z))))),l&&I&&![...T.options].some(z=>z.value===I)&&T.prepend(C(I,"M\xFAsica apagada")),T.value=I}}function M(C,P,A){let T=P.value;if(T===uf)return P.value=_(C),h=C.id,f.pintar(),A.append(f.form);h===C.id&&p();let I=T.startsWith("amigo:")?g(T.slice(6)):{faixa:T||null,dura:Ue.find(z=>"yt:"+z.id===T)?.dura};t("M\xFAsica",()=>s(C.id,I),`${C.nome}: ${P.selectedOptions[0].textContent}.`)}function O(C){c=C,d="",u=[],h=null,m()}function b(C,P){if(!c?.isConnected)return;let A=JSON.stringify([C.map(T=>[T.id,T.nome,T.em,T.dura,T.conta,T.musica]),r(),a()]);if(A!==d){let T=u.length===C.length&&u.every(({p:I,comFerramentas:z},q)=>I.id===C[q].id&&z===a());d=A,T||(f.form.remove(),h=null,u=C.map(I=>{let z=I.fim?null:W("select",{className:"campo"}),q=W("li",{},W("b"),W("span"),W("i")),J=a()&&o(I);return z&&(z.setAttribute("aria-label",`M\xFAsica da parte ${I.id}`),z.onchange=()=>M(u.find(ee=>ee.li===q).p,z,q),q.append(z)),J&&q.append(J.barra,...J.video?[J.video]:[],...J.painel?[J.painel]:[]),{p:I,campo:z,li:q,comFerramentas:!!J}}),c.replaceChildren(...u.map(I=>I.li))),C.forEach((I,z)=>{let q=u[z],[J,ee,le]=q.li.children;q.p=I,J.textContent=I.nome,ee.textContent=I.conta,le.textContent=I.fim?ze(I.em):`${ze(I.em)} \xB7 dura ${ze(I.dura)}`,le.title=I.fim?"Quando acaba":"Quando come\xE7a e quanto dura"}),S()}u.forEach(({li:T},I)=>{T.className=I>=P?"":I===P-1?"agora":"feita"})}return{montar:O,pintar:b}}function hf({srv:n,executar:e,status:t,abuse:i,noJogo:r}){let s=null,a=null,o=!1,c=0,l=()=>a?Date.parse(a.agora)+performance.now()-a.lidoEm:0,u=m=>s.querySelector(m);function d(){let m=ts(a,l());if(m){let g=Math.max(0,Math.round((m.fim-l())/1e3));return l()<m.inicio?"O filme come\xE7a agora.":`O filme est\xE1 passando para todos. O mundo troca em ${Math.floor(g/60)}:${String(g%60).padStart(2,"0")}.`}return Fh(a,l())==="antes"?"Todos est\xE3o no mundo de antes. Quando o filme acabar, todos v\xE3o para o mundo novo.":a.modo==="auto"&&a.fechada&&!a.filme_em?"Tudo pronto. Com a beta fechada, voc\xEA e os Mods veem o mundo novo. Quando voc\xEA abrir a beta, todos entram no mundo de antes, at\xE9 o filme acabar. Na Noite dos Meteoros a cutscene passa sozinha aos 10 minutos: com a beta fechada \xE9 s\xF3 ensaio e n\xE3o gasta a troca.":'Todos veem o mundo novo, e fica assim. Se foi s\xF3 um teste, aperte "Voltar ao mundo de antes" antes de abrir a beta.'}function h(){if(!s?.isConnected)return clearInterval(c);if(!a)return;let m=!!ts(a,l());u("#mn-nota").textContent=o?"Passar o filme agora para todo mundo? No fim, todos v\xE3o para o mundo novo.":d(),u("#mn-filme").textContent=o?"Sim, passar o filme":"Passar o filme e trocar o mundo",u("#mn-filme").disabled=m,u("#mn-nao").hidden=!o,u("#mn-antes").hidden=u("#mn-novo").hidden=o,u("#mn-ensaio")&&(u("#mn-ensaio").hidden=o),u("#mn-antes").textContent=m?"Parar o filme":"Voltar ao mundo de antes",u("#mn-novo").disabled=m}function f(m){return a={...m,lidoEm:performance.now()},h(),window.mundoDoJogo?.receber(m),m}let p=(m,g,_)=>e(m,async()=>f(await n.admin.mundo(g)),_);return{montar(m){s=m,o=!1,s.innerHTML=`<h3 class="config-secao">Cutscene e mundo novo</h3>
        <p class="nota" id="mn-nota">Vendo qual mundo est\xE1 no ar\u2026</p>
        <div class="linha-acao"><button class="botao-pequeno" id="mn-filme" disabled></button>
          <button class="botao-pequeno secundario" id="mn-nao" hidden>Cancelar</button>
          <button class="botao-pequeno secundario" id="mn-antes"></button>
          <button class="botao-pequeno secundario" id="mn-novo">Mundo novo sem filme</button>
          ${r?'<button class="botao-pequeno secundario" id="mn-ensaio">Ensaiar s\xF3 para mim</button>':""}</div>
        <label class="mn-falas">Suas falas, uma por linha (opcional)<textarea class="campo" id="mn-falas" rows="4" maxlength="6000" spellcheck="false" placeholder="Nome: o que ele fala"></textarea></label>
        <p class="nota">Passa o v\xEDdeo escolhido na parte da cutscene, no painel do site, ou o filme do jogo. Durante ele aparece uma barra s\xF3 para voc\xEA: a pr\xF3xima fala da lista j\xE1 vem escrita, e ela s\xF3 vai para todos quando voc\xEA aperta Enter. Tamb\xE9m d\xE1 para escrever na hora.</p>`;let g=u("#mn-falas");g.value=zh(),g.oninput=()=>Vh(g.value),u("#mn-filme").onclick=async()=>{if(!o)return o=!0,h();o=!1,u("#mn-filme").disabled=!0,await e("Filme",async()=>{let _=Ra((await n.admin.mundo()).video)?.dura??await er().catch(()=>0);if(!_)throw Object.assign(new Error("SEM_FILME"),{texto:"O filme n\xE3o abriu. Confira a internet."});return i.ativo&&!i.pausado&&await i.pausar(),f(await n.admin.mundo("filme",Math.ceil(_)))},"O filme come\xE7a em 8 segundos para todos."),h()},u("#mn-nao").onclick=()=>{o=!1,h()},u("#mn-antes").onclick=()=>p("Mundo de antes","auto","Pronto. Quando a beta estiver aberta, todos ficam no mundo de antes."),u("#mn-novo").onclick=()=>p("Mundo novo","novo","Todos v\xE3o para o mundo novo, sem filme."),r&&(u("#mn-ensaio").onclick=()=>window.mundoDoJogo?.ensaiar()),n.admin.mundo().then(f,_=>{console.warn("mundo",_),s.isConnected&&(u("#mn-nota").textContent=n.textoErro(_))}),clearInterval(c),c=setInterval(h,1e3)}}}var Nb=[{id:"oculos",nome:"\xD3culos escuros",raridade:"Incomum",preco:90,lugar:"rosto",buff:{pesca:.08}},{id:"fone",nome:"Fone de ouvido",raridade:"\xC9pico",preco:180,lugar:"cabeca",buff:{xp:.1,est:.05}},{id:"cachecol",nome:"Cachecol",raridade:"Comum",preco:40,lugar:"pescoco",buff:{fome:.05}},{id:"gorro",nome:"Gorro azul",raridade:"Comum",preco:50,lugar:"cabeca",buff:{est:.05}},{id:"coroa",nome:"Coroa de ouro",raridade:"Lend\xE1rio",preco:500,lugar:"cabeca",buff:{xp:.2,vel:.05,est:.1}},{id:"cartola",nome:"Cartola preta",raridade:"\xC9pico",preco:240,lugar:"cabeca",buff:{xp:.15}},{id:"gravatinha",nome:"Gravatinha borboleta",raridade:"Comum",preco:30,lugar:"pescoco",buff:{xp:.05}},{id:"bone",nome:"Bon\xE9 vermelho",raridade:"Comum",preco:40,lugar:"cabeca",buff:{vel:.05},novo:!0},{id:"tapa_olho",nome:"Tapa-olho",raridade:"Comum",preco:50,lugar:"rosto",buff:{pesca:.05},novo:!0},{id:"palha",nome:"Chap\xE9u de palha",raridade:"Incomum",preco:60,lugar:"cabeca",buff:{pesca:.08},novo:!0},{id:"oculos_coracao",nome:"\xD3culos de cora\xE7\xE3o",raridade:"Raro",preco:110,lugar:"rosto",buff:{fome:.1},novo:!0},{id:"flores",nome:"Coroa de flores",raridade:"Raro",preco:120,lugar:"cabeca",buff:{fome:.1},novo:!0},{id:"viking",nome:"Capacete viking",raridade:"Raro",preco:150,lugar:"cabeca",buff:{forca:.15},novo:!0},{id:"mochila",nome:"Mochila de aventura",raridade:"Raro",preco:160,lugar:"costas",buff:{fome:.15},novo:!0},{id:"medalha",nome:"Medalha de ouro",raridade:"\xC9pico",preco:200,lugar:"pescoco",buff:{xp:.1,vel:.05},novo:!0},{id:"capa",nome:"Capa de her\xF3i",raridade:"\xC9pico",preco:280,lugar:"costas",buff:{vel:.1,est:.05},novo:!0},{id:"pirata",nome:"Chap\xE9u de capit\xE3o",raridade:"\xC9pico",preco:300,lugar:"cabeca",buff:{pesca:.15,forca:.05},novo:!0},{id:"aureola",nome:"Aur\xE9ola",raridade:"Lend\xE1rio",preco:600,lugar:"cabeca",buff:{est:.25,fome:.1},novo:!0},{id:"bigode",nome:"Bigod\xE3o",raridade:"Comum",preco:50,lugar:"rosto",buff:{forca:.05},novo:!0},{id:"cone",nome:"Cone de tr\xE2nsito",raridade:"Incomum",preco:60,lugar:"cabeca",buff:{forca:.08},novo:!0},{id:"festa",nome:"Chap\xE9u de festa",raridade:"Incomum",preco:70,lugar:"cabeca",buff:{xp:.08},novo:!0},{id:"antenas",nome:"Antenas de mola",raridade:"Incomum",preco:90,lugar:"cabeca",buff:{pesca:.08},novo:!0},{id:"olhos_malucos",nome:"Olhos malucos",raridade:"Raro",preco:110,lugar:"rosto",buff:{pesca:.1},novo:!0},{id:"cogumelo",nome:"Chap\xE9u de cogumelo",raridade:"Raro",preco:120,lugar:"cabeca",buff:{fome:.12},novo:!0},{id:"corrente_led",nome:"Corrente de LED",raridade:"Raro",preco:130,lugar:"pescoco",buff:{xp:.08},novo:!0},{id:"banana",nome:"Banana na cabe\xE7a",raridade:"Raro",preco:130,lugar:"cabeca",buff:{fome:.12},novo:!0},{id:"helice",nome:"Bon\xE9 de h\xE9lice",raridade:"Raro",preco:140,lugar:"cabeca",buff:{est:.12},novo:!0},{id:"corda",nome:"Corda de brinquedo",raridade:"Raro",preco:140,lugar:"costas",buff:{vel:.08},novo:!0},{id:"prancha",nome:"Prancha de surfe",raridade:"Raro",preco:150,lugar:"costas",buff:{vel:.08},novo:!0},{id:"guitarra",nome:"Guitarra",raridade:"Raro",preco:170,lugar:"costas",buff:{xp:.1},novo:!0},{id:"rosquinha",nome:"Rosquinha gigante",raridade:"\xC9pico",preco:200,lugar:"pescoco",buff:{fome:.2},novo:!0},{id:"patinho",nome:"Patinho de borracha",raridade:"\xC9pico",preco:220,lugar:"cabeca",buff:{pesca:.1,est:.05},novo:!0},{id:"oculos_neon",nome:"\xD3culos de LED",raridade:"\xC9pico",preco:230,lugar:"rosto",buff:{pesca:.15},novo:!0},{id:"tubarao",nome:"Chap\xE9u de tubar\xE3o",raridade:"\xC9pico",preco:240,lugar:"cabeca",buff:{pesca:.15,forca:.05},novo:!0},{id:"baloes",nome:"Bal\xF5es",raridade:"\xC9pico",preco:250,lugar:"costas",buff:{est:.2},novo:!0},{id:"astronauta",nome:"Capacete espacial",raridade:"Lend\xE1rio",preco:450,lugar:"cabeca",buff:{est:.2,xp:.1},novo:!0},{id:"jato",nome:"Mochila a jato",raridade:"Lend\xE1rio",preco:500,lugar:"costas",buff:{vel:.15,est:.15},novo:!0},{id:"elmo_meteoro",nome:"Elmo de meteoro",raridade:"Lend\xE1rio",preco:420,lugar:"cabeca",buff:{forca:.2,est:.1},novo:!0},{id:"visor_brasa",nome:"Visor de brasa",raridade:"\xC9pico",preco:190,lugar:"rosto",buff:{forca:.12},novo:!0},{id:"colar_lava",nome:"Colar de lava",raridade:"Raro",preco:130,lugar:"pescoco",buff:{forca:.1},novo:!0},{id:"cauda_meteoro",nome:"Cauda de meteoro",raridade:"Lend\xE1rio",preco:480,lugar:"costas",buff:{vel:.15,forca:.1},novo:!0},{id:"tiara_cometa",nome:"Tiara de cometa",raridade:"\xC9pico",preco:220,lugar:"cabeca",buff:{est:.15},novo:!0},{id:"oculos_estrela",nome:"\xD3culos de estrela",raridade:"Raro",preco:120,lugar:"rosto",buff:{xp:.08},novo:!0},{id:"cachecol_cometa",nome:"Cachecol de cometa",raridade:"Raro",preco:140,lugar:"pescoco",buff:{fome:.12},novo:!0},{id:"cauda_cometa",nome:"Cauda de cometa",raridade:"\xC9pico",preco:280,lugar:"costas",buff:{vel:.1,est:.05},novo:!0},{id:"ovni",nome:"Chap\xE9u disco voador",raridade:"\xC9pico",preco:260,lugar:"cabeca",buff:{est:.1,pesca:.1},novo:!0},{id:"oculos_et",nome:"\xD3culos de ET",raridade:"Raro",preco:110,lugar:"rosto",buff:{pesca:.1},novo:!0},{id:"gola_et",nome:"Gola espacial",raridade:"Raro",preco:120,lugar:"pescoco",buff:{pesca:.1},novo:!0},{id:"mochila_et",nome:"Mochila de gosma",raridade:"\xC9pico",preco:240,lugar:"costas",buff:{xp:.12},novo:!0},{id:"bone_cria",nome:"Bon\xE9 aba reta",raridade:"Exclusivo",preco:500,lugar:"cabeca",buff:{vel:.1},novo:!0},{id:"corrente_meteoro",nome:"Corrente de meteoro",raridade:"Exclusivo",preco:700,lugar:"pescoco",buff:{forca:.2},novo:!0},{id:"oculos_pixel",nome:"\xD3culos pixelados",raridade:"Exclusivo",preco:600,lugar:"rosto",buff:{pesca:.15},novo:!0},{id:"capa_brasa",nome:"Capa de sobrevivente",raridade:"Exclusivo",preco:800,lugar:"costas",buff:{est:.2},novo:!0},{id:"bucket_baile",nome:"Bucket espelhado",raridade:"Exclusivo",preco:700,lugar:"cabeca",buff:{xp:.15},novo:!0},{id:"gravata_patrao",nome:"Gravata de patr\xE3o",raridade:"Exclusivo",preco:600,lugar:"pescoco",buff:{xp:.15},novo:!0},{id:"faixa_luta",nome:"Faixa de lutador",raridade:"Exclusivo",preco:600,lugar:"cabeca",buff:{forca:.2},novo:!0},{id:"lupa_cria",nome:"Lupa de cria",raridade:"Exclusivo",preco:600,lugar:"rosto",buff:{pesca:.15},novo:!0},{id:"pacote_rock",nome:"Pacote Banda",raridade:"\xC9pico",preco:280,lugar:"pacote",novo:!0,itens:["guitarra","bigode","fone"]},{id:"pacote_brinquedo",nome:"Pacote Brinquedo",raridade:"Raro",preco:270,lugar:"pacote",novo:!0,itens:["helice","corda","olhos_malucos"]},{id:"pacote_festa",nome:"Pacote Festa",raridade:"\xC9pico",preco:360,lugar:"pacote",novo:!0,itens:["festa","baloes","corrente_led","bigode"]},{id:"pacote_praia",nome:"Pacote Praia",raridade:"\xC9pico",preco:410,lugar:"pacote",novo:!0,itens:["tubarao","prancha","rosquinha"]},{id:"pacote_espacial",nome:"Pacote Espacial",raridade:"Lend\xE1rio",preco:820,lugar:"pacote",novo:!0,itens:["astronauta","jato","oculos_neon"]},{id:"pacote_meteoro",nome:"Pacote Meteoro",raridade:"Lend\xE1rio",preco:850,lugar:"pacote",novo:!0,itens:["elmo_meteoro","visor_brasa","colar_lava","cauda_meteoro"]},{id:"pacote_cometa",nome:"Pacote Cometa",raridade:"\xC9pico",preco:530,lugar:"pacote",novo:!0,itens:["tiara_cometa","oculos_estrela","cachecol_cometa","cauda_cometa"]},{id:"pacote_ovni",nome:"Pacote Disco Voador",raridade:"\xC9pico",preco:510,lugar:"pacote",novo:!0,itens:["ovni","oculos_et","gola_et","mochila_et"]},{id:"tag_2026",nome:"Tag 2026",raridade:"Exclusivo",preco:0,lugar:"tag",buff:{xp:.05},ate:Date.UTC(2027,0,1,3)}];var ei=Object.fromEntries(Nb.map(n=>[n.id,n]));function ka(n){let e={};if(Array.isArray(n))for(let t of n.slice(0,12))typeof t=="string"&&Object.hasOwn(ei,t)&&!ei[t].itens&&(e[ei[t].lugar]=t);return Object.values(e)}var kM=new ct,FM=new D,BM=new D;var ff={calopsita:"T1_Calopsita",falcao:"FalcaoElmo",rasga_ceu:"RasgaCeu",pombo:"Pombo",casca_quente:"CascaQuente",barao_cratera:"BaraoCratera"},pf=new Set(["falcao","rasga_ceu","pombo","casca_quente","barao_cratera"]);var rr=n=>n?.efeitos?.entrega==="direta";async function mf(n){try{return await navigator.clipboard.writeText(n),!0}catch{let e=document.createElement("textarea"),t=document.activeElement;e.value=n,e.readOnly=!0,e.className="campo-copia",document.body.append(e),e.select(),e.setSelectionRange(0,n.length);let i=!1;try{i=document.execCommand("copy")}catch{}return e.remove(),t?.focus?.({preventScroll:!0}),i}}var dl={normal:"Normal",eu:"Infinita s\xF3 para mim",todos:"Infinita para todos"},Ub=3e3,kb=1e4;function gf({dono:n,enviar:e,avisar:t,aoMudar:i,relogio:r=globalThis,agora:s=()=>performance.now()}){let a="normal",o=0,c=-1/0,l=!1,u=()=>n()?e({sim:!0}):d("normal");function d(h){return!Object.hasOwn(dl,h)||h!=="normal"&&!n()||h===a&&h!=="normal"||(r.clearInterval(o),o=0,h!=="todos"&&n()&&e({sim:!1}),a=h,a==="todos"&&(u(),o=r.setInterval(u,Ub)),i?.()),a}return{get modo(){return a},definir:d,receber(h){typeof h?.sim=="boolean"&&(c=h.sim?s():-1/0)},get infinito(){a==="eu"&&!n()&&d("normal");let h=a!=="normal"||s()-c<kb;return h!==l&&(l=h,t?.(h?"Estamina infinita! Pode voar sem cansar":"A estamina do voo voltou ao normal")),h}}}var vf="birdisle.presets.v1",ti=n=>Object.hasOwn(nr,n),Fa=n=>n.partes.reduce((e,t)=>e+Zn(t),0);function _f({srv:n,guarda:e=globalThis.localStorage}){let t=Object.fromEntries(Object.keys(nr).map(c=>[c,ul(c)])),i=[],r=c=>i=(Array.isArray(c)?c:[]).flatMap(l=>{let u=Pt(l?.dados);return u&&typeof l.id=="string"?[{id:l.id,versao:l.versao,dados:{...u,nome:l.nome||u.nome}}]:[]}),s=()=>{try{e.setItem(vf,JSON.stringify(i.map(c=>({...c,nome:c.dados.nome}))))}catch{}};try{r(JSON.parse(e.getItem(vf)))}catch{}let a=c=>i.find(l=>l.id===c);return{get lista(){return[...Object.keys(nr).map(c=>a(c)||{id:c,dados:t[c],versao:0}),...i.filter(c=>!ti(c.id))]},get(c){return this.lista.find(l=>l.id===c)||null},original:c=>t[c]||null,async carregar(){try{r(await n.admin.presets())}catch(c){throw c?.code==="PGRST202"?Object.assign(new Error("SEM_PRESETS"),{texto:"O servidor ainda n\xE3o guarda presets. Falta aplicar a atualiza\xE7\xE3o dele."}):c}s()},async salvar(c,l,u){let d=Pt(l),h=await n.admin.salvarPreset(c,d.nome,d,u);i=[...i.filter(f=>f.id!==c),{id:c,dados:d,versao:h}],s()},async tirar(c){await n.admin.tirarPreset(c),i=i.filter(l=>l.id!==c),s()}}}var Ba=50,yf=5,hl=300,Fb=5,Cn="Exporte de novo em MP4, com v\xEDdeo H.264 e som AAC, em 1080p ou 720p.",bf=n=>(n/1048576).toLocaleString("pt-BR",{maximumFractionDigits:1}),Bb=n=>Math.max(.5,Math.floor((Ba*8.388608*.94/n-.2)*2)/2),zb=n=>new Promise((e,t)=>{let i=W("video",{muted:!0,playsInline:!0,preload:"metadata"}),r=setTimeout(()=>t(new Error("demorou")),15e3);i.onloadedmetadata=()=>{clearTimeout(r),e(i.duration)},i.onerror=()=>{clearTimeout(r),t(new Error("n\xE3o abriu"))},i.src=n});async function Vb(n,e){if(!n.size)throw new Error("O arquivo est\xE1 vazio. Se ele est\xE1 na nuvem, espere baixar e escolha de novo.");let t=await nl(n);if(!t?.video)throw new Error("Este arquivo n\xE3o \xE9 um v\xEDdeo MP4. "+Cn);if(/^(hvc1|hev1|dvh1|dvhe)$/.test(t.video.tipo))throw new Error("O v\xEDdeo est\xE1 em HEVC, que n\xE3o abre em muitos PCs com Windows. "+Cn+" Se foi gravado no iPhone: Ajustes, C\xE2mera, Formatos, Mais Compat\xEDvel.");if(!/^avc[13]$/.test(t.video.tipo)||![66,77,100].includes(t.video.perfil))throw new Error("O formato deste v\xEDdeo n\xE3o abre em todos os aparelhos. "+Cn);if(Math.max(t.video.largura,t.video.altura)>1920)throw new Error(`O v\xEDdeo tem ${t.video.largura} por ${t.video.altura}, e trava em celular. ${Cn}`);if(t.pedacos)throw new Error("O MP4 foi gravado aos peda\xE7os e n\xE3o abre em todos os aparelhos. "+Cn);if(t.som&&!t.som.aac)throw new Error("O som deste v\xEDdeo n\xE3o abre em todos os aparelhos. "+Cn);let i=await zb(e).catch(()=>{throw new Error("Este v\xEDdeo n\xE3o abriu. Ele pode estar com defeito. "+Cn)});if(!(i>=yf&&i<=hl))throw new Error(`O v\xEDdeo tem ${ze(i||0)}. Ele precisa ter de ${yf} segundos a ${hl/60} minutos.`);if(n.size>Ba*1048576)throw new Error(`O v\xEDdeo tem ${bf(n.size)} MB, e o limite \xE9 ${Ba} MB. Pe\xE7a para exportar de novo com at\xE9 ${Bb(i).toLocaleString("pt-BR")} Mbps (${i>90?"720p":"1080p"} fica bom nesse tamanho).`);if(t.som)try{await new OfflineAudioContext(2,1,44100).decodeAudioData(await il(n))}catch{throw new Error("O som deste v\xEDdeo est\xE1 com defeito. "+Cn)}return{dura:Math.round(i*100)/100,som:!!t.som}}function xf({srv:n,executar:e,status:t}){let i,r=null,s=!1,a=!1,o=!1,c=W("p",{className:"vd-agora",id:"vd-agora",textContent:"Vendo qual v\xEDdeo est\xE1 escolhido\u2026"}),l=W("p",{className:"nota",id:"vd-conta"}),u=W("p",{className:"vd-erro",id:"vd-erro"}),d=W("input",{type:"file",accept:"video/mp4,video/quicktime,.mp4,.m4v,.mov",id:"vd-arquivo",className:"amigos-arquivo"}),h=W("label",{className:"botao-pequeno secundario amigos-escolher"},W("span",{textContent:"Escolher v\xEDdeo"}),d),f=W("button",{type:"button",className:"botao-pequeno secundario",id:"vd-previa"}),p=W("button",{type:"button",className:"botao-pequeno secundario",id:"vd-tirar"}),m=W("button",{type:"button",className:"botao-pequeno",id:"vd-enviar"}),g=W("button",{type:"button",className:"botao-pequeno secundario",id:"vd-desistir",textContent:"Cancelar"}),_=W("input",{type:"checkbox",id:"vd-confirmo"}),S=W("label",{className:"amigos-confirmo"},_,W("span",{textContent:"O v\xEDdeo \xE9 original do meu amigo, ou eu tenho permiss\xE3o para usar. A m\xFAsica dele tamb\xE9m."})),M=W("video",{className:"vd-video",controls:!0,playsInline:!0,preload:"metadata"}),O=W("progress",{id:"vd-barra",max:1});O.setAttribute("aria-label","Envio do v\xEDdeo"),M.setAttribute("aria-label","Pr\xE9via do v\xEDdeo");let b=W("div",{className:"vd",id:"vd"},c,M,l,u,S,O,W("div",{className:"ed-barra"},h,m,g,f,p)),C=()=>{r&&URL.revokeObjectURL(r.url),r=null,_.checked=!1,d.value=""};function P(I){(M.getAttribute("src")||"")!==(I||"")&&(I?M.src=I:(M.pause(),M.removeAttribute("src"),M.load()))}function A(){let I=r?.url||(a&&i?Gh(i.id):null);P(I),M.hidden=!I,c.textContent=r?`Novo v\xEDdeo: ${r.arquivo.name} \xB7 ${ze(r.dura)} \xB7 ${bf(r.arquivo.size)} MB${r.som?"":" \xB7 sem som"}. Ainda n\xE3o foi enviado.`:i===void 0?c.textContent:i?`V\xEDdeo da cutscene: ${i.nome} \xB7 ${ze(i.dura)}. Vale para todos os presets.`:"V\xEDdeo da cutscene: o filme que j\xE1 vem no jogo.";let z=r&&r.arquivo.size*20/1073741824,q=r&&Math.round(r.dura-(r.padrao||r.dura));l.textContent=r?`Cada pessoa baixa uma vez, antes da hora. Com 20 pessoas s\xE3o ${z.toLocaleString("pt-BR",{maximumFractionDigits:1})} GB dos ${Fb} GB que o servidor gratuito d\xE1 por m\xEAs.${Math.abs(q)>5?` O show fica ${ze(Math.abs(q))} ${q>0?"maior":"menor"} que com o filme do jogo.`:""}`:`MP4 de at\xE9 ${Ba} MB e ${hl/60} minutos. Use s\xF3 v\xEDdeo original do seu amigo ou que voc\xEA possa usar.`,u.hidden=!u.textContent,S.hidden=m.hidden=g.hidden=!r,m.textContent=s?"Enviando\u2026":"Usar este v\xEDdeo",m.disabled=g.disabled=d.disabled=_.disabled=s,O.hidden=!s,h.hidden=s||i===void 0,h.firstChild.textContent=r||i?"Escolher outro":"Escolher v\xEDdeo",f.hidden=p.hidden=!i||!!r,f.textContent=a?"Fechar pr\xE9via":"Ver pr\xE9via",p.textContent=o?"Tirar mesmo?":"Tirar v\xEDdeo",p.classList.toggle("perigo",o),p.classList.toggle("secundario",!o)}async function T(){try{i=await n.admin.verVideo()||null}catch(I){console.warn("v\xEDdeo",I),i===void 0&&(c.textContent="N\xE3o deu para ver o v\xEDdeo escolhido. "+n.textoErro(I))}A()}return d.onchange=async()=>{let I=d.files[0];if(!I)return;C();let z=URL.createObjectURL(I);u.textContent="",a=o=!1,A(),c.textContent="Conferindo o v\xEDdeo\u2026",h.hidden=!0;try{let[q,J]=await Promise.all([Vb(I,z),er().catch(()=>0)]);r={arquivo:I,url:z,padrao:J,...q}}catch(q){URL.revokeObjectURL(z),u.textContent=q.message,t(q.message,!0)}A()},m.onclick=async()=>{if(!_.checked)return t("Marque que o v\xEDdeo \xE9 original do seu amigo ou que voc\xEA tem permiss\xE3o para usar.",!0);s=!0,O.value=0,A();let{arquivo:I,dura:z}=r,q=I.name.replace(/\.\w+$/,"").slice(0,80).trim()||"V\xEDdeo",J=await e("Enviando o v\xEDdeo",()=>n.admin.salvarVideo({arquivo:I,nome:q,dura:z,confirmo:!0},ee=>{O.value=ee,m.textContent=ee<1?`Enviando ${Math.floor(ee*100)}%`:"Guardando\u2026"}),"O v\xEDdeo est\xE1 pronto. Ele passa para todos na hora da cutscene.");s=!1,J?(C(),await T()):A()},g.onclick=()=>{C(),A()},f.onclick=()=>{a=!a,o=!1,A()},p.onclick=async()=>{if(!o)return o=!0,A();o=a=!1,await e("Tirar o v\xEDdeo",async()=>(await n.admin.tirarVideo(),!0),"V\xEDdeo tirado. Volta a passar o filme do jogo.")?await T():A()},A(),T(),{no:b}}var wf="birdisle.rascunhos.v1",Sf="birdisle.ordem.v1",Hb=50,Ef=()=>Math.random().toString(36).slice(2,8);function Gb(n){let e=String(n).trim().toLowerCase().replace(",","."),t=/^(\d+):(\d{1,2})$/.exec(e),i=/^(\d+(?:\.\d+)?)\s*(m|min|minutos?|s|seg|segundos?)?$/.exec(e);return t?t[1]*60+ +t[2]:i?Math.round(i[1]*(i[2]?.[0]==="m"?60:1)):NaN}function Mf({srv:n,presets:e,executar:t,status:i,aoMudar:r,guarda:s=localStorage}){let a="musicas",o={},c=[],l=null,u={tags:[],skins:[]},d=null,h=!1;try{o=JSON.parse(s.getItem(wf))||{}}catch{}for(let[F,E]of Object.entries(o)){let N=Pt(E?.dados);N?E.dados=N:delete o[F]}try{let F=JSON.parse(s.getItem(Sf))||{},E=e.get("musicas"),N=structuredClone(E.dados),k=!1;for(let V of N.partes)Object.hasOwn(F,V.k)&&!V.fim&&(k=!0,F[V.k].faixa?V.musica=F[V.k]:!V.cena&&delete V.musica);k&&!o.musicas&&(o.musicas={dados:Pt(N),versao:E.versao}),s.removeItem(Sf)}catch{}let f=()=>{try{s.setItem(wf,JSON.stringify(o))}catch{i("Este aparelho est\xE1 sem espa\xE7o: aperte Salvar para n\xE3o perder as mudan\xE7as.",!0)}},p=()=>o[a]?.dados||e.get(a)?.dados||e.get(a="musicas").dados,m=(F=a)=>{let E=o[F];return!!E&&(E.novo||JSON.stringify(E.dados)!==JSON.stringify(e.get(F)?.dados))},g=(F,E)=>F.partes.find(N=>N.k===E);function _(F){let E=p(),N=structuredClone(E);F(N)!==!1&&(c=[...c,E].slice(-Hb),o[a]={versao:e.get(a)?.versao??0,...o[a],dados:Pt(N)},f(),l?.atualizar(),r())}let S=(F,E)=>_(N=>{let k=g(N,F);return k?E(k,N):!1});function M(F){a=F,c=[],l=null,h=!1,r()}let O=(F,E)=>{let N=Object.entries(F).map(([k,V])=>W("option",{value:k,textContent:V}));return E&&!Object.hasOwn(F,E)&&N.unshift(W("option",{value:E,textContent:E})),N},b=(F,E,N=!1)=>(E.setAttribute("aria-label",F),W("label",{className:"ed-campo"+(N?" ed-largo":"")},W("span",{textContent:F}),E));function C(F,E,N,{linhas:k=!1,max:V=200}={}){let H=W(k?"textarea":"input",{className:"campo",maxLength:V,autocomplete:"off",...k&&{rows:4}});return H.onchange=()=>N(H.value),{no:b(F,H,!0),atualizar:()=>H.value=E()}}function P(F,E,N,k=!1){let V=W("input",{className:"campo",inputMode:k?"text":"numeric",autocomplete:"off",...k&&{placeholder:"1:30"}});return V.onchange=()=>{let H=k?Gb(V.value):Number(V.value.replace(/[.\s]/g,"").replace(",","."));if(!Number.isFinite(H)||V.value.trim()==="")return V.value=k?ze(E()):E(),i(k?`${F}: escreva minutos e segundos, por exemplo 1:30.`:`${F}: escreva um n\xFAmero.`,!0);N(H);let re=E();i(re===H?`${F}: ${k?ze(H):H.toLocaleString("pt-BR")}.`:`${F}: o limite \xE9 ${k?ze(re):re.toLocaleString("pt-BR")}.`)},{no:b(F,V),campo:V,atualizar:()=>V.value=k?ze(E()):E()}}function A(F,E,N,k){let V=W("select",{className:"campo"},...O(E,N()));return V.onchange=()=>k(V.value,V.selectedOptions[0].textContent),{no:b(F,V),atualizar:()=>V.value=N()}}let T=F=>Object.fromEntries(F==="skin"?u.skins.filter(E=>!rr(E)).map(E=>[E.skin_id,E.nome]):[...[...Na,Ti,...gn,...p().tags].map(E=>[E.id,E.rotulo]),...u.tags.filter(E=>E.tag_id!=="owner"&&E.tag_id!=="mod").map(E=>[E.tag_id,E.rotulo])]);function I(F,E,N){let k=()=>g(p(),F)?.acoes[E]||{},V=k(),H=Rn[V.t],re=[],Se=(te,U,w)=>S(F,v=>{delete v.conta,Object.assign(v.acoes[E],{[te]:U},w)}),de=g(p(),F);!de.fim&&!de.filme&&re.push(P("Aos (tempo da parte)",()=>k().em,te=>Se("em",te),!0));for(let[te,U,w,v]of H.campos){let x=()=>k()[te];V.t==="robo"&&te==="s"&&V.faz!=="laser"||(w==="texto"||w==="linhas"?re.push(C(U,x,y=>Se(te,y),{linhas:w==="linhas",max:v})):w==="numero"||w==="tempo"?re.push(P(U,x,y=>Se(te,y),w==="tempo")):w==="lista"?re.push(A(U,v,x,y=>{let R=te==="tipo"&&{valor:{moedas:"5000",gemas:"10"}[y]??Object.keys(T(y))[0]??"",rotulo:{moedas:void 0,gemas:void 0}[y]??Object.values(T(y))[0]};Se(te,y,R||{}),(te==="tipo"||te==="faz")&&N()})):V.tipo==="moedas"||V.tipo==="gemas"?re.push(P(V.tipo==="moedas"?"Quantas moedas":"Quantas gemas",()=>Number(k().valor),y=>Se(te,String(y)))):re.push(A(V.tipo==="tag"?"Qual tag":"Qual skin",T(V.tipo),x,(y,R)=>Se(te,y,{rotulo:R}))))}let ae=W("button",{type:"button",className:"botao-pequeno secundario",textContent:"Tirar a\xE7\xE3o"});ae.setAttribute("aria-label",`Tirar a\xE7\xE3o: ${H.nome}`),ae.onclick=()=>{S(F,te=>{delete te.conta,te.acoes.splice(E,1)}),N()};let he=V.t==="anuncio"&&de.acoes.some(te=>te.t==="torneio")?[W("p",{className:"nota",textContent:"No texto, {regra}, {minutos}, {moedas} e {gemas} viram os n\xFAmeros da competi\xE7\xE3o desta parte."})]:[];return{no:W("li",{},W("div",{className:"ed-acao-topo"},W("b",{textContent:H.nome}),ae),W("div",{className:"ed-campos"},...re.map(te=>te.no)),...he),campos:re}}function z(F){let E=W("div",{className:"ed-parte"}),N=[],k=()=>g(p(),F)||{};function V(){let re=k();if(N=[C("Nome da parte",()=>k().nome,(he=>te=>S(F,U=>{U[he]=te}))("nome"),{max:60})],!re.fim){if(N.push(P("Posi\xE7\xE3o na ordem",()=>p().partes.findIndex(te=>te.k===F)+1,te=>J(F,te-1))),!re.filme){let te=P("Quanto dura",()=>q(k()),w=>S(F,v=>{v.dura=w,delete v.auto}),!0),U=W("input",{type:"checkbox"});U.onchange=()=>S(F,w=>{U.checked?w.auto=!0:(w.dura=q(w),delete w.auto)}),N.push(te,{no:W("label",{className:"ed-marca"},U,W("span",{textContent:"Dura o tempo da m\xFAsica"})),atualizar(){let w=k();U.checked=!!w.auto,U.disabled=!w.auto&&!(w.musica?.dura>=5)}})}let he=W("select",{className:"campo"},W("option",{value:"",textContent:"Nenhum. S\xF3 as a\xE7\xF5es abaixo"}),...Yh.map(te=>W("optgroup",{label:te.grupo},...te.itens.map(U=>W("option",{value:U.id,textContent:U.conta})))));he.onchange=()=>S(F,te=>{delete te.conta,he.value?te.cena=he.value:delete te.cena}),N.push({no:b("Efeito na tela de todos",he,!0),atualizar:()=>he.value=k().cena||""})}let de=re.acoes.map((he,te)=>I(F,te,V)),ae=W("select",{className:"campo"},W("option",{value:"",textContent:"Adicionar a\xE7\xE3o\u2026"}),...Object.entries(Rn).filter(([he])=>!re.fim||he==="anuncio").map(([he,te])=>W("option",{value:he,textContent:te.nome})));ae.setAttribute("aria-label","Adicionar a\xE7\xE3o"),ae.disabled=re.acoes.length>=sl,ae.onchange=()=>{let he=ae.value;he&&S(F,te=>{delete te.conta,te.acoes.push({t:he,em:0,...Rn[he].novo})}),V()},E.replaceChildren(W("div",{className:"ed-campos"},...N.map(he=>he.no)),...re.filme?[W("p",{className:"nota",textContent:"Esta parte dura o tempo do filme, e o show s\xF3 segue quando todos voltarem."})]:[],...de.length?[W("ol",{className:"ed-acoes"},...de.map(he=>he.no))]:[W("p",{className:"nota",textContent:"Nenhuma a\xE7\xE3o nesta parte."})],ae),N.push(...de.flatMap(he=>he.campos)),H()}let H=()=>{if(k().acoes)for(let re of N)re.atualizar()};return V(),{k:F,painel:E,atualizar:H,refazer:V}}let q=F=>F.auto&&F.musica?.dura>=5?Math.max(Ca(F),Math.round(F.musica.dura)+4):F.dura;function J(F,E){_(N=>{let k=N.partes.findIndex(H=>H.k===F),V=Math.max(0,Math.min(N.partes.length-2,E));if(k<0||k===V)return!1;N.partes.splice(V,0,...N.partes.splice(k,1))})}function ee(F){let E=[...document.querySelectorAll(".show-partes > li")][p().partes.findIndex(N=>N.k===F)];return E?.scrollIntoView({block:"nearest"}),E}let le=null;function pe(F){let E=(de,ae,he,te=!1)=>{let U=W("button",{type:"button",className:"botao-pequeno secundario",textContent:de,disabled:te,onclick:he});return U.setAttribute("aria-label",`${ae}: ${F.nome}`),U},N=()=>p().partes.findIndex(de=>de.k===F.id),k=E("Editar","Editar",()=>{let de=Se.parentElement,ae=l?.k===F.id;if(l?.painel.remove(),document.querySelector('.ed-barra [aria-expanded="true"]')?.setAttribute("aria-expanded","false"),ae)return void(l=null);l=z(F.id),de.append(l.painel),k.setAttribute("aria-expanded","true")});k.setAttribute("aria-expanded",String(l?.k===F.id));let V=de=>()=>{J(F.id,N()+de),ee(F.id)?.querySelector(de<0?".ed-sobe":".ed-desce")?.focus()},H=E("\u2191","Subir",V(-1),N()<=0),re=E("\u2193","Descer",V(1),N()>=p().partes.length-2);H.classList.add("ed-sobe"),re.classList.add("ed-desce");let Se=W("div",{className:"ed-barra"},...F.fim?[k]:[H,re,k,E("Copiar","Copiar",()=>me(g(p(),F.id),N()+1)),E("Tirar","Tirar",()=>{l?.k===F.id&&(l=null),_(de=>{de.partes=de.partes.filter(ae=>ae.k!==F.id)}),i(`${F.nome} saiu do show. Aperte Desfazer se foi sem querer.`)})]);return{barra:Se,painel:l?.k===F.id?l.painel:null,video:F.filme?(le||=xf({srv:n,executar:t,status:i})).no:null}}function me(F,E=p().partes.length-1){if(p().partes.length>=Pa)return i(`Um show tem at\xE9 ${Pa} partes.`,!0);if(F.filme&&p().partes.some(V=>V.filme))return i("Este show j\xE1 tem a cutscene. Ela s\xF3 passa uma vez.",!0);let N=`${F.nome} ${Ef()}`;_(V=>{V.partes.splice(E,0,{...structuredClone(F),k:N})}),l?.painel.remove(),l=z(N),we="",r();let k=ee(N);k?.append(l.painel),k?.querySelector(".ed-barra [aria-expanded]")?.setAttribute("aria-expanded","true"),k?.scrollIntoView({block:"start"}),i(`${F.nome} entrou na posi\xE7\xE3o ${E+1}. Mude o que quiser e aperte Salvar.`)}let se=F=>d.querySelector(F),_e=F=>[...e.lista.map(E=>o[E.id]?.dados.nome||E.dados.nome),...Object.values(o).filter(E=>E.novo).map(E=>E.dados.nome)].includes(F);function ve(F,E){let N=(()=>{let V=E;for(let H=2;_e(V);H++)V=`${E} ${H}`;return V})(),k="p-"+Ef();o[k]={dados:Pt({...structuredClone(F),nome:N}),versao:0,novo:!0},f(),M(k),i(`${N} criado. Aperte Salvar para ele aparecer no jogo.`)}let we="";function ke(F,E){d=F,we="",l=null,le=null,F.innerHTML=`<div class="linha-acao"><label>Preset <select class="campo" id="sh-qual"></select></label>
        <label>Nome <input class="campo" id="ed-nome" maxlength="40" autocomplete="off"></label></div>
      <div class="linha-acao"><button class="botao-pequeno" id="ed-salvar">Salvar</button>
        <button class="botao-pequeno secundario" id="ed-desfazer">Desfazer</button>
        <button class="botao-pequeno secundario" id="ed-descartar">Descartar mudan\xE7as</button>
        <button class="botao-pequeno secundario" id="ed-copiar">Duplicar preset</button>
        <button class="botao-pequeno secundario" id="ed-novo">Novo vazio</button>
        <button class="botao-pequeno secundario" id="ed-apagar"></button></div>
      <p class="nota" id="ed-resumo" role="status"></p><ul class="ed-problemas" id="ed-problemas"></ul>`,E.innerHTML='<div class="linha-acao"><select class="campo" id="ed-modelo" aria-label="Parte para adicionar"></select><button class="botao-pequeno" id="ed-adicionar">Adicionar parte</button></div>';let N=[{nome:"Parte nova",dura:60,musica:{faixa:"abuse_disco.mp3"},acoes:[]}],k=E.querySelector("#ed-modelo");k.append(W("option",{value:0,textContent:"Parte vazia"}),...["musicas","meteoros"].map(V=>{let H=e.original(V);return W("optgroup",{label:H.nome},...H.partes.filter(re=>!re.fim).map(re=>W("option",{value:N.push(re)-1,textContent:re.nome,title:Ia(re)})))})),E.querySelector("#ed-adicionar").onclick=()=>me(N[k.value]),se("#sh-qual").onchange=V=>M(V.target.value),se("#ed-nome").onchange=V=>_(H=>{H.nome=V.target.value}),se("#ed-desfazer").onclick=()=>{c.length&&(o[a].dados=c.pop(),m()||delete o[a],f(),l&&(g(p(),l.k)?l.refazer():l=null),r())},se("#ed-descartar").onclick=async()=>{let V=o[a]?.novo;delete o[a],f(),M(V?"musicas":a),await t("Lendo os presets",()=>e.carregar().then(()=>!0),"Voltou para o que est\xE1 salvo.")&&r()},se("#ed-copiar").onclick=()=>ve(p(),p().nome.slice(0,32)+" (c\xF3pia)"),se("#ed-novo").onclick=()=>ve({partes:[{k:"Abertura",nome:"Abertura",dura:60,musica:{faixa:"abuse_disco.mp3"},acoes:[{t:"robo",faz:"chamar"},{t:"anuncio",texto:"ADM ABUSE COME\xC7OU! Venham para a Ilha Brasil!",s:12}]}]},"Preset novo"),se("#ed-salvar").onclick=async V=>{let H=a,re=o[H];if(!re)return;V.target.disabled=!0;let Se=re.dados;if(await t("Salvando",()=>e.salvar(H,Se,re.versao).then(()=>!0),`${Se.nome} est\xE1 salvo. O painel do jogo j\xE1 usa esta vers\xE3o.`)){let de=o[H];de.dados===Se?delete o[H]:Object.assign(de,{versao:e.get(H).versao,novo:!1}),f()}r()},se("#ed-apagar").onclick=async()=>{if(!h)return h=!0,r();let V=a;e.get(V)?.versao&&!await t(ti(V)?"Voltando ao original":"Apagando",()=>e.tirar(V).then(()=>!0),ti(V)?"O show voltou a ser o original.":"Preset apagado.")||(delete o[V],f(),M(ti(V)?V:"musicas"))},Promise.all([n.admin.tags(),n.admin.skins()]).then(([V,H])=>{u={tags:V,skins:H},l?.refazer()},V=>console.warn("cat\xE1logo",V)),e.carregar().then(r,V=>i("Presets: "+n.textoErro(V),!0))}function ye(F){if(!d?.isConnected)return;let E=p(),N=Object.entries(o).filter(([,ae])=>ae.novo).map(([ae])=>ae),k=[...e.lista.map(ae=>ae.id),...N],V=JSON.stringify([a,F,k.map(ae=>[ae,o[ae]?.dados.nome||e.get(ae)?.dados.nome,m(ae)]),h,c.length,e.get(a)?.versao,E]);if(V===we)return;we=V,se("#sh-qual").replaceChildren(...k.map(ae=>W("option",{value:ae,textContent:(o[ae]?.dados.nome||e.get(ae).dados.nome)+(m(ae)?" (n\xE3o salvo)":"")}))),se("#sh-qual").value=a,se("#ed-nome").value=E.nome;let H=m(),re=e.get(a)?.versao;for(let ae of d.querySelectorAll("select, input, button"))ae.disabled=F;F||(se("#ed-salvar").disabled=se("#ed-descartar").disabled=!H,se("#ed-desfazer").disabled=!c.length,se("#ed-apagar").disabled=ti(a)&&!re&&!H),se("#ed-apagar").textContent=ti(a)?h?"Voltar mesmo ao original?":"Voltar ao original":h?"Apagar mesmo?":"Apagar preset",se("#ed-apagar").classList.toggle("perigo",h),se("#ed-apagar").classList.toggle("secundario",!h);let Se=Oa(E),de=F?[]:Qh(E);se("#ed-resumo").textContent=F?"O show est\xE1 no ar. Agora d\xE1 para trocar as m\xFAsicas das partes; o resto voc\xEA edita quando ele acabar.":`${E.partes.length-1} partes, ${ze(Fa(E))} no total.${Se===null?"":` A cutscene aparece aos ${ze(Se)}${Se===qs?"":`, e n\xE3o aos ${ze(qs)}`}.`} ${H?"Tem mudan\xE7a n\xE3o salva: o jogo ainda usa a vers\xE3o de antes.":"Tudo salvo."}`,se("#ed-resumo").classList.toggle("ed-atencao",!F&&(H||Se!==null&&Se!==qs)),se("#ed-problemas").replaceChildren(...de.map(ae=>W("li",{textContent:ae})))}return{montar:ke,pintar:ye,ferramentas:pe,get id(){return a},get preset(){return p()},escolherMusica(F,E){S(F,N=>{let k=E||e.original(a)?.partes.find(V=>V.k===F)?.musica||(N.cena?{faixa:"abuse_disco.mp3"}:{faixa:null});k.faixa?N.musica={...k}:delete N.musica})}}}var Af=[{id:"floresta",nome:"Floresta",ilhas:["Brasil","MeiaLua","Floresta01","Floresta02","Floresta03"],inicial:!0},{id:"deserto",nome:"Deserto",ilhas:["Sol","Lagoa01","Lagoa02","Lagoa03","Lagoa04"],inicial:!1},{id:"gelo",nome:"Gelo",ilhas:["Gelo01","Gelo02","Gelo03","Gelo04","Gelo05"],inicial:!1},{id:"outono",nome:"Outono",ilhas:["Outono01","Outono02","Outono03","Outono04","Outono05"],inicial:!1}],Tf=Object.fromEntries(Af.map(n=>[n.id,n])),aA=Object.fromEntries(Af.flatMap(n=>n.ilhas.map(e=>[e,n.id])));var Wb=n=>new Ne(n),za={disco:{nome:"Festa Disco!",hora:21.5,tinta:{topo:"#1a0838",meio:"#4a1470",horiz:"#a02a8c",luz:"#ffb4ec",k:.7},cores:["#ff408c","#44ccff","#ffad31","#9266ff","#4dff9a"],part:"confete"},palco:{nome:"O show vai come\xE7ar na praia da Ilha Brasil!",hora:20.6,tinta:{topo:"#0c0630",meio:"#2b1160",horiz:"#8a2a86",luz:"#e9c8ff",k:.75},cores:["#ff2d78","#22d3ff","#ffd23f","#9b5cff"]},neon:{nome:"Chuva neon!",hora:22,tinta:{topo:"#020a24",meio:"#06305c",horiz:"#0fb5c9",luz:"#8ff4ff",k:.75},cores:["#19f0ff","#ff2bd6","#7cff3a","#fff13a"],part:"neon"},aurora:{nome:"Aurora no c\xE9u!",hora:23,tinta:{topo:"#03122b",meio:"#07314a",horiz:"#12705f",luz:"#a8ffe0",k:.6},cores:["#d8fff2","#9ffff0","#c9b6ff"],part:"neve"},sangue:{nome:"Lua vermelha!",hora:18.9,tinta:{lua:[1.5,.16,.08,14],topo:"#1c0206",meio:"#55070f",horiz:"#b3201b",luz:"#ff8d72",k:.85},cores:["#ff5a1f","#ff9a2b","#ff2d2d"],part:"brasa"},ouro:{nome:"Chuva de ouro!",hora:17.4,tinta:{topo:"#7a4a12",meio:"#d98a24",horiz:"#ffd36b",luz:"#ffe39a",k:.6},cores:["#ffd23f","#ffbf1f","#fff0a0"],part:"moeda"},meteoros:{soNoShow:!0,nome:"Noite dos Meteoros!",hora:22.8,tinta:{topo:"#060a26",meio:"#1a1a4e",horiz:"#6b3a4a",luz:"#c9d2ff",k:.6},cores:["#ffffff"]},manha:{soNoShow:!0,nome:"Amanheceu!",hora:9.5,tinta:{topo:"#3f9be0",meio:"#8fd0f5",horiz:"#ffe2b8",luz:"#fff2d8",k:.35},cores:["#ffffff"]},poente:{soNoShow:!0,nome:"Vento no deserto!",hora:17.5,tinta:{topo:"#7a3b2a",meio:"#d9793a",horiz:"#ffc27a",luz:"#ffd9a0",k:.6},cores:["#ffffff"]},nevasca:{soNoShow:!0,nome:"Nevasca!",hora:8.5,tinta:{topo:"#8fb4d4",meio:"#c3dcee",horiz:"#eef7ff",luz:"#eaf6ff",k:.65},cores:["#ffffff","#e6f4ff"],part:"neve"},apagao:{soNoShow:!0,nome:"Apag\xE3o!",hora:.2,tinta:{topo:"#010208",meio:"#04060f",horiz:"#0a0f1c",luz:"#6f7fb0",k:.92},cores:["#ffffff"]},fogos:{nome:"Fogos de artif\xEDcio!",hora:22.5,tinta:{topo:"#050a26",meio:"#101c4a",horiz:"#3a3f86",luz:"#d5dcff",k:.55},cores:["#ff4d6d","#ffd23f","#4dd6ff","#7cff6b","#c77dff"],part:"fogos"}};for(let n of Object.values(za))for(let e of["topo","meio","horiz","luz"])n.tinta[e]=Wb(n.tinta[e]);var Rf=11,bA=Rf*Rf;var Cf="#0b0b0d",Pf={tag_id:"owner",rotulo:"OWNER",cor:Cf},If={tag_id:"mod",rotulo:"MOD",cor:"#2358a8"};function qb(n){if(n?.rotulo==="OWNER")return{fundo:Cf,letra:"#ffd76a",borda:"#d9a93a"};let e=/^#[0-9a-f]{6}$/i.test(n?.cor||"")?n.cor:"#f2c14e",[t,i,r]=[1,3,5].map(s=>parseInt(e.slice(s,s+2),16));return{fundo:e,letra:t*.3+i*.59+r*.11<95?"#f6ead2":"#1d150e",borda:null}}var Of="'Pixelify Sans', sans-serif",jb=[".....#.#","#####...","....#...","....#...","....#...","#####..."],Xb=n=>n?.rotulo==="JOJO";function Jb(n,e,t,i,r){let s=r/50,a=n.createLinearGradient(e,t,e+i,t+r);[[0,"#3b1278"],[.55,"#8a2be0"],[1,"#d4348f"]].forEach(([o,c])=>a.addColorStop(o,c)),n.save(),n.lineJoin="round",n.beginPath(),n.roundRect(e,t,i,r,r/2),n.fillStyle=a,n.fill(),n.strokeStyle="#ffcf3f",n.lineWidth=4*s,n.stroke(),n.fillStyle="#a9f0ff";for(let[o,c,l]of[[117,16,4],[152,8,2.8]])jb.forEach((u,d)=>[...u].forEach((h,f)=>h==="#"&&n.fillRect(e+(o+f*l)*s,t+(c+d*l)*s,l*s+.3,l*s+.3)));n.translate(e+65*s,t+27*s),n.transform(1,0,-.18,1,0,0),n.font=`700 ${40*s}px ${Of}`,n.textAlign="center",n.textBaseline="middle",n.strokeStyle="#22093f",n.lineWidth=8*s,n.strokeText("JOJO",0,0,92*s),n.fillStyle="#ffe14d",n.fillText("JOJO",0,0,92*s),n.restore()}function fl(n,e){if(Xb(e)){let i=document.createElement("canvas");i.width=392,i.height=112,i.className="tag-jojo",i.setAttribute("role","img"),i.setAttribute("aria-label","JOJO");let r=()=>Jb(i.getContext("2d"),6,6,380,100);r(),document.fonts?.load(`700 40px ${Of}`).then(r,()=>{}),n.replaceChildren(i),n.classList.add("so-desenho");return}let t=qb(e);n.style.background=t.fundo,n.style.color=t.letra,n.style.boxShadow=t.borda?"inset 0 0 0 1.5px "+t.borda:""}var Q=(n,e=document)=>e.querySelector(n),ue=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Df({jogo:n,remoto:e=null}){let t=Q("#tela-admin"),i=Q("#admin-corpo"),r=Q(".admin-status",t),s="show";for(let w of t.querySelectorAll("[data-aba-admin]"))w.addEventListener("click",()=>(n.som.efeito("clicar",.6),S(w.dataset.abaAdmin)));Q('[data-admin="voltar"]').addEventListener("click",()=>(n.som.efeito("voltar",.7),n.voltarDoAdmin())),i.addEventListener("keydown",w=>w.stopPropagation());let a=Q("#admin-anuncio"),o=Q("#an-texto"),c=Q("#an-hora"),l=Q("#an-modo"),u=w=>new Date(w-new Date(w).getTimezoneOffset()*6e4).toISOString().slice(0,16);a.addEventListener("keydown",w=>w.stopPropagation()),l.onchange=()=>{c.hidden=l.value==="agora",!c.hidden&&!(new Date(c.value)>new Date)&&(c.value=u(Date.now()+10*6e4))},a.addEventListener("submit",async w=>{w.preventDefault();let v=o.value,x=l.value==="agora";await h("An\xFAncio",async()=>{if(x)return await ne.anunciar(p(Zo(v)).texto),!0;let R=p(tc(c.value,"anuncio",v,{},[]));return await ne.agendar(R.quando,"anuncio",R.dados),!0},x?"An\xFAncio enviado para todos.":`An\xFAncio programado para ${new Date(c.value).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})}. Ele sai sozinho, mesmo com o jogo fechado.`)&&(o.value===v&&(o.value=""),o.focus(),!x&&s==="eventos"&&N())});function d(w,v=!1){r.textContent=w,r.classList.toggle("erro",v)}async function h(w,v,x){d(w+"\u2026"),f=[];try{let y=await v();return d([typeof x=="function"?x(y):x||w+": feito.",...f].join(" ")),n.som.efeito("confirmar",.6),y}catch(y){if(y instanceof kr)return void d(y.message,!0);console.warn(y),d(w+": "+We(y),!0);return}}let f=[],p=({v:w,avisos:v})=>(f=v,w),m=async()=>{let[w,v]=await Promise.all([ne.skins(),ne.tags()]);return{skins:w,tags:v}},g=w=>Q(w,i)?.value.trim(),_=(w,v)=>Q(w,i).onclick=v;function S(w,v){s=w,d("");for(let x of t.querySelectorAll("[data-aba-admin]"))x.classList.toggle("ativa",x.dataset.abaAdmin===w),x.dataset.abaAdmin===w&&x.scrollIntoView({block:"nearest",inline:"nearest"});({show:me,aovivo:we,drops:ye,competicoes:F,economia:E,eventos:N,jogadores:V,historico:re,gigante:te,recursos:H})[w](v)}let M=()=>s==="show"&&t.classList.contains("ativa"),O=w=>{w||A?.contar(),M()&&(w?ve():se())},b=e?.abuse||Ua({srv:Et,robo:()=>n.robo,show:()=>n.show,textoErro:We,aoMudar:O}),C=e?.robo||Object.fromEntries(["chamar","raios","cortar","viajar","dispensar"].map(w=>[w,(...v)=>n.robo[w](...v)])),P=e?.voo||{get modo(){return n.voo.modo},definir:async w=>n.voo.definir(w)},A=e?null:of({abrirCanal:Nr,posicao:()=>n.posicao(),emJogo:()=>!!n.posicao(),local:{abuse:b,robo:C,voo:P,emote:w=>n.estado==="jogo"&&!!n.emote(w,8)}}),T={qual:"musicas",repetir:!1,automatico:!0},I=_f({srv:Et}),z=e?Mf({srv:Et,presets:I,executar:h,status:d,aoMudar:()=>se()}):null,q=e&&df({srv:Et,faixas:n.som.faixasEvento,executar:h,status:d,escolhas:()=>b.ativo&&b.opcoes?.escolhas||{},escolher:(w,v)=>b.ativo?b.escolher(w,v):z.escolherMusica(w,v),editavel:()=>!b.ativo,ferramentas:z?.ferramentas}),J=hf({srv:Et,executar:h,status:d,abuse:b,noJogo:!e}),ee=-1,le=`<h3 class="config-secao">Rob\xF4 gigante</h3>
      <div class="linha-acao"><button class="botao-pequeno" id="rb-chamar">Chamar aqui</button>
        <button class="botao-pequeno secundario" id="rb-raios">Laser</button>
        <button class="botao-pequeno secundario" id="rb-cortar">Cortar a ilha</button>
        <button class="botao-pequeno secundario" id="rb-sair">Mandar embora</button></div>
      <div class="linha-acao"><select class="campo" id="rb-ilha" aria-label="Ilha">${Object.entries(Ws).map(([w,v])=>`<optgroup label="${Tf[w].nome}">${v.map(x=>`<option value="${x}">${ue(Vt(x))}</option>`).join("")}</optgroup>`).join("")}</select>
        <button class="botao-pequeno" id="rb-vento">Abrir o vento para esta ilha</button></div>
      <p class="nota">Todas as ilhas se abrem para todos, e um redemoinho leva a galera voando at\xE9 a que voc\xEA escolher. O rob\xF4 vai na frente. Elas se fecham 40 segundos depois que ele vai embora.</p>
      <p class="nota">Um rob\xF4 gigante com a sua skin, seus itens, seu nome e sua tag dan\xE7a no mar, perto da praia. O seu p\xE1ssaro fica livre. No show ele vem sozinho e s\xF3 sai no fim.</p>
      <h3 class="config-secao">Emotes</h3>
      <div class="linha-acao" id="sh-emotes">${Object.entries(dn).map(([w,v])=>`<button class="botao-pequeno secundario" data-emote="${w}">${ue(v.nome)}</button>`).join("")}</div>
      <div class="linha-acao"><label><input type="checkbox" id="sh-todos"> Todos os jogadores fazem junto</label></div>
      <p class="nota">No PC, a tecla G abre os emotes dentro do jogo.</p>`,pe=`<div class="linha-acao"><label>Estamina no voo <select class="campo" id="sh-voo">${Object.entries(dl).map(([w,v])=>`<option value="${w}">${v}</option>`).join("")}</select></label></div>`;function me(){i.innerHTML=`
      <p class="nota" id="sh-nota"></p>
      ${e?'<div id="ed-preset"></div>':'<div class="presets-lista" id="sh-lista" role="radiogroup" aria-label="Preset do show"></div>'}
      <div class="linha-acao"><button class="botao-pequeno" id="sh-comecar">Come\xE7ar o show</button>
        <button class="botao-pequeno" id="sh-retomar" hidden>Continuar o show que parou</button>
        <button class="botao-pequeno secundario" id="sh-anterior">Parte anterior</button>
        <button class="botao-pequeno secundario" id="sh-pular">Pr\xF3xima parte</button>
        <button class="botao-pequeno secundario" id="sh-pausar">Pausar</button>
        <button class="botao-pequeno secundario" id="sh-mudo">Silenciar</button>
        <button class="botao-pequeno perigo" id="sh-encerrar">Encerrar tudo</button></div>
      <div class="linha-acao"><label><input type="checkbox" id="sh-automatico"> Uma parte entra depois da outra sozinha</label></div>
      <div class="linha-acao"><label><input type="checkbox" id="sh-repetir"> Repetir o show quando acabar</label></div>
      ${e?`${pe}
      <div id="sh-mundo"></div>
      <h3 class="config-secao">Ordem do show</h3>
      <p class="nota">Suba, des\xE7a, copie, tire ou edite cada parte. Em Editar voc\xEA muda o tempo, o efeito e cada a\xE7\xE3o, com a hora em que ela sai.</p>
      <ol class="show-partes" id="sh-partes"></ol>
      <div id="ed-adicionar-caixa"></div>
      ${le}`:`<details class="outros-comandos" id="sh-outros"><summary>Outros comandos: rob\xF4, emotes, estamina e cutscene</summary>
      ${pe}
      <div id="sh-mundo"></div>
      ${le}</details>`}`,e?(z.montar(Q("#ed-preset",i),Q("#ed-adicionar-caixa",i)),q.montar(Q("#sh-partes",i))):I.carregar().then(()=>M()&&se(),x=>M()&&d("Presets: "+We(x),!0)),J.montar(Q("#sh-mundo",i)),_("#sh-comecar",()=>h("Adm Abuse",async()=>{e||await I.carregar().catch(R=>{console.warn("presets",R),f.push("O servidor n\xE3o respondeu: usei a \xFAltima vers\xE3o que este aparelho leu.")});let x=e?z.id:I.get(T.qual)?T.qual:"musicas",y=e?z.preset:I.get(x).dados;return await b.comecar({qual:x,preset:y,escolhas:{},repetir:T.repetir,automatico:T.automatico}),se(),y},x=>x.inicio));let w=async(x,y)=>{try{let R=await y();d(R.mensagem||(typeof x=="function"?x(R):x),!R.ok)}catch(R){d(We(R),!0)}};_("#rb-chamar",()=>{let x=n.posicao();x||e?w(x?"O rob\xF4 est\xE1 chegando.":"O rob\xF4 est\xE1 chegando no mar da Ilha Brasil.",()=>C.chamar(x&&{x:x.x,z:x.z})):d("Entre no jogo para chamar o rob\xF4.",!0)}),_("#rb-raios",()=>w("Laser por 20 segundos.",()=>C.raios(20))),_("#rb-cortar",()=>w(x=>`O laser corta a ilha em ${x.espera} segundos. Ela se fecha sozinha.`,()=>C.cortar())),_("#rb-vento",()=>w("O vento est\xE1 soprando para "+Vt(g("#rb-ilha"))+".",()=>C.viajar(g("#rb-ilha")))),_("#rb-sair",()=>w("O rob\xF4 foi embora.",()=>C.dispensar())),_("#sh-retomar",()=>h("Adm Abuse",()=>b.retomar(),"O show voltou de onde parou."));let v=async x=>{try{await x()}catch(y){d(We(y),!0)}};_("#sh-pausar",()=>v(()=>b.pausar())),_("#sh-pular",()=>v(()=>b.pular())),_("#sh-anterior",()=>v(()=>b.anterior())),_("#sh-mudo",()=>v(()=>b.silenciar()));for(let x of["repetir","automatico"])Q("#sh-"+x,i).onchange=y=>{T[x]=y.target.checked,b.ativo&&v(()=>b.alternar(x))};Q("#sh-voo",i).onchange=async x=>{let y=x.target.value;await h("Estamina",()=>P.definir(y),{normal:"A estamina do voo voltou ao normal.",eu:"Voc\xEA voa sem cansar.",todos:"Todos voam sem cansar, at\xE9 voc\xEA voltar para Normal ou fechar o jogo."}[y])!==y&&se(!0)},_("#sh-encerrar",()=>h("Encerrar",async()=>(P.modo!=="eu"&&await P.definir("normal").catch(x=>console.warn("f\xF4lego",x)),b.encerrar()),"Tudo encerrado."));for(let x of i.querySelectorAll("[data-emote]"))x.onclick=()=>{if(Q("#sh-todos",i).checked)return h(x.textContent,()=>ne.emote(x.dataset.emote,10));if(!n.posicao())return d("Entre no jogo para fazer o emote.",!0);if(e)return v(async()=>{let y=await e.emote(x.dataset.emote);d(y?x.textContent+": feito.":"Pouse no ch\xE3o, com o jogo na tela, para fazer o emote.",!y)});n.voltarDoAdmin(),n.estado==="jogo"&&!n.emote(x.dataset.emote,8)&&n.avisar("Pouse no ch\xE3o para fazer o emote")};se()}function se(w=!1){if(!Q("#sh-nota",i)||((document.activeElement!==Q("#sh-voo",i)||w===!0)&&(Q("#sh-voo",i).value=P.modo),w===!0))return;ee=b.feitas,Q("#sh-nota",i).textContent=`${e?"Monte o show aqui e aperte Salvar: ele aparece no painel de dentro do jogo. Se come\xE7ar por aqui, deixe esta p\xE1gina aberta, com a tela ligada, at\xE9 o fim.":"Escolha o preset e comece. A ordem, os tempos e as a\xE7\xF5es voc\xEA muda no painel do site. Deixe o jogo aberto at\xE9 o fim."} Dentro do jogo, aperte Enter e escreva para falar com todos.`,e?(z.pintar(b.ativo),q.pintar(b.ativo?b.partes:ir({srv:Et,preset:z.preset}),b.ativo?b.feitas:0)):_e(),Q("#sh-comecar",i).disabled=b.ativo;for(let x of["#sh-pular","#sh-anterior","#sh-pausar","#sh-mudo"])Q(x,i).disabled=!b.ativo;Q("#sh-mudo",i).textContent=b.mudo?"Voltar o som":"Silenciar";let v=b.ativo?b.opcoes:T;Q("#sh-repetir",i).checked=!!v.repetir,Q("#sh-automatico",i).checked=v.automatico!==!1,Q("#sh-pausar",i).textContent=b.pausado?"Continuar":"Pausar",Q("#sh-retomar",i).hidden=!b.interrompido,b.erros.length?d(b.erros.at(-1),!0):ve()}function _e(){let w=Q("#sh-lista",i),v=b.ativo?b.opcoes?.qual||"musicas":null,x=w.contains(document.activeElement)&&document.activeElement.dataset.preset;I.get(T.qual)||(T.qual="musicas"),w.innerHTML=I.lista.map(({id:y,dados:R})=>{let L=Oa(R),X=y===(v||T.qual);return`<button type="button" role="radio" class="preset-cartao${X?" escolhido":""}" data-preset="${ue(y)}" aria-checked="${X}" ${v?"disabled":""}><b>${ue(R.nome)}</b><span>${Math.ceil(Fa(R)/60)} min \xB7 ${R.partes.length-1} partes${L===null?"":` \xB7 cutscene aos ${Math.floor(L/60)}:${String(Math.floor(L%60)).padStart(2,"0")}`}</span>${y===v?"<i>No ar</i>":""}</button>`}).join("");for(let y of w.children)y.onclick=()=>{T.qual=y.dataset.preset,se()};x&&w.querySelector(`[data-preset="${CSS.escape(x)}"]`)?.focus()}function ve(){if(b.feitas!==ee)return se();if(!(b.pausado&&b.erros.length)){if(b.pausado)return d(`Pausado em: ${b.partes[b.feitas-1]?.nome}. Aperte Continuar para seguir.`);if(b.esperando)return d(`${b.partes[b.feitas-1]?.nome} acabou. Aperte Pr\xF3xima parte para seguir.`);b.ativo&&!b.erros.length&&b.falta&&d(`No ar: ${b.partes[b.feitas-1]?.nome}. Pr\xF3xima parte em ${Math.floor(b.falta/60)}:${String(b.falta%60).padStart(2,"0")}.`)}}function we(){let w=n.som.faixasEvento;i.innerHTML=`
      <h3 class="config-secao">M\xFAsica global sincronizada</h3>
      <div class="linha-acao"><select class="campo" id="a-faixa">${w.map(y=>`<option>${ue(y)}</option>`).join("")}</select>
        <button class="botao-pequeno" id="a-tocar">Tocar para todos</button><button class="botao-pequeno secundario" id="a-parar">Parar</button></div>
      <p class="nota">S\xF3 arquivos com licen\xE7a livre (CC0) da pasta do jogo. Todos come\xE7am no mesmo segundo.</p>
      <h3 class="config-secao">Moonwalk</h3>
      <div class="linha-acao"><button class="botao-pequeno" id="a-moon">Todos fazem moonwalk</button></div>
      <h3 class="config-secao">Teletransporte</h3>
      <div class="linha-acao"><input class="campo" id="a-tp-alvo" placeholder="Bird ID (vazio = todos)"><button class="botao-pequeno" id="a-tp-mim">Trazer at\xE9 mim</button></div>
      <div class="linha-acao"><input class="campo" id="a-tp-x" placeholder="x" inputmode="decimal"><input class="campo" id="a-tp-y" placeholder="y" inputmode="decimal"><input class="campo" id="a-tp-z" placeholder="z" inputmode="decimal"><button class="botao-pequeno secundario" id="a-tp-xyz">Ir para X Y Z</button></div>
      <h3 class="config-secao">Clima de todos</h3>
      <div class="linha-acao">${["auto","limpo","chuva","tempestade",...Object.keys(za).filter(y=>!za[y].soNoShow)].map(y=>`<button class="botao-pequeno secundario" data-clima="${y}">${y.toUpperCase()}</button>`).join("")}</div>
      <h3 class="config-secao">Bot\xE3o de emerg\xEAncia</h3>
      <p class="nota">Pausa drops, recompensas e salas, cancela drops e eventos pendentes e avisa todo mundo.</p>
      <div class="linha-acao"><input class="campo" id="a-emerg-msg" placeholder="Mensagem (opcional)"><button class="botao-pequeno perigo" id="a-emerg-on">Ativar emerg\xEAncia</button><button class="botao-pequeno secundario" id="a-emerg-off">Desativar</button></div>`;let v=y=>()=>b.ativo?d("O show est\xE1 no ar. Troque a m\xFAsica na aba Adm Abuse, na ordem do show.",!0):y();_("#a-tocar",v(()=>h("M\xFAsica",()=>ne.musica(g("#a-faixa"),3),"M\xFAsica come\xE7a em 3 segundos para todos."))),_("#a-parar",v(()=>h("Parar m\xFAsica",()=>ne.musica(null)))),_("#a-moon",()=>h("Moonwalk",()=>ne.moonwalk(6)));let x=()=>g("#a-tp-alvo")?Ri(g("#a-tp-alvo")):null;_("#a-tp-mim",()=>{let y=n.posicao();if(!y)return d("Entre no jogo para usar a sua posi\xE7\xE3o.",!0);h("Teletransporte",()=>ne.teleportar(x(),y.x,y.y+1,y.z))}),_("#a-tp-xyz",()=>h("Teletransporte",()=>{let y=p(ec(g("#a-tp-x"),g("#a-tp-y"),g("#a-tp-z")));return ne.teleportar(x(),y.x,y.y,y.z)}));for(let y of i.querySelectorAll("[data-clima]"))y.onclick=()=>h("Clima",()=>ne.clima(y.dataset.clima),"Clima: "+y.dataset.clima);_("#a-emerg-on",()=>h("Emerg\xEAncia",()=>ne.emergencia(!0,g("#a-emerg-msg")),"Emerg\xEAncia ATIVADA.")),_("#a-emerg-off",()=>h("Emerg\xEAncia",()=>ne.emergencia(!1,""),"Emerg\xEAncia desativada."))}function ke(w){let v=Q("#e-quem",i),x=Q("#e-lista",i),y=Q("#e-enviar",i),R=Q("#e-skin",i),L=null,X=0,j=0,B=be=>{L=be,y.disabled=!be||!R.value,y.textContent=be?`Enviar para ${be.nickname}`:"Escolha um jogador";for(let Pe of x.children)Pe.setAttribute("aria-pressed",String(Pe.dataset.bid===be?.bird_id))};async function K(){let be=++X,Pe=v.value.trim(),je=Pe;try{je=Ri(Pe)}catch{}let tt=await ne.jogadores(je).catch(Fe=>(d(We(Fe),!0),[])),Jt=je!==Pe?await ne.jogadores(Pe).catch(()=>[]):[];if(be!==X||!x.isConnected)return;let Kt=[...new Map([...tt,...Jt].map(Fe=>[Fe.bird_id,Fe])).values()].filter(Fe=>!Fe.banido).sort((Fe,nt)=>nt.online-Fe.online);x.replaceChildren(...Kt.slice(0,12).map(Fe=>{let nt=document.createElement("button");return nt.type="button",nt.dataset.bid=Fe.bird_id,nt.append(Object.assign(document.createElement("b"),{textContent:Fe.nickname}),Object.assign(document.createElement("span"),{textContent:Fe.bird_id+(Fe.online?" \xB7 online":"")})),nt.onclick=()=>(B(Fe),y.scrollIntoView({block:"nearest"})),nt})),Kt.length||x.append(Object.assign(document.createElement("p"),{className:"vazio",textContent:"Ningu\xE9m encontrado."})),B(Kt.find(Fe=>Fe.bird_id===je)||null)}v.oninput=()=>(B(null),clearTimeout(j),X++,j=setTimeout(K,300)),y.onclick=async()=>{let be=L,Pe=R.selectedOptions[0]?.textContent;be&&(y.disabled=!0,await h("Enviar skin",()=>ne.conceder(be.bird_id,"skin",R.value),`${Pe} enviado para ${be.nickname} (${be.bird_id}).`),y.isConnected&&L===be&&(y.disabled=!1))},w&&(v.value=w),K()}async function ye(w){i.innerHTML='<p class="vazio">Carregando cat\xE1logo\u2026</p>';let[v,x]=await Promise.all([ne.skins(),ne.tags()]).catch(B=>(d(We(B),!0),[[],[]]));if(s!=="drops")return;let y=B=>B==="tag"?x.filter(K=>K.tag_id!=="owner"&&K.tag_id!=="mod").map(K=>`<option value="${ue(K.tag_id)}">${ue(K.rotulo)}${ei[K.brinde]?" + "+ue(ei[K.brinde].nome):""} (${ue(K.tag_id)})</option>`).join(""):v.filter(K=>!rr(K)).map(K=>`<option value="${ue(K.skin_id)}">${ue(K.nome)} \xB7 ${K.emitidas}${K.limite?"/"+K.limite:""}</option>`).join(""),R=[...v].sort((B,K)=>rr(K)-rr(B));i.innerHTML=`
      <h3 class="config-secao">Enviar skin para um jogador</h3>
      <div class="linha-acao"><select class="campo" id="e-skin" aria-label="Skin">${R.map(B=>`<option value="${ue(B.skin_id)}">${ue(B.nome)}</option>`).join("")}</select>
        <input class="campo" id="e-quem" placeholder="Nickname ou Bird ID" aria-label="Nickname ou Bird ID" autocomplete="off" autocapitalize="off" spellcheck="false"></div>
      <div class="lista-jogadores" id="e-lista" role="group" aria-label="Jogadores"></div>
      <div class="linha-acao"><button class="botao-pequeno" id="e-enviar" disabled>Escolha um jogador</button></div>
      <h3 class="config-secao">Drop para quem estiver online</h3>
      <div class="linha-acao">
        <select class="campo" id="d-tipo"><option value="tag">Tag</option><option value="skin">Skin</option><option value="moedas">Moedas</option><option value="gemas">Gemas</option></select>
        <select class="campo" id="d-item">${y("tag")}</select>
        <input class="campo" id="d-moedas" placeholder="Moedas (at\xE9 100.000)" inputmode="numeric" hidden>
      </div>
      <div class="linha-acao"><input class="campo" id="d-max" value="5" inputmode="numeric" placeholder="Unidades (at\xE9 1.000)"><input class="campo" id="d-seg" value="60" inputmode="numeric" placeholder="Segundos"><button class="botao-pequeno" id="d-soltar">Soltar drop</button></div>
      <p class="nota">Unidades: at\xE9 1.000. Segundos: de 10 a 3.600. Moedas: at\xE9 100.000. Os primeiros a apertar P levam. O servidor garante 1 por conta e o limite de unidades.</p>
      <h3 class="config-secao">Entregar direto por Bird ID</h3>
      <div class="linha-acao"><input class="campo" id="g-bid" placeholder="BI-000001">
        <select class="campo" id="g-tipo"><option value="skin">Skin</option><option value="tag">Tag</option><option value="moedas">Moedas</option><option value="gemas">Gemas</option></select>
        <input class="campo" id="g-valor" placeholder="Skin ID, Tag ID, moedas ou gemas (pode ser negativo)"><button class="botao-pequeno" id="g-dar">Entregar</button></div>
      <h3 class="config-secao">Skins exclusivas</h3>
      <table class="tabela"><tr><th>Skin ID</th><th>Nome</th><th>Ave</th><th>Numerada</th><th>Entregues</th></tr>
        ${v.map(B=>`<tr><td>${ue(B.skin_id)}</td><td>${ue(B.nome)}</td><td>${ue(B.ave_base)}</td><td>${B.numerada?"sim":"n\xE3o"}</td><td>${B.emitidas}${B.limite?" de "+B.limite:""}</td></tr>`).join("")}</table>
      <div class="linha-acao"><input class="campo" id="s-id" placeholder="Id (vazio = feito do nome)"><input class="campo" id="s-nome" placeholder="Nome"><input class="campo" id="s-ave" placeholder="Ave base (ex.: calopsita)">
        <input class="campo" id="s-limite" placeholder="Limite (vazio = sem)" inputmode="numeric"><button class="botao-pequeno secundario" id="s-criar">Criar skin numerada</button></div>
      <h3 class="config-secao">Tags</h3>
      <p>${x.map((B,K)=>`<span class="tag-pilula" data-tag-cor="${K}">${ue(B.rotulo)}</span> `).join("")}</p>
      <div class="linha-acao"><input class="campo" id="t-id" placeholder="Id (vazio = feito do texto)"><input class="campo" id="t-rotulo" maxlength="16" placeholder="Texto da tag"><input class="campo" id="t-cor" value="#f2c14e" placeholder="#cor">
        <label><input type="checkbox" id="t-og" checked> OG</label><button class="botao-pequeno secundario" id="t-criar">Criar tag</button></div>`;for(let B of i.querySelectorAll("[data-tag-cor]"))fl(B,x[Number(B.dataset.tagCor)]);ke(w);let L=Q("#d-tipo",i),X=Q("#d-item",i),j=Q("#d-moedas",i);L.onchange=()=>{let B=L.value==="moedas"||L.value==="gemas";j.hidden=!B,X.hidden=B,j.placeholder=L.value==="gemas"?"Gemas (at\xE9 1.000)":"Moedas (at\xE9 100.000)",X.innerHTML=y(L.value)},_("#d-soltar",()=>h("Drop",()=>{let B=p(Qo(L.value,j.hidden?X.value:g("#d-moedas"),g("#d-max"),g("#d-seg"),{skins:v,tags:x}));return ne.drop(B.tipo,B.valor,B.max,B.segundos)},B=>`Drop #${B} no ar!`)),_("#g-dar",()=>h("Entrega",()=>{let B=p(Ed(g("#g-bid"),g("#g-tipo"),g("#g-valor"),{skins:v,tags:x}));return B.tipo==="gemas"?ne.darGemas(B.birdId,B.valor):ne.conceder(B.birdId,B.tipo,B.valor)},B=>typeof B=="number"?`Entregue. O jogador ficou com ${B} gemas.`:B?.instancia_id?`Entregue (inst\xE2ncia ${B.instancia_id}).`:"Entregue.")),_("#s-criar",async()=>{await h("Criar skin",()=>{let B=p(Ad(g("#s-id"),g("#s-nome"),g("#s-ave"),g("#s-limite"),v,Object.keys(ff).filter(K=>!pf.has(K))));return ne.criarSkin(B.id,B.nome,B.ave,!0,B.limite,{})})!==void 0&&ye()}),_("#t-criar",async()=>{await h("Criar tag",()=>{let B=p(Md(g("#t-id"),g("#t-rotulo"),g("#t-cor"),x));return ne.criarTag(B.id,B.rotulo,B.cor,Q("#t-og",i).checked)})!==void 0&&ye()})}async function F(){i.innerHTML='<p class="vazio">Carregando\u2026</p>';let w=await ne.competicoes().catch(v=>(d(We(v),!0),[]));if(s==="competicoes"){i.innerHTML=`
      <h3 class="config-secao">Competi\xE7\xE3o de pesca</h3>
      <div class="linha-acao"><select class="campo" id="p-modo">${Object.entries(qt).map(([v,x])=>`<option value="${v}">${x.nome}</option>`).join("")}</select>
        <label>Minutos <input class="campo" id="p-min" value="5" inputmode="numeric"></label><label>Moedas do 1\xBA <input class="campo" id="p-moedas" value="10000" inputmode="numeric"></label>
        <label>Gemas do 1\xBA <input class="campo" id="p-gemas" value="20" inputmode="numeric"></label>
        <button class="botao-pequeno" id="p-comecar">Come\xE7ar</button><button class="botao-pequeno secundario" id="p-encerrar">Encerrar agora</button></div>
      <p class="nota">Placar ao vivo para todos. O 2\xBA leva metade e o 3\xBA leva um quarto. O servidor confere e paga.</p>
      <h3 class="config-secao">Quiz</h3>
      <div class="linha-acao"><input class="campo" id="q-perg" maxlength="160" placeholder="Pergunta (vazio = o jogo sorteia uma)"></div>
      <div class="linha-acao"><input class="campo" id="q-certa" maxlength="60" placeholder="Resposta certa">${[1,2,3].map(v=>`<input class="campo" id="q-e${v}" maxlength="60" placeholder="Errada ${v}">`).join("")}</div>
      <div class="linha-acao"><select class="campo" id="q-tipo"><option value="gemas">Gemas</option><option value="moedas">Moedas</option></select>
        <label>Pr\xEAmio <input class="campo" id="q-valor" value="5" inputmode="numeric"></label><label>Ganhadores <input class="campo" id="q-vagas" value="100" inputmode="numeric"></label>
        <label>Segundos <input class="campo" id="q-seg" value="30" inputmode="numeric"></label><button class="botao-pequeno" id="q-lancar">Lan\xE7ar quiz</button></div>
      <h3 class="config-secao">Competi\xE7\xE3o julgada por voc\xEA</h3>
      <div class="linha-acao"><input class="campo" id="c-nome" placeholder="Nome (ex.: Corrida at\xE9 o farol)"><input class="campo" id="c-desc" placeholder="Regras / descri\xE7\xE3o"></div>
      <div class="linha-acao"><input class="campo" id="c-r1" placeholder="1\xBA lugar: tag:campeao"><input class="campo" id="c-r2" placeholder="2\xBA lugar: moedas:500"><input class="campo" id="c-r3" placeholder="3\xBA lugar: skin:calopsita_rei_do_pop"><button class="botao-pequeno" id="c-criar">Criar</button></div>
      <p class="nota">Pr\xEAmios no formato tipo:valor (tag, skin ou moedas). S\xE3o permanentes: ficam na conta para sempre.</p>
      <h3 class="config-secao">Competi\xE7\xF5es</h3>
      ${w.length?`<table class="tabela"><tr><th>#</th><th>Nome</th><th>Estado</th><th>Pr\xEAmios</th><th>Encerrar com vencedores (Bird IDs na ordem)</th></tr>
        ${w.map(v=>`<tr><td>${v.id}</td><td>${ue(v.nome)}</td><td>${v.estado}</td><td>${(v.recompensas||[]).map(x=>`${x.posicao}\xBA ${ue(x.tipo)}:${ue(x.valor)}`).join("<br>")}</td>
          <td>${v.estado==="aberta"?`<div class="linha-acao"><input class="campo" data-venc="${v.id}" placeholder="BI-000002, BI-000003"><button class="botao-pequeno" data-encerrar="${v.id}">Encerrar e premiar</button></div>`:""}</td></tr>`).join("")}</table>`:'<p class="vazio">Nenhuma ainda.</p>'}`,_("#p-comecar",()=>h("Competi\xE7\xE3o",async()=>{let v=p(Nd(g("#p-modo"),g("#p-min"),g("#p-moedas"),g("#p-gemas")));return await ne.torneio(v.minutos,v.premios,v.modo),ne.anunciar(`COMPETI\xC7\xC3O! ${qt[v.modo].regra} em ${v.minutos} minutos ganha!`,10)},"A competi\xE7\xE3o come\xE7ou para todos.")),_("#p-encerrar",()=>h("Encerrar",()=>ne.encerrarTorneio(),"Competi\xE7\xE3o encerrada e pr\xEAmios pagos.")),_("#q-lancar",()=>h("Quiz",()=>{let v=p(Ud(g("#q-perg"),["#q-certa","#q-e1","#q-e2","#q-e3"].map(g),g("#q-seg"),g("#q-tipo"),g("#q-valor"),g("#q-vagas")));return ne.quiz(v.pergunta,v.opcoes,v.segundos,v.tipo,v.valor,v.vagas)},v=>`No ar: ${v.pergunta} Resposta: ${v.certa}.`)),_("#c-criar",async()=>{await h("Competi\xE7\xE3o",async()=>{let v=[g("#c-nome"),g("#c-desc"),["#c-r1","#c-r2","#c-r3"].map(g)],x=p(Td(...v,await m()));return ne.criarCompeticao(x.nome,x.descricao,x.recompensas,null)})!==void 0&&F()});for(let v of i.querySelectorAll("[data-encerrar]"))v.onclick=async()=>{let x=Q(`[data-venc="${v.dataset.encerrar}"]`,i).value;await h("Encerrar",()=>ne.encerrarCompeticao(Number(v.dataset.encerrar),p(Rd(x))),y=>`Encerrada. ${y?.entregues??0} pr\xEAmios entregues.`)!==void 0&&F()}}}async function E(){i.innerHTML='<p class="vazio">Carregando\u2026</p>';let[w,v]=await Promise.all([ne.verEconomia(),ne.loja()]).catch(y=>(d(We(y),!0),[]));if(s!=="economia"||!w)return;let x=y=>(y/100).toFixed(2).replace(".",",");i.innerHTML=`
      <div class="ficha"><span class="rotulo">Jogadores</span><span class="valor">${w.jogadores}</span><span></span>
        <span class="rotulo">Moedas em circula\xE7\xE3o</span><span class="valor">${w.moedas_em_circulacao}</span><span></span>
        <span class="rotulo">Gemas em circula\xE7\xE3o</span><span class="valor">${v.gemas_em_circulacao}</span><span></span>
        <span class="rotulo">Vendas</span><span class="valor">${v.vendas} (R$ ${x(v.centavos)})</span><span></span></div>
      <h3 class="config-secao">Gemas</h3>
      <div class="linha-acao"><label>Gr\xE1tis por dia <input class="campo" id="ge-dia" value="${v.diaria}" inputmode="numeric"></label><button class="botao-pequeno" id="ge-salvar">Salvar</button>
        <label>Dar para <input class="campo" id="ge-bid" placeholder="BI-000001"></label><label>Gemas <input class="campo" id="ge-qtd" value="100" inputmode="numeric"></label><button class="botao-pequeno" id="ge-dar">Dar gemas</button></div>
      <h3 class="config-secao">Itens da loja</h3>
      <p class="nota">Guardado: s\xF3 voc\xEA v\xEA aqui. Liberar coloca na loja de todos na hora. Quem j\xE1 comprou continua com o item.</p>
      <div class="itens-admin">${v.itens.filter(y=>ei[y.id]).map(y=>`<div class="item-admin${y.liberado?"":" guardado"}" data-item="${ue(y.id)}"><img alt=""><b>${ue(y.nome)}</b><small>${ue(y.raridade)} \xB7 ${gn.some(R=>R.brinde===y.id)?`s\xF3 em drop \xB7 ${y.vendidos} t\xEAm`:`${y.vendidos} vendidos`}</small>
        <label><i class="ui-gema"></i><input class="campo" value="${y.preco}" inputmode="numeric" aria-label="Pre\xE7o de ${ue(y.nome)}"></label>
        <button class="botao-pequeno secundario" data-item-preco>Salvar</button><button class="botao-pequeno ${y.liberado?"secundario":""}" data-item-liberar>${y.liberado?"Guardar":"Liberar"}</button></div>`).join("")}</div>
      <h3 class="config-secao">Pacotes de gemas</h3>
      <div class="linha-acao">${v.pacotes.map(y=>`<label>${y.gemas.toLocaleString("pt-BR")} gemas, R$ <input class="campo" data-pacote="${ue(y.id)}" value="${x(y.centavos)}" inputmode="decimal"></label>`).join("")}<button class="botao-pequeno" id="pa-salvar">Salvar pre\xE7os</button></div>
      <div class="linha-acao"><button class="botao-pequeno ${v.pagamento?"perigo":""}" id="pa-vendas">${v.pagamento?"Desligar as vendas":"Ligar as vendas"}</button></div>
      <p class="nota">Ligue as vendas s\xF3 depois de colocar a sua conta do PagBank no servidor. At\xE9 l\xE1 os pacotes aparecem como "Em breve".</p>
      <h3 class="config-secao">Regras</h3>
      <div class="linha-acao"><label>Multiplicador de moedas <input class="campo" id="e-mult" value="${w.multiplicador_moedas}" inputmode="decimal"></label>
        <label>Recompensa di\xE1ria <input class="campo" id="e-diaria" value="${w.recompensa_diaria}" inputmode="numeric"></label>
        <button class="botao-pequeno" id="e-salvar">Salvar</button></div>
      <p class="nota">Para dar ou tirar moedas de algu\xE9m, use Drops, Entregar direto (valor negativo tira).</p>`,_("#ge-salvar",()=>h("Gemas",()=>ne.gemasDia(p(Od(g("#ge-dia")))))),_("#ge-dar",()=>h("Gemas",()=>{let y=p(Id(g("#ge-bid"),g("#ge-qtd")));return ne.darGemas(y.birdId,y.valor)},y=>`Entregue. O jogador ficou com ${y} gemas.`)),_("#pa-salvar",()=>h("Pacotes",async()=>{for(let y of i.querySelectorAll("[data-pacote]"))await ne.pacoteGemas(y.dataset.pacote,p(Dd(y.value)))},"Pre\xE7os salvos.")),_("#pa-vendas",async()=>await h("Vendas",async()=>(await ne.vendas(!v.pagamento),!0),v.pagamento?"Vendas desligadas.":"Vendas ligadas.")&&E());for(let y of i.querySelectorAll("[data-item]")){let R=v.itens.find(j=>j.id===y.dataset.item),L=Q("[data-item-liberar]",y);R.id==="tag_2026"||!n.fotoItem?Q("img",y).remove():n.fotoItem(R.id).then(j=>Q("img",y).src=j).catch(j=>console.warn(j));let X=(j,B)=>h(R.nome,async()=>{await ne.itemLoja(R.id,p(Ld(Q("input",y).value)),j),R.liberado=j,y.classList.toggle("guardado",!j),L.textContent=j?"Guardar":"Liberar",L.classList.toggle("secundario",j)},B);Q("[data-item-preco]",y).onclick=()=>X(R.liberado,R.nome+": pre\xE7o salvo."),L.onclick=()=>X(!R.liberado,R.liberado?R.nome+" saiu da loja.":R.nome+" est\xE1 na loja de todos!")}_("#e-salvar",()=>h("Economia",()=>{let y=p(Cd(g("#e-mult"),g("#e-diaria")));return ne.economia(y.multiplicador,y.diaria)}))}async function N(){i.innerHTML='<p class="vazio">Carregando\u2026</p>';let w=await ne.eventos().catch(y=>(d(We(y),!0),[]));if(s!=="eventos")return;let v=new Date(Date.now()+10*6e4),x=new Date(v.getTime()-v.getTimezoneOffset()*6e4).toISOString().slice(0,16);i.innerHTML=`
      <h3 class="config-secao">Agendar</h3>
      <div class="linha-acao"><input class="campo" type="datetime-local" id="ev-quando" value="${x}">
        <select class="campo" id="ev-acao"><option value="anuncio">An\xFAncio</option><option value="musica">M\xFAsica</option><option value="parar_musica">Parar m\xFAsica</option>
          <option value="clima">Clima</option><option value="drop">Drop</option><option value="moonwalk">Moonwalk geral</option><option value="teleporte_todos">Teletransportar todos</option><option value="gigante">Giant Owner</option></select>
        <input class="campo" id="ev-dados" placeholder="texto / faixa / clima / tipo:valor:unidades:segundos / x,y,z"><button class="botao-pequeno" id="ev-agendar">Agendar</button></div>
      <p class="nota">Exemplos: an\xFAncio "Evento come\xE7a j\xE1!", m\xFAsica "${ue(n.som.faixasEvento[0]||"")}", clima "chuva", drop "tag:og:10:60", teletransporte "0,5,0", Giant Owner "250:on" (escala:colis\xE3o; "reset" volta ao normal). Roda sozinho no servidor, mesmo com o seu jogo fechado.</p>
      <h3 class="config-secao">Agenda</h3>
      ${w.length?`<table class="tabela"><tr><th>#</th><th>Quando</th><th>A\xE7\xE3o</th><th>Dados</th><th>Estado</th><th></th></tr>
        ${w.map(y=>`<tr><td>${y.id}</td><td>${new Date(y.executar_em).toLocaleString("pt-BR")}</td><td>${ue(y.acao)}</td><td>${ue(JSON.stringify(y.dados))}</td><td>${y.estado}</td>
          <td>${y.estado==="pendente"?`<button class="botao-pequeno secundario" data-cancelar="${y.id}">Cancelar</button>`:""}</td></tr>`).join("")}</table>`:'<p class="vazio">Nada agendado.</p>'}`,_("#ev-agendar",async()=>{let y=g("#ev-acao"),R=g("#ev-quando"),L=g("#ev-dados")||"";await h("Agendar",async()=>{let X=p(tc(R,y,L,y==="drop"?await m():{},n.som.faixasEvento));return ne.agendar(X.quando,y,X.dados)},X=>`Evento #${X} agendado.`)!==void 0&&N()});for(let y of i.querySelectorAll("[data-cancelar]"))y.onclick=async()=>await h("Cancelar",()=>ne.cancelarEvento(Number(y.dataset.cancelar)))!==void 0&&N()}function k({aberta:w,esperando:v},x,y=!1){let R=Q("#j-beta",i),L=B=>B===1?"1 jogador":`${B} jogadores`,X=!w;R.innerHTML=`<h3 class="config-secao">Beta ${w?"aberta":"fechada"}</h3>
      <p class="nota">${y?X?"Abrir agora para todo mundo, contas novas tamb\xE9m?":"Fechar agora? Quem estiver jogando sai na hora. Os saves ficam guardados.":w?"Todo mundo entra. Quem voc\xEA baniu continua fora.":`S\xF3 entram Owners, Mods e quem voc\xEA liberou. ${L(v)} esperando.`}</p>
      <div class="linha-acao">${y?`<button class="botao-pequeno ${X?"":"perigo"}" id="j-beta-sim">${X?"Sim, abrir a beta":"Sim, fechar a beta"}</button><button class="botao-pequeno secundario" id="j-beta-nao">Cancelar</button>`:`<button class="botao-pequeno ${X?"":"secundario"}" id="j-beta-mudar">${X?"Abrir a beta para todos":"Fechar a beta"}</button>`}</div>`;let j=B=>k({aberta:w,esperando:v},x,B);if(!y)return _("#j-beta-mudar",()=>j(!0));_("#j-beta-nao",()=>j(!1)),_("#j-beta-sim",async B=>{B.currentTarget.disabled=!0;let K=await h("Beta",()=>ne.beta(X),Pe=>(Pe.aberta?`Beta aberta! ${L(Pe.mudou)} liberados.`:`Beta fechada. ${L(Pe.mudou)} de fora.`).replace("1 jogador liberados","1 jogador liberado"));if(s!=="jogadores")return;if(!K)return j(!1);window.mundoDoJogo?.conferir();let be=r.textContent;await x(),s==="jogadores"&&d(be)})}async function V(w="",v=!1){i.innerHTML='<p class="vazio">Carregando\u2026</p>';let[x,y,R]=await Promise.all([ne.jogadores(w,v).catch(L=>(d(We(L),!0),[])),ne.mods().then(L=>new Set(L),L=>(console.warn("mods",L),new Set)),ne.beta().catch(L=>(console.warn("beta",L),null))]);if(s==="jogadores"){i.innerHTML=`
      <div id="j-beta"></div>
      <div class="linha-acao"><input class="campo" id="j-busca" placeholder="Nickname ou Bird ID" value="${ue(w)}"><label><input type="checkbox" id="j-online" ${v?"checked":""}> S\xF3 online</label><button class="botao-pequeno" id="j-buscar">Buscar</button></div>
      <table class="tabela tabela-jogadores"><tr><th>Bird ID</th><th>Nickname</th><th>Status</th><th>Moedas</th><th>Tempo</th><th>A\xE7\xF5es</th></tr>
      ${x.map(L=>`<tr><td><div class="id-jogador"><span>${ue(L.bird_id)}</span><button class="botao-pequeno secundario" data-copiar="${ue(L.bird_id)}" aria-label="Copiar o Bird ID de ${ue(L.nickname)}">Copiar</button></div></td><td>${ue(L.nickname)}${y.has(L.bird_id)?' <span class="tag-pilula" data-pilula-mod>MOD</span>':""}</td><td class="${L.online?"online":""}">${L.na_beta?"Esperando a beta":L.banido?"Banido":L.online?"online"+(L.sala?" \xB7 sala "+ue(L.sala):""):"offline"}</td>
        <td>${L.moedas}</td><td>${(L.tempo_jogo_s/3600).toFixed(1)} h</td>
        <td><div class="linha-acao">
          <button class="botao-pequeno" data-enviar-skin="${ue(L.bird_id)}">Enviar skin</button>
          <button class="botao-pequeno secundario" data-j="tp" data-bid="${ue(L.bird_id)}">Trazer</button>
          <button class="botao-pequeno secundario" data-j="expulsar" data-bid="${ue(L.bird_id)}">Expulsar</button>
          <button class="botao-pequeno ${L.banido?"secundario":"perigo"}" data-j="${L.banido?"desbanir":"banir"}" data-bid="${ue(L.bird_id)}">${L.na_beta?"Deixar entrar":L.banido?"Desbanir":"Banir"}</button>${L.na_beta?`
          <button class="botao-pequeno perigo" data-j="banir" data-bid="${ue(L.bird_id)}">Banir</button>`:""}
          <button class="botao-pequeno secundario" data-j="nick" data-bid="${ue(L.bird_id)}">Resetar nick</button>
          <button class="botao-pequeno secundario" data-mod="${y.has(L.bird_id)?"tirar":"por"}" data-bid="${ue(L.bird_id)}">${y.has(L.bird_id)?"Tirar mod":"Tornar mod"}</button>
        </div></td></tr>`).join("")}</table>
      ${x.length?"":'<p class="vazio">Ningu\xE9m encontrado.</p>'}${x.length>=200?'<p class="nota">Aparecem at\xE9 200 jogadores. Use a busca para achar os outros.</p>':""}
      <div class="linha-acao"><input class="campo" id="j-motivo" placeholder="Motivo (banir/expulsar) ou novo nick (resetar)"></div>`,R&&k(R,()=>V(w,v)),_("#j-buscar",()=>V(g("#j-busca"),Q("#j-online",i).checked)),Q("#j-busca",i).onkeydown=L=>L.key==="Enter"&&Q("#j-buscar",i).click();for(let L of i.querySelectorAll("[data-copiar]"))L.onclick=async()=>{let X=await mf(L.dataset.copiar);d(X?`${L.dataset.copiar} copiado.`:"N\xE3o deu para copiar. Segure o dedo no ID para selecionar.",!X)};for(let L of i.querySelectorAll("[data-pilula-mod]"))fl(L,If);for(let L of i.querySelectorAll("[data-mod]"))L.onclick=async()=>{if(!await h(L.textContent,()=>ne.mod(L.dataset.bid,L.dataset.mod==="por"),B=>B.mod?`${B.nickname} agora \xE9 Mod: anuncia para todos e tira jogadores da partida.${B.banido?" A conta est\xE1 bloqueada: aperte Desbanir (ou Deixar entrar) para a pessoa poder entrar.":""}`:`${B.nickname} n\xE3o \xE9 mais Mod.`))return;let j=r.textContent;await V(w,v),s==="jogadores"&&d(j)};for(let L of i.querySelectorAll("[data-enviar-skin]"))L.onclick=()=>S("drops",L.dataset.enviarSkin);for(let L of i.querySelectorAll("[data-j]"))L.onclick=async()=>{let X=L.dataset.bid,j=g("#j-motivo"),B=n.posicao(),K={tp:()=>B?ne.teleportar(X,B.x,B.y+1,B.z):Promise.reject(new Error("Entre no jogo para trazer algu\xE9m at\xE9 voc\xEA")),expulsar:()=>ne.expulsar(X,j),banir:()=>ne.banir(X,!0,j),desbanir:()=>ne.banir(X,!1,null),nick:()=>ne.resetarNick(X,j||"Ave_"+X.slice(-6))};await h(L.textContent,K[L.dataset.j])!==void 0&&L.dataset.j!=="tp"&&V(g("#j-busca"),Q("#j-online",i).checked)}}}function H(){i.innerHTML=`
      <h3 class="config-secao">Pegar recursos</h3>
      <div class="linha-acao">
        <label>Moedas <input class="campo" id="r-moedas" value="500" inputmode="numeric"></label>
        <label>Pedras <input class="campo" id="r-pedra" value="50" inputmode="numeric"></label>
        <label>Peixes de cada raridade <input class="campo" id="r-peixes" value="10" inputmode="numeric"></label>
        <button class="botao-pequeno" id="r-pegar">Pegar</button></div>
      <p class="nota">Vai para a sua mochila, no save que est\xE1 aberto. At\xE9 100.000 moedas, 999 pedras e 50 peixes de cada raridade por vez.</p>
      <h3 class="config-secao">Ilha atual</h3>
      <div class="linha-acao"><button class="botao-pequeno" id="r-zerar">Zerar esta ilha</button></div>
      <p class="nota">Completa os cora\xE7\xF5es de todos os p\xE1ssaros da ilha onde voc\xEA est\xE1 e abre a pr\xF3xima. N\xE3o d\xE1 para desfazer.</p>`,_("#r-pegar",()=>h("Recursos",()=>n.darRecursos(p(Pd(g("#r-moedas"),g("#r-pedra"),g("#r-peixes")))),"Recursos na mochila.")),_("#r-zerar",()=>h("Zerar ilha",async()=>n.zerarIlha(),w=>w+" zerada."))}async function re(){i.innerHTML='<p class="vazio">Carregando\u2026</p>';let w=await ne.historico(150).catch(v=>(d(We(v),!0),[]));s==="historico"&&(i.innerHTML=w.length?`<table class="tabela"><tr><th>Quando</th><th>Quem</th><th>A\xE7\xE3o</th><th>Alvo</th><th>Detalhes</th></tr>
        ${w.map(v=>`<tr><td>${new Date(v.em).toLocaleString("pt-BR")}</td><td>${ue(v.ator||"agendador")}</td><td>${ue(v.acao)}</td><td>${ue(v.alvo||"")}</td><td>${ue(JSON.stringify(v.dados))}</td></tr>`).join("")}</table>`:'<p class="vazio">Nada registrado ainda.</p>')}let Se=t.querySelector('[data-aba-admin="gigante"]'),de=()=>{let w=n.gigante;return w&&w.ehOwner!==!1?w:null},ae=!1,he=0;function te(){let w=de();if(!w){i.innerHTML='<p class="vazio">O Giant Owner n\xE3o est\xE1 dispon\xEDvel nesta partida.</p>';return}i.innerHTML=`
      <div class="gigante-topo">
        <h3 class="config-secao">Tamanho do Owner</h3>
        <span class="gigante-escala" id="g-atual">1x<small></small></span>
      </div>
      <div class="linha-acao">
        <button class="botao-pequeno secundario" id="g-menos" aria-label="Diminuir aos poucos">\u2212</button>
        <input class="deslizar" type="range" id="g-escala" min="0" max="1000" step="1" aria-label="Escala (1x a 1000x)">
        <button class="botao-pequeno secundario" id="g-mais" aria-label="Aumentar aos poucos">+</button>
        <input class="campo campo-mult" id="g-mult" inputmode="decimal" aria-label="Multiplicador" placeholder="1">
        <button class="botao-pequeno" id="g-aplicar">Aplicar</button>
      </div>
      <div class="gigante-rapidos">${Kb.map(j=>`<button class="botao-pequeno secundario" data-gescala="${j}">${j}x</button>`).join("")}</div>
      <h3 class="config-secao">Velocidade de crescimento</h3>
      <div class="linha-acao">
        <input class="deslizar" type="range" id="g-vel" min="${pl}" max="${ml}" step="0.1" aria-label="Velocidade de crescimento">
        <span class="valor-vel" id="g-vel-valor"></span>
      </div>
      <h3 class="config-secao">Colis\xE3o do gigante</h3>
      <div class="linha-acao">
        <button type="button" class="chave" id="g-colisao" role="switch" aria-label="Colis\xE3o do gigante"><i></i></button>
        <span id="g-colisao-texto"></span>
      </div>
      <div class="linha-acao"><button class="botao-pequeno perigo" id="g-restaurar">Restaurar tamanho</button></div>
      <p class="nota">Escala logar\xEDtmica de 1x a 1000x. No jogo, aperte Enter ou / para a barra de comando: /size 1000, /size reset, /giant on, /giant off.</p>`;let v=Q("#g-escala",i),x=Q("#g-mult",i),y=Q("#g-vel",i),R=(j,B)=>{try{Promise.resolve(B()).then(K=>(d(K?.mensagem||j,K?.ok===!1),U(!0)),K=>d(j+": "+(K?.message||K),!0)),n.som.efeito("confirmar",.5)}catch(K){d(j+": "+(K?.message||K),!0)}};v.oninput=()=>{let j=gl(v.value);Ha(v),x.value=Lf(j)},v.onchange=()=>R("Escala "+Va(gl(v.value))+"x",()=>w.definirEscala(gl(v.value)));let L=()=>{let j=Zb(x.value);if(!Number.isFinite(j)||j<=0)return d("Digite um multiplicador entre 1 e 1000.",!0);R("Escala "+Va(Ga(j))+"x",()=>w.definirEscala(Ga(j)))};_("#g-aplicar",L),x.onkeydown=j=>j.key==="Enter"&&L(),_("#g-menos",()=>R("Diminuindo",()=>w.diminuir())),_("#g-mais",()=>R("Aumentando",()=>w.aumentar()));for(let j of i.querySelectorAll("[data-gescala]"))j.onclick=()=>R("Escala "+j.dataset.gescala+"x",()=>w.definirEscala(Number(j.dataset.gescala)));y.oninput=()=>(Ha(y,pl,ml),Q("#g-vel-valor",i).textContent=Number(y.value).toFixed(1).replace(".",",")+"x"),y.onchange=()=>R("Velocidade "+Number(y.value).toFixed(1).replace(".",",")+"x",()=>w.definirVelocidade(Number(y.value))),_("#g-colisao",()=>{let j=!w.colisao;R(j?"Colis\xE3o do gigante ligada":"Colis\xE3o do gigante desligada",()=>w.definirColisao(j))}),_("#g-restaurar",()=>R("Tamanho restaurado",()=>w.restaurar())),!ae&&typeof w.aoMudar=="function"&&(ae=!0,w.aoMudar(()=>U())),U(!0),cancelAnimationFrame(he);let X=()=>{s!=="gigante"||!t.classList.contains("ativa")||(U(),he=requestAnimationFrame(X))};he=requestAnimationFrame(X)}function U(w=!1){let v=de();if(s!=="gigante"||!v)return;let x=Q("#g-atual",i);if(!x)return;let y=Number(v.escala)||1,R=Number(v.alvo??y)||1;x.firstChild.textContent=Va(y)+"x",x.lastChild.textContent=Math.abs(R-y)/R>.004?(R>y?"crescendo at\xE9 ":"diminuindo at\xE9 ")+Va(R)+"x":"";let L=Q("#g-escala",i),X=Q("#g-mult",i),j=Q("#g-vel",i),B=document.activeElement;(w||B!==L&&B!==X)&&(L.value=String(Yb(R)),Ha(L),B!==X&&(X.value=Lf(R))),B!==j&&(j.value=String(Number(v.velocidade)||1),Ha(j,pl,ml),Q("#g-vel-valor",i).textContent=Number(j.value).toFixed(1).replace(".",",")+"x");for(let be of i.querySelectorAll("[data-gescala]"))be.classList.toggle("ativo",Math.abs(Number(be.dataset.gescala)-R)<.01);let K=Q("#g-colisao",i);K.classList.toggle("ligada",!!v.colisao),K.setAttribute("aria-checked",String(!!v.colisao)),Q("#g-colisao-texto",i).textContent=v.colisao?"Ligada: o gigante esbarra nas ilhas e no barco":"Desligada: o gigante atravessa tudo"}return{abrir:()=>{let w=!!de();Se.hidden=!w,!w&&s==="gigante"&&(s="show"),S(s)},pintar:w=>M()&&(w?ve():se()),ouvirPainel:w=>A?.ligar(w),voltarDoFilme:()=>{try{b.voltarDoFilme()&&O()}catch(w){console.warn("show depois do filme",w)}},pausarShow:()=>b.ativo&&!b.pausado&&b.pausar()}}var Kb=[1,5,10,25,50,100,250,500,1e3],pl=.1,ml=10,Ga=n=>Math.min(1e3,Math.max(1,n)),gl=n=>Ga(Math.round(Math.pow(10,Number(n)/1e3*3)*10)/10),Yb=n=>Math.round(Math.log10(Ga(n))/3*1e3),Lf=n=>n<10?String(Math.round(n*10)/10).replace(".",","):String(Math.round(n)),Zb=n=>{let e=String(n).trim().toLowerCase().replace(/x$/,"").trim();return/^\d{1,3}(\.\d{3})+$/.test(e)&&(e=e.replace(/\./g,"")),Number(e.replace(",","."))},Va=n=>n<10?(Math.round(n*10)/10).toString().replace(".",","):Math.round(n).toLocaleString("pt-BR");function Ha(n,e=Number(n.min),t=Number(n.max)){n.style.setProperty("--p",(Number(n.value)-e)/(t-e)*100+"%")}var ni=9,Nf=16,vl=3;var Uf=(n,e)=>-n+2*n*Math.min(1,Math.max(0,e/ni));var Qb={Brasil:[2,0],Floresta03:[11,2.5],Floresta02:[0,0],Floresta01:[7,2.5],MeiaLua:[1,0],Lagoa02:[1,0],Lagoa04:[7,0],Lagoa03:[7,0],Lagoa01:[0,0],Sol:[2,0],Gelo02:[1,0],Gelo04:[9,-2.5],Gelo03:[9,2.5],Gelo05:[7,0],Gelo01:[0,0],Outono02:[0,0],Outono04:[0,-2.5],Outono03:[3,2.5],Outono05:[2,0],Outono01:[9,2.5]};function kf(n){let[e,t]=Qb[n.id]||[0,0],i=Math.sin(e*Math.PI/12),r=Math.cos(e*Math.PI/12);return{x:n.cx+r*t,z:n.cz-i*t,dx:i,dz:r,l:n.raio+5}}var Hf=18,ex=3e3,tx=300,nx=6e4,ix=7e3,ri=48,ar=8,rx=[34,46],sx=3,Ff=ni+Nf+vl,yl={espera:6,vel:24,alto:17},Bf=3,ax=2.5,ii=2*3600,_l={x:.17,y:.18,z:.29},{sin:Pn,cos:Gf,PI:as,abs:$f,floor:cs,min:jt,max:lt,hypot:ls,atan2:si,exp:zf}=Math,Lt=n=>(n=jt(1,lt(0,n)),n*n*(3-2*n)),ox=(n,e=.4)=>cs(n)+Lt((n-cs(n))/e),Ot=(n,e,t)=>typeof n=="number"&&Number.isFinite(n)?jt(t,lt(e,n)):null,sr=(n,e)=>typeof n=="string"?n.slice(0,e):null,$a=new Mn,cx=.55,Wa=(n,e,t)=>{let i=si(Pn(e-n),Gf(e-n));return n+i*t};function Vf(n){if(!n||typeof n!="object")return null;let e=n.skin?.sk&&typeof n.skin.sk=="object"?n.skin.sk:null;return{skin:{v:/^[A-Za-z0-9_]{1,40}$/.test(n.skin?.v||"")?n.skin.v:null,sk:e&&{skin_id:sr(e.skin_id,40)||"",ave_base:sr(e.ave_base,40)||"",efeitos:e.efeitos&&typeof e.efeitos=="object"?e.efeitos:{}},ac:ka(n.skin?.ac)},nick:sr(n.nick,32),tag:n.tag&&typeof n.tag=="object"&&sr(n.tag.rotulo,24)?{rotulo:sr(n.tag.rotulo,24),cor:sr(n.tag.cor,9)}:null}}function lx(n){if(!n||typeof n!="object")return null;let e=Ot(n.id,1,1e15),t=Ot(n.t,0,ii),i=g=>Array.isArray(g)&&g.length===3?g.map(_=>Ot(_,-5e3,5e3)):[null],r=i(n.c),s=Array.isArray(n.pts)?n.pts.slice(0,6).map(i):[];if(e===null||t===null||!s.length||[r,...s].some(g=>g.includes(null)))return null;let a=g=>Array.isArray(g)&&Ot(g[0],0,ii)!==null&&Ot(g[1],0,ii)!==null?[g[0],g[1]]:null,o=Array.isArray(n.em)&&el(n.em[0])&&Object.hasOwn(dn,n.em[0])?a(n.em.slice(1)):null,c=n.corte?.linha,l=c&&ls(c.dx,c.dz),u=c&&Ot(n.corte.t0,0,ii)!==null&&[c.x,c.z].every(g=>Ot(g,-5e3,5e3)!==null)&&Ot(c.l,5,80)===c.l&&$f(l-1)<.01?{t0:n.corte.t0,linha:{x:c.x,z:c.z,dx:c.dx,dz:c.dz,l:c.l}}:null,d=n.vi&&Object.hasOwn(Qn,n.vi.para)&&Ot(n.vi.t0,0,ii)!==null&&!i(n.vi.de).includes(null)?{t0:n.vi.t0,de:i(n.vi.de),para:n.vi.para}:null,h=n.par&&Vf(n.par),f=h&&Array.isArray(n.par.pts)?n.par.pts.slice(0,6).map(i):[],p=h&&n.par.de?i(n.par.de):null;return{par:f.length&&![...f,p||[]].some(g=>g.includes(null))?{...h,pts:f,de:p}:null,id:e,t,c:r,pts:s,corte:u,vi:d,ab:n.ab===!0,esc:Ot(n.esc,2,40)??Hf,luz:a(n.luz),em:o&&[n.em[0],...o],fora:Ot(n.fora,0,ii),...Vf(n)}}function Wf({par:n,...e}){return n?{...e,par:null,skin:n.skin,nick:n.nick,tag:n.tag,pts:n.pts.map(t=>[...t]),vi:e.vi&&{...e.vi,de:[...n.de||n.pts[0]]}}:null}function os(n){if(!n.vi)return 0;let e=ls(n.pts[0][0]-n.vi.de[0],n.pts[0][2]-n.vi.de[2]);return n.vi.t0+(e<1?0:lt(6,e/yl.vel))}function ss(n,e,t={}){let i=os(n);if(e<i){let{t0:h,de:f}=n.vi,p=n.pts[0],m=lt(0,(e-h)/(i-h)),g=Lt(m);return t.x=f[0]+(p[0]-f[0])*g,t.z=f[2]+(p[2]-f[2])*g,t.y=f[1]+(p[1]-f[1])*g+yl.alto*Lt(jt(m,1-m)*5),t.ry=si(p[0]-f[0],p[2]-f[2]),t.andando=!1,t.voando=m>0,t}e-=i,t.voando=!1;let r=n.pts.length,s=cs(e/ri),a=e-s*ri,o=n.pts[s%r],c=s?n.pts[(s-1)%r]:o,l=h=>ls(n.c[0]-h[0],n.c[2]-h[2])<1?0:si(n.c[0]-h[0],n.c[2]-h[2]),u=c!==o&&a<ar,d=u?Lt((a-.8)/(ar-1.6)):1;if(t.x=c[0]+(o[0]-c[0])*d,t.y=c[1]+(o[1]-c[1])*d,t.z=c[2]+(o[2]-c[2])*d,t.andando=u,u){let h=si(o[0]-c[0],o[2]-c[2]);t.ry=Wa(Wa(l(c),h,Lt(a/1.5)),l(o),Lt((a-ar+1.5)/1.5))}else t.ry=l(o);return t}var qf=(n,e)=>n.corte?Lt(jt(e-n.corte.t0+1.5,n.corte.t0+ni+1-e)/1.2):0;function jf(n,e=0){if(e)return e+jf(lt(0,n-e));let t=n+sx,i=t%ri;return t>=ri&&i<ar+1?t+ar+1-i:i+ni+1>ri?t+ri-i+ar+1:t}function ux(n,e){let t=(r,[s,a])=>Lt(jt(r-s,a-r)/1.4),i=e-os(n);return lt(qf(n,e),i<0?0:lt(t(i%ri,rx),n.luz?t(e,n.luz):0))}function dx(n){let e=(n%32+32)%32,t=e%8,i=e*as,r=$f(Pn(i));if(e<8){let s=ox(e)%2,a=s<1?s:2-s;return{y:.05*r,x:(a-.5)*.4,ry:(a-.5)*.7,rz:(.5-a)*.24,asaE:.4+1.5*a,asaD:1.9-1.5*a,cab:[0,(.5-a)*.7,0],giro:0}}if(e<16){let s=cs(e)%4;return{y:.03*(s%2),ry:[.35,.35,-.35,-.35][s],asaE:[1.55,2.4,.2,.9][s],asaD:[.2,.9,1.55,2.4][s],cab:[0,[.5,-.5,-.5,.5][s],0],giro:0}}return e<24?t<6?{y:.06*r,asaE:1.5,asaD:1.5,cab:[-.1,0,0],giro:2*as*Lt(t/6)}:{ry:.3,rz:.12,asaE:2.5,asaD:.6,cab:[-.3,-.3,0],giro:0}:{y:.34*r,rx:-.06,asaE:1.2+1.2*r,asaD:1.2+1.2*r,cab:[-.15,0,0],giro:0}}var hx={asaE:.5,asaD:.5},fx=["y","x","rx","ry","rz","asaE","asaD"];function bl(n){let e=n.agora||(()=>performance.now()),t=n.hora||Date.now,i=n.relogio||globalThis,r=null,s=0,a=-1/0,o=(v=r)=>(e()-v.inicio)/1e3,c=()=>!!r&&r.fora===null;function l(){let{id:v,c:x,pts:y,esc:R,luz:L,em:X,corte:j,vi:B,ab:K,fora:be,skin:Pe,nick:je,tag:tt,par:Jt}=r;return{par:Jt,id:v,t:+o().toFixed(2),c:x,pts:y,esc:R,luz:L,em:X,corte:j,vi:B,ab:K,fora:be,skin:Pe,nick:je,tag:tt}}function u(){if(!r?.meu)return h();if(!n.dono())return e()-(r.semConta??=e())<nx?void 0:(r.fora??=o(),h());if(r.semConta=null,r.fora!==null&&o()>r.fora+ix/1e3)return h();c()&&d(),n.enviar?.(l())}function d(){let{par:v,dupla:x,...y}=n.eu(),R=r.par;if(Object.assign(r,y),!v)return void(r.par=null);let L=R?.pts;if(!L){let{direita:X,esquerda:j}=Da(r.c[0],r.c[2]),B=K=>ls(K.pts[0][0]-r.pts[0][0],K.pts[0][2]-r.pts[0][2]);L=(B(j)>B(X)?j:X).pts}r.par={...v,pts:L,de:R?.de??null}}function h(){i.clearInterval(s),s=0}function f({x:v,z:x},y=!1){return n.dono()?c()&&r.meu?(y&&g(!0),{ok:!0,mensagem:"O rob\xF4 j\xE1 est\xE1 dan\xE7ando."}):(b({id:lt(cs(t()),(r?.id??0)+1),t:0,...n.eu().par||n.eu().dupla?Da(v,x).direita:ol(v,x),esc:Hf,luz:null,em:null,corte:null,vi:null,ab:y,fora:null,par:null}),d(),r.meu=!0,h(),s=i.setInterval(u,ex),u(),{ok:!0}):{ok:!1,mensagem:"S\xF3 o Owner pode chamar o rob\xF4."}}function p(v=20){if(!c()||!r.meu)return{ok:!1,mensagem:"Chame o rob\xF4 primeiro."};let x=+o().toFixed(2);return r.luz=[x,x+v],u(),{ok:!0}}function m(){if(!c()||!r.meu)return{ok:!1,mensagem:"Chame o rob\xF4 primeiro."};let v=o();if(r.corte&&v<r.corte.t0+Ff)return{ok:!1,mensagem:"A ilha j\xE1 est\xE1 cortada. Espere ela se fechar."};if(v<os(r))return{ok:!1,mensagem:"O rob\xF4 est\xE1 viajando. Espere ele pousar."};let x=n.linhaDeCorte?.(r.c[0],r.c[2]);if(!x)return{ok:!1,mensagem:"O rob\xF4 precisa estar em uma ilha."};for(let y of["x","z","dx","dz","l"])x[y]=+x[y].toFixed(5);return r.corte={t0:+jf(v,os(r)).toFixed(2),linha:x},u(),{ok:!0,espera:Math.ceil(r.corte.t0-v)}}function g(v){return!c()||!r.meu?{ok:!1,mensagem:"Chame o rob\xF4 primeiro."}:(r.ab=v,u(),{ok:!0})}function _(v){let x=Object.hasOwn(Qn,v)&&Qn[v];if(!x)return{ok:!1,mensagem:"Escolha uma ilha."};if(!c()||!r.meu){let B=f({x:x.cx,z:x.cz},!0);return B.ok?(r.vi={t0:0,de:r.pts[0],para:v},u(),{ok:!0}):B}if(r.vi?.para===v)return{ok:!0,mensagem:"O show j\xE1 est\xE1 indo para essa ilha."};let y=o(),R=ss(r,y),L=r.par&&ss(Wf(r),y),X=L&&[L.x,L.y,L.z].map(B=>+B.toFixed(2)),j=lt(y+yl.espera,r.corte&&y<r.corte.t0+ni?r.corte.t0+ni+1.5:0);if(r.vi={t0:+j.toFixed(2),de:[+R.x.toFixed(2),+R.y.toFixed(2),+R.z.toFixed(2)],para:v},r.par){let{direita:B,esquerda:K}=Da(x.cx,x.cz);r.par={...r.par,de:X,pts:K.pts},Object.assign(r,B)}else Object.assign(r,La(v));return r.luz=null,r.ab=!0,u(),{ok:!0,espera:Math.ceil(os(r)-y)}}function S(v,x=8){if(!c()||!r.meu||!el(v))return;let y=+o().toFixed(2);r.em=[v,y,y+x],u()}function M(){return!c()||!r.meu?{ok:!0}:(r.fora=+o().toFixed(2),a=-1/0,u(),{ok:!0})}let O=v=>({...v,inicio:e()-v.t*1e3,silencio:0,meu:!1,nasce:0,ave:null,carregando:!1,chave:null,pose:null,salto:null,antes:null});function b(v){let x=c()?r:null;h(),x||P(),r=O(v),x&&Object.assign(r,{nasce:-Bf,ave:x.ave,base:x.base,materiais:x.materiais,rotulo:x.rotulo,topo:x.topo,medido:x.medido,chave:x.ave&&x.chave,pose:x.pose,antes:x.antes,salto:x.salto})}function C(v){let x=lx(v);if(!x||r?.meu&&s&&x.id<=r.id||r&&x.id<r.id)return;if(!r||x.id>r.id)return x.fora!==null?void 0:b(x);if(x.fora!==null)r.despediu=!0;else{if(r.despediu)return;r.fora!==null&&(r.nasce=x.t)}let y=e()-x.t*1e3;(y<r.inicio||y>r.inicio+1500)&&(r.inicio=y),x.vi&&(x.vi.t0!==r.vi?.t0||x.vi.para!==r.vi?.para)&&(x.vi.de[1]=ss(r,o()).y),(x.vi?.t0!==r.vi?.t0||x.vi?.para!==r.vi?.para)&&Object.assign(r,{vi:x.vi,c:x.c,pts:x.pts}),Object.assign(r,{luz:x.luz,em:x.em,corte:x.corte,ab:x.ab,fora:x.fora,skin:x.skin,nick:x.nick,tag:x.tag,par:x.par,silencio:0})}function P(){r?.ave&&A(r),r=null,n.corte?.desfazer(),ee.visible=ye.visible=!1}function A(v){v.ave.raiz.removeFromParent(),v.ave.mixer?.stopAllAction?.(),v.rotulo?.material.map?.dispose(),v.rotulo?.material.dispose();for(let x of v.materiais||[])x.dispose();v.ave=v.rotulo=v.chave=null}async function T(v,x){v.carregando=!0;let y=await n.criarAve(v.skin).catch(R=>console.warn("Rob\xF4",R));if(v.carregando=!1,!y||r!==v)return void(v.tentarEm=e()+5e3);v.ave&&A(v),Object.assign(v,{ave:y,chave:x,base:y.raiz.scale.x,materiais:[],topo:void 0}),y.raiz.visible=!1,y.raiz.name="RoboAdm",y.raiz.rotation.order="YXZ",n.letreiro&&(v.rotulo=new wa(new Yr({map:n.letreiro(v.nick||"Owner",v.tag),depthWrite:!1,transparent:!0,fog:!1})),v.rotulo.renderOrder=10,y.raiz.add(v.rotulo)),n.cena.add(y.raiz)}function I(v){let x=new Map;v.ave.raiz.traverse(y=>{if(y.layers.set(1),!(!y.isMesh||v.materiais.includes(y.material))&&(y.frustumCulled=y.castShadow=!1,y.raycast=()=>{},!!y.material?.isMaterial)){if(!x.has(y.material)){let R=y.material.clone();R.fog=!1,R.map&&R.emissive&&(R.emissive.set("#ffffff"),R.emissiveMap=R.map,R.emissiveIntensity=.22),x.set(y.material,R),v.materiais.push(R)}y.material=x.get(y.material)}})}let z=new ct,q=new ct;function J(v){z.makeEmpty(),v.ave.raiz.updateMatrixWorld(!0),v.ave.raiz.traverse(x=>{x.isMesh&&x.visible&&(x.isSkinnedMesh&&x.computeBoundingBox(),z.union(q.setFromObject(x)))}),v.topo=lt(1.05,(z.max.y-v.ave.raiz.position.y)/v.ave.raiz.scale.y||0),v.medido=v.ave.acessorios?.chave}let ee=new Ki,le=v=>new Tn({color:v,transparent:!0,depthWrite:!1,fog:!1}),pe=le("#ff5a48"),me=le("#ff0c04"),se=new Tn({color:"#ff2414",transparent:!0,fog:!1}),_e=new Xn(1,1,1),ve=new Xn(1,1,1).translate(0,0,.5);ee.name="RaiosDoRobo",ee.visible=!1;let we=[-1,1].map(v=>{let x={lado:v,miolo:new $t(ve,pe),halo:new $t(ve,me),olho:new $t(_e,se)};for(let y of[x.miolo,x.halo,x.olho])y.frustumCulled=!1,y.raycast=()=>{},y.layers.set(1),ee.add(y);return x});n.cena.add(ee);let ke=22,ye=new Zr(_e,new Tn({color:"#eefaff",transparent:!0,opacity:.8,depthWrite:!1,fog:!1}),ke),F=new gt;ye.name="EspumaDoRobo",ye.visible=ye.frustumCulled=!1,ye.raycast=()=>{},ye.layers.set(1),n.cena.add(ye);function E(v,x,y,R){if(ye.visible=!H.voando&&H.y<0,!!ye.visible){for(let L=0;L<ke;L++){let X=L/ke*2*as,j=y?.5:.5+.5*Pn(v*1.6+L*2.4),B=x*(.33+.05*j+.03*(L%3)),K=x*(.035+.03*(L*7%4)/3);F.position.set(H.x+Pn(X)*B,.12,H.z+Gf(X)*B).sub(n.camera.position).multiplyScalar(R).add(n.camera.position),F.rotation.y=X,F.scale.set(K*1.7,.22,K*(.6+.4*j)).multiplyScalar(R),F.updateMatrix(),ye.setMatrixAt(L,F.matrix)}ye.instanceMatrix.needsUpdate=!0}}let N=new D,k=new D,V=new mt,H={},re=new D,Se=new D;function de(v,x,y){let{linha:R,t0:L}=v.corte,X=Uf(R.l,x-L);return y.set(R.x+R.dx*X,n.corte?.altura(X)??0,R.z+R.dz*X)}function ae(v,x,y,R,L){let X=R?x*.18:x*.18+.42*Pn(v*.55),j=1.5+(R?0:.22*Pn(v*.37+x));return L.set(X*y,-.05*y,j*y)}function he(v,x,y,R,L,X,j){if(ee.visible=x>.003,!ee.visible)return;pe.opacity=.95*x,me.opacity=.42*x,se.opacity=x,L>0&&de(r,v,re);let{ave:B}=r,K=B.cabeca||B.raiz;K.updateWorldMatrix(!0,!1),K.getWorldQuaternion(V);for(let be of we){N.set(be.lado*_l.x,_l.y,_l.z).applyMatrix4(K.matrixWorld),ae(v,be.lado,y,R,k).applyAxisAngle(gt.DEFAULT_UP,H.ry),k.x+=H.x,k.y+=lt(0,H.y),k.z+=H.z,L>0?k.lerp(re,L):j&&k.lerp(Se.copy(j),j.k),k.sub(n.camera.position).multiplyScalar(X).add(n.camera.position);let Pe=N.distanceTo(k)*(L>.9?1:1.12);for(let[je,tt]of[[be.miolo,.035],[be.halo,.085]])je.position.copy(N),je.lookAt(k),je.scale.set(tt*y*X,tt*y*X,Pe);be.olho.position.copy(N),be.olho.quaternion.copy(V),be.olho.scale.set(.11,.11,.06).multiplyScalar(y*X)}}function te(v,{visivel:x=!0,parado:y=!1}={}){if(!r)return;let R=r,L=o(R);R.silencio+=jt(v,1),!R.meu&&c()&&R.silencio>tx&&(R.fora=L),L>ii&&(R.fora??=L),n.corte?.atualizar(R.corte,L,R.fora,y),w(R,L);let X=R.fora===null?1:1-Lt((L-R.fora)/ax);if(X<=0){ee.visible=ye.visible=!1,R.ave&&A(R);return}let j=[R.skin.v,R.skin.sk?.skin_id,R.skin.ac.join(),R.nick,R.tag?.rotulo].join("|");j!==R.chave&&!R.carregando&&!(e()<R.tentarEm)&&T(R,j);let B=R.ave;if(!B)return;if(B.raiz.visible=x,!x)return void(ee.visible=ye.visible=!1);let K=R.esc,be=1-Lt((L-R.nasce)/Bf)*X,Pe=ux(R,L)*(1-be);ss(R,L,H),U(R,v);let je=R.fora===null?qf(R,L):0;je>0&&(de(R,L,re),H.ry=Wa(H.ry,si(re.x-H.x,re.z-H.z),je));let tt=je>0||Pe<.01?null:n.alvo?.();tt&&(H.ry=Wa(H.ry,si(tt.x-H.x,tt.z-H.z),tt.k*jt(1,Pe*1.4))),H.y-=be*K*1.4;let Jt=n.camera.position,Kt=jt(1,n.camera.far*cx/lt(1,ls(H.x-Jt.x,H.y-Jt.y,H.z-Jt.z)));B.raiz.position.set(H.x,H.y,H.z).sub(Jt).multiplyScalar(Kt).add(Jt),B.raiz.rotation.set(0,H.ry,0),B.raiz.scale.setScalar(R.base*K*Kt),(R.topo===void 0||R.medido!==B.acessorios?.chave)&&(I(R),J(R));let Fe=(Qc.batida??L*1.97)/2,nt=Pe<.05&&!H.andando&&!H.voando&&R.em&&L>=R.em[1]&&L<R.em[2]?R.em[0]:null,ut,In="Parado",Xa=.6;H.voando?(ut={rx:.18},In="Fly",Xa=.55):nt?(ut=dn[nt].fn((L-R.em[1])*.7),In=Nh(nt,(L-R.em[1])*.7)||"Parado"):H.andando?(ut={asaE:.5+.3*Pn(Fe*as),asaD:.5-.3*Pn(Fe*as)},In="Walk",Xa=.45):y?ut=hx:ut=dx(Fe),Pe>=.05&&!y&&(ae(L,0,1,y,k),k.x*=1-je,ut={...ut,x:.4*(ut.x||0),ry:0,rx:0,y:jt(.06,ut.y||0),giro:0,cab:tt?[.3-.75*tt.k,0,0]:[.3,si(k.x,k.z),0]});let Yt=R.pose??={cab:[0,0,0],y:0,x:0,rx:0,ry:0,rz:0,asaE:0,asaD:0},Sl=nt?1:1-zf(-9*v);for(let Ye of fx)Yt[Ye]+=((ut[Ye]||0)-Yt[Ye])*Sl;for(let Ye=0;Ye<3;Ye++)Yt.cab[Ye]+=((ut.cab?.[Ye]||0)-Yt.cab[Ye])*Sl;if(B.acoes[In]||(In="Idle"),B.acoes[In]?.setLoop(Th,1/0),B.tocar(In,.3),B.mixer.update(v*Xa),B.skin?.atualizar?.(L),B.raiz.rotation.y+=ut.giro||0,Uh(B.raiz,nt?{...ut,asaE:Yt.asaE,asaD:Yt.asaD,cab:Yt.cab}:{...Yt,pivo:0}),nt)for(let Ye of["y","x","rx","ry","rz"])Yt[Ye]=0;if(R.rotulo){let Ye=jt(1,lt(.35,n.camera.position.distanceTo(B.raiz.position)/(9*K*Kt)))*.7;R.rotulo.scale.set(2.4*Ye,.6*Ye,1),R.rotulo.position.y=R.topo+.1+.3*Ye}he(L,Pe,K*R.base,y,je,Kt,tt),E(L,K,y,Kt)}function U(v,x){let y=v.salto??=new D,R=v.antes??=new D(H.x,H.y,H.z);k.set(H.x,H.y,H.z),x<.5&&k.distanceTo(R)>lt(4,60*x)&&y.add(R).sub(k),R.copy(k),y.multiplyScalar(zf(-2*x)),H.x+=y.x,H.y+=y.y,H.z+=y.z}function w(v,x){if(!v.corte||v.fora!==null)return;let y=x-v.corte.t0,R=y<0?0:y<Ff-vl?1:2;v.faseSom!==void 0&&R>v.faseSom&&n.som?.(R),v.faseSom=R}return{get pacote(){return r&&l()},get corte(){return r?.corte??null},get ilhasAbertas(){return c()&&!!r.ab},get destino(){return c()&&r.ab?r.vi?.para??"Brasil":null},chamar:f,raios:p,cortar:m,viajar:_,abrirIlhas:g,emote:S,dispensar:M,receber:C,atualizar:te,naFrente(v,x){if(!r?.ave?.raiz.visible)return!1;let y=r.esc*.5;return $a.center.set(H.x,H.y+y,H.z),$a.radius=y*.8,$a.center.distanceTo(v.origin)<x&&v.intersectsSphere($a)},get ativo(){return c()},get meu(){return c()&&r.meu},get estado(){return r&&H.x===void 0&&ss(r,o(),H),r&&{id:r.id,t:o(),fora:r.fora,ave:r.ave,luz:ee.visible,...H}},naFenda:(v,x)=>!!n.corte?.naFenda(v,x),paraSala(){if(!(!r?.meu||!s||e()-a<2e3))return a=e(),l()},limpar(){h(),P()}}}var px=12e4;function Xf({ler:n,dono:e,agora:t=Date.now}){let i=null,r=-1/0,s=!1;return()=>e()?(!s&&t()-r>px&&(r=t(),s=!0,n().then(a=>i=a?.[0]||null).catch(a=>console.warn("outro Owner",a)).finally(()=>s=!1)),i):(r=-1/0,i=null)}var Jf=(n,e,t)=>n&&e&&e!==t?{par:null,dupla:!0}:{par:n};var mx=5e3,gx=500,vx=12e4,Xt=()=>{};function Kf({srv:n,guarda:e,relogio:t,aoMudar:i,aoConectar:r}){let s=null,a=!1,o=0,c=0,l=null,u=0,d=null,h=T=>I=>s?.enviar(I,T),f=()=>a;function p({perfil:T,skins:I=[],tags:z=[],estado:q},J){let ee=I.find(pe=>pe.instancia_id===T.skin_equipada),le=T.tag_equipada==="owner"?Pf:z.find(pe=>pe.tag_id===T.tag_equipada);l={bid:T.bird_id,nick:T.nickname,tag:le?{rotulo:le.rotulo,cor:le.cor}:null,skin:{v:q?.progresso?.escolha?.variacao||"T1_Calopsita",sk:ee?{skin_id:ee.skin_id,efeitos:ee.efeitos,ave_base:ee.ave_base}:null,ac:ka(J)}}}async function m(T){u=Date.now();try{let[I,z]=await Promise.all([T||n.meuPerfil(),n.chamarProgressao("loja_estado").catch(()=>null)]);I?.perfil&&p(I,z?.veste??l?.skin.ac)}catch(I){console.warn("perfil",I)}}let g=Xf({ler:n.visualDosOwners,dono:f}),_=bl({relogio:t,cena:{add:Xt},dono:f,hora:n.agoraServidor,eu:()=>({...l,...Jf(g(),S.falta,l?.bid)}),enviar:h("robo"),linhaDeCorte:(T,I)=>{let z=rs(T,I,12);return z?kf(z):null}}),S=xd({guarda:e,relogio:t,dono:f,hora:n.agoraServidor,enviar:h("show"),robo:()=>_,praca:It,youtube:{id:null,tocar:Xt,parar:Xt,pausar:Xt},mudo:Xt,clima:Xt,emote:Xt,fogos:Xt,efeitos:Xt,limpo:()=>n.admin.musica(null)}),M=Ua({srv:n,show:()=>S,guarda:e,relogio:t,aoMudar:i,robo:()=>_,textoErro:n.textoErro}),O=gf({relogio:t,dono:f,enviar:h("voo"),aoMudar:i});function b(){c=1/0,s=n.canalGigante({aoShow:S.receber,aoRobo:_.receber,aoEstado(T){if(T==="SUBSCRIBED")c=1/0;else if(s){let I=s;s=null,c=Date.now()+mx,I.sair()}r?.()}})}let C=()=>M.ativo||_.meu;function P(){!s&&Date.now()>c&&b(),g(),C()&&Date.now()-u>vx&&m(),A(),i(!0)}async function A(){if(!((C()||O.modo==="todos")===!!d||document.hidden||!navigator.wakeLock)){if(d){let T=d;return d=null,void T.release?.().catch(Xt)}d={};try{let T=await navigator.wakeLock.request("screen");d=T,T.addEventListener("release",()=>{d===T&&(d=null)})}catch{setTimeout(()=>d=null,3e4)}}}return document.addEventListener("visibilitychange",()=>{document.hidden||!a||(s||(c=0),P())}),{robo:_,abuse:M,voo:O,get pronto(){return!!s?.pronto},get ocupado(){return C()},chamarRobo:T=>_.chamar(T||It),cartao(){l&&h("adm")(l)},async ligar(T){a||(a=!0,await m(T),a&&(b(),n.ligarTransmissoes(I=>I.tipo==="emergencia"&&I.dados?.ativa&&M.ativo&&!M.pausado&&M.pausar()).catch(I=>console.warn("transmiss\xF5es",I)),o=t.setInterval(P,gx)))},desligar(){if(!a)return;O.definir("normal"),a=!1,t.clearInterval(o),n.desligarTransmissoes();let T=s;s=null,T?.sair(),l=null}}}function Yf({local:n,controle:e}){let t=()=>!n.ocupado&&e.pronto,i=()=>t()?e:n,r=(a,o)=>Object.fromEntries(o.map(c=>[c,(...l)=>i()[a][c](...l)])),s=r("abuse",["comecar","retomar","pausar","pular","encerrar","escolher","anterior","silenciar","alternar"]);for(let a of["ativo","pausado","mudo","esperando","partes","feitas","erros","falta","opcoes","interrompido"])Object.defineProperty(s,a,{get:()=>i().abuse[a]});return{abuse:s,robo:{...r("robo",["raios","cortar","viajar","dispensar"]),chamar:a=>t()?e.robo.chamar(a||It):n.chamarRobo(a)},voo:{get modo(){return t()&&e.voo.modo!=="normal"?e.voo.modo:n.voo.modo},async definir(a){if(!t()){if(a==="eu")throw Object.assign(new Error("SEM_JOGO"),{texto:"Entre no jogo para ligar s\xF3 para voc\xEA."});return n.voo.definir(a)}let o=await e.voo.definir(a);if(o==null)throw Object.assign(new Error("JOGO_ANTIGO"),{texto:"Feche e abra o jogo para atualizar."});return n.voo.definir("normal"),o}},get conectado(){return t()||n.pronto},get noJogo(){return t()},posicao:()=>e.posicao(),emote:a=>e.emote(a)}}function Zf(n){let e={setInterval:(s,a)=>setInterval(s,a),clearInterval:s=>clearInterval(s)},t=new Map,i=null,r=0;try{i=new Worker(n)}catch{return e}return i.onmessage=({data:s})=>t.get(s)?.f(),i.onerror=()=>{i=null;for(let s of t.values())s.reserva??=setInterval(s.f,s.ms)},{setInterval(s,a){let o=++r;return t.set(o,{f:s,ms:a,reserva:i?null:setInterval(s,a)}),i?.postMessage([o,a]),o},clearInterval(s){let a=t.get(s);a&&(a.reserva&&clearInterval(a.reserva),i?.postMessage([s,0]),t.delete(s))}}}var Qf={"happy_vibes.mp3":"assets/audio/musica/menu-happy-vibes.mp3","feel_good_island.ogg":"assets/audio/musica/dia-feel-good-island.ogg","jrpg_piano.mp3":"assets/audio/musica/noite-jrpg-piano.mp3","abuse_disco.mp3":"assets/audio/musica/abuse-disco.mp3","abuse_funky_house.mp3":"assets/audio/musica/abuse-funky-house.mp3","abuse_funked_up.mp3":"assets/audio/musica/abuse-funked-up.mp3","abuse_party_sector.mp3":"assets/audio/musica/abuse-party-sector.mp3","abuse_winning_the_race.ogg":"assets/audio/musica/abuse-winning-the-race.ogg","abuse_the_rush.mp3":"assets/audio/musica/abuse-the-rush.mp3","abuse_funky_victory.mp3":"assets/audio/musica/abuse-funky-victory.mp3","abuse_nightclub.mp3":"assets/audio/musica/abuse-nightclub.mp3","abuse_dance_field.mp3":"assets/audio/musica/abuse-dance-field.mp3","abuse_disco_bits.mp3":"assets/audio/musica/abuse-disco-bits.mp3","abuse_sewer.ogg":"assets/audio/musica/abuse-sewer.ogg","abuse_midnight.mp3":"assets/audio/musica/abuse-midnight.mp3","show_penas_de_neon.mp3":"assets/audio/musica/show-penas-de-neon.mp3","show_asas_de_prata.mp3":"assets/audio/musica/show-asas-de-prata.mp3"};var hn=n=>document.querySelector(n),np=hn("#entrada"),us=hn("#tela-admin"),ep=hn("#entrar"),tp=hn("#entrada .login-status"),xl=hn("#ligacao"),ip=(n,e=!1)=>{tp.textContent=n,tp.classList.toggle("erro",e)},ds=null,ja=cf({abrirCanal:Nr,srv:Et,aoMudar:()=>ds?.pintar(),aoConectar:qa}),_x={getItem:n=>localStorage.getItem("painel."+n),setItem:(n,e)=>localStorage.setItem("painel."+n,e),removeItem:n=>localStorage.removeItem("painel."+n)},hs=Kf({srv:Et,guarda:_x,relogio:Zf("painel-relogio.js"),aoConectar:qa,aoMudar:n=>{ds?.pintar(n),n&&qa()}}),wl=Yf({local:hs,controle:ja});function qa(){let n=wl.conectado,e=wl.noJogo?"Comandando pelo seu jogo aberto":n?"Conectado. N\xE3o precisa abrir o jogo":"Conectando\u2026";xl.textContent!==e&&(xl.textContent=e,xl.classList.toggle("ligado",n),ds?.pintar())}Ho(()=>hs.cartao());var yx={efeito(){},faixasEvento:Object.keys(Qf)};ds=Df({remoto:wl,jogo:{som:yx,posicao:()=>ja.posicao(),voltarDoAdmin:bx}});function or(n="",e=!1){ja.desligar(),hs.desligar(),us.hidden=!0,us.classList.remove("ativa"),np.hidden=!1,ip(n,e)}async function bx(){if(hs.ocupado){let n=hn("#tela-admin .admin-status");return n.textContent="O show est\xE1 rodando nesta p\xE1gina. Aperte Encerrar tudo e mande o rob\xF4 embora antes de sair.",n.classList.add("erro")}await $s(),or("Voc\xEA saiu do painel.")}async function rp(){let n=await Bo();if(n?.papel!=="owner")return await $s(),or("Esta conta n\xE3o \xE9 a do Owner.",!0);zo(n.agora),np.hidden=!0,us.hidden=!1,us.classList.add("ativa"),qa(),ja.ligar(),hs.ligar(n),ds.abrir()}ep.addEventListener("submit",async n=>{n.preventDefault();let e=ep.querySelector("button");e.disabled=!0,ip("Entrando\u2026");try{await ko(hn("#entrar-email").value.trim(),hn("#entrar-senha").value),hn("#entrar-senha").value="",await rp()}catch(t){console.warn(t),or(We(t),!0)}e.disabled=!1});Fo(n=>{!n&&!us.hidden&&or("Sua sess\xE3o acabou. Entre de novo.")});try{await Uo()?await rp():or()}catch(n){console.warn(n),or(We(n),!0)}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
