/* empty css                */var e=[[`../sonora/`,`Hudba`,`<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>`],[`../aeria/`,`Krajina`,`<path d="M2 19 10.4 5l8.4 14Zm12.2-8L17 7l5 9M7 11l3 2 3-2"/>`],[`../vlna/`,`Studio`,`<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12l9-5m-9 5L3 7"/>`],[`../proud/`,`Proud`,`<path d="M2 8c3-3 5 3 8 0s5-3 8 0 3 1 4 0M2 16c3-3 5 3 8 0s5-3 8 0 3 1 4 0"/>`],[`../roj/`,`Roj`,`<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="5" r="1.2"/><circle cx="19" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/><circle cx="12" cy="12" r="2.4"/><circle cx="7.5" cy="7.5" r=".8"/><circle cx="16.5" cy="16.5" r=".8"/>`],[`../hlubina/`,`Hlubina`,`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`]],t=location.protocol===`file:`,n=`../`+location.pathname.replace(/index\.html$/,``).split(`/`).filter(Boolean).pop()+`/`,r=document.createElement(`site-switcher`),i=r.attachShadow({mode:`open`}),a=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;r.hidden=top!==self;i.innerHTML=`
<style>
  :host {
    position:fixed; z-index:20; left:50%; top:32px; transform:translateX(-50%);
    font:600 13px/1 'Manrope Variable',sans-serif; letter-spacing:-.02em;
    --base:rgba(30,27,42,.61); --ink:white; --fill:#ffffff21; --line:#ffffff24;
    color:var(--ink); color-scheme:dark;
  }
  :host([light]) {--base:rgba(244,242,239,.84); --ink:#242421; --fill:white; --line:#24242128}
  nav,button {border:1px solid var(--line); background:var(--base); backdrop-filter:blur(20px);
    border-radius:30px; padding:4px; box-sizing:border-box; height:44px; align-items:center}
  nav {display:flex; gap:2px; justify-content:space-between}
  a,button {cursor:pointer; color:inherit; justify-content:center; transition:background .22s}
  a {display:flex; gap:7px; align-items:center; text-decoration:none; border-radius:24px;
    height:100%; flex:auto; padding:0 14px; opacity:.78}
  a[aria-current],a:hover,button:hover {background-color:var(--fill); opacity:1}
  :focus-visible {outline:2px solid currentColor; outline-offset:2px}
  svg {width:17px}
  button {display:none; width:44px}
  button svg {width:19px}
  @media(max-width:1080px) {
    :host {left:auto; right:18px; top:18px; transform:none}
    button {display:flex}
    nav {position:absolute; right:0; top:52px; width:166px; height:auto; border-radius:22px;
      display:none; flex-direction:column; background:color-mix(in srgb,var(--base),#17151f 76%);color:white}
    :host([light]) nav {background:#f2f1ef; color:#242421}
    button[aria-expanded=true]+nav {display:flex}
    a {width:100%; gap:14px; justify-content:flex-start; height:44px; padding:0 16px; box-sizing:border-box}
  }
</style>
<button aria-expanded="false" aria-label="Přepnout prostředí" aria-controls="worlds">
${a(`<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>`)}
</button>
<nav id="worlds" aria-label="Prostředí">${e.map(([e,r,i])=>`<a href="${t?`#`:``}${e}"  ${e===n?`aria-current="page"`:``}>${a(i)}${r}</a>`).join(``)}</nav>`,n===`../vlna/`&&r.setAttribute(`light`,``),document.body.prepend(r);var o=i.querySelector(`button`),s=()=>o.getAttribute(`aria-expanded`)===`true`;function c(){o.setAttribute(`aria-expanded`,`false`)}o.onclick=()=>o.setAttribute(`aria-expanded`,String(!s())),i.querySelector(`[aria-current]`)?.addEventListener(`click`,e=>{e.preventDefault(),c()}),document.addEventListener(`pointerdown`,e=>{e.target!==r&&c()}),r.addEventListener(`focusout`,e=>{e.relatedTarget!==r&&c()}),r.addEventListener(`keydown`,e=>{e.key===`Escape`&&s()&&(c(),o.focus())});