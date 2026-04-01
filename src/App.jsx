import React, { useMemo, useState } from 'react';
import NoteForm from './components/NoteForm';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import NoteList from './components/NoteList';
import './styles.css';

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Подготовить проект',
      text: 'Сделать React-приложение для мини-проекта.',
      category: 'Учёба',
      done: false,
    },
    {
      id: 2,
      title: 'Купить продукты',
      text: 'Молоко, хлеб, яблоки.',
      category: 'Личное',
      done: true,
    },
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingNote, setEditingNote] = useState(null);

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const updateNote = (updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id ? updatedNote : note
      )
    );
    setEditingNote(null);
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    if (editingNote && editingNote.id === id) {
      setEditingNote(null);
    }
  };

  const toggleDone = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, done: !note.done } : note
      )
    );
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(search.toLowerCase()) ||
        note.text.toLowerCase().includes(search.toLowerCase()) ||
        note.category.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === 'all' ||
        (filter === 'active' && !note.done) ||
        (filter === 'done' && note.done);

      return matchesSearch && matchesFilter;
    });
  }, [notes, search, filter]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Менеджер заметок</h1>
        <p>Добавляй, редактируй, удаляй и ищи заметки.</p>
      </header>

      <div className="top-grid">
        <NoteForm
          onAddNote={addNote}
          onUpdateNote={updateNote}
          editingNote={editingNote}
          onCancelEdit={() => setEditingNote(null)}
        />

        <div className="side-panel">
          <SearchBar search={search} onSearchChange={setSearch} />
          <FilterBar filter={filter} onFilterChange={setFilter} />
        </div>
      </div>

      <NoteList
        notes={filteredNotes}
        onDelete={deleteNote}
        onToggleDone={toggleDone}
        onEdit={setEditingNote}
      />
    </div>
  );
}

export default App;