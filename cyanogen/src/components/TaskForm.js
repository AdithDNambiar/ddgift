import React, { useState, useEffect } from 'react';

const defaultTask = {
  title: '',
  description: '',
  dueDate: '',
  tag: 'Work',
};

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [task, setTask] = useState(defaultTask);

  useEffect(() => {
    if (editingTask) setTask(editingTask);
    else setTask(defaultTask);
  }, [editingTask]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.title.trim()) return;
    onSubmit({ ...task, id: task.id || Date.now(), done: task.done || false });
    setTask(defaultTask);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow border max-w-xl mx-auto space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h2>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          name="title"
          value={task.title}
          onChange={handleChange}
          required
          className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={task.dueDate}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">Tag</label>
          <select
            name="tag"
            value={task.tag}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option>Work</option>
            <option>Personal</option>
            <option>Urgent</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          {editingTask ? 'Update Task' : 'Add Task'}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
