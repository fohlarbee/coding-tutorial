export default function TopNav({ chapter, chapterIndex, total, completed, onDrawerOpen }) {
  const pct = Math.round((completed.length / total) * 100);

  return (
    <nav className="top-nav">
      <span className="nav-logo">{'</>'} WebDev Tutor</span>

      <div className="nav-chapter-info">
        <span className="nav-chapter-label">
          Chapter {chapterIndex + 1} / {total} — {chapter.title}
        </span>
        <div className="nav-progress-bar">
          <div className="nav-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="nav-dots">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`nav-dot${completed.includes(i + 1) ? ' completed' : ''}${i === chapterIndex ? ' current' : ''}`}
            title={`Chapter ${i + 1}`}
          />
        ))}
      </div>

      <button className="nav-drawer-btn" onClick={onDrawerOpen}>
        ☰ Chapters
      </button>
    </nav>
  );
}
