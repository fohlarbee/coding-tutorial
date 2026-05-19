import { useEffect, useRef, useState } from 'react';

export default function PreviewPane({ html, css, js, runSignal }) {
  const iframeRef = useRef(null);
  const paneRef = useRef(null);
  const [messages, setMessages] = useState([]);

  // Flash the pane border by toggling a CSS class directly on the DOM node —
  // no React state needed, avoids the setState-in-effect lint rule.
  useEffect(() => {
    if (runSignal === 0 || !paneRef.current) return;
    const el = paneRef.current;
    el.classList.remove('preview-flash');
    void el.offsetHeight; // force reflow so removing+re-adding restarts the animation
    el.classList.add('preview-flash');
    const t = setTimeout(() => el.classList.remove('preview-flash'), 800);
    return () => clearTimeout(t);
  }, [runSignal]);

  useEffect(() => {
    const handler = (e) => {
      if (e.data && e.data.__console) {
        setMessages(prev => [...prev, { type: e.data.type, text: e.data.args.join(' ') }]);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  useEffect(() => {
    if (!iframeRef.current) return;

    const consoleBridge = [
      '<script>',
      '(function(){',
      '  var orig={log:console.log,error:console.error,warn:console.warn};',
      "  ['log','error','warn'].forEach(function(t){",
      '    console[t]=function(){',
      '      var args=Array.prototype.slice.call(arguments).map(function(a){',
      '        return typeof a==="object"?JSON.stringify(a):String(a);',
      '      });',
      "      window.parent.postMessage({__console:true,type:t,args:args},'*');",
      '      orig[t].apply(console,arguments);',
      '    };',
      '  });',
      "  window.addEventListener('error',function(e){",
      "    window.parent.postMessage({__console:true,type:'error',args:[e.message]},'*');",
      '  });',
      '})();',
      '<' + '/script>',
    ].join('\n');

    const doc = `<!DOCTYPE html><html><head><style>${css}</style></head><body>${html}${consoleBridge}<script>${js}<` + `/script></body></html>`;
    iframeRef.current.srcdoc = doc;
    setMessages([]);
  }, [runSignal, html, css, js]);

  return (
    <div className="preview-pane panel" ref={paneRef}>
      <div className="preview-header">Live Preview</div>
      <div className="preview-iframe-wrap">
        <iframe ref={iframeRef} sandbox="allow-scripts" title="preview" />
      </div>
      <div className="console-panel">
        <div className="console-header">
          <span>Console</span>
          <button className="console-clear" onClick={() => setMessages([])}>Clear</button>
        </div>
        <div className="console-messages">
          {messages.map((m, i) => (
            <div key={i} className={`console-message ${m.type}`}>{m.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
