
import { useState, useEffect } from 'react';
import './App.css';

// Header component
function Header() {
  return (
    <header className="header">
      <div>
        <h1>Task Manager</h1>
        <p>Manage your daily activities</p>
      </div>
      <div className="profile">P</div>
    </header>
  );
}

// Summary card component
function SummaryCard({ title, count, color }) {
  return (
    <div className="summary-card">
      <div className={`summary-icon ${color}`}></div>
      <p>{title}</p>
      <h2>{count}</h2>
    </div>
  );
}

// Add task form component
function AddTaskForm({ onAddTask }) {
  const [taskName, setTaskName] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (taskName.trim() === '') {
      setError('Please enter a task name.');
      return;
    }

    onAddTask(taskName.trim());
    setTaskName('');
    setError('');
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={taskName}
        onChange={(event) => {
          setTaskName(event.target.value);
          setError('');
        }}
      />

      <button type="submit">+ Add Task</button>

      {error && <p className="error">{error}</p>}
    </form>
  );
}

// Individual task component
function TaskItem({ task, onToggle }) {
  return (
    <div className="task-item">
      <div className="task-info">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span className={task.completed ? 'completed' : ''}>
          {task.title}
        </span>
      </div>

      <span className={task.completed ? 'status done' : 'status pending'}>
        {task.completed ? 'Completed' : 'Pending'}
      </span>
    </div>
  );
}

// Main App component
function App() {
  const [tasks, setTasks] = useState([]);

  // API loading and error states
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  // Fetch tasks from API
  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);
        setApiError('');

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=5'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch tasks');
        }

        const data = await response.json();

        setTasks(data);

      } catch (error) {
        setApiError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  // Add a new task
  function addTask(title) {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  // Mark task as completed or pending
  function toggleTask(taskId) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Calculate summary values
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="dashboard">
      <Header />

      <main className="main-content">
        <section className="welcome-section">
          <h2>Good morning, Pavithra! 👋</h2>
          <p>Here is your task overview for today.</p>
        </section>

        <section className="summary-section">
          <SummaryCard
            title="Total Tasks"
            count={totalTasks}
            color="blue"
          />

          <SummaryCard
            title="Completed"
            count={completedTasks}
            color="green"
          />

          <SummaryCard
            title="Pending"
            count={pendingTasks}
            color="orange"
          />
        </section>

        <section className="task-section">
          <h2>Add a New Task</h2>
          <AddTaskForm onAddTask={addTask} />
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          {loading ? (
            <p className="empty-message">Loading tasks...</p>
          ) : apiError ? (
            <p className="error">{apiError}</p>
          ) : tasks.length === 0 ? (
            <p className="empty-message">
              No tasks available. Add your first task!
            </p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
