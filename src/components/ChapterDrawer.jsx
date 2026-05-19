import { chapters } from '../data/chapters.js';

const MODULES = ['HTML5', 'CSS', 'JavaScript'];

export default function ChapterDrawer({ currentId, completed, onSelect, onClose }) {
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="chapter-drawer">
        <div className="drawer-header">
          <span className="drawer-title">All Chapters</span>
          <button className="drawer-close" onClick={onClose}>×</button>
        </div>
        <div className="drawer-body">
          {MODULES.map(mod => (
            <div key={mod} className="drawer-module">
              <div className="drawer-module-header">{mod}</div>
              {chapters.filter(c => c.module === mod).map(c => (
                <div
                  key={c.id}
                  className={`drawer-chapter-item${c.id === currentId ? ' active' : ''}`}
                  onClick={() => { onSelect(c.id); onClose(); }}
                >
                  <span className="drawer-chapter-num">{c.id}</span>
                  <span className="drawer-chapter-title">{c.title}</span>
                  {completed.includes(c.id) && <span className="drawer-check">✓</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
