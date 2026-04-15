import React, { useState } from 'react';
import { Card, Select, Table, InputNumber, Button, message, Tag, Typography } from 'antd';
import { Save, Search } from 'lucide-react';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;

interface Student {
  id: string;
  name: string;
  studentId: string;
  className: string;
  practicalScore: number | null;
}

const PracticalGrades: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState<string>('1');
  const [loading, setLoading] = useState(false);

  // Mock Data
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: '张伟', studentId: '20230101', className: '机务1班', practicalScore: 85 },
    { id: '2', name: '李强', studentId: '20230205', className: '电子2班', practicalScore: null },
    { id: '3', name: '王磊', studentId: '20230312', className: '结构1班', practicalScore: 92 },
    { id: '4', name: '赵敏', studentId: '20230408', className: '通航1班', practicalScore: null },
  ]);

  const handleScoreChange = (id: string, score: number | null) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, practicalScore: score } : s));
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success('成绩保存成功');
    }, 1000);
  };

  const columns: ColumnsType<Student> = [
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '班级', dataIndex: 'className', key: 'className' },
    { 
      title: '实训成绩', 
      dataIndex: 'practicalScore', 
      key: 'practicalScore',
      render: (score, record) => (
        <InputNumber 
          min={0} 
          max={100} 
          value={score} 
          onChange={(val) => handleScoreChange(record.id, val)}
          placeholder="输入成绩"
          style={{ width: 120 }}
        />
      )
    },
    {
      title: '状态',
      key: 'status',
      render: (_, r) => r.practicalScore !== null ? <Tag color="green">已录入</Tag> : <Tag color="orange">未录入</Tag>
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <Title level={2} className="!mb-0">实训成绩录入</Title>
          <p className="text-gray-500 mt-1">录入及管理学生的校内实训成绩</p>
        </div>
        <Button type="primary" icon={<Save className="w-4 h-4" />} onClick={handleSave} loading={loading}>
          保存所有更改
        </Button>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 flex items-center gap-4">
          <span className="font-bold text-gray-700">选择实训批次：</span>
          <Select 
            value={selectedBatch} 
            onChange={setSelectedBatch} 
            style={{ width: 300 }}
            options={[
              { value: '1', label: '2023级 M7 实训第一批' },
              { value: '2', label: '2023级 M7 实训第二批' }
            ]}
          />
        </div>

        <Table 
          dataSource={students} 
          columns={columns} 
          rowKey="id" 
          pagination={false}
        />
      </Card>
    </div>
  );
};

export default PracticalGrades;
