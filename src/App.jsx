import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import './styles.css';

const TASKS_KEY = 'tasks_v1';
const THEME_KEY = 'theme_v1';

const PRIORITY_RANK = {
  high: 3,
  medium: 2,
  low: 1,
};

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(TASKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(THEME_KEY) === 'dark';
  });

  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate' | 'priority'
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  function handleSaveTask(formData) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((item) =>
          item.id === editingTask.id ? { ...item, ...formData } : item
        )
      );
      setEditingTask(null);
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      completed: false,
      createdAt: Date.now(),
      ...formData,
    };

    setTasks((prev) => [newTask, ...prev]);
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((item) => item.id !== id));
    if (editingTask && editingTask.id === id) {
      setEditingTask(null);
    }
  }

  const visibleTasks = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .filter((task) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
      }
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });

  return (
    <div className="app-container">
      <Header
        totalCount={tasks.length}
        completedCount={tasks.filter((t) => t.completed).length}
        search={search}
        onSearchChange={setSearch}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="main-stack">
        <TaskForm
          onSave={handleSaveTask}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <TaskList
          tasks={visibleTasks}
          hasAnyTasks={tasks.length > 0}
          onToggle={handleToggleTask}
          onEdit={setEditingTask}
          onDelete={handleDeleteTask}
          onReorder={setTasks}
        />
      </main>
    </div>
  );
}