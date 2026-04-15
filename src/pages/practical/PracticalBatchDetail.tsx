import React, { useState } from 'react';
import { Card, Table, Button, Tabs, Breadcrumb, Input, Select, Tag, Tooltip, message, Transfer, Modal, Descriptions } from 'antd';
import { ArrowLeft, Plus, Trash2, Search, Upload, Download, Users, UserPlus } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import type { ColumnsType } from 'antd/es/table';

interface Student {
  key: string;
  name: string;
  studentId: string;
  major: string;
  className: string;
  score: number;
}

const PracticalBatchDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('list');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Mock Batch Info
  const batchInfo = {
    id: id,
    name: '2023级 M7 实训第一批',
    academicYear: '2024-2025',
    project: 'M7 维护工作',
    grade: '2023级',
    period: '2025-03-10 ~ 2025-03-20',
    capacity: 30,
    studentCount: 28,
    status: 'active'
  };

  // Mock Students Data
  const [students, setStudents] = useState<Student[]>(
    Array.from({ length: 28 }).map((_, i) => ({
      key: i.toString(),
      name: `学生${i + 1}`,
      studentId: `20230${100 + i}`,
      major: '飞机维修',
      className: '机务1班',
      score: Math.floor(Math.random() * 40) + 60,
    }))
  );

  // Mock Available Students for Adding
  const [availableStudents, setAvailableStudents] = useState<Student[]>(
    Array.from({ length: 50 }).map((_, i) => ({
      key: `avail_${i}`,
      name: `待选学生${i + 1}`,
      studentId: `20230${200 + i}`,
      major: '飞机维修',
      className: '机务2班',
      score: Math.floor(Math.random() * 40) + 60,
    }))
  );
  
  const [targetKeys, setTargetKeys] = useState<string[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  const handleRemoveBatch = () => {
    if (selectedRowKeys.length === 0) return message.warning('请先选择学生');
    Modal.confirm({
      title: '确认移除',
      content: `确定要移除选中的 ${selectedRowKeys.length} 名学生吗？`,
      onOk: () => {
        setStudents(prev => prev.filter(s => !selectedRowKeys.includes(s.key)));
        setSelectedRowKeys([]);
        message.success('移除成功');
      }
    });
  };

  const handleAddStudents = () => {
    // Convert target keys to student objects and add to main list
    const newStudents = availableStudents.filter(s => targetKeys.includes(s.key)).map(s => ({
        ...s,
        key: Date.now() + s.key // Regenerate key to avoid conflict
    }));
    
    if (students.length + newStudents.length > batchInfo.capacity) {
        message.error('超出批次最大容量，无法添加');
        return;
    }

    setStudents([...students, ...newStudents]);
    setTargetKeys([]);
    setActiveTab('list');
    message.success(`成功添加 ${newStudents.length} 名学生`);
  };

  const columns: ColumnsType<Student> = [
    { title: '学号', dataIndex: 'studentId' },
    { title: '姓名', dataIndex: 'name' },
    { title: '班级', dataIndex: 'className' },
    { title: '专业', dataIndex: 'major' },
    { 
        title: '平时成绩', 
        dataIndex: 'score', 
        sorter: (a, b) => a.score - b.score,
        render: (score) => <span className="font-bold text-blue-600">{score}</span> 
    },
    {
      title: '操作',
      key: 'action',
      render: (_, r) => (
        <Button 
            type="text" 
            danger 
            size="small" 
            icon={<Trash2 className="w-4 h-4" />}
            onClick={() => {
                setStudents(prev => prev.filter(s => s.key !== r.key));
                message.success('已移除');
            }}
        >
            移除
        </Button>
      ),
    },
  ];

  return (
    <div className="p-6">
      <Breadcrumb className="mb-4" items={[
        { title: '校内实训' },
        { title: <a onClick={() => navigate('/admin/practical/batches')}>实训批次</a> },
        { title: '人员管理' },
      ]} />

      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Button icon={<ArrowLeft className="w-5 h-5" />} type="text" onClick={() => navigate('/admin/practical/batches')} />
            {batchInfo.name}
          </h1>
          <div className="ml-10 mt-2 flex gap-6 text-gray-500 text-sm">
             <span>实训项目：{batchInfo.project}</span>
             <span>周期：{batchInfo.period}</span>
             <span>容量：<span className={students.length >= batchInfo.capacity ? 'text-red-500 font-bold' : 'text-green-600 font-bold'}>{students.length} / {batchInfo.capacity}</span></span>
          </div>
        </div>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'list',
              label: <span className="flex items-center gap-2"><Users className="w-4 h-4"/> 已选名单 ({students.length})</span>,
              children: (
                <div>
                   <div className="mb-4 flex justify-between">
                      <div className="flex gap-2">
                          <Input prefix={<Search className="w-4 h-4 text-gray-400"/>} placeholder="搜索姓名/学号" style={{ width: 250 }} />
                          <Button>查询</Button>
                      </div>
                      <div className="flex gap-2">
                          <Button type="primary" onClick={() => setActiveTab('add')}>添加学生</Button>
                          <Button danger disabled={selectedRowKeys.length === 0} onClick={handleRemoveBatch}>批量移除</Button>
                          <Button icon={<Download className="w-4 h-4"/>}>导出名单</Button>
                      </div>
                   </div>
                   <Table 
                      rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
                      dataSource={students} 
                      columns={columns} 
                      rowKey="key"
                   />
                </div>
              )
            },
            {
              key: 'add',
              label: <span className="flex items-center gap-2"><UserPlus className="w-4 h-4"/> 添加学生</span>,
              children: (
                <div className="max-w-5xl mx-auto">
                    <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-blue-800 mb-1">添加方式</h3>
                            <p className="text-blue-600 text-sm">支持从学生库手动选择，或通过 Excel 批量导入。</p>
                        </div>
                        <div className="flex gap-2">
                            <Button icon={<Upload className="w-4 h-4"/>}>批量导入</Button>
                        </div>
                    </div>

                    <div className="border rounded-lg p-4 bg-white">
                        <div className="mb-4 font-bold border-b pb-2">从学生库选择</div>
                        <Transfer
                            dataSource={availableStudents}
                            titles={['待选学生库', '确认添加名单']}
                            targetKeys={targetKeys}
                            selectedKeys={selectedKeys}
                            onChange={setTargetKeys}
                            onSelectChange={(source, target) => setSelectedKeys([...source, ...target])}
                            render={(item) => (
                                <div className="flex justify-between items-center">
                                    <span>{item.name} - {item.className}</span>
                                    <Tag>{item.score}分</Tag>
                                </div>
                            )}
                            listStyle={{ width: '45%', height: 400 }}
                            showSearch
                            filterOption={(inputValue, item) => item.name.indexOf(inputValue) > -1 || item.studentId.indexOf(inputValue) > -1}
                        />
                        <div className="mt-4 flex justify-end">
                            <Button size="large" onClick={() => setActiveTab('list')} className="mr-2">取消</Button>
                            <Button type="primary" size="large" onClick={handleAddStudents} disabled={targetKeys.length === 0}>
                                确认添加 {targetKeys.length} 人
                            </Button>
                        </div>
                    </div>
                </div>
              )
            }
          ]}
        />
      </Card>
    </div>
  );
};

export default PracticalBatchDetail;
