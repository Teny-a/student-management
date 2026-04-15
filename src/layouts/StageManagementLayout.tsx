import React from 'react';
import { Outlet } from 'react-router-dom';
import StageManagementSidebar from '../components/StageManagementSidebar';

export default function StageManagementLayout() {
  return (
    <div className="flex min-h-screen bg-bg-page">
      <StageManagementSidebar />
      <div className="flex-1 ml-50 transition-all duration-300">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}