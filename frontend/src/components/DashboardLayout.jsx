import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-emerald-50 flex overflow-hidden w-full">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
