import React, { useState } from 'react';
import { Table, Button, Input, Modal, Form, Space, message, Card, Upload, Tooltip, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Edit, Trash2, Search, Upload as UploadIcon, FileSpreadsheet, Briefcase } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  city: string;
  address: string;
  contactPerson: string;
  contactPhone: string;
  priority: number;
  description: string;
}

const CompanyManagement: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  // Mock Data
  const [companies, setCompanies] = useState<Company[]>([
    {
      id: '1',
      name: '中国国际航空公司',
      city: '北京市',
      address: '顺义区天竺空港工业区',
      contactPerson: '王经理',
      contactPhone: '010-12345678',
      priority: 5,
      description: '国航机务工程部',
    },
    {
      id: '2',
      name: '东方航空技术有限公司',
      city: '上海市',
      address: '长宁区虹桥机场',
      contactPerson: '李主管',
      contactPhone: '021-87654321',
      priority: 4,
      description: '东航技术维修基地',
    },
    {
      id: '3',
      name: '南方航空机务工程部',
      city: '广州市',
      address: '白云区白云机场',
      contactPerson: '张总监',
      contactPhone: '020-12345678',
      priority: 5,
      description: '南航维修基地',
    },
    {
      id: '4',
      name: '深圳航空有限责任公司',
      city: '深圳市',
      address: '宝安区宝安机场',
      contactPerson: '刘经理',
      contactPhone: '0755-87654321',
      priority: 3,
      description: '深航机务维修中心',
    },
    {
      id: '5',
      name: '厦门航空有限公司',
      city: '厦门市',
      address: '湖里区高崎机场',
      contactPerson: '陈主管',
      contactPhone: '0592-12345678',
      priority: 4,
      description: '厦航技术维修部',
    },
    {
      id: '6',
      name: '四川航空股份有限公司',
      city: '成都市',
      address: '双流区双流机场',
      contactPerson: '赵经理',
      contactPhone: '028-87654321',
      priority: 3,
      description: '川航机务工程部',
    },
    {
      id: '7',
      name: '海南航空控股股份有限公司',
      city: '海口市',
      address: '美兰区美兰机场',
      contactPerson: '钱主管',
      contactPhone: '0898-12345678',
      priority: 3,
      description: '海航技术维修中心',
    },
    {
      id: '8',
      name: '吉祥航空有限公司',
      city: '上海市',
      address: '浦东新区浦东机场',
      contactPerson: '孙经理',
      contactPhone: '021-12345678',
      priority: 2,
      description: '吉祥航空维修部',
    },
    {
      id: '9',
      name: '春秋航空股份有限公司',
      city: '上海市',
      address: '浦东新区浦东机场',
      contactPerson: '周主管',
      contactPhone: '021-23456789',
      priority: 2,
      description: '春秋航空机务维修中心',
    },
    {
      id: '10',
      name: '首都航空有限公司',
      city: '北京市',
      address: '顺义区首都机场',
      contactPerson: '吴经理',
      contactPhone: '010-23456789',
      priority: 3,
      description: '首都航空维修部',
    },
  ]);

  const columns: ColumnsType<Company> = [
    { title: '企业名称', dataIndex: 'name', key: 'name', render: (text) => <span className="font-medium text-blue-600">{text}</span> },
    { title: '城市', dataIndex: 'city', key: 'city' },
    { title: '地址', dataIndex: 'address', key: 'address' },
    { title: '联系人', dataIndex: 'contactPerson', key: 'contactPerson' },
    { title: '联系电话', dataIndex: 'contactPhone', key: 'contactPhone' },
    { title: '优先级', dataIndex: 'priority', key: 'priority', render: (priority) => (
      <Tag color="blue">{priority}</Tag>
    ) },
    { title: '简介', dataIndex: 'description', key: 'description', ellipsis: true },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<Edit className="w-3 h-3" />} onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" danger size="small" icon={<Trash2 className="w-3 h-3" />} onClick={() => handleDelete(record.id)}>删除</Button>
        </Space>
      ),
    },
  ];

  const handleEdit = (record: Company) => {
    setEditingCompany(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该企业吗？',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        setCompanies(prev => prev.filter(c => c.id !== id));
        message.success('删除成功');
      }
    });
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (editingCompany) {
        setCompanies(prev => prev.map(c => c.id === editingCompany.id ? { ...c, ...values } : c));
        message.success('更新成功');
      } else {
        const newCompany = { ...values, id: Date.now().toString() };
        setCompanies(prev => [...prev, newCompany]);
        message.success('创建成功');
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditingCompany(null);
    });
  };

  const handleCreate = () => {
    setEditingCompany(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleImport = () => {
    message.success('模拟导入成功：已导入 5 家企业数据');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">企业管理</h1>
          <p className="text-gray-500 mt-1">管理校外实习合作企业信息</p>
        </div>
        <Space>
          <Upload showUploadList={false} beforeUpload={() => false} onChange={handleImport}>
             <Button icon={<FileSpreadsheet className="w-4 h-4" />}>批量导入</Button>
          </Upload>
          <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={handleCreate}>新增企业</Button>
        </Space>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex gap-4">
          <Input 
            prefix={<Search className="w-4 h-4 text-gray-400" />} 
            placeholder="搜索企业名称" 
            style={{ width: 300 }} 
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          <Button type="primary">查询</Button>
        </div>
        <Table 
          columns={columns} 
          dataSource={companies.filter(c => c.name.includes(searchText))} 
          rowKey="id" 
        />
      </Card>

      <Modal
        title={editingCompany ? '编辑企业' : '新增企业'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="企业名称" rules={[{ required: true, message: '请输入企业名称' }]}>
            <Input placeholder="例如：中国国际航空公司" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="city" label="城市" rules={[{ required: true, message: '请输入城市' }]}>
              <Input placeholder="例如：北京市、上海市、广州市" />
            </Form.Item>
            <Form.Item name="priority" label="优先级" rules={[{ required: true, message: '请设置优先级' }]}>
              <Input type="number" min={1} max={5} placeholder="1-5，5为最高" />
            </Form.Item>
          </div>
          <Form.Item name="address" label="地址" rules={[{ required: true, message: '请输入企业地址' }]}>
            <Input placeholder="请输入详细地址" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="contactPerson" label="联系人" rules={[{ required: true, message: '请输入联系人' }]}>
              <Input placeholder="姓名" />
            </Form.Item>
            <Form.Item name="contactPhone" label="联系电话" rules={[{ required: true, message: '请输入联系电话' }]}>
              <Input placeholder="电话号码" />
            </Form.Item>
          </div>
          <Form.Item name="description" label="简介">
            <Input.TextArea rows={3} placeholder="企业简要介绍" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CompanyManagement;
