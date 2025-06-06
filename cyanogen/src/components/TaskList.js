import React from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, onEdit, onDelete, onToggleDone }) {
  if (tasks.length === 0) {
    return (
      <p className="mt-10 text-center text-gray-500 italic">
        No tasks to display. 
      </p>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={() => onEdit(task)}
          onDelete={() => onDelete(task.id)}
          onToggleDone={() => onToggleDone(task.id)}
        />
      ))}
    </div>
  );
}
