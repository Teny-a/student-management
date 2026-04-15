import React, { useState, useEffect } from 'react';
import { Table, Button, Input, Modal, Form, Space, message, Card, Select, Upload, Tag } from 'antd';
import { useSearchParams } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Edit, Trash2, Search, FileSpreadsheet } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  type: string;
  requirements: string;
}

const JobManagement: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCompanyId = searchParams.get('companyId');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [companyFilter, setCompanyFilter] = useState<string | undefined>(initialCompanyId || undefined);

  // Mock Data
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: '机务维修实习生',
      companyId: '1',
      companyName: '中国国际航空公司',
      type: '一线维修',
      requirements: '飞机机电设备维修专业，英语CET-4以上',
    },
    {
      id: '2',
      title: '航材管理助理',
      companyId: '2',
      companyName: '东方航空技术有限公司',
      type: '后勤保障',
      requirements: '细心负责，熟练使用Office软件',
    },
  ]);

  // Mock Companies for Select
  const companies = [
    { id: '1', name: '中国国际航空公司' },
    { id: '2', name: '东方航空技术有限公司' },
  ];

  const columns: ColumnsType<Job> = [
    { title: '岗位名称', dataIndex: 'title', key: 'title', render: (text) => <span className="font-medium text-blue-600">{text}</span> },
    { title: '所属企业', dataIndex: 'companyName', key: 'companyName' },
    { title: '岗位类型', dataIndex: 'type', key: 'type', render: (t) => <Tag>{t}</Tag> },
    { title: '岗位要求', dataIndex: 'requirements', key: 'requirements', ellipsis: true },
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

  const handleEdit = (record: Job) => {
    setEditingJob(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除该岗位吗？',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        setJobs(prev => prev.filter(j => j.id !== id));
        message.success('删除成功');
      }
    });
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      const companyName = companies.find(c => c.id === values.companyId)?.name || '';
      const jobData = { ...values, companyName };

      if (editingJob) {
        setJobs(prev => prev.map(j => j.id === editingJob.id ? { ...j, ...jobData } : j));
        message.success('更新成功');
      } else {
        const newJob = { ...jobData, id: Date.now().toString() };
        setJobs(prev => [...prev, newJob]);
        message.success('创建成功');
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditingJob(null);
    });
  };

  const handleCreate = () => {
    setEditingJob(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleImport = () => {
    message.success('模拟导入成功：已导入 10 个岗位数据');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">岗位管理</h1>
          <p className="text-gray-500 mt-1">管理各企业提供的实习岗位信息</p>
        </div>
        <Space>
          <Upload showUploadList={false} beforeUpload={() => false} onChange={handleImport}>
             <Button icon={<FileSpreadsheet className="w-4 h-4" />}>批量导入</Button>
          </Upload>
          <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={handleCreate}>新增岗位</Button>
        </Space>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex gap-4">
          <Input 
            prefix={<Search className="w-4 h-4 text-gray-400" />} 
            placeholder="搜索岗位名称" 
            style={{ width: 300 }} 
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          <Select 
            placeholder="筛选企业" 
            style={{ width: 200 }} 
            allowClear
            value={companyFilter}
            onChange={setCompanyFilter}
          >
            {companies.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
          </Select>
          <Button type="primary">查询</Button>
        </div>
        <Table 
          columns={columns} 
          dataSource={jobs.filter(j => 
            j.title.includes(searchText) && 
            (!companyFilter || j.companyId === companyFilter)
          )} 
          rowKey="id" 
        />
      </Card>

      <Modal
        title={editingJob ? '编辑岗位' : '新增岗位'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText="保存"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="companyId" label="所属企业" rules={[{ required: true, message: '请选择企业' }]}>
            <Select placeholder="选择企业">
              {companies.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
            </Select>
          </Form.Item>
          <Form.Item name="title" label="岗位名称" rules={[{ required: true, message: '请输入岗位名称' }]}>
            <Input placeholder="例如：机务维修实习生" />
          </Form.Item>
          <Form.Item name="type" label="岗位类型" rules={[{ required: true, message: '请选择类型' }]}>
            <Select placeholder="选择类型">
              <Select.Option value="一线维修">一线维修</Select.Option>
              <Select.Option value="后勤保障">后勤保障</Select.Option>
              <Select.Option value="行政管理">行政管理</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="requirements" label="岗位要求">
            <Input.TextArea rows={3} placeholder="请输入岗位具体要求" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default JobManagement;
