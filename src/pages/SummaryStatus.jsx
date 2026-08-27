import React, { useState } from 'react';
import { BarChart3, Users, CheckCircle2, AlertTriangle, Download, Upload, RotateCcw, PieChart } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { TEAM_MEMBERS } from '../data/initialTasks';
import { StatCard } from '../components/StatCard';

export const SummaryStatus = () => {
  const { tasks, exportJSON, importJSON, resetData } = useTaskContext();
  const [jsonInput, setJsonInput] = useState('');
  const [showImportArea, setShowImportArea] = useState(false);

  // 1. REDUCE: Priority distribution matrix
  const priorityStats = tasks.reduce((acc, t) => {
    acc[t.priority] = (acc[t.priority] || 0) + 1;
    return acc;
  }, { High: 0, Medium: 0, Low: 0 });

  // 2. REDUCE: Status distribution matrix
  const statusStats = tasks.reduce((acc, t) => {
    acc[t.status] = (acc[t.status] || 0) + 1;
    return acc;
  }, { 'To Do': 0, 'In Progress': 0, 'Under Review': 0, 'Completed': 0 });

  // 3. MAP & FILTER & REDUCE: Team Member Workload summary
  const teamWorkload = TEAM_MEMBERS.map(member => {
    const memberTasks = tasks.filter(t => t.assignee === member);
    const assignedCount = memberTasks.length;
    const completedCount = memberTasks.filter(t => t.status === 'Completed').length;
    const highPriorityCount = memberTasks.filter(t => t.priority === 'High').length;
    
    const totalSubtasks = memberTasks.reduce((acc, t) => acc + (t.subtasks?.length || 0), 0);
    const completedSubtasks = memberTasks.reduce(
      (acc, t) => acc + (t.subtasks?.filter(st => st.completed).length || 0),
      0
    );

    const completionPercent = assignedCount > 0 ? Math.round((completedCount / assignedCount) * 100) : 0;

    return {
      member,
      assignedCount,
      completedCount,
      highPriorityCount,
      totalSubtasks,
      completedSubtasks,
      completionPercent
    };
  });

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        importJSON(content);
        setShowImportArea(false);
      }
    };
    reader.readAsText(file);
  };

  const handleManualImportSubmit = (e) => {
    e.preventDefault();
    if (jsonInput.trim()) {
      importJSON(jsonInput);
      setJsonInput('');
      setShowImportArea(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Project Summary & Status Analytics</h1>
          <p className="text-xs text-slate-500 mt-1">
            Group workload distribution, completion statistics, and data management
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={exportJSON}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export JSON
          </button>
          <button
            onClick={() => setShowImportArea(!showImportArea)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4" /> Import Data
          </button>
        </div>
      </div>

      {/* JSON Import Section */}
      {showImportArea && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-300 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <Upload className="w-4 h-4 text-indigo-600" /> Import Project Data (JSON Format)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Upload JSON File
              </label>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
              />
            </div>
            <form onSubmit={handleManualImportSubmit} className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600">
                Or Paste JSON String
              </label>
              <textarea
                rows="2"
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder='[{"id": "TASK-99", "title": "Sample Task", ...}]'
                className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
              ></textarea>
              <button
                type="submit"
                className="px-3 py-1.5 bg-slate-800 text-white rounded text-xs font-semibold"
              >
                Submit JSON
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Overview Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Status Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-indigo-600" /> Task Status Distribution
          </h3>
          <div className="space-y-2.5">
            {Object.entries(statusStats).map(([status, count]) => {
              const pct = tasks.length > 0 ? Math.round((count / tasks.length) * 100) : 0;
              return (
                <div key={status}>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>{status}</span>
                    <span className="font-bold">{count} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-full rounded-full ${
                        status === 'Completed' ? 'bg-emerald-500' :
                        status === 'In Progress' ? 'bg-blue-500' :
                        status === 'Under Review' ? 'bg-purple-500' : 'bg-slate-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priority Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-600" /> Priority Matrix
          </h3>
          <div className="space-y-2.5">
            {Object.entries(priorityStats).map(([priority, count]) => {
              const pct = tasks.length > 0 ? Math.round((count / tasks.length) * 100) : 0;
              return (
                <div key={priority}>
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>{priority} Priority</span>
                    <span className="font-bold">{count} ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-full rounded-full ${
                        priority === 'High' ? 'bg-rose-500' :
                        priority === 'Medium' ? 'bg-amber-500' : 'bg-slate-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Board Reset CTA */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-slate-600" /> Board Storage Control
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              All task modifications are synchronized with browser <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-indigo-600">localStorage</code>. Reset anytime to revert to sample college project tasks.
            </p>
          </div>
          <button
            onClick={resetData}
            className="mt-4 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Revert to Default Sample Data
          </button>
        </div>
      </div>

      {/* Team Member Workload Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" /> Team Member Contribution Summary
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Calculated using JavaScript Array map(), filter(), and reduce()</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Member Name</th>
                <th className="py-3.5 px-4">Tasks Assigned</th>
                <th className="py-3.5 px-4">Tasks Completed</th>
                <th className="py-3.5 px-4">High Priority Items</th>
                <th className="py-3.5 px-4">Subtask Progress</th>
                <th className="py-3.5 px-4">Completion Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {teamWorkload.map(item => (
                <tr key={item.member} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-800 text-xs">
                    {item.member}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold text-slate-700">
                    {item.assignedCount}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold text-emerald-600">
                    {item.completedCount}
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold text-rose-600">
                    {item.highPriorityCount}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    {item.completedSubtasks} / {item.totalSubtasks} subtasks
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-slate-100 rounded-full h-2">
                        <div
                          className="bg-indigo-600 h-2 rounded-full"
                          style={{ width: `${item.completionPercent}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-700">{item.completionPercent}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
