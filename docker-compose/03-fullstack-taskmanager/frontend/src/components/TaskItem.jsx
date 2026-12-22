import React from 'react';

export default function TaskItem({ task, onToggleComplete, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  const handleToggle = async () => {
    const updatedTask = {
      ...task,
      isCompleted: !task.isCompleted
    };
    await onToggleComplete(task.id, updatedTask);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(task.id);
    }
  };

  return (
    <div className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
      <div className="task-content">
        <h3 className="task-title">{task.title}</h3>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        <span className="task-date">Created: {formatDate(task.createdAt)}</span>
      </div>
      <div className="task-actions">
        <button
          onClick={handleToggle}
          className={`btn ${task.isCompleted ? 'btn-primary' : 'btn-success'}`}
        >
          {task.isCompleted ? 'Undo' : 'Complete'}
        </button>
        <button onClick={handleDelete} className="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}
