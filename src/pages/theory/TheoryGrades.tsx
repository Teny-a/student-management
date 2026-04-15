import React, { useState } from 'react';
import { Table, Button, Select, Space, Tag, message, Input, Form } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Download, Upload } from 'lucide-react';

interface TheoryGrade {
  id: string;
  studentId: string;
  name: string;
  gender: string;
  major: string;
  M1: number | null;
  M2: number | null;
  M3: number | null;
  M5: number | null;
  makeupM1: number | null;
  makeupM2: number | null;
  makeupM3: number | null;
  makeupM5: number | null;
  remark: string;
  exemption: boolean;
}

const TheoryGrades: React.FC = () => {
  // --- State ---
  const [searchForm] = Form.useForm();
  const [searchText, setSearchText] = useState<{
    name?: string;
    studentId?: string;
    major?: string;
    gender?: string;
  }>({});

  // --- Mock Data ---
  const [grades] = useState<TheoryGrade[]>([
    { id: '1', studentId: '20230101', name: '张伟', gender: '男', major: '飞机维修', M1: 85, M2: 90, M3: 88, M5: 92, makeupM1: null, makeupM2: null, makeupM3: null, makeupM5: null, remark: '', exemption: false },
    { id: '2', studentId: '20230205', name: '李强', gender: '男', major: '电子设备', M1: 78, M2: 82, M3: 75, M5: 80, makeupM1: 80, makeupM2: null, makeupM3: 85, makeupM5: null, remark: 'M1和M3需要补考', exemption: false },
    { id: '3', studentId: '20230312', name: '王磊', gender: '男', major: '结构修理', M1: 65, M2: 70, M3: 68, M5: 72, makeupM1: 75, makeupM2: 78, makeupM3: 72, makeupM5: 75, remark: '全部需要补考', exemption: false },
    { id: '4', studentId: '20230408', name: '刘洋', gender: '男', major: '通用维修', M1: 90, M2: 95, M3: 88, M5: 92, makeupM1: null, makeupM2: null, makeupM3: null, makeupM5: null, remark: '优秀', exemption: true },
    { id: '5', studentId: '20230515', name: '陈杰', gender: '男', major: '部件修理', M1: 82, M2: 85, M3: 80, M5: 88, makeupM1: null, makeupM2: null, makeupM3: null, makeupM5: null, remark: '', exemption: false },
  ]);

  // --- Handlers ---
  const handleSearch = (values: any) => {
    setSearchText(values);
  };

  const handleResetSearch = () => {
    searchForm.resetFields();
    setSearchText({});
  };

  const handleExport = () => {
    message.success('正在导出数据，请稍候...');
  };

  const handleImport = () => {
    message.success('正在导入数据，请稍候...');
  };

  const handleSetExemption = (id: string) => {
    message.success('已设置免修');
  };

  // --- Helper Functions ---
  const getFilteredGrades = () => {
    let filtered = [...grades];
    
    // Search Filters
    if (searchText.name) {
      filtered = filtered.filter(s => s.name.includes(searchText.name!));
    }
    if (searchText.studentId) {
      filtered = filtered.filter(s => s.studentId.includes(searchText.studentId!));
    }
    if (searchText.major) {
      filtered = filtered.filter(s => s.major.includes(searchText.major!));
    }
    if (searchText.gender) {
      filtered = filtered.filter(s => s.gender === searchText.gender!);
    }
    
    return filtered;
  };

  // --- Columns ---
  const columns: ColumnsType<TheoryGrade> = [
    { title: '班级', dataIndex: 'major' },
    { title: '姓名', dataIndex: 'name' },
    { title: '性别', dataIndex: 'gender' },
    { title: '学号', dataIndex: 'studentId' },
    { title: 'M1', dataIndex: 'M1', render: (value) => value || '-' },
    { title: 'M2', dataIndex: 'M2', render: (value) => value || '-' },
    { title: 'M3', dataIndex: 'M3', render: (value) => value || '-' },
    { title: 'M5', dataIndex: 'M5', render: (value) => value || '-' },
    { title: '补差M1', dataIndex: 'makeupM1', render: (value) => value || '-' },
    { title: '补差M2', dataIndex: 'makeupM2', render: (value) => value || '-' },
    { title: '补差M3', dataIndex: 'makeupM3', render: (value) => value || '-' },
    { title: '补差M5', dataIndex: 'makeupM5', render: (value) => value || '-' },
    { title: '备注', dataIndex: 'remark', render: (value) => value || '-' },
    { 
      title: '状态', 
      render: (_, record) => (
        record.exemption ? <Tag color="green">免修</Tag> : <Tag color="blue">正常</Tag>
      )
    },
    { title: '操作', render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" onClick={() => handleSetExemption(record.id)}>设置免修</Button>
        </Space>
      )
    }
  ];

  return (
    <div className="p-6">
      {/* Top Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">理论课成绩表</h1>
          <p className="text-gray-500 mt-1">管理学生理论课成绩，支持导入导出和免修设置</p>
        </div>
        <Space>
          <Button icon={<Upload className="w-4 h-4" />} onClick={handleImport}>导入</Button>
          <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
        </Space>
      </div>

      {/* Search Bar */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
        <Form form={searchForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
          <Form.Item name="name" className="!mb-0 !mr-0">
            <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear />
          </Form.Item>
          <Form.Item name="studentId" className="!mb-0 !mr-0">
            <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear />
          </Form.Item>
          <Form.Item name="major" className="!mb-0 !mr-0">
            <Select placeholder="选择专业" style={{ width: 160 }} allowClear>
              <Select.Option value="飞机维修">飞机维修</Select.Option>
              <Select.Option value="电子设备">电子设备</Select.Option>
              <Select.Option value="结构修理">结构修理</Select.Option>
              <Select.Option value="通用维修">通用维修</Select.Option>
              <Select.Option value="部件修理">部件修理</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="gender" className="!mb-0 !mr-0">
            <Select placeholder="选择性别" style={{ width: 120 }} allowClear>
              <Select.Option value="男">男</Select.Option>
              <Select.Option value="女">女</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item className="!mb-0">
            <Space>
              <Button type="primary" htmlType="submit">查询</Button>
              <Button onClick={handleResetSearch}>重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </div>

      {/* Table */}
      <div className="border border-gray-200 rounded-lg">
        <Table 
          columns={columns}
          dataSource={getFilteredGrades()}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </div>
    </div>
  );
};

export default TheoryGrades;