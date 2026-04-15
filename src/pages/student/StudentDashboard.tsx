import React from 'react';
import { Card, Statistic, Row, Col, Progress, Tag } from 'antd';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const StudentDashboard = () => {
  const tasks = [
    { title: 'CCAR-66R3执照培训', status: '进行中', percent: 65, color: '#1677FF' },
    { title: '校外实习', status: '未开始', percent: 0, color: '#FF9F43' },
    { title: '校内实训', status: '已完成', percent: 100, color: '#27C24C' },
    { title: '校内理论课堂', status: '进行中', percent: 80, color: '#1677FF' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">欢迎回来，张伟同学 👋</h1>
        <p className="text-gray-500 mt-2">今天是 2026年2月10日，请及时关注你的“五件事”完成进度。</p>
      </div>

      <Row gutter={24}>
        <Col span={16}>
          <div className="grid grid-cols-2 gap-6 mb-6">
            {tasks.map((task, index) => (
              <Card key={index} variant="borderless" className="shadow-sm rounded-xl hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-gray-700">{task.title}</h3>
                  <Tag color={task.status === '已完成' ? 'success' : task.status === '进行中' ? 'processing' : 'warning'}>
                    {task.status}
                  </Tag>
                </div>
                <Progress percent={task.percent} strokeColor={task.color} status="active" />
                <div className="mt-4 text-xs text-gray-400">
                  {task.status === '进行中' ? '当前进度良好，请继续保持' : task.status === '已完成' ? '恭喜！该项任务已圆满完成' : '请尽快查看任务安排'}
                </div>
              </Card>
            ))}
          </div>
        </Col>
        <Col span={8}>
          <Card title="待办事项" variant="borderless" className="shadow-sm rounded-xl h-full">
            <div className="flex flex-col gap-4">
              {[
                { title: '提交CCAR培训周报', date: '今天 23:59 截止', type: 'urgent' },
                { title: '确认校外实习志愿', date: '2026-02-15 截止', type: 'normal' },
                { title: '查看实训成绩', date: '已发布', type: 'info' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-shrink-0">
                    {item.type === 'urgent' ? <AlertTriangle className="text-red-500 w-5 h-5" /> :
                     item.type === 'info' ? <CheckCircle className="text-green-500 w-5 h-5" /> :
                     <Clock className="text-blue-500 w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{item.title}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default StudentDashboard;
