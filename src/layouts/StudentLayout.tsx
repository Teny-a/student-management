import React from 'react';
import { Outlet } from 'react-router-dom';
import StudentSidebar from '../components/StudentSidebar';

export default function StudentLayout() {
  return (
    <div className="flex min-h-screen bg-[#F5F7FA]">
      <StudentSidebar />
      <div className="flex-1 ml-64 transition-all duration-300 p-8">
        <Outlet />
      </div>
    </div>
  );
}
