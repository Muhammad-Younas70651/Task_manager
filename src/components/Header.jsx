export default function Header({
  totalCount,
  completedCount,
  search,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
}) {
  return (
    <header className="header-card card">
      <div className="header-top">
        <div>
          <h1>Task Manager</h1>
          <p className="muted-text">
            {completedCount} of {totalCount} completed
          </p>
        </div>

        <button
          type="button"
          className="btn"
          onClick={onToggleDarkMode}
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <div className="search-row">
        <input
          type="search"
          className="input"
          placeholder="Search tasks by title or description..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </header>
  );
}