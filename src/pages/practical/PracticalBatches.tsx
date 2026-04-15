import React, { useState } from 'react';
import { Table, Button, Card, Tag, Space, Modal, Form, Select, Input, Transfer, message, Badge, Tooltip, InputNumber } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Search, Users, Edit, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PracticalBatch {
  id: string;
  name: string;
  academicYear: string;
  project: string; 
  period: string;
  grade: string;
  capacity: number;
  studentCount: number;
  status: 'active' | 'upcoming' | 'ended';
}

const PracticalBatches: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBatch, setCurrentBatch] = useState<PracticalBatch | null>(null);
  const [batchForm] = Form.useForm();
  
  // Mock Data: Batches
  const [batches, setBatches] = useState<PracticalBatch[]>([
    { id: '1', name: '2023级 M7 实训第一批', academicYear: '2024-2025', project: 'M7 维护工作', grade: '2023级', period: '2025-03-10 ~ 2025-03-20', capacity: 30, studentCount: 28, status: 'active' },
    { id: '2', name: '2023级 M7 实训第二批', academicYear: '2024-2025', project: 'M7 维护工作', grade: '2023级', period: '2025-03-21 ~ 2025-03-31', capacity: 30, studentCount: 0, status: 'upcoming' },
  ]);

  const handleCreateBatch = () => {
    batchForm.resetFields();
    setIsModalOpen(true);
  };

  const submitBatch = () => {
    batchForm.validateFields().then(values => {
      const newBatch: PracticalBatch = {
        id: Date.now().toString(),
        name: values.name,
        academicYear: values.academicYear,
        project: values.project,
        grade: values.grade,
        period: `${values.startDate} ~ ${values.endDate}`,
        capacity: values.capacity,
        studentCount: 0,
        status: 'upcoming'
      };
      setBatches([...batches, newBatch]);
      setIsModalOpen(false);
      message.success('实训计划创建成功');
    });
  };

  const columns: ColumnsType<PracticalBatch> = [
    { title: '实训计划名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium text-blue-600">{t}</span> },
    { title: '所属学年', dataIndex: 'academicYear', key: 'academicYear' },
    { title: '开放年级', dataIndex: 'grade', key: 'grade' },
    { title: '实训周期', dataIndex: 'period', key: 'period' },
    { 
      title: '容量情况', 
      key: 'capacity',
      render: (_, r) => {
        const isFull = r.studentCount >= r.capacity;
        return (
          <Tooltip title={isFull ? "人数已满" : "名额充足"}>
             <span className={`font-medium ${isFull ? 'text-red-500' : 'text-green-600'}`}>
               {r.studentCount} / {r.capacity}
             </span>
          </Tooltip>
        );
      }
    },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => {
        const map = { active: { color: 'green', text: '进行中' }, upcoming: { color: 'blue', text: '未开始' }, ended: { color: 'default', text: '已结束' } };
        const s = map[status as keyof typeof map];
        return <Tag color={s.color}>{s.text}</Tag>;
      }
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<Users className="w-4 h-4" />} onClick={() => navigate(`/admin/practical/batches/${record.id}`)}>人员管理</Button>
          <Button type="link" size="small" icon={<Edit className="w-4 h-4" />}>编辑</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">实训批次配置</h1>
          <p className="text-gray-500 mt-1">管理校内实训的批次安排与人员名单</p>
        </div>
        <Button type="primary" icon={<Plus className="w-4 h-4" />} size="large" onClick={handleCreateBatch}>新增批次</Button>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex gap-4">
          <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索批次名称" style={{ width: 300 }} />
          <Select placeholder="状态" style={{ width: 150 }} allowClear>
            <Select.Option value="active">进行中</Select.Option>
            <Select.Option value="upcoming">未开始</Select.Option>
          </Select>
        </div>
        <Table columns={columns} dataSource={batches} rowKey="id" />
      </Card>

      {/* Create Batch Modal */}
      <Modal
        title="新增实训计划"
        open={isModalOpen}
        onOk={submitBatch}
        onCancel={() => setIsModalOpen(false)}
        okText="确认创建"
        cancelText="取消"
      >
        <Form form={batchForm} layout="vertical">
          <Form.Item name="name" label="实训计划名称" rules={[{ required: true }]}>
            <Input placeholder="例如：2023级 M7 维护工作实训" />
          </Form.Item>
          <div className="flex gap-4">
            <Form.Item name="academicYear" label="所属学年" rules={[{ required: true }]} className="flex-1">
              <Select>
                <Select.Option value="2024-2025">2024-2025</Select.Option>
                <Select.Option value="2025-2026">2025-2026</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="grade" label="开放年级" rules={[{ required: true }]} className="flex-1">
              <Select>
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <Form.Item name="project" label="实训项目" rules={[{ required: true }]}>
            <Input placeholder="例如：M7 维护工作" />
          </Form.Item>
          <div className="flex gap-4">
            <Form.Item name="startDate" label="开始日期" rules={[{ required: true }]} className="flex-1">
              <Input type="date" />
            </Form.Item>
            <Form.Item name="endDate" label="结束日期" rules={[{ required: true }]} className="flex-1">
              <Input type="date" />
            </Form.Item>
          </div>
          <Form.Item name="capacity" label="最大学生人数" rules={[{ required: true }]}>
            <InputNumber min={1} className="w-full" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PracticalBatches;
