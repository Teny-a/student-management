import React, { useState } from 'react';
import { Table, Button, Card, Tag, Space, Input, Select, message, Popconfirm, Badge } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Filter, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface StudentExemption {
  id: string;
  studentId: string;
  name: string;
  major: string;
  grade: string;
  course: string; // Course to be exempted from
  reason?: string; // e.g., "Already passed CCAR exam"
  status: 'normal' | 'exempted';
}

const ExemptionManagement: React.FC = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Mock Data
  const [data, setData] = useState<StudentExemption[]>([
    { id: '1', studentId: '2023001', name: '张三', major: '飞机维修', grade: '2023级', course: 'M7 维护工作', status: 'normal' },
    { id: '2', studentId: '2023002', name: '李四', major: '飞机维修', grade: '2023级', course: 'M7 维护工作', status: 'exempted', reason: '持有CCAR执照' },
    { id: '3', studentId: '2023003', name: '王五', major: '电子工程', grade: '2023级', course: 'M4 电子基础', status: 'normal' },
    { id: '4', studentId: '2023004', name: '赵六', major: '飞机维修', grade: '2023级', course: 'M7 维护工作', status: 'normal' },
  ]);

  const columns: ColumnsType<StudentExemption> = [
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '姓名', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
    { title: '专业', dataIndex: 'major', key: 'major' },
    { title: '涉及课程', dataIndex: 'course', key: 'course' },
    { 
      title: '状态', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => (
        status === 'exempted' 
          ? <Tag color="orange" icon={<CheckCircle className="w-3 h-3 inline mr-1" />}>已免修</Tag> 
          : <Tag color="blue">正常修读</Tag>
      )
    },
    { title: '备注', dataIndex: 'reason', key: 'reason', render: (t) => t || '-' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        record.status === 'normal' ? (
          <Popconfirm title="确认免修？" onConfirm={() => handleExempt([record.id])}>
            <Button type="link" size="small" className="text-orange-500">免修</Button>
          </Popconfirm>
        ) : (
          <Popconfirm title="确认恢复修读？" onConfirm={() => handleRestore([record.id])}>
            <Button type="link" size="small">恢复</Button>
          </Popconfirm>
        )
      ),
    },
  ];

  const handleExempt = (ids: React.Key[]) => {
    setData(prev => prev.map(item => ids.includes(item.id) ? { ...item, status: 'exempted', reason: '管理员批量免修' } : item));
    message.success(`已将 ${ids.length} 名学生设为免修`);
    setSelectedRowKeys([]);
  };

  const handleRestore = (ids: React.Key[]) => {
    setData(prev => prev.map(item => ids.includes(item.id) ? { ...item, status: 'normal', reason: undefined } : item));
    message.success(`已恢复 ${ids.length} 名学生的修读资格`);
    setSelectedRowKeys([]);
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">免修管理</h1>
        <p className="text-gray-500 mt-1">批量管理学生的校内理论课堂免修资格</p>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4">
            <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索姓名/学号" style={{ width: 200 }} />
            <Select placeholder="课程筛选" style={{ width: 150 }} allowClear>
              <Select.Option value="M7">M7 维护工作</Select.Option>
              <Select.Option value="M4">M4 电子基础</Select.Option>
            </Select>
            <Select placeholder="状态" style={{ width: 120 }} allowClear>
              <Select.Option value="normal">正常</Select.Option>
              <Select.Option value="exempted">已免修</Select.Option>
            </Select>
            <Button type="primary">查询</Button>
          </div>
          
          <Space>
            <Button 
              danger 
              disabled={!selectedRowKeys.length} 
              onClick={() => handleExempt(selectedRowKeys)}
            >
              批量免修
            </Button>
            <Button 
              disabled={!selectedRowKeys.length}
              onClick={() => handleRestore(selectedRowKeys)}
            >
              批量恢复
            </Button>
          </Space>
        </div>

        <div className="mb-4 text-gray-500 text-sm">
          已选择 <span className="font-bold text-blue-600">{selectedRowKeys.length}</span> 名学生
        </div>

        <Table 
          rowSelection={rowSelection} 
          columns={columns} 
          dataSource={data} 
          rowKey="id" 
          pagination={{ defaultPageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default ExemptionManagement;
