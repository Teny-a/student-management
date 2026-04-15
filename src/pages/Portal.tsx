import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, GraduationCap, Users } from 'lucide-react';

const Portal: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-white flex flex-col items-center justify-center p-4">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-3 tracking-wide">
          大三学生五件事管理系统
        </h1>
        <p className="text-gray-500 text-lg font-light tracking-wider">
          Junior Student Five Things Management System
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-4">
        {/* Admin Card */}
        <div 
          onClick={() => navigate('/admin/dashboard')}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-10 flex flex-col items-center cursor-pointer group border border-transparent hover:border-blue-100"
        >
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-6 shadow-blue-200 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Building2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">管理员</h2>
          <p className="text-gray-400 text-sm">点击进入管理员系统</p>
        </div>

        {/* Teacher Card */}
        <div 
          onClick={() => navigate('/teacher/dashboard')}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-10 flex flex-col items-center cursor-pointer group border border-transparent hover:border-purple-100"
        >
          <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mb-6 shadow-purple-200 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">教师</h2>
          <p className="text-gray-400 text-sm">点击进入教师系统</p>
        </div>

        {/* Student Card */}
        <div 
          onClick={() => navigate('/student/ccar')}
          className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-10 flex flex-col items-center cursor-pointer group border border-transparent hover:border-green-100"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-green-200 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">学生</h2>
          <p className="text-gray-400 text-sm">点击进入学生系统</p>
        </div>
      </div>
    </div>
  );
};

export default Portal;
