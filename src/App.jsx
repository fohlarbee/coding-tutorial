import { useState, useCallback, useRef, useEffect } from 'react';
import { chapters } from './data/chapters.js';
import TopNav from './components/TopNav.jsx';
import LessonPanel from './components/LessonPanel.jsx';
import CodeEditor from './components/CodeEditor.jsx';
import PreviewPane from './components/PreviewPane.jsx';
import ChapterDrawer from './components/ChapterDrawer.jsx';

const STORAGE_KEY = 'completedChapters';

function loadCompleted() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

export default function App() {
  const [currentId, setCurrentId] = useState(1);
  const [completed, setCompleted] = useState(loadCompleted);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [preview, setPreview] = useState({ html: '', css: '', js: '' });
  const [runSignal, setRunSignal] = useState(0);

  const [widths, setWidths] = useState([30, 35, 35]);
  const dragging = useRef(null);
  const containerRef = useRef(null);
  const widthsRef = useRef(widths);

  // Keep widthsRef in sync without re-running resize effect
  useEffect(() => { widthsRef.current = widths; });

  const chapter = chapters.find(c => c.id === currentId) || chapters[0];
  const chapterIndex = chapters.findIndex(c => c.id === currentId);

  const markComplete = useCallback((id) => {
    setCompleted(prev => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const goNext = () => {
    markComplete(currentId);
    if (chapterIndex < chapters.length - 1) setCurrentId(chapters[chapterIndex + 1].id);
  };

  const goPrev = () => {
    if (chapterIndex > 0) setCurrentId(chapters[chapterIndex - 1].id);
  };

  const handleRun = ({ html, css, js }) => {
    setPreview({ html, css, js });
    setRunSignal(s => s + 1);
  };

  // All resize mouse logic lives in one effect — no ref access during render
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onDown = (e) => {
      const handle = e.target.closest('[data-handle]');
      if (!handle) return;
      const handleIdx = parseInt(handle.dataset.handle, 10);
      dragging.current = { handleIdx, startX: e.clientX, startWidths: [...widthsRef.current] };
      e.preventDefault();
    };

    const onMove = (e) => {
      if (!dragging.current) return;
      const { handleIdx, startX, startWidths } = dragging.current;
      const totalW = container.offsetWidth;
      const delta = ((e.clientX - startX) / totalW) * 100;
      const newWidths = [...startWidths];
      newWidths[handleIdx] = Math.max(15, startWidths[handleIdx] + delta);
      newWidths[handleIdx + 1] = Math.max(15, startWidths[handleIdx + 1] - delta);
      setWidths(newWidths);
    };

    const onUp = () => { dragging.current = null; };

    container.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      container.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div className="app">
      <TopNav
        chapter={chapter}
        chapterIndex={chapterIndex}
        total={chapters.length}
        completed={completed}
        onDrawerOpen={() => setDrawerOpen(true)}
      />

      <div className="main-layout" ref={containerRef}>
        <div className="panel" style={{ width: `${widths[0]}%` }}>
          <LessonPanel
            chapter={chapter}
            onPrev={goPrev}
            onNext={goNext}
            hasPrev={chapterIndex > 0}
            hasNext={chapterIndex < chapters.length - 1}
          />
        </div>

        <div className="resize-handle" data-handle="0" />

        <div className="panel" style={{ width: `${widths[1]}%` }}>
          <CodeEditor key={currentId} chapter={chapter} onRun={handleRun} />
        </div>

        <div className="resize-handle" data-handle="1" />

        <div className="panel" style={{ flex: 1 }}>
          <PreviewPane
            html={preview.html}
            css={preview.css}
            js={preview.js}
            runSignal={runSignal}
          />
        </div>
      </div>

      {drawerOpen && (
        <ChapterDrawer
          currentId={currentId}
          completed={completed}
          onSelect={setCurrentId}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </div>
  );
}
