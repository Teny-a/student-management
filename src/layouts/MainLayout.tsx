import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-bg-page">
      <Sidebar />
      <div className="flex-1 ml-64 transition-all duration-300">
        <Outlet />
      </div>
    </div>
  );
}
