import React, { useState, useEffect } from 'react';
import { Tabs } from 'antd';
import { Users, FileText, TrendingUp, Award } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import StudentManagement from './teacher/StudentManagement';
import WeeklyReportReview from './teacher/WeeklyReportReview';
import StatisticsAnalysis from './teacher/StatisticsAnalysis';
import MentorScoring from './teacher/MentorScoring';

const InternshipTeacherDashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('students');
  
  useEffect(() => {
    const hash = location.hash.slice(1);
    if (hash && ['students', 'reports', 'statistics', 'mentor'].includes(hash)) {
      setActiveTab(hash);
    } else if (!hash) {
      setActiveTab('students');
      navigate('/teacher/dashboard#students', { replace: true });
    }
  }, [location.hash, navigate]);

  const tabItems = [
    {
      key: 'students',
      label: (
        <span className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          学生管理
        </span>
      ),
      children: <StudentManagement />
    },
    {
      key: 'reports',
      label: (
        <span className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          周报批阅
        </span>
      ),
      children: <WeeklyReportReview />
    },
    {
      key: 'statistics',
      label: (
        <span className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          统计分析
        </span>
      ),
      children: <StatisticsAnalysis />
    },
    {
      key: 'mentor',
      label: (
        <span className="flex items-center gap-2">
          <Award className="w-4 h-4" />
          导师评分
        </span>
      ),
      children: <MentorScoring />
    }
  ];

  return (
    <div>
      <div className="px-6 pt-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">校外实习管理</h1>
          <p className="text-gray-500 mt-1">管理学生、批阅周报、查看统计和评分</p>
        </div>
      </div>
      
      <Tabs
        activeKey={activeTab}
        onChange={(key) => {
          setActiveTab(key);
          navigate(`/teacher/dashboard#${key}`, { replace: true });
        }}
        items={tabItems}
        type="card"
        className="px-6"
      />
    </div>
  );
};

export default InternshipTeacherDashboard;
