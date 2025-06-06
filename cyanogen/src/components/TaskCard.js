import React from 'react';

const tagColors = {
  Work: 'bg-blue-100 text-blue-800',
  Personal: 'bg-green-100 text-green-800',
  Urgent: 'bg-red-100 text-red-800',
};

export default function TaskCard({ task, onEdit, onDelete, onToggleDone }) {
  return (
    <div
      className={`bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition ${
        task.done ? 'opacity-60 line-through' : ''
      }`}
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-600 text-xl leading-none"
          title="Delete task"
        >
          &times;
        </button>
      </div>

      <p className="mt-2 text-sm text-gray-700">{task.description || '-'}</p>

      <div className="mt-4 flex justify-between items-center text-xs">
        <span
          className={`px-2 py-0.5 rounded-full font-medium ${tagColors[task.tag] || 'bg-gray-100 text-gray-800'}`}
        >
          {task.tag}
        </span>
        <span className="text-gray-500">{task.dueDate ? `Due: ${task.dueDate}` : 'No due date'}</span>
      </div>

      <div className="mt-4 flex justify-between items-center">
        <label className="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={task.done}
            onChange={onToggleDone}
            className="w-5 h-5 text-indigo-600"
          />
          Done
        </label>

        <button
          onClick={onEdit}
          className="text-indigo-600 hover:underline text-sm font-medium"
        >
          Edit
        </button>
      </div>
    </div>
  );
}
