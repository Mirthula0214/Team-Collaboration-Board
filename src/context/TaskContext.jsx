import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialTasks } from '../data/initialTasks';

const TaskContext = createContext();

const STORAGE_KEY = 'team_collaboration_board_tasks_v1';

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialTasks;
    } catch (e) {
      console.error('Error loading tasks from localStorage', e);
      return initialTasks;
    }
  });

  const [toast, setToast] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Error saving tasks to localStorage', e);
    }
  }, [tasks]);

  const showToast = (message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const addTask = (newTaskData) => {
    const newTask = {
      ...newTaskData,
      id: `TASK-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString().split('T')[0],
      subtasks: newTaskData.subtasks || []
    };
    setTasks(prev => [newTask, ...prev]);
    showToast(`Task "${newTask.title}" created successfully!`, 'success');
    return newTask.id;
  };

  const updateTask = (id, updatedFields) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updatedFields } : t))
    );
    showToast(`Task updated successfully!`, 'success');
  };

  const deleteTask = (id) => {
    const taskToDelete = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    showToast(`Task "${taskToDelete?.title || id}" deleted`, 'warning');
  };

  const updateTaskStatus = (id, newStatus) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, status: newStatus } : t))
    );
    showToast(`Status updated to "${newStatus}"`, 'info');
  };

  const toggleSubtask = (taskId, subtaskId) => {
    setTasks(prev =>
      prev.map(task => {
        if (task.id === taskId) {
          const updatedSubtasks = (task.subtasks || []).map(st =>
            st.id === subtaskId ? { ...st, completed: !st.completed } : st
          );
          return { ...task, subtasks: updatedSubtasks };
        }
        return task;
      })
    );
  };

  const resetData = () => {
    setTasks(initialTasks);
    showToast('Reset board to default sample data', 'info');
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `team_collaboration_board_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Board data exported as JSON file', 'success');
  };

  const importJSON = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed)) {
        setTasks(parsed);
        showToast('Successfully imported project data!', 'success');
      } else {
        showToast('Invalid JSON structure. Array of tasks expected.', 'error');
      }
    } catch (err) {
      showToast('Failed to parse JSON file', 'error');
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        toast,
        showToast,
        addTask,
        updateTask,
        deleteTask,
        updateTaskStatus,
        toggleSubtask,
        resetData,
        exportJSON,
        importJSON
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
};
