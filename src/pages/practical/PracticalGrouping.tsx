import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, InputNumber, message, Row, Col, Divider, Tooltip, Input, Space } from 'antd';
import { Settings, User, ArrowRight, Search, Users, LayoutGrid } from 'lucide-react';
import type { ColumnsType } from 'antd/es/table';
import { useNavigate } from 'react-router-dom';

interface BatchSummary {
  id: string;
  name: string;
  academicYear: string;
  grade: string;
  studentCount: number;
  groupCount: number;
  status: 'active' | 'upcoming' | 'ended';
}

const PracticalGrouping: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>('active');

  // Mock Data
  const batches: BatchSummary[] = [
    { id: '1', name: '2023级 M7 实训第一批', academicYear: '2024-2025', grade: '2023级', studentCount: 30, groupCount: 5, status: 'active' },
    { id: '2', name: '2023级 M7 实训第二批', academicYear: '2024-2025', grade: '2023级', studentCount: 0, groupCount: 0, status: 'upcoming' },
  ];

  const columns: ColumnsType<BatchSummary> = [
    { title: '实训计划名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium text-blue-600">{t}</span> },
    { title: '所属学年', dataIndex: 'academicYear', key: 'academicYear' },
    { title: '开放年级', dataIndex: 'grade', key: 'grade' },
    { 
        title: '学生总数', 
        dataIndex: 'studentCount', 
        key: 'studentCount',
        render: (count) => <span className="font-bold">{count} 人</span>
    },
    { 
        title: '已分小组', 
        dataIndex: 'groupCount', 
        key: 'groupCount',
        render: (count) => count > 0 ? <Tag color="purple">{count} 组</Tag> : <Tag>未分组</Tag>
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
        <Button 
            type="primary" 
            ghost 
            size="small" 
            icon={<LayoutGrid className="w-4 h-4" />} 
            onClick={() => navigate(`/admin/practical/groups/${record.id}`)}
        >
            分组管理
        </Button>
      ),
    },
  ];

  const filteredBatches = batches.filter(b => {
      const matchName = b.name.includes(searchText);
      const matchStatus = statusFilter ? b.status === statusFilter : true;
      return matchName && matchStatus;
  });

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">分组管理</h1>
        <p className="text-gray-500 mt-1">查看实训批次分组概况，进入详情进行自动或手动分组</p>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex gap-4">
          <Input 
            prefix={<Search className="w-4 h-4 text-gray-400" />} 
            placeholder="搜索批次名称" 
            style={{ width: 300 }} 
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          <Select 
            placeholder="状态筛选" 
            style={{ width: 150 }} 
            allowClear 
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <Select.Option value="active">进行中</Select.Option>
            <Select.Option value="upcoming">未开始</Select.Option>
            <Select.Option value="ended">已结束</Select.Option>
          </Select>
        </div>

        <Table 
            columns={columns} 
            dataSource={filteredBatches} 
            rowKey="id" 
        />
      </Card>
    </div>
  );
};

export default PracticalGrouping;
