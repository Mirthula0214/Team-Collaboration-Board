import React from 'react';
import { Users2, Github, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Users2 className="w-4 h-4 text-indigo-600" />
          <span className="font-semibold text-slate-700">Team Collaboration Board</span>
          <span>&copy; {new Date().getFullYear()} Student Project Hub</span>
        </div>
        <div className="flex items-center space-x-6 text-slate-500">
          <span>React.js + React Router + LocalStorage</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for College Teams
          </span>
        </div>
      </div>
    </footer>
  );
};
