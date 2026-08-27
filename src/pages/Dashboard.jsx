import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ListTodo, CheckCircle2, Clock, AlertTriangle, Layers, ArrowRight, RotateCcw, Download } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { StatCard } from '../components/StatCard';
import { TaskCard } from '../components/TaskCard';
import { ConfirmationModal } from '../components/ConfirmationModal';

export const Dashboard = () => {
  const { tasks, deleteTask, resetData, exportJSON } = useTaskContext();
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Compute metrics using reduce & filter
  const totalCount = tasks.length;
  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
  const highPriorityCount = tasks.filter(t => t.priority === 'High').length;

  const totalSubtasksCount = tasks.reduce((acc, t) => acc + (t.subtasks?.length || 0), 0);
  const completedSubtasksCount = tasks.reduce(
    (acc, t) => acc + (t.subtasks?.filter(st => st.completed).length || 0),
    0
  );

  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const recentTasks = tasks.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block px-3 py-1 bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-semibold rounded-full mb-3">
            CS Senior Capstone Group #4
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Team Collaboration Board
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
            Streamline college group assignments, assign tasks, manage deadlines, and track member contributions in real-time.
          </p>

          {/* Action CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/tasks/add"
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" /> Create New Task
            </Link>
            <Link
              to="/tasks"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
            >
              <ListTodo className="w-4 h-4" /> Browse All Tasks ({totalCount})
            </Link>
            <button
              onClick={exportJSON}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5"
              title="Export project data"
            >
              <Download className="w-4 h-4" /> Export JSON
            </button>
          </div>
        </div>

        {/* Decorative subtle background circle */}
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl"></div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          value={totalCount}
          subtitle={`${totalSubtasksCount} subtasks total`}
          icon={Layers}
          color="indigo"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          subtitle={`${completedSubtasksCount} subtasks done`}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          subtitle="Active workload"
          icon={Clock}
          color="blue"
        />
        <StatCard
          title="High Priority"
          value={highPriorityCount}
          subtitle="Urgent action required"
          icon={AlertTriangle}
          color="rose"
        />
      </div>

      {/* Overall Progress Widget */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">Project Completion Status</h3>
            <p className="text-xs text-slate-500">Overall task completion percentage for group assignment</p>
          </div>
          <span className="text-xl font-extrabold text-indigo-600">{completionRate}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Recent Tasks Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Recent Group Tasks</h2>
            <p className="text-xs text-slate-500">Latest task additions and active assignments</p>
          </div>
          <Link
            to="/tasks"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-slate-200">
            <p className="text-slate-500 text-sm">No tasks created yet.</p>
            <button
              onClick={resetData}
              className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
            >
              Load Sample Tasks
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={(t) => setTaskToDelete(t)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={() => {
          if (taskToDelete) {
            deleteTask(taskToDelete.id);
            setTaskToDelete(null);
          }
        }}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This cannot be undone.`}
      />
    </div>
  );
};
