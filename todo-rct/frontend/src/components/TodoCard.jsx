export default function TodoCard({ todo, onEdit, onDelete, onToggle }) {
  const statusColor =
    todo.status === 'completed'
      ? 'bg-green-100 text-green-700'
      : 'bg-yellow-100 text-yellow-700';

  return (
    <div className="bg-surface rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow transition">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-800">{todo.title}</h3>
          {todo.description && (
            <p className="text-sm text-textMuted mt-1">{todo.description}</p>
          )}
        </div>
        <span className={`text-xs px-2 py-1 rounded ${statusColor}`}>
          {todo.status}
        </span>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <button
          onClick={() => onToggle(todo._id, todo.status === 'completed' ? 'pending' : 'completed')}
          className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200"
        >
          {todo.status === 'completed' ? 'Mark pending' : 'Mark complete'}
        </button>

        <button
          onClick={() => onEdit(todo)}
          className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(todo._id)}
          className="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}