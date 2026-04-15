import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Select } from 'antd';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { CheckCircle, Clock, AlertCircle, TrendingUp, Users, FileText } from 'lucide-react';
import type { StatisticsData } from '../components/types';

const StatisticsAnalysis: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState('1');

  const statsData: StatisticsData = {
    onTimeRate: 75,
    lateRate: 15,
    unsubmittedRate: 10,
    gradeDistribution: {
      '90-100': 8,
      '80-89': 15,
      '70-79': 12,
      '60-69': 5,
      '0-59': 2
    },
    progressData: [
      { week: 1, submitted: 28, total: 40 },
      { week: 2, submitted: 32, total: 40 },
      { week: 3, submitted: 30, total: 40 },
      { week: 4, submitted: 35, total: 40 },
      { week: 5, submitted: 38, total: 40 }
    ]
  };

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6'];

  const submissionData = [
    { name: '按时提交', value: statsData.onTimeRate },
    { name: '迟交', value: statsData.lateRate },
    { name: '未提交', value: statsData.unsubmittedRate }
  ];

  const gradeDistributionData = Object.entries(statsData.gradeDistribution).map(([range, count]) => ({
    name: range,
    count
  }));

  const progressChartData = statsData.progressData.map(item => ({
    week: `第${item.week}周`,
    submitted: item.submitted,
    total: item.total,
    rate: Math.round((item.submitted / item.total) * 100)
  }));

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">统计分析</h1>
          <p className="text-gray-500 mt-1">查看学生实习数据统计和分析</p>
        </div>
        <Select
          value={selectedBatch}
          onChange={setSelectedBatch}
          style={{ width: 300 }}
          options={[
            { value: '1', label: '2023级校外实习第一批' },
            { value: '2', label: '2023级校外实习第二批' }
          ]}
        />
      </div>

      {/* 概览卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="按时提交率"
                value={statsData.onTimeRate}
                suffix="%"
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <Statistic
                title="迟交率"
                value={statsData.lateRate}
                suffix="%"
                valueStyle={{ color: '#F59E0B' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <Statistic
                title="未提交率"
                value={statsData.unsubmittedRate}
                suffix="%"
                valueStyle={{ color: '#EF4444' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="学生总数"
                value={40}
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 图表区域 */}
      <Row gutter={16}>
        {/* 提交情况饼图 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                周报提交情况
              </div>
            }
            className="shadow-sm mb-6"
          >
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={submissionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {submissionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* 成绩分布柱状图 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                成绩分布统计
              </div>
            }
            className="shadow-sm mb-6"
          >
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gradeDistributionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* 实习进度趋势图 */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            实习进度趋势
          </div>
        }
        className="shadow-sm"
      >
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={progressChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="submitted" stroke="#10B981" strokeWidth={2} name="已提交" />
            <Line type="monotone" dataKey="total" stroke="#9CA3AF" strokeWidth={2} name="应提交" strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default StatisticsAnalysis;
