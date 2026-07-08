import { useState, useEffect } from 'react';
import  TodoCard  from '../components/TodoCard';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from '../services/api';

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getTodos();
      setTodos(res.data.todos || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await createTodo({ title, description: description || '' });
      setTodos([res.data.todo, ...todos]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create todo');
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingTodo || !title.trim()) return;
    try {
      const res = await updateTodo(editingTodo._id, {
        title,
        description: description || '',
      });
      setTodos(todos.map((t) => (t._id === editingTodo._id ? res.data.todo : t)));
      setEditingTodo(null);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete todo');
    }
  };

  // Use updateTodo for status as well (or add updateTodoStatus in api.js if your backend has a special endpoint)
  const handleToggleStatus = async (id, newStatus) => {
    try {
      const res = await updateTodo(id, { status: newStatus });
      setTodos(todos.map((t) => (t._id === id ? res.data.todo : t)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update todo status');
    }
  };

  const startEdit = (todo) => {
    setEditingTodo(todo);
    setTitle(todo.title);
    setDescription(todo.description || '');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-gray-900">Your Todos</h2>

      {error && (
        <div className="mt-4 text-sm text-red-600 bg-red-50 p-2 rounded">
          {error}
        </div>
      )}

      <form
        onSubmit={editingTodo ? handleUpdate : handleCreate}
        className="mt-6 bg-surface rounded-lg border border-gray-200 p-4 shadow-sm"
      >
        <div className="mb-3">
          <label className="block text-sm text-gray-700">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-700">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="rounded-md bg-primary text-white px-4 py-2 hover:bg-primaryHover"
          >
            {editingTodo ? 'Update Todo' : 'Add Todo'}
          </button>

          {editingTodo && (
            <button
              type="button"
              onClick={() => {
                setEditingTodo(null);
                setTitle('');
                setDescription('');
              }}
              className="rounded-md border border-gray-300 text-gray-700 px-3 py-2 hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="mt-8">
        {loading ? (
          <div className="text-textMuted">Loading todos...</div>
        ) : todos.length === 0 ? (
          <div className="text-textMuted">
            No todos yet. Add one above to get started.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {todos.map((todo) => (
              <TodoCard
                key={todo._id}
                todo={todo}
                onEdit={startEdit}
                onDelete={handleDelete}
                onToggle={handleToggleStatus}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}