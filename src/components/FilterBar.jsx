export default function FilterBar({
  filter,
  onFilterChange,
  sortBy,
  onSortChange,
}) {
  return (
    <section className="card filter-bar" aria-label="Filter and sort tasks">
      <div className="filter-tabs" role="tablist" aria-label="Task status filter">
        <button
          type="button"
          className={`btn filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>

        <button
          type="button"
          className={`btn filter-tab ${filter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>

        <button
          type="button"
          className={`btn filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>

      <div className="sort-group">
        <label htmlFor="sort-select">Sort by:</label>
        <select
          id="sort-select"
          className="select"
          style={{ width: 'auto' }}
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </section>
  );
}