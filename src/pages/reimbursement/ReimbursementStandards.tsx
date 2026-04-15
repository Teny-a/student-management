import React, { useState } from 'react';
import { Table, Button, Card, Input, InputNumber, Form, Modal, message, Space, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Edit, Trash2, Search, MapPin, DollarSign } from 'lucide-react';

interface ReimbursementStandard {
  id: string;
  city: string;
  maxAmount: number;
  description?: string;
}

const ReimbursementStandards: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  
  // Mock Data
  const [data, setData] = useState<ReimbursementStandard[]>([
    { id: '1', city: '北京', maxAmount: 1200, description: '包含首都机场及大兴机场周边' },
    { id: '2', city: '上海', maxAmount: 1000, description: '虹桥及浦东' },
    { id: '3', city: '广州', maxAmount: 800, description: '省内实习' },
    { id: '4', city: '成都', maxAmount: 1500, description: '西南地区' },
  ]);

  const columns: ColumnsType<ReimbursementStandard> = [
    { 
      title: '实习地点', 
      dataIndex: 'city', 
      key: 'city',
      render: (t) => (
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span className="font-bold text-gray-700">{t}</span>
        </div>
      )
    },
    { 
      title: '最高报销额度 (元)', 
      dataIndex: 'maxAmount', 
      key: 'maxAmount',
      render: (amount) => (
        <Tag color="green" className="text-base px-3 py-1">
          ¥ {amount}
        </Tag>
      )
    },
    { title: '备注说明', dataIndex: 'description', key: 'description' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<Edit className="w-3 h-3" />}>编辑</Button>
          <Button type="link" danger size="small" icon={<Trash2 className="w-3 h-3" />}>删除</Button>
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newItem: ReimbursementStandard = {
        id: Date.now().toString(),
        ...values
      };
      setData([...data, newItem]);
      setIsModalOpen(false);
      form.resetFields();
      message.success('添加成功');
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">报销标准设置</h1>
          <p className="text-gray-500 mt-1">管理各实习地点的交通费用报销上限</p>
        </div>
        <Button 
          type="primary" 
          icon={<Plus className="w-4 h-4" />} 
          size="large"
          onClick={() => setIsModalOpen(true)}
        >
          新增标准
        </Button>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 w-96">
          <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索城市" />
        </div>
        <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
      </Card>

      <Modal
        title="新增报销标准"
        open={isModalOpen}
        onOk={handleAdd}
        onCancel={() => setIsModalOpen(false)}
        centered
      >
        <Form form={form} layout="vertical">
          <Form.Item name="city" label="实习地点 (城市)" rules={[{ required: true, message: '请输入城市名称' }]}>
            <Input placeholder="例如：深圳" size="large" />
          </Form.Item>
          <Form.Item name="maxAmount" label="最高报销额度 (元)" rules={[{ required: true, message: '请输入金额' }]}>
            <InputNumber 
              style={{ width: '100%' }} 
              size="large" 
              prefix="¥" 
              placeholder="0.00" 
              min={0}
            />
          </Form.Item>
          <Form.Item name="description" label="备注说明">
            <Input.TextArea placeholder="可选填" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ReimbursementStandards;
