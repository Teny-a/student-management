import React, { useState } from 'react';
import { Table, Button, Input, Select, Tag, Modal, Space, message, Card, Tooltip, Descriptions, Divider, Badge } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, ChevronLeft, Eye, Mail, FileText, UserCheck, AlertCircle } from 'lucide-react';

// --- Interfaces ---

interface GradeGroup {
  id: string;
  grade: string; // e.g., "2023级"
  studentCount: number;
  submittedCount: number;
  unsubmittedCount: number;
}

interface StudentApplication {
  id: string;
  studentId: string;
  name: string;
  major: string;
  grade: string;
  batch: string; // The internship batch name
  preferences: string[]; // List of preferred companies
  status: 'submitted' | 'unsubmitted'; // Application status
  submitTime?: string;
  scores: {
    gpa: number;
    english: string;
    computer: string;
  };
}

const StudentApplication: React.FC = () => {
  // --- State ---
  const [selectedGrade, setSelectedGrade] = useState<GradeGroup | null>(null);
  const [searchText, setSearchText] = useState('');
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<StudentApplication | null>(null);

  // --- Mock Data ---
  const [grades] = useState<GradeGroup[]>([
    { 
      id: '1', 
      grade: '2023级', 
      studentCount: 245, 
      submittedCount: 200, 
      unsubmittedCount: 45 
    },
    { 
      id: '2', 
      grade: '2024级', 
      studentCount: 180, 
      submittedCount: 0, 
      unsubmittedCount: 180 
    },
  ]);

  const [students] = useState<StudentApplication[]>([
    {
      id: '1',
      studentId: '20230101',
      name: '张伟',
      major: '飞机机电设备维修',
      grade: '2023级',
      batch: '2023级校外实习（第一批）',
      preferences: ['Ameco', 'GAMECO', '南航维修厂'],
      status: 'submitted',
      submitTime: '2025-05-02 10:00',
      scores: { gpa: 3.8, english: 'CET-4', computer: 'NCRE-2' }
    },
    {
      id: '2',
      studentId: '20230205',
      name: '李强',
      major: '飞机电子设备维修',
      grade: '2023级',
      batch: '2023级校外实习（第一批）',
      preferences: ['GAMECO', 'Ameco'],
      status: 'submitted',
      submitTime: '2025-05-03 14:20',
      scores: { gpa: 3.5, english: 'CET-4', computer: 'NCRE-2' }
    },
    {
      id: '3',
      studentId: '20230312',
      name: '王磊',
      major: '飞机结构修理',
      grade: '2023级',
      batch: '2023级校外实习（第二批）',
      preferences: [],
      status: 'unsubmitted',
      scores: { gpa: 2.9, english: 'None', computer: 'NCRE-1' }
    },
  ]);

  // --- Handlers ---
  const handleGradeClick = (record: GradeGroup) => {
    setSelectedGrade(record);
  };

  const handleBackToGrades = () => {
    setSelectedGrade(null);
  };

  const handleView = (record: StudentApplication) => {
    setCurrentRecord(record);
    setViewModalOpen(true);
  };

  const handleRemind = () => {
    message.success('已向未填报学生发送提醒短信');
  };

  // --- Columns ---
  const gradeColumns: ColumnsType<GradeGroup> = [
    { title: '年级', dataIndex: 'grade', key: 'grade', render: (text) => <span className="font-medium text-blue-600 text-lg">{text}</span> },
    { title: '总人数', dataIndex: 'studentCount', key: 'studentCount', render: (c) => <span className="font-semibold">{c} 人</span> },
    { 
      title: '已填报', 
      dataIndex: 'submittedCount', 
      key: 'submittedCount',
      render: (c) => <Tag color="green">{c} 人</Tag>
    },
    { 
      title: '未填报', 
      dataIndex: 'unsubmittedCount', 
      key: 'unsubmittedCount',
      render: (c) => c > 0 ? <Tag color="orange">{c} 人</Tag> : <Tag color="default">0 人</Tag>
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" size="small" ghost onClick={() => handleGradeClick(record)}>查看详情</Button>
      ),
    },
  ];

  const studentColumns: ColumnsType<StudentApplication> = [
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '姓名', dataIndex: 'name', key: 'name', render: (text) => <span className="font-medium">{text}</span> },
    { title: '专业', dataIndex: 'major', key: 'major' },
    { title: '填报批次', dataIndex: 'batch', key: 'batch', ellipsis: true },
    { 
      title: '志愿预览', 
      dataIndex: 'preferences', 
      key: 'preferences',
      render: (prefs: string[]) => (
        <div className="flex gap-1 flex-wrap max-w-[300px]">
          {prefs.length > 0 ? prefs.slice(0, 3).map((p, i) => (
            <Tag key={i} className="mr-0 text-xs">{i + 1}.{p}</Tag>
          )) : <span className="text-gray-400 text-xs">未填报</span>}
          {prefs.length > 3 && <Tag className="mr-0 text-xs">...</Tag>}
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        status === 'submitted' 
          ? <Badge status="success" text="已填报" />
          : <Badge status="warning" text="未填报" />
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="link" size="small" icon={<Eye className="w-3 h-3" />} onClick={() => handleView(record)}>详情</Button>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">学生填报管理</h1>
        <p className="text-gray-500 mt-1">查看各年级学生的校外实习志愿填报情况</p>
      </div>

      {!selectedGrade ? (
        // --- Grade List View ---
        <Card variant="borderless" className="shadow-sm rounded-xl">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">选择年级</h2>
            <div className="flex gap-4">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索年级" style={{ width: 300 }} />
              <Button type="primary">查询</Button>
            </div>
          </div>
          <Table columns={gradeColumns} dataSource={grades} rowKey="id" />
        </Card>
      ) : (
        // --- Student List View ---
        <Card variant="borderless" className="shadow-sm rounded-xl">
          <div className="mb-4 flex items-center gap-2">
            <Button icon={<ChevronLeft className="w-4 h-4" />} onClick={handleBackToGrades}>返回年级列表</Button>
            <span className="text-gray-400">|</span>
            <span className="font-semibold text-lg text-blue-700">{selectedGrade.grade}</span>
            <Tag className="ml-2">填报详情</Tag>
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-wrap gap-4 mb-6 justify-between items-end">
            <div className="flex gap-4 flex-1 flex-wrap">
              <Select placeholder="实习批次" style={{ width: 220 }} allowClear>
                <Select.Option value="batch1">2023级校外实习（第一批）</Select.Option>
                <Select.Option value="batch2">2023级校外实习（第二批）</Select.Option>
              </Select>
              <Select placeholder="填报状态" style={{ width: 150 }} allowClear>
                <Select.Option value="submitted">已填报</Select.Option>
                <Select.Option value="unsubmitted">未填报</Select.Option>
              </Select>
              <Input 
                prefix={<Search className="w-4 h-4 text-gray-400" />} 
                placeholder="搜索姓名/学号" 
                style={{ width: 200 }} 
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
              />
            </div>
            <Space>
              <Button icon={<Mail className="w-4 h-4" />} onClick={handleRemind}>
                一键催办
              </Button>
              <Button icon={<FileText className="w-4 h-4" />}>
                导出数据
              </Button>
            </Space>
          </div>

          <Table 
            columns={studentColumns} 
            dataSource={students.filter(s => s.name.includes(searchText) || s.studentId.includes(searchText))} 
            rowKey="id" 
          />
        </Card>
      )}

      {/* View Detail Modal */}
      <Modal
        title="学生填报详情"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>关闭</Button>
        ]}
        width={700}
        centered
      >
        {currentRecord && (
          <div className="py-4">
            <Descriptions title="基本信息" bordered column={2}>
              <Descriptions.Item label="姓名">{currentRecord.name}</Descriptions.Item>
              <Descriptions.Item label="学号">{currentRecord.studentId}</Descriptions.Item>
              <Descriptions.Item label="年级">{currentRecord.grade}</Descriptions.Item>
              <Descriptions.Item label="专业">{currentRecord.major}</Descriptions.Item>
              <Descriptions.Item label="填报批次" span={2}>{currentRecord.batch}</Descriptions.Item>
              <Descriptions.Item label="填报时间">{currentRecord.submitTime || '-'}</Descriptions.Item>
              <Descriptions.Item label="状态">
                 {currentRecord.status === 'submitted' ? <Tag color="green">已填报</Tag> : <Tag color="orange">未填报</Tag>}
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Descriptions title="成绩信息" bordered column={2}>
              <Descriptions.Item label="GPA">{currentRecord.scores.gpa}</Descriptions.Item>
              <Descriptions.Item label="英语等级">{currentRecord.scores.english}</Descriptions.Item>
              <Descriptions.Item label="计算机等级" span={2}>{currentRecord.scores.computer}</Descriptions.Item>
            </Descriptions>

            <Divider />
            
            <h3 className="text-base font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <UserCheck className="w-4 h-4" /> 志愿填报信息
            </h3>
            
            {currentRecord.preferences.length > 0 ? (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <div className="space-y-3">
                        {currentRecord.preferences.map((company, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                                    {index + 1}
                                </div>
                                <span className="font-medium text-gray-700">{company}</span>
                                {index === 0 && <Tag color="blue" className="ml-2">第一志愿</Tag>}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-8 bg-gray-50 rounded-lg text-gray-400">
                    <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                    <p>该学生尚未提交志愿信息</p>
                </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentApplication;
