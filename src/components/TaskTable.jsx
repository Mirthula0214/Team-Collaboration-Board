import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit, Trash2 } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export const TaskTable = ({ tasks, onDelete }) => {
  const { updateTaskStatus } = useTaskContext();

  const priorityBadge = (priority) => {
    const styles = {
      High: 'bg-rose-100 text-rose-700',
      Medium: 'bg-amber-100 text-amber-700',
      Low: 'bg-slate-100 text-slate-700'
    };
    return (
      <span className={`px-2 py-0.5 text-xs font-semibold rounded-md ${styles[priority] || styles.Low}`}>
        {priority}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3.5 px-4">Task Code</th>
              <th className="py-3.5 px-4">Title & Category</th>
              <th className="py-3.5 px-4">Assignee</th>
              <th className="py-3.5 px-4">Priority</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Due Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-4 font-mono text-xs font-bold text-slate-500">
                  {task.id}
                </td>
                <td className="py-3.5 px-4">
                  <Link to={`/tasks/${task.id}`} className="font-semibold text-slate-800 hover:text-indigo-600">
                    {task.title}
                  </Link>
                  {task.category && (
                    <span className="ml-2 text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                      {task.category}
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-slate-700 font-medium">
                  {task.assignee}
                </td>
                <td className="py-3.5 px-4">
                  {priorityBadge(task.priority)}
                </td>
                <td className="py-3.5 px-4">
                  <select
                    value={task.status}
                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                    className="text-xs font-medium bg-slate-50 border border-slate-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="py-3.5 px-4 text-slate-600 text-xs">
                  {task.dueDate}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/tasks/edit/${task.id}`}
                      className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded"
                      title="Edit Task"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => onDelete(task)}
                      className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
