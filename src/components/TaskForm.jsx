import { useState, useEffect } from 'react';

const EMPTY_FORM = {
  title: '',
  description: '',
  dueDate: '',
  priority: 'medium',
};

export default function TaskForm({ onSave, editingTask, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        dueDate: editingTask.dueDate || '',
        priority: editingTask.priority || 'medium',
      });
      setError('');
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingTask]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = form.title.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title.');
      return;
    }

    onSave({
      ...form,
      title: trimmedTitle,
      description: form.description.trim(),
    });

    if (!editingTask) {
      setForm(EMPTY_FORM);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h2>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            className="input"
            placeholder="e.g., Finish project README"
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            className="textarea"
            placeholder="Optional details..."
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-row-two">
          <div className="field">
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className="input"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              className="select"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <p className="muted-text" style={{ color: 'var(--danger)', marginTop: '8px' }}>
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTask ? 'Save Changes' : 'Add Task'}
        </button>

        {editingTask && (
          <button type="button" className="btn" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}