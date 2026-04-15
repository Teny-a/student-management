import React, { useState } from 'react';
import { Tabs } from 'antd';
import { Home, FileText, Award } from 'lucide-react';
import StudentInternshipInfo from './student/StudentInternshipInfo';
import StudentWeeklyReport from './student/StudentWeeklyReport';
import StudentGradeQuery from './student/StudentGradeQuery';

const InternshipStudentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('info');

  const tabItems = [
    {
      key: 'info',
      label: (
        <span className="flex items-center gap-2">
          <Home className="w-4 h-4" />
          实习信息
        </span>
      ),
      children: <StudentInternshipInfo />
    },
    {
      key: 'reports',
      label: (
        <span className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          周报管理
        </span>
      ),
      children: <StudentWeeklyReport />
    },
    {
      key: 'grades',
      label: (
        <span className="flex items-center gap-2">
          <Award className="w-4 h-4" />
          成绩查询
        </span>
      ),
      children: <StudentGradeQuery />
    }
  ];

  return (
    <div>
      <div className="px-6 pt-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">校外实习管理</h1>
          <p className="text-gray-500 mt-1">查看实习信息、提交周报和查询成绩</p>
        </div>
      </div>
      
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        type="card"
        className="px-6"
      />
    </div>
  );
};

export default InternshipStudentDashboard;
