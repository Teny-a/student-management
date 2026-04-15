import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, Space, message, Tag, Popconfirm } from 'antd';
import { Plus, Edit, Trash2, Calendar, Clock, Users } from 'lucide-react';
import type { InternshipBatch } from '../components/types';
import dayjs from 'dayjs';

const InternshipTimeManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<InternshipBatch | null>(null);
  const [form] = Form.useForm();

  const [batches, setBatches] = useState<InternshipBatch[]>([
    {
      id: '1',
      name: '2023级校外实习第一批',
      grade: '2023级',
      startDate: '2025-06-01',
      endDate: '2025-12-31',
      status: 'ACTIVE'
    },
    {
      id: '2',
      name: '2023级校外实习第二批',
      grade: '2023级',
      startDate: '2025-09-01',
      endDate: '2026-03-31',
      status: 'DRAFT'
    }
  ]);

  const columns = [
    {
      title: '批次名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: InternshipBatch) => (
        <div>
          <div className="font-medium">{text}</div>
          <div className="text-sm text-gray-500">{record.grade}</div>
        </div>
      )
    },
    {
      title: '实习周期',
      key: 'period',
      render: (record: InternshipBatch) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>{record.startDate} ~ {record.endDate}</span>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          'DRAFT': 'default',
          'ACTIVE': 'green',
          'COMPLETED': 'blue'
        };
        const labelMap: Record<string, string> = {
          'DRAFT': '草稿',
          'ACTIVE': '进行中',
          'COMPLETED': '已完成'
        };
        return <Tag color={colorMap[status]}>{labelMap[status]}</Tag>;
      }
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: InternshipBatch) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<Edit className="w-4 h-4" />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除"
            description="确定要删除这个实习批次吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确认"
            cancelText="取消"
          >
            <Button
              type="link"
              size="small"
              danger
              icon={<Trash2 className="w-4 h-4" />}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  const handleAdd = () => {
    setEditingBatch(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: InternshipBatch) => {
    setEditingBatch(record);
    form.setFieldsValue({
      name: record.name,
      grade: record.grade,
      status: record.status,
      startDate: dayjs(record.startDate),
      endDate: dayjs(record.endDate)
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setBatches(batches.filter(b => b.id !== id));
    message.success('删除成功');
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      const batchData: InternshipBatch = {
        id: editingBatch ? editingBatch.id : Date.now().toString(),
        name: values.name,
        grade: values.grade,
        status: values.status,
        startDate: values.startDate.format('YYYY-MM-DD'),
        endDate: values.endDate.format('YYYY-MM-DD')
      };

      if (editingBatch) {
        setBatches(batches.map(b => b.id === editingBatch.id ? batchData : b));
        message.success('更新成功');
      } else {
        setBatches([...batches, batchData]);
        message.success('创建成功');
      }
      setIsModalOpen(false);
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">实习时间管理</h1>
          <p className="text-gray-500 mt-1">配置各批次实习的时间周期</p>
        </div>
        <Button
          type="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={handleAdd}
        >
          新增批次
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <Table
          columns={columns}
          dataSource={batches}
          rowKey="id"
          pagination={false}
        />
      </div>

      <Modal
        title={editingBatch ? '编辑实习批次' : '新增实习批次'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText="确认"
        cancelText="取消"
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="批次名称"
            rules={[{ required: true, message: '请输入批次名称' }]}
          >
            <Input placeholder="例如：2023级校外实习第一批" />
          </Form.Item>
          <Form.Item
            name="grade"
            label="年级"
            rules={[{ required: true, message: '请选择年级' }]}
          >
            <Select placeholder="请选择年级">
              <Select.Option value="2023级">2023级</Select.Option>
              <Select.Option value="2024级">2024级</Select.Option>
              <Select.Option value="2025级">2025级</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Select.Option value="DRAFT">草稿</Select.Option>
              <Select.Option value="ACTIVE">进行中</Select.Option>
              <Select.Option value="COMPLETED">已完成</Select.Option>
            </Select>
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="startDate"
              label="开始日期"
              rules={[{ required: true, message: '请选择开始日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
            <Form.Item
              name="endDate"
              label="结束日期"
              rules={[{ required: true, message: '请选择结束日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default InternshipTimeManagement;
