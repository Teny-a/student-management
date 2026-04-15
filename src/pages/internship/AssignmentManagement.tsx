import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Table, Button, Select, Space, Tag, message, Modal, Radio, InputNumber, Divider, Input, Form } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Settings, RefreshCw, Save, X, ArrowUp, ArrowDown, Search, Download } from 'lucide-react';

// 导入子组件
import ConfigModal from './components/ConfigModal';

// 导入类型
import { GradeGroup, InternshipJob, Student, AssignConfig } from './components/types';

interface InternshipBatch {
  id: string;
  name: string;
  year: string;
  grade: string;
  startDate: string;
  endDate: string;
  applicationStart: string;
  applicationEnd: string;
  scope: string[];
  status: 'planning' | 'open' | 'ongoing' | 'ended';
  termCount: number;
}

interface InternshipTerm {
  id: string;
  batchId: string;
  name: string;
  startDate: string;
  endDate: string;
  applicationStart: string;
  applicationEnd: string;
  status: 'planning' | 'open' | 'ongoing' | 'ended';
  quota: number;
  applied: number;
}

const AssignmentManagement: React.FC = () => {
  const location = useLocation();

  // --- Data State ---
  const [grades] = useState<GradeGroup[]>([
    { id: '1', name: '2023级', studentCount: 245, assignedCount: 200, unassignedCount: 45, batchCount: 2 },
    { id: '2', name: '2024级', studentCount: 180, assignedCount: 0, unassignedCount: 180, batchCount: 1 },
  ]);

  // --- Global State ---
  const [selectedGrade, setSelectedGrade] = useState<GradeGroup | null>(grades[0] || null);
  const [activeMenu, setActiveMenu] = useState('batches');
  const [selectedBatch, setSelectedBatch] = useState<string>('');

  // --- Effect for URL Parameter ---
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const view = params.get('view');
    if (view && ['batches', 'terms', 'unassigned', 'assigned', 'all'].includes(view)) {
      setActiveMenu(view);
    }
  }, [location.search]);

  // Mock Batch Data
  const [batches] = useState<InternshipBatch[]>([
    {
      id: '1',
      name: '2023级校外实习批次',
      year: '2026届',
      grade: '2023级',
      startDate: '2025-07-01',
      endDate: '2025-12-31',
      applicationStart: '2025-05-01',
      applicationEnd: '2025-05-15',
      scope: ['飞机机电设备维修', '飞机电子设备维修', '飞机结构修理', '通用航空器维修'],
      status: 'open',
      termCount: 3,
    },
    {
      id: '2',
      name: '2024级校外实习批次',
      year: '2027届',
      grade: '2024级',
      startDate: '2026-07-01',
      endDate: '2026-12-31',
      applicationStart: '2026-05-01',
      applicationEnd: '2026-05-15',
      scope: ['飞机机电设备维修', '飞机电子设备维修', '飞机结构修理', '通用航空器维修'],
      status: 'planning',
      termCount: 2,
    },
  ]);

  // Mock Term Data
  const [terms] = useState<InternshipTerm[]>([
    {
      id: 't1',
      batchId: '1',
      name: '2023级校外实习 - 第一期',
      startDate: '2025-07-01',
      endDate: '2025-08-31',
      applicationStart: '2025-05-01',
      applicationEnd: '2025-05-10',
      status: 'ended',
      quota: 40,
      applied: 40,
    },
    {
      id: 't2',
      batchId: '1',
      name: '2023级校外实习 - 第二期',
      startDate: '2025-09-01',
      endDate: '2025-10-31',
      applicationStart: '2025-05-01',
      applicationEnd: '2025-05-15',
      status: 'ongoing',
      quota: 50,
      applied: 45,
    },
    {
      id: 't3',
      batchId: '1',
      name: '2023级校外实习 - 第三期',
      startDate: '2025-11-01',
      endDate: '2025-12-31',
      applicationStart: '2025-05-01',
      applicationEnd: '2025-05-15',
      status: 'open',
      quota: 60,
      applied: 20,
    },
    {
      id: 't4',
      batchId: '2',
      name: '2024级校外实习 - 第一期',
      startDate: '2026-07-01',
      endDate: '2026-08-31',
      applicationStart: '2026-05-01',
      applicationEnd: '2026-05-10',
      status: 'planning',
      quota: 45,
      applied: 0,
    },
    {
      id: 't5',
      batchId: '2',
      name: '2024级校外实习 - 第二期',
      startDate: '2026-09-01',
      endDate: '2026-10-31',
      applicationStart: '2026-05-01',
      applicationEnd: '2026-05-15',
      status: 'planning',
      quota: 55,
      applied: 0,
    },
  ]);

  // Mock Student Data
  const [students, setStudents] = useState<Student[]>([
    { id: '1', studentId: '20230101', name: '张伟', major: '飞机维修', grade: '2023级', scores: { gpa: 3.9, english: 'CET-6', computer: 'NCRE-3' }, assignedTermId: 't1', status: 'ASSIGNED' },
    { id: '2', studentId: '20230205', name: '李强', major: '电子设备', grade: '2023级', scores: { gpa: 3.5, english: 'CET-4', computer: 'NCRE-2' }, assignedTermId: 't2', status: 'ASSIGNED' },
    { id: '3', studentId: '20230312', name: '王磊', major: '结构修理', grade: '2023级', scores: { gpa: 2.8, english: 'None', computer: 'NCRE-1' }, assignedTermId: null, status: 'PENDING' },
    { id: '4', studentId: '20230408', name: '刘洋', major: '通用维修', grade: '2023级', scores: { gpa: 3.2, english: 'CET-4', computer: 'NCRE-2' }, assignedTermId: 't2', status: 'ASSIGNED' },
    { id: '5', studentId: '20230515', name: '陈杰', major: '部件修理', grade: '2023级', scores: { gpa: 3.7, english: 'CET-4', computer: 'NCRE-3' }, assignedTermId: 't1', status: 'ASSIGNED' },
    { id: '6', studentId: '20230622', name: '赵敏', major: '飞机维修', grade: '2023级', scores: { gpa: 3.6, english: 'CET-6', computer: 'NCRE-2' }, assignedTermId: null, status: 'PENDING' },
  ]);

  // --- Auto Assign State ---
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [configs, setConfigs] = useState<AssignConfig[]>([
    { id: 'default', name: '默认规则', weights: { gpa: 70, intent: 30 }, priorities: ['intent', 'gpa'] }
  ]);
  const [currentConfig, setCurrentConfig] = useState<AssignConfig>(configs[0]);
  const [newConfigName, setNewConfigName] = useState('');

  // --- Operation State ---
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [adjustModalOpen, setAdjustModalOpen] = useState(false);
  const [targetTermId, setTargetTermId] = useState('');
  
  // Auto Assign Preview
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewStudents, setPreviewStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);

  // --- Search & Filter State ---
  const [searchForm] = Form.useForm();
  const [searchText, setSearchText] = useState<{
    name?: string;
    studentId?: string;
    major?: string;
  }>({});

  // --- Helper Functions ---
  const getFilteredStudents = () => {
    if (!selectedGrade) return [];
    let filtered = students.filter(s => s.grade === selectedGrade.name);
    
    // Status Filter
    if (activeMenu === 'unassigned') {
      filtered = filtered.filter(s => s.status === 'PENDING');
    } else if (activeMenu === 'assigned') {
      filtered = filtered.filter(s => s.status === 'ASSIGNED');
    }
    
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
    
    return isPreviewMode ? previewStudents : filtered;
  };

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

  const handleSaveConfig = () => {
    if (newConfigName) {
      const newConfig = { ...currentConfig, id: Date.now().toString(), name: newConfigName };
      setConfigs([...configs, newConfig]);
      setCurrentConfig(newConfig);
      setNewConfigName('');
      message.success('新模版保存成功');
    } else {
      setConfigs(prev => prev.map(c => c.id === currentConfig.id ? currentConfig : c));
      message.success('规则更新成功');
    }
    setConfigModalOpen(false);
  };

  const movePriority = (index: number, direction: 'up' | 'down') => {
    const newPriorities = [...currentConfig.priorities];
    if (direction === 'up' && index > 0) {
      [newPriorities[index], newPriorities[index - 1]] = [newPriorities[index - 1], newPriorities[index]];
    } else if (direction === 'down' && index < newPriorities.length - 1) {
      [newPriorities[index], newPriorities[index + 1]] = [newPriorities[index + 1], newPriorities[index]];
    }
    setCurrentConfig({ ...currentConfig, priorities: newPriorities });
  };

  const handleAutoAssign = () => {
    setLoading(true);
    setTimeout(() => {
      // Filter only unassigned students for this grade
      const targetStudents = students.filter(s => s.grade === selectedGrade?.name && s.status === 'PENDING');
      
      // 根据优先级排序
      const sortedStudents = [...targetStudents].sort((a, b) => {
        // 优先按GPA排序，然后按志愿排序
        if (currentConfig.priorities[0] === 'gpa') {
          return b.scores.gpa - a.scores.gpa;
        } else {
          // 这里简化处理，实际应该根据志愿匹配度排序
          return b.scores.gpa - a.scores.gpa;
        }
      });

      // Mock Assignment Logic (Fill terms sequentially for simplicity)
      const gradeTerms = terms.filter(t => t.grade === selectedGrade?.name);
      
      const assigned = sortedStudents.map((s, i) => {
        // Simple mock: assign to first term if index is even, second if odd
        const targetTerm = gradeTerms[i % gradeTerms.length];
        return { ...s, assignedTermId: targetTerm.id, status: 'ASSIGNED' as const };
      });

      setPreviewStudents(assigned);
      setIsPreviewMode(true);
      setLoading(false);
      message.info('自动分配完成，请预览结果');
    }, 1000);
  };

  const confirmAutoAssign = () => {
    // Merge preview into main state
    setStudents(prev => {
      const newMap = new Map(prev.map(p => [p.id, p]));
      previewStudents.forEach(p => newMap.set(p.id, p));
      return Array.from(newMap.values());
    });
    setIsPreviewMode(false);
    setPreviewStudents([]);
    message.success('分配结果已应用');
  };

  const cancelPreview = () => {
    setIsPreviewMode(false);
    setPreviewStudents([]);
  };

  const handleBatchAdjust = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择学员');
      return;
    }
    setAdjustModalOpen(true);
  };

  const confirmAdjust = () => {
    if (!targetTermId) {
      message.error('请选择目标期次');
      return;
    }
    
    const updateFn = (list: Student[]) => list.map(item => 
      selectedRowKeys.includes(item.id) 
        ? { ...item, assignedTermId: targetTermId, status: 'ASSIGNED' as const } 
        : item
    );

    if (isPreviewMode) {
      setPreviewStudents(prev => updateFn(prev));
    } else {
      setStudents(prev => updateFn(prev));
    }

    setAdjustModalOpen(false);
    setSelectedRowKeys([]);
    message.success('调整成功');
  };

  // --- Components ---

  const SearchBar = () => (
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
        <Form.Item name="batch" className="!mb-0 !mr-0">
          <Select placeholder="选择批次" style={{ width: 200 }} allowClear onChange={setSelectedBatch}>
            {batches.filter(b => b.grade === selectedGrade?.name).map(batch => (
              <Select.Option key={batch.id} value={batch.id}>{batch.name}</Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item className="!mb-0">
          <Space>
            <Button type="primary" htmlType="submit">查询</Button>
            <Button onClick={handleResetSearch}>重置</Button>
            <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );

  // --- Teacher Assignment State ---
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [selectedStudentsForTeacher, setSelectedStudentsForTeacher] = useState<string[]>([]);
  const [selectedTeacher, setSelectedTeacher] = useState<string>('');
  
  // Mock Teachers
  const teachers = [
    { id: '1', name: '李老师' },
    { id: '2', name: '王老师' },
    { id: '3', name: '张老师' },
    { id: '4', name: '刘老师' },
    { id: '5', name: '陈老师' },
  ];

  const handleAssignTeacher = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择学员');
      return;
    }
    setSelectedStudentsForTeacher([...selectedRowKeys]);
    setIsTeacherModalOpen(true);
  };

  const confirmAssignTeacher = () => {
    if (!selectedTeacher) {
      message.error('请选择指导老师');
      return;
    }
    
    setStudents(prev => prev.map(item => 
      selectedStudentsForTeacher.includes(item.id) 
        ? { ...item, mentor: teachers.find(t => t.id === selectedTeacher)?.name || null } 
        : item
    ));

    setIsTeacherModalOpen(false);
    setSelectedStudentsForTeacher([]);
    setSelectedTeacher('');
    message.success('指导老师分配成功');
  };

  const StudentTable = ({ dataSource }: { dataSource: Student[] }) => {
    const cols: ColumnsType<Student> = [
      { title: '学号', dataIndex: 'studentId' },
      { title: '姓名', dataIndex: 'name' },
      { title: '专业', dataIndex: 'major' },
      { 
        title: '成绩/等级', 
        render: (_, r) => (
          <Space size="small" className="text-xs">
            <Tag color="blue">GPA:{r.scores.gpa}</Tag>
            <Tag color="orange">Eng:{r.scores.english}</Tag>
            <Tag color="cyan">Com:{r.scores.computer}</Tag>
          </Space>
        )
      },
      {
        title: '期次',
        render: (_, r) => {
          const term = terms.find(t => t.id === r.assignedTermId);
          return term ? <Tag color="purple">{term.name}</Tag> : <Tag>未分配</Tag>;
        }
      },
      {
        title: '指导老师',
        render: (_, r) => {
          return r.mentor ? <Tag color="green">{r.mentor}</Tag> : <Tag>未分配</Tag>;
        }
      },
      {
        title: isPreviewMode ? '综合分(预览)' : '操作',
        render: (_, r) => {
          if (isPreviewMode) {
             const term = terms.find(t => t.id === r.assignedTermId);
             return <span className="font-bold text-blue-600">{r.calculatedScore?.toFixed(1)}</span>;
          }
          return (
            <Space size="small">
              <Button type="link" size="small" onClick={() => { setSelectedRowKeys([r.id]); setAdjustModalOpen(true); }}>调整期次</Button>
              <Button type="link" size="small" onClick={() => { setSelectedRowKeys([r.id]); setSelectedStudentsForTeacher([r.id]); setIsTeacherModalOpen(true); }}>分配老师</Button>
            </Space>
          );
        },
        sorter: isPreviewMode ? (a, b) => (a.calculatedScore || 0) - (b.calculatedScore || 0) : undefined
      }
    ];

    return (
      <Table 
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
        columns={cols}
        dataSource={dataSource}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />
    );
  };

  // --- Main Render ---

  return (
    <div className="p-6">
      {/* Top Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">分配管理</h1>
          <p className="text-gray-500 mt-1">智能分配学生实习岗位，支持手动微调</p>
        </div>
        <Button icon={<Settings className="w-4 h-4"/>} onClick={() => setConfigModalOpen(true)}>分配规则配置</Button>
      </div>

      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg">
          {activeMenu !== 'batches' && activeMenu !== 'terms' && <SearchBar />}
          
          {activeMenu === 'batches' && (
            <div className="space-y-4 p-4">
              <h3 className="text-lg font-semibold">批次列表</h3>
              <Table 
                columns={[
                  { title: '批次名称', dataIndex: 'name' },
                  { title: '年级', dataIndex: 'grade' },
                  { 
                    title: '实习周期', 
                    key: 'internshipPeriod',
                    render: (_, r) => (
                      <div className="text-xs">
                        <div>起：{r.startDate}</div>
                        <div>止：{r.endDate}</div>
                      </div>
                    )
                  },
                  { title: '期次数量', dataIndex: 'termCount', render: (count) => <Tag color="blue">{count}个</Tag> },
                  {
                    title: '状态',
                    dataIndex: 'status',
                    render: (status) => {
                      const config = {
                        planning: { color: 'default', text: '计划中' },
                        open: { color: 'green', text: '填报中' },
                        ongoing: { color: 'blue', text: '实习中' },
                        ended: { color: 'default', text: '已结束' },
                      };
                      const item = config[status as keyof typeof config];
                      return <Tag color={item.color}>{item.text}</Tag>;
                    }
                  },
                  {
                    title: '操作',
                    render: (_, record) => (
                      <Button type="link" onClick={() => { setSelectedBatch(record.id); setActiveMenu('terms'); }}>查看期次</Button>
                    )
                  }
                ]}
                dataSource={batches.filter(b => b.grade === selectedGrade?.name)}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            </div>
          )}
          
          {activeMenu === 'terms' && (
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-4">期次列表</h3>
              <Table 
                columns={[
                  { title: '期次名称', dataIndex: 'name' },
                  { 
                    title: '报名周期', 
                    key: 'applicationPeriod',
                    render: (_, r) => (
                      <div className="text-xs">
                        <div>起：{r.applicationStart}</div>
                        <div>止：{r.applicationEnd}</div>
                      </div>
                    )
                  },
                  { 
                    title: '实习周期', 
                    key: 'termPeriod',
                    render: (_, r) => (
                      <div className="text-xs">
                        <div>起：{r.startDate}</div>
                        <div>止：{r.endDate}</div>
                      </div>
                    )
                  },
                  { title: '名额', dataIndex: 'quota' },
                  { title: '已报名', dataIndex: 'applied', render: (text) => <Tag color={text > 0 ? 'blue' : 'default'}>{text}</Tag> },
                  { 
                    title: '状态', 
                    dataIndex: 'status', 
                    render: (status) => {
                      const config = {
                        planning: { color: 'default', text: '计划中' },
                        open: { color: 'green', text: '填报中' },
                        ongoing: { color: 'blue', text: '实习中' },
                        ended: { color: 'default', text: '已结束' },
                      };
                      const item = config[status as keyof typeof config];
                      return <Tag color={item.color}>{item.text}</Tag>;
                    }
                  }
                ]}
                dataSource={terms.filter(t => t.batchId === selectedBatch || !selectedBatch)}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            </div>
          )}
          
          {activeMenu === 'unassigned' && (
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center bg-blue-50 p-3 rounded">
                <div className="text-sm text-blue-800">
                  当前规则：<span className="font-bold">{currentConfig.name}</span> 
                </div>
                <Space>
                  <Button icon={<Settings className="w-4 h-4"/>} onClick={() => setConfigModalOpen(true)}>分配规则配置</Button>
                  {isPreviewMode ? (
                    <>
                      <Button onClick={cancelPreview} icon={<X className="w-4 h-4"/>}>取消预览</Button>
                      <Button type="primary" onClick={confirmAutoAssign} icon={<Save className="w-4 h-4"/>}>保存结果</Button>
                    </>
                  ) : (
                    <Button type="primary" onClick={handleAutoAssign} loading={loading} icon={<RefreshCw className="w-4 h-4"/>}>开始自动分配</Button>
                  )}
                </Space>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleBatchAdjust}>批量调整期次</Button>
                <Button onClick={handleAssignTeacher}>批量分配指导老师</Button>
              </div>
              <StudentTable dataSource={getFilteredStudents()} />
            </div>
          )}
          
          {activeMenu === 'assigned' && (
            <div className="p-4 space-y-4">
              <div className="flex gap-2 justify-end">
                <Button onClick={handleBatchAdjust}>批量调整期次</Button>
                <Button onClick={handleAssignTeacher}>批量分配指导老师</Button>
              </div>
              <StudentTable dataSource={getFilteredStudents()} />
            </div>
          )}
          
          {activeMenu === 'all' && (
            <div className="p-4 space-y-4">
              <StudentTable dataSource={getFilteredStudents()} />
            </div>
          )}
        </div>
      </div>

      {/* Config Modal */}
      <ConfigModal 
        open={configModalOpen}
        configs={configs}
        currentConfig={currentConfig}
        newConfigName={newConfigName}
        onClose={() => setConfigModalOpen(false)}
        onSave={handleSaveConfig}
        onConfigChange={setCurrentConfig}
        onNewConfigNameChange={setNewConfigName}
      />

      {/* Adjust Modal */}
      <Modal
        title="调整期次"
        open={adjustModalOpen}
        onOk={confirmAdjust}
        onCancel={() => setAdjustModalOpen(false)}
      >
        <p className="mb-4">将选中的 {selectedRowKeys.length} 位学员调整至：</p>
        <Radio.Group className="w-full space-y-2" onChange={e => setTargetTermId(e.target.value)} value={targetTermId}>
          {terms.filter(t => t.grade === selectedGrade?.name).map(term => (
            <div key={term.id} className="border p-3 rounded hover:bg-gray-50 cursor-pointer">
              <Radio value={term.id} className="w-full">
                <div className="flex justify-between w-full">
                  <span>{term.name}</span>
                  <span className="text-gray-500 text-sm">剩余: {term.quota - term.applied}</span>
                </div>
              </Radio>
            </div>
          ))}
        </Radio.Group>
      </Modal>

      {/* Assign Teacher Modal */}
      <Modal
        title="分配指导老师"
        open={isTeacherModalOpen}
        onOk={confirmAssignTeacher}
        onCancel={() => setIsTeacherModalOpen(false)}
      >
        <p className="mb-4">为选中的 {selectedStudentsForTeacher.length} 位学员分配指导老师：</p>
        <Select 
          className="w-full" 
          placeholder="请选择指导老师" 
          value={selectedTeacher}
          onChange={setSelectedTeacher}
        >
          {teachers.map(teacher => (
            <Select.Option key={teacher.id} value={teacher.id}>{teacher.name}</Select.Option>
          ))}
        </Select>
      </Modal>
    </div>
  );
};

export default AssignmentManagement;
