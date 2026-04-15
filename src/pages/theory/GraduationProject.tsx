import React, { useState } from 'react';
import { Table, Button, Select, Space, Input, Form, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Download, Upload } from 'lucide-react';

interface GraduationProject {
  id: string;
  studentId: string;
  name: string;
  gender: string;
  major: string;
  score: number | null;
  remark: string;
}

const GraduationProject: React.FC = () => {
  // --- State ---
  const [searchForm] = Form.useForm();
  const [searchText, setSearchText] = useState<{
    name?: string;
    studentId?: string;
    major?: string;
    gender?: string;
  }>({});

  // --- Mock Data ---
  const [projects] = useState<GraduationProject[]>([
    { id: '1', studentId: '20230101', name: '张伟', gender: '男', major: '飞机维修', score: 92, remark: '优秀' },
    { id: '2', studentId: '20230205', name: '李强', gender: '男', major: '电子设备', score: 85, remark: '良好' },
    { id: '3', studentId: '20230312', name: '王磊', gender: '男', major: '结构修理', score: 78, remark: '中等' },
    { id: '4', studentId: '20230408', name: '刘洋', gender: '男', major: '通用维修', score: 90, remark: '优秀' },
    { id: '5', studentId: '20230515', name: '陈杰', gender: '男', major: '部件修理', score: 88, remark: '良好' },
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

  // --- Helper Functions ---
  const getFilteredProjects = () => {
    let filtered = [...projects];
    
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
  const columns: ColumnsType<GraduationProject> = [
    { title: '班级', dataIndex: 'major' },
    { title: '姓名', dataIndex: 'name' },
    { title: '性别', dataIndex: 'gender' },
    { title: '学号', dataIndex: 'studentId' },
    { title: '毕业设计成绩', dataIndex: 'score', render: (value) => value || '-' },
    { title: '备注', dataIndex: 'remark', render: (value) => value || '-' },
  ];

  return (
    <div className="p-6">
      {/* Top Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">毕业设计</h1>
          <p className="text-gray-500 mt-1">管理学生毕业设计成绩，支持导入导出</p>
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
          dataSource={getFilteredProjects()}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </div>
    </div>
  );
};

export default GraduationProject;