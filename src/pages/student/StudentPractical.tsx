import React, { useState } from 'react';
import { Card, Tabs, List, Tag, Button, Upload, Descriptions, Badge, Modal, message, Rate, Avatar } from 'antd';
import { MapPin, Clock, Users, Camera, Upload as UploadIcon, CheckCircle, FileText, Edit } from 'lucide-react';

const StudentPractical: React.FC = () => {
  const [activeTab, setActiveTab] = useState('schedule');

  // Mock Data
  const schedule = [
    { id: 1, title: 'M7 维护工作实训 - 模块A', time: '2025-03-10 08:30', location: '机库 A 区', group: '第3组', status: 'upcoming' },
    { id: 2, title: 'M7 维护工作实训 - 模块B', time: '2025-03-12 14:00', location: '机库 B 区', group: '第3组', status: 'upcoming' },
    { id: 3, title: 'M6 材料实训', time: '2025-03-05 09:00', location: '材料实验室', group: '第1组', status: 'completed' },
  ];

  const tasks = [
    { id: 1, name: '任务一：保险丝拆装', status: 'pending', deadline: '2025-03-10' },
    { id: 2, name: '任务二：标准线路施工', status: 'submitted', deadline: '2025-03-12', imageUrl: 'https://via.placeholder.com/150' },
    { id: 3, name: '任务三：紧固件识别', status: 'graded', deadline: '2025-03-05', score: 90 },
  ];

  const grades = [
    { id: 1, course: 'M6 材料实训', score: 88, teacher: '王老师', date: '2025-03-06', comment: '操作规范，对材料特性理解深刻，但在工具收纳方面需要注意。' },
    { id: 2, course: 'M3 电工基础实训', score: 92, teacher: '李老师', date: '2025-02-20', comment: '电路连接完美，测量数据准确。' },
  ];

  const handleUpload = () => {
    message.success('工卡上传成功！');
  };

  const renderSchedule = () => (
    <List
      grid={{ gutter: 16, column: 1 }}
      dataSource={schedule}
      renderItem={item => (
        <List.Item>
          <Card variant="borderless" className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <div className="flex flex-col gap-2 text-gray-500">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span>{item.group}</span>
                  </div>
                </div>
              </div>
              <Tag color={item.status === 'upcoming' ? 'blue' : 'green'} className="px-3 py-1">
                {item.status === 'upcoming' ? '即将开始' : '已完成'}
              </Tag>
            </div>
          </Card>
        </List.Item>
      )}
    />
  );

  const renderTasks = () => (
    <List
      grid={{ gutter: 16, xs: 1, sm: 2, md: 3 }}
      dataSource={tasks}
      renderItem={item => (
        <List.Item>
          <Card 
            variant="borderless" 
            className="shadow-sm hover:shadow-md transition-shadow h-full flex flex-col"
            actions={[
              item.status === 'graded' ? <span className="text-green-600 font-bold">已评分: {item.score}</span> :
              item.status === 'submitted' ? <Button type="link" icon={<Edit className="w-4 h-4" />}>修改工卡</Button> :
              <Button type="primary" size="small" icon={<Camera className="w-4 h-4" />} onClick={handleUpload}>拍照上传</Button>
            ]}
          >
            <Card.Meta
              avatar={
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  item.status === 'graded' ? 'bg-green-100 text-green-600' : 
                  item.status === 'submitted' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  <FileText className="w-5 h-5" />
                </div>
              }
              title={item.name}
              description={
                <div className="mt-2">
                  <p className="text-xs text-gray-400 mb-2">截止: {item.deadline}</p>
                  <Tag color={
                    item.status === 'graded' ? 'success' : 
                    item.status === 'submitted' ? 'processing' : 'default'
                  }>
                    {item.status === 'graded' ? '已评分' : item.status === 'submitted' ? '已提交' : '待完成'}
                  </Tag>
                </div>
              }
            />
          </Card>
        </List.Item>
      )}
    />
  );

  const renderGrades = () => (
    <List
      itemLayout="vertical"
      dataSource={grades}
      renderItem={item => (
        <Card variant="borderless" className="shadow-sm mb-4">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{item.course}</h3>
              <div className="text-sm text-gray-500 mb-4">
                <span>授课教师: {item.teacher}</span>
                <span className="mx-2">|</span>
                <span>日期: {item.date}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="text-xs font-bold text-gray-500 mb-1">教师评语</div>
                <p className="text-gray-700">{item.comment}</p>
              </div>
            </div>
            <div className="ml-6 flex flex-col items-center">
              <div className="text-3xl font-bold text-blue-600 mb-1">{item.score}</div>
              <Rate disabled defaultValue={Math.round(item.score / 20)} className="text-sm" />
            </div>
          </div>
        </Card>
      )}
    />
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">校内实训管理</h1>
        <p className="text-gray-500 mt-1">查看实训安排，提交工卡任务，查询实训成绩</p>
      </div>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        type="card"
        items={[
          { 
            key: 'schedule', 
            label: (
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> 实训安排
              </span>
            ), 
            children: renderSchedule() 
          },
          { 
            key: 'tasks', 
            label: (
              <span className="flex items-center gap-2">
                <Camera className="w-4 h-4" /> 工卡任务
              </span>
            ), 
            children: renderTasks() 
          },
          { 
            key: 'grades', 
            label: (
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> 成绩与评语
              </span>
            ), 
            children: renderGrades() 
          },
        ]}
      />
    </div>
  );
};

export default StudentPractical;
