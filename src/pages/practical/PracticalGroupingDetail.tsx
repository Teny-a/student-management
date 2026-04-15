import React, { useState } from 'react';
import { Card, Select, Button, Table, Tag, InputNumber, message, Breadcrumb, Space } from 'antd';
import { Settings, ArrowLeft } from 'lucide-react';
import type { ColumnsType } from 'antd/es/table';
import { useParams, useNavigate } from 'react-router-dom';

interface Student {
  id: string;
  name: string;
  studentId: string;
  className: string;
  score: number;
  group: number | null;
}

const PracticalGroupingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [groupCount, setGroupCount] = useState<number>(5);
  const [loading, setLoading] = useState(false);

  // Mock Data: 30 Students
  const generateStudents = () => Array.from({ length: 30 }).map((_, i) => ({
    id: (i + 1).toString(),
    name: `学生${i + 1}`,
    studentId: `20230${100 + i}`,
    className: '机务1班',
    score: Math.floor(Math.random() * 40) + 60, // 60-100
    group: null as number | null,
  })).sort((a, b) => b.score - a.score);

  const [students, setStudents] = useState<Student[]>(generateStudents());

  const handleAutoGroup = () => {
    setLoading(true);
    setTimeout(() => {
      const newStudents = [...students].sort((a, b) => b.score - a.score);
      const studentsPerGroup = Math.ceil(newStudents.length / groupCount);
      
      const grouped = newStudents.map((s, index) => ({
        ...s,
        group: Math.floor(index / studentsPerGroup) + 1
      }));

      setStudents(grouped);
      setLoading(false);
      message.success(`已按成绩高低自动分为 ${groupCount} 组`);
    }, 1000);
  };

  const columns: ColumnsType<Student> = [
    { title: '排名', key: 'rank', width: 80, render: (_, __, index) => index + 1 },
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '班级', dataIndex: 'className', key: 'className' },
    { 
      title: '前序成绩', 
      dataIndex: 'score', 
      key: 'score', 
      sorter: (a, b) => a.score - b.score,
      render: (score) => <span className="font-bold text-blue-600">{score}</span>
    },
    { 
      title: '当前分组', 
      dataIndex: 'group', 
      key: 'group',
      filters: Array.from({ length: groupCount }).map((_, i) => ({ text: `第 ${i+1} 组`, value: i+1 })),
      onFilter: (value, record) => record.group === value,
      render: (group) => group ? <Tag color="purple">第 {group} 组</Tag> : <Tag>未分组</Tag>
    },
    {
      title: '调整分组',
      key: 'action',
      render: (_, record) => (
        <Select 
          value={record.group} 
          style={{ width: 120 }} 
          placeholder="选择分组"
          onChange={(val) => {
            setStudents(prev => prev.map(s => s.id === record.id ? { ...s, group: val } : s));
          }}
        >
          {Array.from({ length: groupCount }).map((_, i) => (
            <Select.Option key={i+1} value={i+1}>第 {i+1} 组</Select.Option>
          ))}
        </Select>
      )
    }
  ];

  return (
    <div className="p-6 h-[calc(100vh-64px)] flex flex-col">
      <Breadcrumb className="mb-4" items={[
        { title: '校内实训' },
        { title: <a onClick={() => navigate('/admin/practical/groups')}>分组管理</a> },
        { title: '分组详情' },
      ]} />

      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Button icon={<ArrowLeft className="w-5 h-5" />} type="text" onClick={() => navigate('/admin/practical/groups')} />
            2023级 M7 实训第一批 - 分组管理
          </h1>
          <p className="text-gray-500 mt-1 ml-10">
            总人数：{students.length} 人 | 已分组：{students.filter(s => s.group).length} 人
          </p>
        </div>
      </div>

      <div className="flex gap-4 mb-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 items-center">
        <span className="font-bold text-gray-700">自动分组设置：</span>
        <span className="text-gray-600">分组数量</span>
        <InputNumber min={1} max={20} value={groupCount} onChange={(v) => setGroupCount(v || 1)} />
        <Button 
          type="primary" 
          icon={<Settings className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />}
          onClick={handleAutoGroup}
          loading={loading}
        >
          按成绩高低自动分组
        </Button>
        <span className="text-gray-400 text-sm ml-2">说明：按成绩从高到低排序，依次填入各组</span>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm p-6 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto">
          <Table 
            dataSource={students} 
            columns={columns} 
            rowKey="id" 
            pagination={false}
            sticky
            size="middle"
          />
        </div>
      </div>
    </div>
  );
};

export default PracticalGroupingDetail;
