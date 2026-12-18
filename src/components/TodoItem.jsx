function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        <span className="todo-text">{todo.text}</span>
      </label>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="btn-delete"
        aria-label="Hapus tugas"
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;