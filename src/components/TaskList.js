import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onPrint }) {
  // Conditional Rendering
  if (tasks.length === 0) {
    return <p className="empty-msg">No tasks available</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onPrint={onPrint}
        />
      ))}
    </ul>
  );
}

export default TaskList;