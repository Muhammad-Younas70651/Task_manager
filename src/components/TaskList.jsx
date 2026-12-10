import { useState } from 'react';

function formatDate(dateStr) {
  if (!dateStr) return 'No due date';
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TaskList({
  tasks,
  hasAnyTasks,
  onToggle,
  onEdit,
  onDelete,
  onReorder,
}) {
  const [draggedId, setDraggedId] = useState(null);

  if (tasks.length === 0) {
    return (
      <div className="card empty-state">
        {hasAnyTasks ? (
          <p>No tasks match your current filter or search.</p>
        ) : (
          <p>No tasks yet. Add one above to get started!</p>
        )}
      </div>
    );
  }

  function handleDragStart(id) {
    setDraggedId(id);
  }

  function handleDropOn(targetId) {
    if (!draggedId || draggedId === targetId) return;

    onReorder((prev) => {
      const updated = [...prev];
      const fromIndex = updated.findIndex((t) => t.id === draggedId);
      const toIndex = updated.findIndex((t) => t.id === targetId);
      if (fromIndex === -1 || toIndex === -1) return prev;

      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated;
    });

    setDraggedId(null);
  }

  return (
    <div className="task-list">
      {tasks.map((task) => {
        const priorityClass = `badge badge-${task.priority || 'medium'}`;

        return (
          <article
            key={task.id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
            draggable
            onDragStart={() => handleDragStart(task.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDropOn(task.id)}
          >
            <div className="task-item-main">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={Boolean(task.completed)}
                onChange={() => onToggle(task.id)}
                aria-label={`Mark "${task.title}" as completed`}
              />

              <div className="task-content">
                <h3 className="task-title">{task.title}</h3>
                {task.description && (
                  <p className="task-desc">{task.description}</p>
                )}

                <div className="task-meta">
                  <span className={priorityClass}>{task.priority}</span>
                  <span>Due: {formatDate(task.dueDate)}</span>
                </div>
              </div>
            </div>

            <div className="task-actions">
              <button
                type="button"
                className="btn"
                onClick={() => onEdit(task)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}