import { words as w } from '@/strings/site/workbench';
export function Play({ html, css, js }: { html: string; css: string; js: string }) {
  const source =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'\"><style>body{background:white;color:#162238;padding:1rem}" +
    css +
    '</style><pre id="log"></pre><script>const log=document.querySelector("pre");console.log=console.warn=console.error=(...args)=>log.textContent+=args.join(" ")+"\\n";window.onerror=m=>console.log(m)</script>' +
    html +
    '<script>' +
    js.replace(/<\/script/gi, '<\\/script') +
    '</script>';
  return (
    <iframe
      title={w.preview}
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
      srcDoc={source}
      className="h-96 w-full bg-white"
    />
  );
}
