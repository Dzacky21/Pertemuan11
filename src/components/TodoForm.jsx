import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') {
      setError('Tugas tidak boleh kosong!');
      return;
    }

    onAddTodo(text.trim());
    setText('');
    setError('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder="Tulis tugas baru..."
          className="todo-input"
        />
        <button type="submit" className="btn-add">
          Tambah
        </button>
      </div>
      {/* Conditional rendering 1: pesan error validasi */}
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}

export default TodoForm;