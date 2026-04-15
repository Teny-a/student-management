import React, { useState } from 'react';
import { Table, Button, Card, Tag, Space, Modal, Form, Select, Input, Transfer, message, Badge } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Search, Users, Edit, Trash2 } from 'lucide-react';

interface TheoryBatch {
  id: string;
  name: string;
  grade: string;
  course: string;
  period: string;
  studentCount: number;
  status: 'active' | 'upcoming' | 'ended';
}

interface Student {
  key: string;
  title: string; // Name
  description: string; // ID - Major
  major: string;
}

const TheoryBatches: React.FC = () => {
  const [isManageOpen, setIsManageOpen] = useState(false);
  
  // Edit/Create Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<TheoryBatch | null>(null);
  const [form] = Form.useForm();

  // Manage Students State
  const [currentBatchForManage, setCurrentBatchForManage] = useState<TheoryBatch | null>(null);
  const [targetKeys, setTargetKeys] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  // Mock Data: Batches
  const [batches, setBatches] = useState<TheoryBatch[]>([
    { id: '1', name: '2023级 M7 理论班 A', grade: '2023级', course: 'M7 维护工作', period: '2025-03-01 ~ 2025-04-15', studentCount: 45, status: 'active' },
    { id: '2', name: '2023级 M9 理论班 B', grade: '2023级', course: 'M9 人为因素', period: '2025-03-01 ~ 2025-03-15', studentCount: 38, status: 'upcoming' },
  ]);

  // Mock Data: Students for Transfer
  const mockStudents: Student[] = Array.from({ length: 20 }).map((_, i) => ({
    key: i.toString(),
    title: `学生${i + 1}`,
    description: `20230${i + 1} - 飞机维修`,
    major: '飞机维修',
  }));

  // Handle Edit/Create
  const handleEdit = (record: TheoryBatch) => {
    setEditingBatch(record);
    form.setFieldsValue(record);
    setIsEditModalOpen(true);
  };

  const handleCreate = () => {
    setEditingBatch(null);
    form.resetFields();
    setIsEditModalOpen(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个批次吗？此操作无法撤销。',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        setBatches(prev => prev.filter(b => b.id !== id));
        message.success('批次已删除');
      }
    });
  };

  const handleSaveBatch = async () => {
    try {
      const values = await form.validateFields();
      if (editingBatch) {
        // Update
        setBatches(prev => prev.map(b => b.id === editingBatch.id ? { ...b, ...values } : b));
        message.success('更新成功');
      } else {
        // Create
        const newBatch = { 
          ...values, 
          id: Date.now().toString(), 
          studentCount: 0,
          status: values.status || 'upcoming'
        };
        setBatches(prev => [...prev, newBatch]);
        message.success('创建成功');
      }
      setIsEditModalOpen(false);
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // Handle Manage Students
  const handleManageStudents = (batch: TheoryBatch) => {
    setCurrentBatchForManage(batch);
    // Simulate fetching existing students for this batch
    setTargetKeys(['1', '3', '5']); 
    setIsManageOpen(true);
  };

  const handleTransferChange = (nextTargetKeys: string[]) => {
    setTargetKeys(nextTargetKeys);
  };

  const handleTransferSelectChange = (sourceSelectedKeys: string[], targetSelectedKeys: string[]) => {
    setSelectedKeys([...sourceSelectedKeys, ...targetSelectedKeys]);
  };

  const saveStudents = () => {
    if (currentBatchForManage) {
      setBatches(prev => prev.map(b => b.id === currentBatchForManage.id ? { ...b, studentCount: targetKeys.length } : b));
      message.success(`已更新 ${currentBatchForManage.name} 的学生名单，共 ${targetKeys.length} 人`);
      setIsManageOpen(false);
    }
  };

  const columns: ColumnsType<TheoryBatch> = [
    { title: '批次名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium text-blue-600">{t}</span> },
    { title: '年级', dataIndex: 'grade', key: 'grade' },
    { title: '课程', dataIndex: 'course', key: 'course' },
    { title: '时间周期', dataIndex: 'period', key: 'period' },
    { title: '学生人数', dataIndex: 'studentCount', key: 'studentCount', render: (c) => <Badge count={c} showZero color="#108ee9" /> },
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
      width: 200,
      render: (_, record) => (
        <div className="flex gap-1">
          <Button type="link" size="small" style={{ padding: '0 4px' }} icon={<Users className="w-3 h-3" />} onClick={() => handleManageStudents(record)}>管理</Button>
          <Button type="link" size="small" style={{ padding: '0 4px' }} icon={<Edit className="w-3 h-3" />} onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" danger size="small" style={{ padding: '0 4px' }} icon={<Trash2 className="w-3 h-3" />} onClick={() => handleDelete(record.id)}>删除</Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">执照培训班管理</h1>
          <p className="text-gray-500 mt-1">创建理论课堂批次，并批量安排学生</p>
        </div>
        <Button type="primary" icon={<Plus className="w-4 h-4" />} size="large" onClick={handleCreate}>新增批次</Button>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex gap-4">
          <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索班次名称" style={{ width: 300 }} />
          <Select placeholder="年级" style={{ width: 150 }} allowClear>
            <Select.Option value="2023级">2023级</Select.Option>
            <Select.Option value="2024级">2024级</Select.Option>
            <Select.Option value="2025级">2025级</Select.Option>
          </Select>
          <Select placeholder="状态" style={{ width: 150 }} allowClear>
            <Select.Option value="active">进行中</Select.Option>
            <Select.Option value="upcoming">未开始</Select.Option>
            <Select.Option value="ended">已结束</Select.Option>
          </Select>
        </div>
        <Table columns={columns} dataSource={batches} rowKey="id" />
      </Card>

      {/* Edit/Create Modal */}
      <Modal
        title={editingBatch ? '编辑批次' : '新增批次'}
        open={isEditModalOpen}
        onOk={handleSaveBatch}
        onCancel={() => setIsEditModalOpen(false)}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="批次名称" rules={[{ required: true, message: '请输入批次名称' }]}>
            <Input placeholder="例如：2023级 M7 理论班 A" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="grade" label="年级" rules={[{ required: true, message: '请选择年级' }]}>
              <Select placeholder="选择年级">
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
                <Select.Option value="2025级">2025级</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="course" label="课程" rules={[{ required: true, message: '请输入课程名称' }]}>
              <Input placeholder="例如：M7 维护工作" />
            </Form.Item>
          </div>
          <Form.Item name="period" label="时间周期" rules={[{ required: true, message: '请输入时间周期' }]}>
            <Input placeholder="例如：2025-03-01 ~ 2025-04-15" />
          </Form.Item>
          <Form.Item name="status" label="状态" initialValue="upcoming">
            <Select>
              <Select.Option value="upcoming">未开始</Select.Option>
              <Select.Option value="active">进行中</Select.Option>
              <Select.Option value="ended">已结束</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Manage Students Modal */}
      <Modal
        title={`管理学生 - ${currentBatchForManage?.name}`}
        open={isManageOpen}
        onOk={saveStudents}
        onCancel={() => setIsManageOpen(false)}
        width={800}
        centered
        okText="保存更改"
        cancelText="取消"
      >
        <div className="mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100 text-sm text-blue-700">
          <p>提示：左侧为待选学生库（支持按条件筛选），右侧为已加入该课堂的学生。支持批量穿梭操作。</p>
        </div>
        <div className="mb-4 flex gap-4">
           <Select placeholder="筛选专业" style={{ width: 150 }} defaultValue="飞机维修">
             <Select.Option value="飞机维修">飞机维修</Select.Option>
             <Select.Option value="电子工程">电子工程</Select.Option>
           </Select>
           <Select placeholder="筛选年级" style={{ width: 120 }} defaultValue="2023级">
             <Select.Option value="2023级">2023级</Select.Option>
           </Select>
           <Button type="default">应用筛选</Button>
        </div>
        <Transfer
          dataSource={mockStudents}
          titles={['待选学生', '已入班学生']}
          targetKeys={targetKeys}
          selectedKeys={selectedKeys}
          onChange={handleTransferChange}
          onSelectChange={handleTransferSelectChange}
          render={(item) => (
            <div className="flex justify-between">
              <span>{item.title}</span>
              <span className="text-gray-400 text-xs">{item.description}</span>
            </div>
          )}
          listStyle={{
            width: 350,
            height: 400,
          }}
          showSearch
        />
      </Modal>
    </div>
  );
};

export default TheoryBatches;
