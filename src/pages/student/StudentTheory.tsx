import React, { useState } from 'react';
import { Card, Table, Tag, Form, Select, Button, Input, DatePicker, Space, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Calendar, User, Clock } from 'lucide-react';

interface TheoryClass {
  id: string;
  courseName: string;
  term: string; // e.g. "2025学年第一学期"
  teacher: string;
  time: string; // e.g. "周一 1-2节"
  location: string;
  period: string; // e.g. "第1-16周"
}

const StudentTheory: React.FC = () => {
  const [form] = Form.useForm();
  
  // Mock Data
  const [data, setData] = useState<TheoryClass[]>([
    { id: '1', courseName: 'M7 维护工作', term: '2025学年第一学期', teacher: '王教授', time: '周一 08:00-09:40', location: 'A301', period: '第1-8周' },
    { id: '2', courseName: 'M9 人为因素', term: '2025学年第一学期', teacher: '李讲师', time: '周三 14:00-15:40', location: 'B205', period: '第1-16周' },
    { id: '3', courseName: 'M10 航空法规', term: '2025学年第一学期', teacher: '张老师', time: '周五 10:00-11:40', location: 'C101', period: '第9-16周' },
  ]);

  const columns: ColumnsType<TheoryClass> = [
    { title: '课程名称', dataIndex: 'courseName', key: 'courseName', render: (t) => <span className="font-bold text-gray-800">{t}</span> },
    { title: '学期', dataIndex: 'term', key: 'term' },
    { 
      title: '上课时间', 
      key: 'time',
      render: (_, r) => (
        <div className="flex flex-col text-sm">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-blue-500"/> {r.time}</span>
          <span className="text-gray-400 text-xs">{r.period}</span>
        </div>
      )
    },
    { 
      title: '地点', 
      dataIndex: 'location', 
      key: 'location',
      render: (t) => <Tag>{t}</Tag>
    },
    { 
      title: '授课教师', 
      dataIndex: 'teacher', 
      key: 'teacher',
      render: (t) => <span className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/> {t}</span>
    },
  ];

  const handleSearch = () => {
    // Mock Search
    message.success('查询成功');
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">校内理论课查询</h1>
        <p className="text-gray-500 mt-1">查询我的理论课程安排与授课信息</p>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 bg-gray-50 p-4 rounded-lg border border-gray-100">
          <Form form={form} layout="inline" className="w-full">
            <Form.Item name="term" className="!mb-0 w-48">
              <Select placeholder="选择学期" defaultValue="2025学年第一学期">
                <Select.Option value="2025学年第一学期">2025学年第一学期</Select.Option>
                <Select.Option value="2024学年第二学期">2024学年第二学期</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="courseName" className="!mb-0 flex-1">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="输入课程名称搜索" />
            </Form.Item>
            <Form.Item className="!mb-0">
              <Button type="primary" onClick={handleSearch}>查询</Button>
            </Form.Item>
          </Form>
        </div>

        <Table 
          columns={columns} 
          dataSource={data} 
          rowKey="id" 
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default StudentTheory;
