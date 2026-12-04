/**
 * The inline script that applies a device's saved theme before the page draws. Paste its output in
 * a `<script>` in `app.html`'s `<head>`. It holds no theme logic (the store saves the final variables),
 * so it never needs to change when themes do.
 */
export declare function themeScript(key: string): string;
