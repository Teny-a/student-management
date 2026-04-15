import React, { useState } from 'react';
import { Card, Table, Tag, Button, Tabs, Modal, Form, Input, InputNumber, Avatar, List, Space, Badge } from 'antd';
import { User, FileText, CheckCircle, Clock, MessageSquare, Star } from 'lucide-react';
import type { ColumnsType } from 'antd/es/table';

interface Student {
  id: string;
  name: string;
  studentId: string;
  className: string;
  company: string;
  job: string;
  status: 'active' | 'completed';
  weeklyReports: number;
}

interface WeeklyReport {
  id: string;
  studentName: string;
  week: string;
  date: string;
  content: string;
  status: 'submitted' | 'graded';
  score?: number;
  comment?: string;
}

const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [gradingReport, setGradingReport] = useState<WeeklyReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // Mock Data
  const students: Student[] = [
    { id: '1', name: '张伟', studentId: '20230101', className: '机务1班', company: '中国国际航空公司', job: '机务维修', status: 'active', weeklyReports: 2 },
    { id: '2', name: '刘洋', studentId: '20230408', className: '通航1班', company: '东航技术', job: '行政助理', status: 'active', weeklyReports: 1 },
  ];

  const reports: WeeklyReport[] = [
    { id: 'r1', studentName: '张伟', week: '第2周', date: '2025-07-08 ~ 2025-07-14', content: '本周主要学习了波音737的前起落架维护流程，跟随师傅完成了3次定检任务...', status: 'submitted' },
    { id: 'r2', studentName: '刘洋', week: '第1周', date: '2025-07-01 ~ 2025-07-07', content: '完成了入职培训，熟悉了部门架构和办公系统...', status: 'graded', score: 90, comment: '很好的开始，继续保持' },
  ];

  const handleGrade = (report: WeeklyReport) => {
    setGradingReport(report);
    form.setFieldsValue({ score: report.score, comment: report.comment });
    setIsModalOpen(true);
  };

  const submitGrade = () => {
    form.validateFields().then(values => {
      // Mock API call
      setIsModalOpen(false);
      setGradingReport(null);
    });
  };

  const studentColumns: ColumnsType<Student> = [
    { title: '姓名', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '班级', dataIndex: 'className', key: 'className' },
    { title: '实习单位', dataIndex: 'company', key: 'company' },
    { title: '岗位', dataIndex: 'job', key: 'job' },
    { 
        title: '状态', 
        dataIndex: 'status', 
        render: (s) => s === 'active' ? <Tag color="green">实习中</Tag> : <Tag>已结束</Tag> 
    },
    {
        title: '操作',
        key: 'action',
        render: () => <Button type="link" size="small">查看详情</Button>
    }
  ];

  const reportColumns: ColumnsType<WeeklyReport> = [
    { title: '学生姓名', dataIndex: 'studentName', key: 'studentName', width: 100 },
    { title: '周次', dataIndex: 'week', key: 'week', width: 80 },
    { title: '周报内容摘要', dataIndex: 'content', key: 'content', ellipsis: true },
    { 
        title: '状态', 
        dataIndex: 'status', 
        key: 'status',
        width: 100,
        render: (s) => s === 'submitted' ? <Badge status="processing" text="待评分" /> : <Badge status="success" text="已评分" />
    },
    { 
        title: '评分', 
        dataIndex: 'score', 
        key: 'score', 
        width: 80,
        render: (s) => s ? <span className="font-bold text-green-600">{s}</span> : '-' 
    },
    {
        title: '操作',
        key: 'action',
        width: 100,
        render: (_, r) => (
            <Button type="link" size="small" onClick={() => handleGrade(r)}>
                {r.status === 'submitted' ? '评分' : '修改评分'}
            </Button>
        )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">实习学生管理</h1>
        <p className="text-gray-500 mt-1">管理您的实习学生，批阅周报及评定成绩</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card bordered={false} className="shadow-sm">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-full text-blue-600"><User className="w-6 h-6"/></div>
                <div>
                    <div className="text-gray-500 text-sm">指导学生</div>
                    <div className="text-2xl font-bold">12 人</div>
                </div>
            </div>
        </Card>
        <Card bordered={false} className="shadow-sm">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-50 rounded-full text-orange-600"><FileText className="w-6 h-6"/></div>
                <div>
                    <div className="text-gray-500 text-sm">待批阅周报</div>
                    <div className="text-2xl font-bold">5 份</div>
                </div>
            </div>
        </Card>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
                {
                    key: 'students',
                    label: '我的学生',
                    children: <Table dataSource={students} columns={studentColumns} rowKey="id" />
                },
                {
                    key: 'reports',
                    label: '周报批阅',
                    children: <Table dataSource={reports} columns={reportColumns} rowKey="id" />
                }
            ]}
        />
      </Card>

      <Modal
        title="周报评分"
        open={isModalOpen}
        onOk={submitGrade}
        onCancel={() => setIsModalOpen(false)}
      >
        <div className="mb-4 bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
                <span className="font-bold">{gradingReport?.studentName} - {gradingReport?.week}</span>
                <span className="text-gray-500">{gradingReport?.date}</span>
            </div>
            <p className="text-gray-700">{gradingReport?.content}</p>
        </div>
        <Form form={form} layout="vertical">
            <Form.Item name="score" label="评分 (0-100)" rules={[{ required: true }]}>
                <InputNumber min={0} max={100} className="w-full" />
            </Form.Item>
            <Form.Item name="comment" label="评语" rules={[{ required: true }]}>
                <Input.TextArea rows={3} placeholder="请输入评语..." />
            </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TeacherDashboard;
