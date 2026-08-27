import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

import { Dashboard } from './pages/Dashboard';
import { TaskList } from './pages/TaskList';
import { TaskDetails } from './pages/TaskDetails';
import { TaskFormPage } from './pages/TaskFormPage';
import { SummaryStatus } from './pages/SummaryStatus';

export default function App() {
  return (
    <TaskProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 flex flex-col justify-between antialiased">
          <div>
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/tasks" element={<TaskList />} />
                <Route path="/tasks/:id" element={<TaskDetails />} />
                <Route path="/tasks/add" element={<TaskFormPage />} />
                <Route path="/tasks/edit/:id" element={<TaskFormPage />} />
                <Route path="/summary" element={<SummaryStatus />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
          <Footer />
          <Toast />
        </div>
      </Router>
    </TaskProvider>
  );
}
