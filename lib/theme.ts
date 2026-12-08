/**
 * Day / Night theme.
 *
 * The active theme lives in the `data-theme` attribute of <html>, which the
 * inline script (see `themeBootScript`) sets before first paint. React reads it
 * through `useSyncExternalStore`, so there is never a hydration mismatch.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "rgp-theme";

/**
 * Runs synchronously in <head> before the page is painted:
 *  1. applies the saved theme, or the system preference for first-time visitors;
 *  2. enables scroll-reveal animations only when JavaScript, IntersectionObserver
 *     and full motion are available (`data-motion`), so content is never hidden
 *     for anyone else. Elements are revealed with the Web Animations API, which
 *     does not change any attribute React manages.
 */
export const themeBootScript = `(function(){
var d=document.documentElement,t=null;
try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}
if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
d.setAttribute("data-theme",t);
if(!("IntersectionObserver" in window)||!("MutationObserver" in window)||!d.animate)return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.setAttribute("data-motion","");
var K=[{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],E="cubic-bezier(.22,1,.36,1)";
var seen=new WeakSet(),done=new WeakSet();
function show(el,delay){el.animate(K,{duration:560,delay:delay||0,easing:E,fill:"both"})}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);done.add(el);
if(el.hasAttribute("data-reveal-stagger")){for(var i=0;i<el.children.length;i++)show(el.children[i],Math.min(i,8)*70)}else show(el)})},{rootMargin:"0px 0px -6% 0px",threshold:0.06});
function watch(el){if(!seen.has(el)){seen.add(el);io.observe(el)}}
var S="[data-reveal],[data-reveal-stagger]";
function scan(n){if(n.nodeType!==1)return;var p=n.parentElement;
if(p&&done.has(p)&&p.hasAttribute("data-reveal-stagger")){show(n)}
if(n.matches(S))watch(n);var l=n.querySelectorAll(S);for(var i=0;i<l.length;i++)watch(l[i])}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)scan(a[j])}}).observe(d,{childList:true,subtree:true});
scan(d);
})();`;

export function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Applies a theme to <html>; colours cross-fade briefly unless motion is reduced. */
export function applyTheme(theme: Theme, { animate = false } = {}) {
  const root = document.documentElement;
  if (root.getAttribute("data-theme") === theme) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animate && !reduce) {
    root.setAttribute("data-theme-switching", "");
    window.setTimeout(() => root.removeAttribute("data-theme-switching"), 320);
  }
  root.setAttribute("data-theme", theme);
}

export function setTheme(theme: Theme) {
  applyTheme(theme, { animate: true });
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

/** Subscribes to theme changes on <html>, in other tabs and in the system setting. */
export function subscribeTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    applyTheme(readStoredTheme() ?? systemTheme());
  };
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = () => {
    // Follow the system only until the visitor has made their own choice.
    if (!readStoredTheme()) applyTheme(systemTheme(), { animate: true });
  };

  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onSystemChange);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSystemChange);
  };
}
