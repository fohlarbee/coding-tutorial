import { useMemo } from 'react';
import { marked } from 'marked';

export default function LessonPanel({ chapter, onPrev, onNext, hasPrev, hasNext }) {
  const theoryHtml = useMemo(() => marked.parse(chapter.theory || ''), [chapter.theory]);

  return (
    <div className="lesson-panel panel">
      <div
        className="lesson-content"
        dangerouslySetInnerHTML={{ __html: theoryHtml }}
      />

      {chapter.exercise && (
        <div className="exercise-box">
          <div className="exercise-label">Exercise</div>
          <div className="exercise-text">{chapter.exercise}</div>
        </div>
      )}

      <div className="lesson-nav">
        <button onClick={onPrev} disabled={!hasPrev}>← Prev</button>
        <button className="btn-next" onClick={onNext} disabled={!hasNext}>
          {hasNext ? 'Next →' : 'Done ✓'}
        </button>
      </div>
    </div>
  );
}
