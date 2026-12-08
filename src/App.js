import React, { useEffect, useState } from 'react';
import './App.css';
import Card from './components/Card';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import StickerPrint from './components/StickerPrint';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTaskApi,
} from './api';

// Shown only when the Django backend is not reachable,
// so the app still works locally instead of showing a blank page.
const FALLBACK_TASKS = [
  { id: 1, title: 'Learn React Basics', completed: true },
  { id: 2, title: 'Build a Task Manager', completed: false },
];

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [backendDown, setBackendDown] = useState(false);
  // The task being printed as a sticker (null = nothing to print)
  const [printTask, setPrintTask] = useState(null);

  // Open the print dialog once the sticker for printTask has rendered
  useEffect(() => {
    if (!printTask) return;
    const timer = setTimeout(() => window.print(), 100);
    return () => clearTimeout(timer);
  }, [printTask]);

  // Load tasks from the Django backend on first render
  useEffect(() => {
    getTasks()
      .then((data) => {
        setTasks(data);
        setBackendDown(false);
      })
      .catch(() => {
        setTasks(FALLBACK_TASKS);
        setBackendDown(true);
      })
      .finally(() => setLoading(false));
  }, []);

  // Add Task (Django API, or local-only when the backend is down)
  const addTask = async (title) => {
    if (backendDown) {
      setTasks([...tasks, { id: Date.now(), title, completed: false }]);
      return;
    }
    try {
      const newTask = await createTask(title);
      setTasks([...tasks, newTask]);
    } catch {
      setTasks([...tasks, { id: Date.now(), title, completed: false }]);
      setBackendDown(true);
    }
  };

  // Toggle Complete
  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const updated = { ...task, completed: !task.completed };
    setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    if (!backendDown) {
      try {
        await updateTask(id, { completed: updated.completed });
      } catch {
        setBackendDown(true);
      }
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (!backendDown) {
      try {
        await deleteTaskApi(id);
      } catch {
        setBackendDown(true);
      }
    }
  };

  // Filter Logic
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
      <div className="app">
        <h1>📚 Appiontment Sechedule-manager</h1>

        {backendDown && (
          <p className="backend-warning">
            ⚠️ Backend connect hoy nai (Django server cholche na?) — task
            gulo ekhon shudhu ei browser e save hocche. Backend chalate
            README er Backend step dekho.
          </p>
        )}

        {/* Add Task Form (with voice input) */}
        <Card>
          <TaskForm onAddTask={addTask} />
        </Card>

        {/* Statistics */}
        <Card>
          <TaskStats total={tasks.length} completed={completedCount} />
        </Card>

        {/* Filter Buttons */}
        <div className="filters">
          {['all', 'completed', 'pending'].map((f) => (
            <button
              key={f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Task List */}
        {loading ? (
          <p className="empty-msg">Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onPrint={setPrintTask}
          />
        )}
      </div>

      {/* Hidden on screen — only printed, one sticker per page */}
      <StickerPrint tasks={printTask ? [printTask] : []} />
    </>
  );
}

export default App;
