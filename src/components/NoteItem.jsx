import React from 'react';

function NoteItem({ note, onDelete, onToggleDone, onEdit }) {
  return (
    <article className={`note-item ${note.done ? 'done' : ''}`}>
      <div className="note-top">
        <div>
          <span className="badge">{note.category}</span>
          <h3>{note.title}</h3>
        </div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={note.done}
            onChange={() => onToggleDone(note.id)}
          />
          Выполнено
        </label>
      </div>

      <p>{note.text}</p>

      <div className="note-actions">
        <button className="secondary" onClick={() => onEdit(note)}>
          Изменить
        </button>
        <button className="danger" onClick={() => onDelete(note.id)}>
          Удалить
        </button>
      </div>
    </article>
  );
}

export default NoteItem;
