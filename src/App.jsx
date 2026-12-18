import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Belajar komponen dan props di React', completed: true },
    { id: 2, text: 'Mengerjakan tugas praktikum 11', completed: false },
  ]);
  const [filter, setFilter] = useState('semua'); // 'semua' | 'aktif' | 'selesai'

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed;
    if (filter === 'selesai') return todo.completed;
    return true;
  });

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="app-header">
          <h1>To-Do List</h1>
          <p className="stats">
            Total: <strong>{totalCount}</strong> tugas &bull; Selesai:{' '}
            <strong>{completedCount}</strong>
          </p>
        </header>

        <TodoForm onAddTodo={addTodo} />

        {/* Bonus: Filter Semua / Aktif / Selesai */}
        <div className="filter-group">
          <button
            className={`filter-btn ${filter === 'semua' ? 'active' : ''}`}
            onClick={() => setFilter('semua')}
          >
            Semua
          </button>
          <button
            className={`filter-btn ${filter === 'aktif' ? 'active' : ''}`}
            onClick={() => setFilter('aktif')}
          >
            Aktif
          </button>
          <button
            className={`filter-btn ${filter === 'selesai' ? 'active' : ''}`}
            onClick={() => setFilter('selesai')}
          >
            Selesai
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;