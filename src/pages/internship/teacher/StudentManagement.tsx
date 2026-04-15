import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, message, Tag, Card, Row, Col, Statistic } from 'antd';
import { Eye, User, Search, Filter, Award, Clock } from 'lucide-react';
import type { Student } from '../components/types';

const StudentManagement: React.FC = () => {
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [students] = useState<Student[]>([
    {
      id: 's1',
      studentId: '20230101',
      name: '张伟',
      major: '飞机维修',
      grade: '2023级',
      className: '机务1班',
      mentor: '李老师',
      gpa: 3.9,
      english: 'CET-6',
      computer: 'NCRE-3',
      preferences: ['j1', 'j2'],
      assignedJobId: 'j1',
      status: 'ASSIGNED'
    },
    {
      id: 's2',
      studentId: '20230205',
      name: '李强',
      major: '电子设备',
      grade: '2023级',
      className: '电子2班',
      mentor: '李老师',
      gpa: 3.5,
      english: 'CET-4',
      computer: 'NCRE-2',
      preferences: ['j2', 'j1'],
      assignedJobId: 'j2',
      status: 'ASSIGNED'
    },
    {
      id: 's3',
      studentId: '20230312',
      name: '王磊',
      major: '结构修理',
      grade: '2023级',
      className: '结构1班',
      mentor: null,
      gpa: 2.8,
      english: 'None',
      computer: 'NCRE-1',
      preferences: ['j3'],
      assignedJobId: null,
      status: 'PENDING'
    },
    {
      id: 's4',
      studentId: '20230408',
      name: '刘洋',
      major: '通用维修',
      grade: '2023级',
      className: '通航1班',
      mentor: '张老师',
      gpa: 3.2,
      english: 'CET-4',
      computer: 'NCRE-2',
      preferences: ['j4'],
      assignedJobId: 'j4',
      status: 'ASSIGNED'
    }
  ]);

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      'PENDING': { color: 'default', text: '待分配' },
      'ASSIGNED': { color: 'green', text: '已分配' }
    };
    const info = statusMap[status] || { color: 'default', text: status };
    return <Tag color={info.color}>{info.text}</Tag>;
  };

  const columns = [
    {
      title: '学生信息',
      key: 'student',
      render: (record: Student) => (
        <div>
          <div className="font-medium">{record.name}</div>
          <div className="text-sm text-gray-500">{record.studentId} | {record.className}</div>
        </div>
      )
    },
    {
      title: '专业',
      dataIndex: 'major',
      key: 'major'
    },
    {
      title: '导师',
      dataIndex: 'mentor',
      key: 'mentor',
      render: (mentor: string | null) => mentor || <span className="text-gray-400">未分配</span>
    },
    {
      title: 'GPA',
      dataIndex: 'gpa',
      key: 'gpa',
      render: (gpa: number) => (
        <span className={`font-medium ${gpa >= 3.5 ? 'text-green-600' : gpa >= 3.0 ? 'text-yellow-600' : 'text-red-600'}`}>
          {gpa}
        </span>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status)
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Student) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<Eye className="w-4 h-4" />}
            onClick={() => handleView(record)}
          >
            查看
          </Button>
        </Space>
      )
    }
  ];

  const handleView = (record: Student) => {
    setSelectedStudent(record);
    setViewModalOpen(true);
  };

  const getFilteredStudents = () => {
    let filtered = [...students];
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(s => s.status === statusFilter.toUpperCase());
    }
    
    if (searchText) {
      filtered = filtered.filter(s => 
        s.name.includes(searchText) || 
        s.studentId.includes(searchText)
      );
    }
    
    return filtered;
  };

  const assignedCount = students.filter(s => s.status === 'ASSIGNED').length;
  const pendingCount = students.filter(s => s.status === 'PENDING').length;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">学生管理</h1>
          <p className="text-gray-500 mt-1">查看和管理所负责的学生信息</p>
        </div>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="学生总数"
                value={students.length}
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="已分配"
                value={assignedCount}
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <Statistic
                title="待分配"
                value={pendingCount}
                valueStyle={{ color: '#F59E0B' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 筛选区域 */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            placeholder="搜索学生姓名或学号"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: '全部状态' },
              { value: 'assigned', label: '已分配' },
              { value: 'pending', label: '待分配' }
            ]}
          />
        </div>
      </div>

      {/* 学生列表 */}
      <div className="bg-white rounded-xl shadow-sm">
        <Table
          columns={columns}
          dataSource={getFilteredStudents()}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 名学生`
          }}
        />
      </div>

      {/* 查看学生详情模态框 */}
      <Modal
        title="学生详情"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {selectedStudent && (
          <div className="space-y-6">
            {/* 基本信息 */}
            <Card title="基本信息" size="small">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-500">姓名：</span>
                  <span className="font-medium">{selectedStudent.name}</span>
                </div>
                <div>
                  <span className="text-gray-500">学号：</span>
                  <span className="font-medium">{selectedStudent.studentId}</span>
                </div>
                <div>
                  <span className="text-gray-500">年级：</span>
                  <span className="font-medium">{selectedStudent.grade}</span>
                </div>
                <div>
                  <span className="text-gray-500">班级：</span>
                  <span className="font-medium">{selectedStudent.className}</span>
                </div>
                <div>
                  <span className="text-gray-500">专业：</span>
                  <span className="font-medium">{selectedStudent.major}</span>
                </div>
                <div>
                  <span className="text-gray-500">状态：</span>
                  {getStatusTag(selectedStudent.status)}
                </div>
              </div>
            </Card>

            {/* 学业信息 */}
            <Card title="学业信息" size="small">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <span className="text-gray-500">GPA：</span>
                  <span className="font-medium">{selectedStudent.gpa}</span>
                </div>
                <div>
                  <span className="text-gray-500">英语：</span>
                  <span className="font-medium">{selectedStudent.english}</span>
                </div>
                <div>
                  <span className="text-gray-500">计算机：</span>
                  <span className="font-medium">{selectedStudent.computer}</span>
                </div>
              </div>
            </Card>

            {/* 导师信息 */}
            <Card title="导师信息" size="small">
              <div>
                <span className="text-gray-500">导师：</span>
                <span className="font-medium">{selectedStudent.mentor || '未分配'}</span>
              </div>
            </Card>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentManagement;
