import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filterTag, setFilterTag] = useState('All');
  const [filterDone, setFilterDone] = useState('All');

  // Load tasks from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cyanogen-tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save tasks to localStorage when they change
  useEffect(() => {
    localStorage.setItem('cyanogen-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddOrUpdateTask = (task) => {
    setTasks((prev) => {
      const existingIndex = prev.findIndex((t) => t.id === task.id);
      if (existingIndex !== -1) {
        const updated = [...prev];
        updated[existingIndex] = task;
        return updated;
      }
      return [...prev, task];
    });
    setEditingTask(null);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleToggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const tagMatch = filterTag === 'All' || task.tag === filterTag;
    const doneMatch =
      filterDone === 'All' ||
      (filterDone === 'Done' && task.done) ||
      (filterDone === 'Not Done' && !task.done);
    return tagMatch && doneMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
        Cyanogen Task Manager
      </h1>

      <TaskForm
        onSubmit={handleAddOrUpdateTask}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 my-6">
        {['All', 'Work', 'Personal', 'Urgent'].map((tag) => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition 
              ${filterTag === tag
                ? 'bg-indigo-600 text-white'
                : 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'}`}
          >
            {tag}
          </button>
        ))}

        {['All', 'Done', 'Not Done'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterDone(status)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition 
              ${filterDone === status
                ? 'bg-gray-700 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500 w-full col-span-2">
            No tasks found.
          </p>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => setEditingTask(task)}
              onDelete={() => handleDelete(task.id)}
              onToggleDone={() => handleToggleDone(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

