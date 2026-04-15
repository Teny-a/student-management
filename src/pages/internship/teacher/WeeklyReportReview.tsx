import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, message, Tag, InputNumber, Tabs, Divider, Row, Col, Card, Statistic, Checkbox } from 'antd';
import { Eye, CheckCircle, Clock, FileText, Users, Filter, Search, Award, CheckSquare } from 'lucide-react';
import type { WeeklyReport } from '../components/types';

const WeeklyReportReview: React.FC = () => {
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [gradeModalOpen, setGradeModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<WeeklyReport | null>(null);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const [reports, setReports] = useState<WeeklyReport[]>([
    {
      id: '1',
      studentId: 's1',
      studentName: '张伟',
      batchId: '1',
      weekNumber: 1,
      submissionDate: '2025-06-08',
      deadline: '2025-06-09',
      status: 'GRADED',
      content: {
        '本周工作内容': '参与了飞机起落架的检查工作',
        '下周工作计划': '学习发动机维护知识',
        '遇到的问题': '对液压系统的理解还不够深入'
      },
      score: 90,
      comments: '工作认真负责，继续保持！',
      gradedBy: '李老师',
      gradedDate: '2025-06-10'
    },
    {
      id: '2',
      studentId: 's2',
      studentName: '李强',
      batchId: '1',
      weekNumber: 1,
      submissionDate: '2025-06-10',
      deadline: '2025-06-09',
      status: 'LATE',
      content: {
        '本周工作内容': '负责航材管理系统的数据录入',
        '下周工作计划': '熟悉更多航材种类',
        '遇到的问题': '无'
      },
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    },
    {
      id: '3',
      studentId: 's3',
      studentName: '王磊',
      batchId: '1',
      weekNumber: 1,
      submissionDate: '',
      deadline: '2025-06-09',
      status: 'PENDING',
      content: {},
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    },
    {
      id: '4',
      studentId: 's4',
      studentName: '刘洋',
      batchId: '1',
      weekNumber: 1,
      submissionDate: '2025-06-07',
      deadline: '2025-06-09',
      status: 'SUBMITTED',
      content: {
        '本周工作内容': '协助完成了3架飞机的定检工作',
        '下周工作计划': '学习电子设备维修',
        '遇到的问题': '电路图纸比较复杂'
      },
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    }
  ]);

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string; icon: any }> = {
      'PENDING': { color: 'default', text: '未提交', icon: Clock },
      'SUBMITTED': { color: 'blue', text: '已提交', icon: FileText },
      'LATE': { color: 'orange', text: '迟交', icon: Clock },
      'GRADED': { color: 'green', text: '已评分', icon: CheckCircle }
    };
    const info = statusMap[status];
    const Icon = info.icon;
    return (
      <Tag color={info.color} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {info.text}
      </Tag>
    );
  };

  const columns = [
    {
      title: '学生姓名',
      dataIndex: 'studentName',
      key: 'studentName',
      render: (text: string, record: WeeklyReport) => (
        <div>
          <div className="font-medium">{text}</div>
          <div className="text-sm text-gray-500">第 {record.weekNumber} 周</div>
        </div>
      )
    },
    {
      title: '提交时间',
      key: 'submitTime',
      render: (record: WeeklyReport) => (
        <div>
          <div>{record.submissionDate || '-'}</div>
          <div className="text-sm text-gray-500">截止: {record.deadline}</div>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status)
    },
    {
      title: '评分',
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
      title: '操作',
      key: 'action',
      render: (_: any, record: WeeklyReport) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<Eye className="w-4 h-4" />}
            onClick={() => handleView(record)}
          >
            查看
          </Button>
          {(record.status === 'SUBMITTED' || record.status === 'LATE') && (
            <Button
              type="primary"
              size="small"
              onClick={() => handleGrade(record)}
            >
              评分
            </Button>
          )}
        </Space>
      )
    }
  ];

  const handleView = (record: WeeklyReport) => {
    setSelectedReport(record);
    setViewModalOpen(true);
  };

  const handleGrade = (record: WeeklyReport) => {
    setSelectedReport(record);
    form.resetFields();
    setGradeModalOpen(true);
  };

  const handleGradeSubmit = () => {
    form.validateFields().then(values => {
      if (!selectedReport) return;
      
      const updatedReports = reports.map(r => 
        r.id === selectedReport.id 
          ? {
              ...r,
              score: values.score,
              comments: values.comments,
              status: 'GRADED',
              gradedBy: '李老师',
              gradedDate: new Date().toISOString().split('T')[0]
            }
          : r
      );
      setReports(updatedReports);
      setGradeModalOpen(false);
      message.success('评分成功');
    });
  };

  const getFilteredReports = () => {
    let filtered = [...reports];
    
    if (activeTab !== 'all') {
      filtered = filtered.filter(r => r.status === activeTab.toUpperCase());
    }
    
    if (searchText) {
      filtered = filtered.filter(r => 
        r.studentName.includes(searchText)
      );
    }
    
    return filtered;
  };

  const tabItems = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '未提交' },
    { key: 'submitted', label: '已提交' },
    { key: 'late', label: '迟交' },
    { key: 'graded', label: '已评分' }
  ];

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'PENDING').length,
    submitted: reports.filter(r => r.status === 'SUBMITTED').length,
    late: reports.filter(r => r.status === 'LATE').length,
    graded: reports.filter(r => r.status === 'GRADED').length
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  const handleBatchGrade = () => {
    message.info(`已选择 ${selectedRowKeys.length} 篇周报准备评分`);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">周报批阅</h1>
          <p className="text-gray-500 mt-1">查看和批阅学生提交的实习周报</p>
        </div>
        {selectedRowKeys.length > 0 && (
          <Button type="primary" icon={<CheckSquare className="w-4 h-4" />} onClick={handleBatchGrade}>
            批量评分 ({selectedRowKeys.length})
          </Button>
        )}
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic title="总篇数" value={stats.total} valueStyle={{ color: '#3B82F6' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic title="未提交" value={stats.pending} valueStyle={{ color: '#F59E0B' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic title="已提交" value={stats.submitted} valueStyle={{ color: '#3B82F6' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic title="迟交" value={stats.late} valueStyle={{ color: '#EF4444' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic title="已评分" value={stats.graded} valueStyle={{ color: '#10B981' }} />
          </Card>
        </Col>
        <Col span={4}>
          <Card className="shadow-sm">
            <Statistic 
              title="评分率" 
              value={stats.total > 0 ? Math.round((stats.graded / stats.total) * 100) : 0} 
              suffix="%" 
              valueStyle={{ color: '#8B5CF6' }} 
            />
          </Card>
        </Col>
      </Row>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            placeholder="搜索学生姓名"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 250 }}
          />
        </div>
      </div>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        className="mb-4"
      />

      <div className="bg-white rounded-xl shadow-sm">
        <Table
          rowSelection={rowSelection}
          columns={columns}
          dataSource={getFilteredReports()}
          rowKey="id"
        />
      </div>

      {/* 查看周报模态框 */}
      <Modal
        title="查看周报详情"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {selectedReport && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-500">学生姓名：</span>
                <span className="font-medium">{selectedReport.studentName}</span>
              </div>
              <div>
                <span className="text-gray-500">周次：</span>
                <span className="font-medium">第 {selectedReport.weekNumber} 周</span>
              </div>
              <div>
                <span className="text-gray-500">提交时间：</span>
                <span className="font-medium">{selectedReport.submissionDate || '-'}</span>
              </div>
              <div>
                <span className="text-gray-500">状态：</span>
                {getStatusTag(selectedReport.status)}
              </div>
            </div>

            <Divider orientation="left">周报内容</Divider>
            
            <div className="space-y-4">
              {Object.entries(selectedReport.content).map(([key, value]) => (
                <div key={key}>
                  <div className="font-medium text-gray-700 mb-2">{key}</div>
                  <div className="bg-gray-50 p-4 rounded-lg text-gray-600">{value}</div>
                </div>
              ))}
            </div>

            {selectedReport.score !== null && (
              <>
                <Divider orientation="left">评分信息</Divider>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-700">评分：</span>
                    <span className="font-bold text-blue-600 text-xl">{selectedReport.score} 分</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-gray-700">评语：</span>
                    <div className="mt-1">{selectedReport.comments}</div>
                  </div>
                  <div className="text-sm text-gray-500">
                    评分人：{selectedReport.gradedBy} | 评分时间：{selectedReport.gradedDate}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* 评分模态框 */}
      <Modal
        title="周报评分"
        open={gradeModalOpen}
        onOk={handleGradeSubmit}
        onCancel={() => setGradeModalOpen(false)}
        okText="提交评分"
        cancelText="取消"
        width={600}
      >
        {selectedReport && (
          <Form form={form} layout="vertical">
            <div className="mb-4">
              <div className="text-gray-700">学生：{selectedReport.studentName}</div>
              <div className="text-gray-500 text-sm">第 {selectedReport.weekNumber} 周</div>
            </div>
            <Form.Item
              name="score"
              label="评分"
              rules={[{ required: true, message: '请输入评分' }]}
            >
              <InputNumber min={0} max={100} className="w-full" placeholder="0-100" />
            </Form.Item>
            <Form.Item
              name="comments"
              label="评语"
              rules={[{ required: true, message: '请输入评语' }]}
            >
              <Input.TextArea rows={4} placeholder="请输入评语..." />
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default WeeklyReportReview;
