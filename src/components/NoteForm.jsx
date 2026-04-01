import React, { useEffect, useState } from 'react';

function NoteForm({ onAddNote, onUpdateNote, editingNote, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Учёба');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setText(editingNote.text);
      setCategory(editingNote.category);
    } else {
      setTitle('');
      setText('');
      setCategory('Учёба');
    }
  }, [editingNote]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !text.trim()) {
      return;
    }

    const noteData = {
      title: title.trim(),
      text: text.trim(),
      category,
      done: editingNote ? editingNote.done : false,
    };

    if (editingNote) {
      onUpdateNote({ ...noteData, id: editingNote.id });
    } else {
      onAddNote(noteData);
    }

    setTitle('');
    setText('');
    setCategory('Учёба');
  };

  return (
    <section className="card form-card">
      <h2>{editingNote ? 'Редактировать заметку' : 'Добавить заметку'}</h2>

      <form onSubmit={handleSubmit} className="note-form">
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <textarea
          rows="4"
          placeholder="Текст заметки"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Учёба">Учёба</option>
          <option value="Работа">Работа</option>
          <option value="Личное">Личное</option>
          <option value="Идеи">Идеи</option>
        </select>

        <div className="form-actions">
          <button type="submit">
            {editingNote ? 'Сохранить изменения' : 'Добавить'}
          </button>

          {editingNote && (
            <button type="button" className="secondary" onClick={onCancelEdit}>
              Отмена
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default NoteForm;
