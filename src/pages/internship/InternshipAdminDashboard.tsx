import React, { useState } from 'react';
import { Tabs } from 'antd';
import { Calendar, Percent, FileText, Shield, Users } from 'lucide-react';
import InternshipTimeManagement from './admin/InternshipTimeManagement';
import GradeWeightConfig from './admin/GradeWeightConfig';
import WeeklyReportConfig from './admin/WeeklyReportConfig';

const InternshipAdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('time');

  const tabItems = [
    {
      key: 'time',
      label: (
        <span className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          实习时间管理
        </span>
      ),
      children: <InternshipTimeManagement />
    },
    {
      key: 'weight',
      label: (
        <span className="flex items-center gap-2">
          <Percent className="w-4 h-4" />
          成绩权重配置
        </span>
      ),
      children: <GradeWeightConfig />
    },
    {
      key: 'report',
      label: (
        <span className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          周报管理设置
        </span>
      ),
      children: <WeeklyReportConfig />
    },
    {
      key: 'permission',
      label: (
        <span className="flex items-center gap-2">
          <Shield className="w-4 h-4" />
          权限管理
        </span>
      ),
      children: (
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">权限管理</h1>
          <p className="text-gray-500">权限管理功能开发中...</p>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="px-6 pt-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">校外实习管理（管理员）</h1>
          <p className="text-gray-500 mt-1">管理实习时间、成绩权重、周报设置和权限</p>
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

export default InternshipAdminDashboard;
