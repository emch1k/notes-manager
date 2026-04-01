import React from 'react';

function NoteList({ notes, onDelete, onToggleDone, onEdit }) {
  if (notes.length === 0) {
    return (
      <section className="card list-card">
        <p className="empty-message">Заметок не найдено.</p>
      </section>
    );
  }

  return (
    <section className="card list-card">
      <div className="note-list">
        {notes.map((note) => (
          <div key={note.id} className={`note-item ${note.done ? 'done' : ''}`}>
            <div className="note-top">
              <div>
                <span className="badge">{note.category}</span>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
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

            <div className="note-actions">
              <button type="button" onClick={() => onEdit(note)}>
                Редактировать
              </button>
              <button
                type="button"
                className="danger"
                onClick={() => onDelete(note.id)}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default NoteList;