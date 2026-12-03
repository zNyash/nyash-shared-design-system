/**
 * The inline script that applies a device's saved theme before the page draws. Paste its output in
 * a `<script>` in `app.html`'s `<head>`. It holds no theme logic (the store saves the final variables),
 * so it never needs to change when themes do.
 */
export function themeScript(key: string): string {
	return `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(key)}));if(!s||typeof s.vars!=='object'||!s.vars)return;var r=document.documentElement;for(var k in s.vars)if(k.slice(0,2)==='--')r.style.setProperty(k,String(s.vars[k]));}catch(e){}})();`;
}
