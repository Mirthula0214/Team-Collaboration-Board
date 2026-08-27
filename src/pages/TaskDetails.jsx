import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Calendar, User, CheckSquare, Clock, Tag, Flag, AlertCircle } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { ConfirmationModal } from '../components/ConfirmationModal';

export const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, deleteTask, updateTaskStatus, toggleSubtask } = useTaskContext();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Locate task using Array.prototype.find()
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center max-w-xl mx-auto my-12">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-800">Task Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The requested task ID ({id}) could not be located in board memory.</p>
        <Link
          to="/tasks"
          className="mt-6 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Task List
        </Link>
      </div>
    );
  }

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

  const subtasks = task.subtasks || [];
  const completedSubtasks = subtasks.filter(st => st.completed).length;
  const progressPercent = subtasks.length > 0 ? Math.round((completedSubtasks / subtasks.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Board
        </button>

        <div className="flex items-center space-x-2">
          <Link
            to={`/tasks/edit/${task.id}`}
            className="px-3.5 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-xs font-semibold hover:bg-amber-100 transition-colors flex items-center gap-1"
          >
            <Edit className="w-3.5 h-3.5" /> Edit Task
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-3.5 py-1.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold hover:bg-rose-100 transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete
          </button>
        </div>
      </div>

      {/* Main Task Detail Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* Title and Badges */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="font-mono text-xs font-bold text-slate-400">{task.id}</span>
            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${priorityColors[task.priority]}`}>
              {task.priority} Priority
            </span>
            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${statusColors[task.status]}`}>
              {task.status}
            </span>
            {task.category && (
              <span className="px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded-full flex items-center gap-1">
                <Tag className="w-3 h-3" /> {task.category}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
            {task.title}
          </h1>
        </div>

        {/* Task Metadata Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white rounded-lg border border-slate-200 text-indigo-600">
              <User className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Assigned To</p>
              <p className="font-bold text-slate-700 mt-0.5">{task.assignee}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white rounded-lg border border-slate-200 text-indigo-600">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Due Date</p>
              <p className="font-bold text-slate-700 mt-0.5">{task.dueDate}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white rounded-lg border border-slate-200 text-indigo-600">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-400 font-medium">Quick Status Toggle</p>
              <select
                value={task.status}
                onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                className="mt-0.5 text-xs font-bold text-indigo-600 bg-transparent border-none p-0 focus:outline-none cursor-pointer"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Under Review">Under Review</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div>
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-2">Description</h3>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            {task.description}
          </p>
        </div>

        {/* Interactive Subtasks Checklist */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-indigo-600" />
              Subtasks Checklist ({completedSubtasks}/{subtasks.length})
            </h3>
            <span className="text-xs font-bold text-indigo-600">{progressPercent}% Done</span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          {subtasks.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No subtasks defined for this item.</p>
          ) : (
            <div className="space-y-2 mt-3">
              {subtasks.map(st => (
                <label
                  key={st.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                    st.completed ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900 line-through' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={st.completed}
                    onChange={() => toggleSubtask(task.id, st.id)}
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
                  />
                  <span className="font-medium text-xs sm:text-sm">{st.text}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          deleteTask(task.id);
          navigate('/tasks');
        }}
        title="Delete Task"
        message={`Are you sure you want to permanently delete "${task.title}"?`}
      />
    </div>
  );
};
