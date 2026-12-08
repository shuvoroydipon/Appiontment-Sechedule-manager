import React, { useEffect } from 'react';

// Fixed sticker size for label / sticker printers: 100 × 50 mm.
// The @page size is set to this so the print dialog prints one sticker
// per page at exactly this size.
const STICKER_WIDTH = '100mm';
const STICKER_HEIGHT = '50mm';

// Rendered only for printing: on screen it is hidden, in @media print
// the app is hidden and only these stickers are printed.
function StickerPrint({ tasks }) {
  useEffect(() => {
    let style = document.getElementById('sticker-page-size');
    if (!style) {
      style = document.createElement('style');
      style.id = 'sticker-page-size';
      document.head.appendChild(style);
    }
    style.textContent = `@page { size: ${STICKER_WIDTH} ${STICKER_HEIGHT}; margin: 0; }`;
  }, []);

  return (
    <div className="sticker-sheet" aria-hidden="true">
      {tasks.length === 0 && (
        <div className="sticker">
          <span className="sticker-title">No tasks to print</span>
        </div>
      )}
      {tasks.map((task) => (
        <div
          key={task.id}
          className="sticker"
          style={{ width: STICKER_WIDTH, height: STICKER_HEIGHT }}
        >
          <span className="sticker-title">{task.title}</span>
          <span className="sticker-status">
            {task.completed ? '✓ Done' : '○ Pending'}
          </span>
          <span className="sticker-date">
            {task.created_at
              ? new Date(task.created_at).toLocaleDateString()
              : 'Student Task Manager'}
          </span>
        </div>
      ))}
    </div>
  );
}

export default StickerPrint;
