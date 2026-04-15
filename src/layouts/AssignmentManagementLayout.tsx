import React from 'react';
import { Outlet } from 'react-router-dom';
import AssignmentManagementSidebar from '../components/AssignmentManagementSidebar';

export default function AssignmentManagementLayout() {
  return (
    <div className="flex min-h-screen bg-bg-page">
      <AssignmentManagementSidebar />
      <div className="flex-1 ml-50 transition-all duration-300">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}