import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import { TaskForm } from '../components/TaskForm';

export const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, addTask, updateTask } = useTaskContext();

  const isEditing = Boolean(id);
  const existingTask = isEditing ? tasks.find(t => t.id === id) : null;

  const handleSubmit = (formData) => {
    if (isEditing) {
      updateTask(id, formData);
      navigate(`/tasks/${id}`);
    } else {
      const newId = addTask(formData);
      navigate(`/tasks/${newId}`);
    }
  };

  return (
    <div className="py-4">
      <TaskForm
        title={isEditing ? `Edit Task (${id})` : 'Create New Group Task'}
        initialValues={existingTask}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
