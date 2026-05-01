import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-slate-900 flex overflow-hidden w-full transition-colors duration-200">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
