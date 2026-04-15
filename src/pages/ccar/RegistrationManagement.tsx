import React, { useState } from 'react';
import { Table, Button, Input, Select, Tag, Modal, Space, message, Card, Tooltip, Descriptions, Divider } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, CheckCircle, XCircle, Mail, Eye, ChevronLeft, CreditCard, AlertTriangle } from 'lucide-react';

// --- Interfaces ---

interface GradeGroup {
  id: string;
  grade: string; // e.g., "2023级"
  studentCount: number;
  pendingCount: number;
  passedUnpaidCount: number;
  passedPaidCount: number;
  rejectedCount: number;
}

interface StudentRegistration {
  id: string;
  studentId: string;
  name: string;
  major: string;
  grade: string;
  class: string; // Added class/batch info
  applyTime: string;
  status: 'PENDING' | 'PASSED_UNPAID' | 'PASSED_PAID' | 'REJECTED';
  rejectReason?: string;
  scores: {
    gpa: number;
    english: string;
    computer: string;
  };
}

const RegistrationManagement: React.FC = () => {
  // --- State: View Mode (Grade List vs Student List) ---
  const [selectedGrade, setSelectedGrade] = useState<GradeGroup | null>(null);

  // --- State: Student List Management ---
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  
  // Modals
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [batchRejectModalOpen, setBatchRejectModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  
  const [currentRecord, setCurrentRecord] = useState<StudentRegistration | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // --- Mock Data: Grades ---
  const [grades] = useState<GradeGroup[]>([
    { 
      id: '1', 
      grade: '2023级', 
      studentCount: 245, 
      pendingCount: 45, 
      passedUnpaidCount: 120, 
      passedPaidCount: 75, 
      rejectedCount: 5 
    },
    { 
      id: '2', 
      grade: '2024级', 
      studentCount: 180, 
      pendingCount: 12, 
      passedUnpaidCount: 150, 
      passedPaidCount: 10, 
      rejectedCount: 8 
    },
    { 
      id: '3', 
      grade: '2025级', 
      studentCount: 0, 
      pendingCount: 0, 
      passedUnpaidCount: 0, 
      passedPaidCount: 0, 
      rejectedCount: 0 
    },
  ]);

  // --- Mock Data: Students ---
  const [students, setStudents] = useState<StudentRegistration[]>([
    {
      id: '1',
      studentId: '20230101',
      name: '张伟',
      major: '飞机机电设备维修',
      grade: '2023级',
      class: 'CCAR-66R3 执照理论培训班（第一期）',
      applyTime: '2025-01-02 10:00',
      status: 'PENDING',
      scores: { gpa: 3.8, english: 'CET-4', computer: 'NCRE-2' }
    },
    {
      id: '2',
      studentId: '20230205',
      name: '李强',
      major: '飞机电子设备维修',
      grade: '2023级',
      class: 'CCAR-66R3 执照理论培训班（第一期）',
      applyTime: '2025-01-03 14:20',
      status: 'PASSED_UNPAID',
      scores: { gpa: 3.5, english: 'CET-4', computer: 'NCRE-2' }
    },
    {
      id: '3',
      studentId: '20230312',
      name: '王磊',
      major: '飞机结构修理',
      grade: '2023级',
      class: 'CCAR-66R3 执照理论培训班（第二期）',
      applyTime: '2025-01-04 09:15',
      status: 'REJECTED',
      rejectReason: '英语等级不符合要求',
      scores: { gpa: 3.0, english: 'None', computer: 'NCRE-1' }
    },
    {
      id: '4',
      studentId: '20230408',
      name: '刘洋',
      major: '通用航空器维修',
      grade: '2023级',
      class: 'CCAR-66R3 执照基础培训班',
      applyTime: '2025-01-05 11:30',
      status: 'PASSED_PAID',
      scores: { gpa: 3.9, english: 'CET-6', computer: 'NCRE-3' }
    },
    {
      id: '5',
      studentId: '20230515',
      name: '陈杰',
      major: '飞机部件修理',
      grade: '2023级',
      class: 'CCAR-66R3 执照基础培训班',
      applyTime: '2025-01-06 16:45',
      status: 'PENDING',
      scores: { gpa: 3.2, english: 'CET-4', computer: 'NCRE-2' }
    }
  ]);

  // --- Actions: Grade Selection ---
  const handleGradeClick = (record: GradeGroup) => {
    setSelectedGrade(record);
    setSelectedRowKeys([]); // Reset selection when entering a grade
  };

  const handleBackToGrades = () => {
    setSelectedGrade(null);
  };

  // --- Actions: Student Management ---
  const handleApprove = (id: string) => {
    Modal.confirm({
      title: '确认通过审核',
      content: '确定要通过该学生的报名申请吗？通过后学生将收到缴费通知。',
      okText: '确认通过',
      cancelText: '取消',
      onOk: () => {
        setStudents(prev => prev.map(item => item.id === id ? { ...item, status: 'PASSED_UNPAID' } : item));
        message.success('已审核通过');
      }
    });
  };

  const handleMarkAsPaid = (id: string) => {
    Modal.confirm({
      title: '确认缴费',
      content: '确定要标记该学生为已缴费状态吗？',
      okText: '确认已缴费',
      cancelText: '取消',
      onOk: () => {
        setStudents(prev => prev.map(item => item.id === id ? { ...item, status: 'PASSED_PAID' } : item));
        message.success('已标记为已缴费');
      }
    });
  };

  const openRejectModal = (record: StudentRegistration) => {
    setCurrentRecord(record);
    setRejectModalOpen(true);
    setRejectReason('');
  };

  const handleRejectConfirm = () => {
    if (!rejectReason.trim()) {
      message.error('请输入拒绝原因');
      return;
    }
    if (currentRecord) {
      setStudents(prev => prev.map(item => item.id === currentRecord.id ? { ...item, status: 'REJECTED', rejectReason } : item));
      setRejectModalOpen(false);
      message.success('已拒绝申请');
    }
  };

  const handleView = (record: StudentRegistration) => {
    setCurrentRecord(record);
    setViewModalOpen(true);
  };

  // --- Batch Actions ---
  const handleBatchApprove = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要通过的学员');
      return;
    }
    Modal.confirm({
      title: `批量通过确认`,
      content: `确定要批量通过选中的 ${selectedRowKeys.length} 位学员的申请吗？`,
      okText: '确认通过',
      cancelText: '取消',
      onOk: () => {
        setStudents(prev => prev.map(item => 
          selectedRowKeys.includes(item.id) && item.status === 'PENDING'
            ? { ...item, status: 'PASSED_UNPAID' } 
            : item
        ));
        message.success(`已批量通过 ${selectedRowKeys.length} 位学员`);
        setSelectedRowKeys([]);
      }
    });
  };

  const handleBatchRejectClick = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要拒绝的学员');
      return;
    }
    setRejectReason('');
    setBatchRejectModalOpen(true);
  };

  const handleBatchRejectConfirm = () => {
    if (!rejectReason.trim()) {
      message.error('请输入拒绝原因');
      return;
    }
    setStudents(prev => prev.map(item => 
      selectedRowKeys.includes(item.id) && item.status === 'PENDING'
        ? { ...item, status: 'REJECTED', rejectReason } 
        : item
    ));
    message.success(`已批量拒绝 ${selectedRowKeys.length} 位学员`);
    setBatchRejectModalOpen(false);
    setSelectedRowKeys([]);
  };

  const handleBatchMarkPaid = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要标记缴费的学员');
      return;
    }
    Modal.confirm({
      title: `批量缴费确认`,
      content: `确定要将选中的 ${selectedRowKeys.length} 位学员标记为已缴费吗？`,
      okText: '确认已缴费',
      cancelText: '取消',
      onOk: () => {
        setStudents(prev => prev.map(item => 
          selectedRowKeys.includes(item.id) && item.status === 'PASSED_UNPAID'
            ? { ...item, status: 'PASSED_PAID' } 
            : item
        ));
        message.success(`已批量标记 ${selectedRowKeys.length} 位学员为已缴费`);
        setSelectedRowKeys([]);
      }
    });
  };

  const handleSendSMS = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要发送短信的学员');
      return;
    }
    message.loading('正在发送开班通知短信...', 1).then(() => {
      message.success(`成功向 ${selectedRowKeys.length} 位学员发送短信`);
    });
  };

  // --- Columns Definitions ---

  const gradeColumns: ColumnsType<GradeGroup> = [
    { title: '年级', dataIndex: 'grade', key: 'grade', render: (text) => <span className="font-medium text-blue-600 text-lg">{text}</span> },
    { title: '总报名人数', dataIndex: 'studentCount', key: 'studentCount', render: (c) => <span className="font-semibold">{c} 人</span> },
    { 
      title: '待审核', 
      dataIndex: 'pendingCount', 
      key: 'pendingCount',
      render: (c) => c > 0 ? <Tag color="orange">{c} 人</Tag> : <Tag color="default">0 人</Tag>
    },
    { 
      title: '已通过(未缴费)', 
      dataIndex: 'passedUnpaidCount', 
      key: 'passedUnpaidCount',
      render: (c) => c > 0 ? <Tag color="blue">{c} 人</Tag> : <Tag color="default">0 人</Tag>
    },
    { 
      title: '已通过(已缴费)', 
      dataIndex: 'passedPaidCount', 
      key: 'passedPaidCount',
      render: (c) => c > 0 ? <Tag color="green">{c} 人</Tag> : <Tag color="default">0 人</Tag>
    },
    { 
      title: '未通过', 
      dataIndex: 'rejectedCount', 
      key: 'rejectedCount',
      render: (c) => c > 0 ? <Tag color="red">{c} 人</Tag> : <Tag color="default">0 人</Tag>
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" size="small" ghost onClick={() => handleGradeClick(record)}>管理报名学生</Button>
      ),
    },
  ];

  const studentColumns: ColumnsType<StudentRegistration> = [
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '姓名', dataIndex: 'name', key: 'name', render: (text) => <span className="font-medium">{text}</span> },
    { title: '专业', dataIndex: 'major', key: 'major' },
    { title: '申请班次', dataIndex: 'class', key: 'class', ellipsis: true },
    { title: '申请时间', dataIndex: 'applyTime', key: 'applyTime' },
    { 
      title: '资格信息', 
      key: 'scores',
      render: (_, r) => (
        <div className="flex flex-col text-xs text-gray-500">
          <span>GPA: {r.scores.gpa}</span>
          <span>英语等级: {r.scores.english}</span>
          <span>计算机等级: {r.scores.computer}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => {
        const config = {
          PENDING: { color: 'orange', text: '待审核' },
          PASSED_UNPAID: { color: 'blue', text: '已通过(未缴费)' },
          PASSED_PAID: { color: 'green', text: '已通过(已缴费)' },
          REJECTED: { color: 'red', text: '未通过' },
        };
        const item = config[status];
        return (
          <Tooltip title={status === 'REJECTED' ? `原因: ${record.rejectReason}` : ''}>
            <Tag color={item.color}>{item.text}</Tag>
          </Tooltip>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <Space size="small">
          {record.status === 'PENDING' && (
            <>
              <Button type="link" size="small" onClick={() => handleApprove(record.id)}>通过</Button>
              <Button type="link" danger size="small" onClick={() => openRejectModal(record)}>拒绝</Button>
            </>
          )}
          {record.status === 'PASSED_UNPAID' && (
            <Button type="link" size="small" className="text-green-600" onClick={() => handleMarkAsPaid(record.id)}>缴费</Button>
          )}
          <Button type="link" size="small" className="text-gray-500" onClick={() => handleView(record)}>查看</Button>
        </Space>
      ),
    },
  ];

  // --- Render ---

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">报名管理</h1>
        <p className="text-gray-500 mt-1">审核学员报名资格，管理报名状态与通知</p>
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
            <Tag className="ml-2">报名学生总览</Tag>
          </div>

          {/* Filters & Actions */}
          <div className="flex flex-wrap gap-4 mb-6 justify-between items-end">
            <div className="flex gap-4 flex-1 flex-wrap">
              <Select placeholder="培训班次" style={{ width: 200 }} allowClear>
                <Select.Option value="class1">2023级 CCAR-66R3 执照理论培训班（第一期）</Select.Option>
                <Select.Option value="class2">2023级 CCAR-66R3 执照理论培训班（第二期）</Select.Option>
              </Select>
              <Select placeholder="审核状态" style={{ width: 150 }} allowClear>
                <Select.Option value="PENDING">待审核</Select.Option>
                <Select.Option value="PASSED_UNPAID">已通过(未缴费)</Select.Option>
                <Select.Option value="PASSED_PAID">已通过(已缴费)</Select.Option>
                <Select.Option value="REJECTED">未通过</Select.Option>
              </Select>
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索姓名/学号" style={{ width: 200 }} />
            </div>
            <Space>
              <Button icon={<Mail className="w-4 h-4" />} onClick={handleSendSMS}>
                群发短信
              </Button>
              <Button danger onClick={handleBatchRejectClick}>批量拒绝</Button>
              <Button onClick={handleBatchMarkPaid} icon={<CreditCard className="w-4 h-4"/>}>批量缴费</Button>
              <Button type="primary" onClick={handleBatchApprove}>批量通过</Button>
            </Space>
          </div>

          <Table 
            rowSelection={{
              selectedRowKeys,
              onChange: setSelectedRowKeys,
            }}
            columns={studentColumns} 
            dataSource={students} 
            rowKey="id" 
          />
        </Card>
      )}

      {/* Single Reject Modal */}
      <Modal
        title={
          <div className="text-lg font-bold border-b pb-3 mb-4 text-gray-800 flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-500" />
            <span>审核不通过</span>
          </div>
        }
        open={rejectModalOpen}
        onOk={handleRejectConfirm}
        onCancel={() => setRejectModalOpen(false)}
        okText="确认拒绝"
        cancelText="取消"
        okButtonProps={{ danger: true, size: 'large' }}
        cancelButtonProps={{ size: 'large' }}
        centered
        width={500}
        className="rounded-lg overflow-hidden"
      >
        <div className="px-2">
          <p className="mb-2 text-gray-600 font-medium">请填写不通过原因：</p>
          <Input.TextArea 
            rows={4} 
            value={rejectReason} 
            onChange={e => setRejectReason(e.target.value)}
            placeholder="例如：英语等级未达标，建议先完成CET-4考试"
            className="rounded-md"
          />
        </div>
      </Modal>

      {/* Batch Reject Modal */}
      <Modal
        title={
          <div className="text-lg font-bold border-b pb-3 mb-4 text-gray-800 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <span>批量审核不通过</span>
          </div>
        }
        open={batchRejectModalOpen}
        onOk={handleBatchRejectConfirm}
        onCancel={() => setBatchRejectModalOpen(false)}
        okText="确认批量拒绝"
        cancelText="取消"
        okButtonProps={{ danger: true, size: 'large' }}
        cancelButtonProps={{ size: 'large' }}
        centered
        width={500}
      >
        <div className="px-2">
          <p className="mb-2 text-gray-600">
            您即将拒绝 <span className="font-bold text-red-500">{selectedRowKeys.length}</span> 位学员的申请。
          </p>
          <p className="mb-2 text-gray-600 font-medium">请填写统一拒绝原因：</p>
          <Input.TextArea 
            rows={4} 
            value={rejectReason} 
            onChange={e => setRejectReason(e.target.value)}
            placeholder="例如：报名资料不全，请重新提交"
            className="rounded-md"
          />
        </div>
      </Modal>

      {/* View Detail Modal */}
      <Modal
        title="学员报名详情"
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
              <Descriptions.Item label="申请班次" span={2}>{currentRecord.class}</Descriptions.Item>
              <Descriptions.Item label="申请时间">{currentRecord.applyTime}</Descriptions.Item>
              <Descriptions.Item label="当前状态">
                <Tag color={
                  currentRecord.status === 'PENDING' ? 'orange' : 
                  currentRecord.status === 'PASSED_UNPAID' ? 'blue' : 
                  currentRecord.status === 'PASSED_PAID' ? 'green' : 'red'
                }>
                  {currentRecord.status === 'PENDING' ? '待审核' : 
                   currentRecord.status === 'PASSED_UNPAID' ? '已通过(未缴费)' : 
                   currentRecord.status === 'PASSED_PAID' ? '已通过(已缴费)' : '未通过'}
                </Tag>
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Descriptions title="资格审核信息" bordered column={2}>
              <Descriptions.Item label="GPA">{currentRecord.scores.gpa}</Descriptions.Item>
              <Descriptions.Item label="英语等级">{currentRecord.scores.english}</Descriptions.Item>
              <Descriptions.Item label="计算机等级" span={2}>{currentRecord.scores.computer}</Descriptions.Item>
            </Descriptions>

            {currentRecord.status === 'REJECTED' && (
              <>
                <Divider />
                <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                  <h4 className="text-red-800 font-medium mb-1">拒绝原因</h4>
                  <p className="text-red-600">{currentRecord.rejectReason}</p>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RegistrationManagement;
