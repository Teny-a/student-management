import React, { useState } from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Select, Tag, Divider, Descriptions } from 'antd';
import { Award, FileText, Star, TrendingUp, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface WeeklyReportScore {
  week: number;
  score: number;
  status: string;
}

const StudentGradeQuery: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState('1');

  const weeklyScores: WeeklyReportScore[] = [
    { week: 1, score: 85, status: '已评分' },
    { week: 2, score: 88, status: '已评分' },
    { week: 3, score: 90, status: '已评分' },
    { week: 4, score: 87, status: '已评分' },
    { week: 5, score: null, status: '待评分' },
    { week: 6, score: null, status: '待提交' }
  ];

  const chartData = weeklyScores
    .filter(s => s.score !== null)
    .map(s => ({
      week: `第${s.week}周`,
      score: s.score
    }));

  const columns = [
    {
      title: '周次',
      dataIndex: 'week',
      key: 'week',
      render: (week: number) => <span className="font-medium">第 {week} 周</span>
    },
    {
      title: '分数',
      dataIndex: 'score',
      key: 'score',
      render: (score: number | null) => (
        score !== null ? (
          <span className={`font-bold ${score >= 85 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {score} 分
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          '已评分': 'green',
          '待评分': 'blue',
          '待提交': 'default'
        };
        return <Tag color={colorMap[status]}>{status}</Tag>;
      }
    }
  ];

  const gradeData = {
    weeklyReportAvg: 87.5,
    mentorScore: 88,
    attendanceScore: 95,
    totalScore: 89.5
  };

  const scoreDetails = [
    { name: '周报平均成绩', score: gradeData.weeklyReportAvg, weight: 40, color: '#3B82F6' },
    { name: '导师评分', score: gradeData.mentorScore, weight: 40, color: '#10B981' },
    { name: '考勤成绩', score: gradeData.attendanceScore, weight: 20, color: '#F59E0B' }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">成绩查询</h1>
          <p className="text-gray-500 mt-1">查看个人实习各项成绩及综合成绩</p>
        </div>
      </div>

      {/* 综合成绩概览 */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <Statistic
                title="综合成绩"
                value={gradeData.totalScore}
                suffix="分"
                valueStyle={{ color: '#8B5CF6', fontSize: '24px' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="周报平均"
                value={gradeData.weeklyReportAvg}
                suffix="分"
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="导师评分"
                value={gradeData.mentorScore}
                suffix="分"
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Calendar className="w-6 h-6 text-yellow-600" />
              </div>
              <Statistic
                title="考勤成绩"
                value={gradeData.attendanceScore}
                suffix="分"
                valueStyle={{ color: '#F59E0B' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 成绩构成 */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            成绩构成详情
          </div>
        }
        className="shadow-sm mb-6"
      >
        <Row gutter={16}>
          {scoreDetails.map((item, index) => (
            <Col span={8} key={index}>
              <div className="text-center">
                <div className="font-medium text-gray-700 mb-2">{item.name}</div>
                <Progress
                  type="dashboard"
                  percent={item.score}
                  strokeColor={item.color}
                  width={120}
                  format={(percent) => `${percent}分`}
                />
                <div className="text-sm text-gray-500 mt-2">权重: {item.weight}%</div>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      <Row gutter={16}>
        {/* 周报成绩列表 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                周报成绩详情
              </div>
            }
            className="shadow-sm"
          >
            <Table
              columns={columns}
              dataSource={weeklyScores}
              rowKey="week"
              pagination={false}
            />
          </Card>
        </Col>

        {/* 成绩趋势图 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                成绩趋势
              </div>
            }
            className="shadow-sm"
          >
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[60, 100]} />
                <Tooltip formatter={(value) => [`${value} 分`, '成绩']} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ r: 6 }}
                  activeDot={{ r: 8 }}
                  name="周报成绩"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StudentGradeQuery;
