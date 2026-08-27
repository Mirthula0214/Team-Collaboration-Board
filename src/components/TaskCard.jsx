import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, CheckSquare, Edit, Trash2, ExternalLink, Flag } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';

export const TaskCard = ({ task, onDelete }) => {
  const { updateTaskStatus } = useTaskContext();

  const priorityColors = {
    High: 'bg-rose-100 text-rose-700 border-rose-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Low: 'bg-slate-100 text-slate-700 border-slate-200'
  };

  const statusColors = {
    'Completed': 'bg-emerald-100 text-emerald-800 border-emerald-300',
    'In Progress': 'bg-blue-100 text-blue-800 border-blue-300',
    'Under Review': 'bg-purple-100 text-purple-800 border-purple-300',
    'To Do': 'bg-slate-100 text-slate-800 border-slate-300'
  };

  const completedSubtasks = (task.subtasks || []).filter(st => st.completed).length;
  const totalSubtasks = (task.subtasks || []).length;
  const progressPercent = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        {/* Top Meta Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-bold text-slate-400">{task.id}</span>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${priorityColors[task.priority] || priorityColors.Low}`}>
              {task.priority} Priority
            </span>
            <select
              value={task.status}
              onChange={(e) => updateTaskStatus(task.id, e.target.value)}
              className={`px-2 py-0.5 text-xs font-semibold rounded-full border cursor-pointer focus:outline-none ${statusColors[task.status] || statusColors['To Do']}`}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Under Review">Under Review</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Task Title */}
        <Link to={`/tasks/${task.id}`} className="group">
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-2">
            {task.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
          {task.description}
        </p>

        {/* Subtask Progress */}
        {totalSubtasks > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span className="flex items-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-indigo-500" />
                Subtasks ({completedSubtasks}/{totalSubtasks})
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${progressPercent === 100 ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
        {/* Assignee & Date */}
        <div className="flex items-center space-x-3 text-xs text-slate-500">
          <div className="flex items-center gap-1 text-slate-700 font-medium">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>{task.assignee}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{task.dueDate}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-1">
          <Link
            to={`/tasks/${task.id}`}
            title="View Details"
            className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>
          <Link
            to={`/tasks/edit/${task.id}`}
            title="Edit Task"
            className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
          </Link>
          <button
            onClick={() => onDelete(task)}
            title="Delete Task"
            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
