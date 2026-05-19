import { useState } from 'react';
import Editor from '@monaco-editor/react';

const TABS = ['HTML', 'CSS', 'JS'];
const LANG = { HTML: 'html', CSS: 'css', JS: 'javascript' };

export default function CodeEditor({ chapter, onRun }) {
  const [activeTab, setActiveTab] = useState('HTML');
  const [code, setCode] = useState({
    HTML: chapter.starterCode.html,
    CSS: chapter.starterCode.css,
    JS: chapter.starterCode.js,
  });
  const [showSolution, setShowSolution] = useState(false);
  const [ran, setRan] = useState(false);

  const handleChange = (val) => {
    setCode(prev => ({ ...prev, [activeTab]: val ?? '' }));
  };

  const handleRun = () => {
    onRun({ html: code.HTML, css: code.CSS, js: code.JS });
    setRan(true);
    setTimeout(() => setRan(false), 1500);
  };

  const handleReset = () => {
    const sc = chapter.starterCode;
    setCode({ HTML: sc.html, CSS: sc.css, JS: sc.js });
    setShowSolution(false);
  };

  const handleSolution = () => {
    const sol = chapter.solution;
    setCode({ HTML: sol.html, CSS: sol.css, JS: sol.js });
    setShowSolution(true);
  };

  return (
    <div className="code-editor panel">
      <div className="editor-tabs">
        {TABS.map(tab => (
          <div
            key={tab}
            className={`editor-tab${activeTab === tab ? ' active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      <div className="editor-monaco">
        <Editor
          key={`${chapter.id}-${activeTab}`}
          height="100%"
          language={LANG[activeTab]}
          value={code[activeTab]}
          theme="vs-dark"
          onChange={handleChange}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 2,
          }}
        />
      </div>

      <div className="editor-toolbar">
        <button className={`btn-run${ran ? ' btn-ran' : ''}`} onClick={handleRun}>
          {ran ? '✓ Ran!' : '▶ Run'}
        </button>
        <button className="btn-reset" onClick={handleReset}>↺ Reset</button>
        {chapter.solution && (
          <button className="btn-solution" onClick={handleSolution}>
            {showSolution ? '✓ Solution shown' : '💡 Show Solution'}
          </button>
        )}
      </div>
    </div>
  );
}
