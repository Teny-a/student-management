import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Table, Button, Select, Space, Tag, message, Modal, Radio, InputNumber, Divider, Input, Form } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Settings, RefreshCw, Save, X, ArrowUp, ArrowDown, Search, Download } from 'lucide-react';

// --- Interfaces ---

interface Student {
  id: string;
  studentId: string;
  name: string;
  major: string;
  grade: string;
  scores: {
    gpa: number;
    english: string;
    computer: string;
  };
  assignedTermId: string | null;
  status: 'PENDING' | 'ASSIGNED' | 'CERTIFIED';
  calculatedScore?: number;
}

interface TermClass {
  id: string;
  name: string;
  gradeId: string;
  batchId: string;
  maxStudents: number;
  currentStudents: number;
  certifiedStudents: number;
}

interface Batch {
  id: string;
  name: string;
  gradeId: string;
  termCount: number;
}

interface GradeGroup {
  id: string;
  name: string;
  totalClasses: number;
  totalPool: number;
  assignedCount: number;
  unassignedCount: number;
}

interface AssignConfig {
  id: string;
  name: string;
  weights: {
    gpa: number;
    english: number;
    computer: number;
  };
  priorities: ('gpa' | 'english' | 'computer')[];
}

const TermAssignment: React.FC = () => {
  const location = useLocation();

  // --- Data State ---
  const [grades] = useState<GradeGroup[]>([
    { id: '1', name: '2023级', totalClasses: 3, totalPool: 245, assignedCount: 200, unassignedCount: 45 },
    { id: '2', name: '2024级', totalClasses: 2, totalPool: 180, assignedCount: 168, unassignedCount: 12 },
  ]);

  // --- Global State ---
  const [selectedGrade, setSelectedGrade] = useState<GradeGroup | null>(grades[0] || null);
  const [activeMenu, setActiveMenu] = useState('batches');
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [searchForm] = Form.useForm();
  const [searchText, setSearchText] = useState<{
    name?: string;
    studentId?: string;
    major?: string;
  }>({});

  // --- Grades State ---
  interface TheoryGrade {
    id: string;
    studentId: string;
    name: string;
    major: string;
    gender: string;
    M1: number | null;
    M2: number | null;
    M3: number | null;
    M4: number | null;
    makeupM1: number | null;
    makeupM2: number | null;
    makeupM3: number | null;
    makeupM4: number | null;
    remark: string;
  }

  interface PracticalGrade {
    id: string;
    studentId: string;
    name: string;
    major: string;
    gender: string;
    practicalScore: number | null;
    remark: string;
  }

  const [theoryGrades, setTheoryGrades] = useState<TheoryGrade[]>([
    { id: '1', studentId: '20230101', name: '张伟', major: '2023级飞机维修1班', gender: '男', M1: 85, M2: 90, M3: 88, M4: 92, makeupM1: null, makeupM2: null, makeupM3: null, makeupM4: null, remark: '' },
    { id: '2', studentId: '20230205', name: '李强', major: '2023级电子设备1班', gender: '男', M1: 78, M2: 82, M3: 75, M4: 80, makeupM1: 80, makeupM2: null, makeupM3: 85, makeupM4: null, remark: 'M1和M3需要补考' },
    { id: '3', studentId: '20230312', name: '王磊', major: '2023级结构修理1班', gender: '男', M1: 65, M2: 70, M3: 68, M4: 72, makeupM1: 75, makeupM2: 78, makeupM3: 72, makeupM4: 75, remark: '全部需要补考' },
    { id: '4', studentId: '20230408', name: '刘洋', major: '2023级通用维修1班', gender: '男', M1: 90, M2: 95, M3: 88, M4: 92, makeupM1: null, makeupM2: null, makeupM3: null, makeupM4: null, remark: '优秀' },
    { id: '5', studentId: '20230515', name: '陈杰', major: '2023级部件修理1班', gender: '男', M1: 82, M2: 85, M3: 80, M4: 88, makeupM1: null, makeupM2: null, makeupM3: null, makeupM4: null, remark: '' },
  ]);

  const [practicalGrades, setPracticalGrades] = useState<PracticalGrade[]>([
    { id: '1', studentId: '20230101', name: '张伟', major: '2023级飞机维修1班', gender: '男', practicalScore: 95, remark: '优秀' },
    { id: '2', studentId: '20230205', name: '李强', major: '2023级电子设备1班', gender: '男', practicalScore: 85, remark: '' },
    { id: '3', studentId: '20230312', name: '王磊', major: '2023级结构修理1班', gender: '男', practicalScore: 75, remark: '需要加强练习' },
    { id: '4', studentId: '20230408', name: '刘洋', major: '2023级通用维修1班', gender: '男', practicalScore: 92, remark: '优秀' },
    { id: '5', studentId: '20230515', name: '陈杰', major: '2023级部件修理1班', gender: '男', practicalScore: 88, remark: '' },
  ]);

  // --- Effect for URL Parameter ---
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const view = params.get('view');
    if (view && ['batches', 'classes', 'unassigned', 'assigned', 'all', 'theory-grades', 'practical-grades'].includes(view)) {
      setActiveMenu(view);
    }
  }, [location.search]);

  const [batches] = useState<Batch[]>([
    { id: 'b1', gradeId: '1', name: '2023级 CCAR-66R3 执照培训（第一批次）', termCount: 3 },
    { id: 'b2', gradeId: '1', name: '2023级 CCAR-66R3 执照培训（第二批次）', termCount: 2 },
  ]);

  const [classes] = useState<TermClass[]>([
    { id: 'c1', gradeId: '1', batchId: 'b1', name: '2023级 CCAR-66R3 执照理论培训班（第一期）', maxStudents: 50, currentStudents: 50, certifiedStudents: 48 },
    { id: 'c2', gradeId: '1', batchId: 'b1', name: '2023级 CCAR-66R3 执照理论培训班（第二期）', maxStudents: 50, currentStudents: 50, certifiedStudents: 0 },
    { id: 'c3', gradeId: '1', batchId: 'b1', name: '2023级 CCAR-66R3 执照理论培训班（第三期）', maxStudents: 100, currentStudents: 100, certifiedStudents: 0 },
    { id: 'c4', gradeId: '1', batchId: 'b2', name: '2023级 CCAR-66R3 执照理论培训班（第四期）', maxStudents: 60, currentStudents: 0, certifiedStudents: 0 },
    { id: 'c5', gradeId: '1', batchId: 'b2', name: '2023级 CCAR-66R3 执照理论培训班（第五期）', maxStudents: 60, currentStudents: 0, certifiedStudents: 0 },
  ]);

  const [students, setStudents] = useState<Student[]>([
    { id: '1', studentId: '20230101', name: '张伟', major: '飞机维修', grade: '2023级', scores: { gpa: 3.9, english: 'CET-6', computer: 'NCRE-3' }, assignedTermId: 'c1', status: 'ASSIGNED' },
    { id: '2', studentId: '20230205', name: '李强', major: '电子设备', grade: '2023级', scores: { gpa: 3.5, english: 'CET-4', computer: 'NCRE-2' }, assignedTermId: 'c2', status: 'ASSIGNED' },
    { id: '3', studentId: '20230312', name: '王磊', major: '结构修理', grade: '2023级', scores: { gpa: 2.8, english: 'None', computer: 'NCRE-1' }, assignedTermId: null, status: 'PENDING' },
    { id: '4', studentId: '20230408', name: '刘洋', major: '通用维修', grade: '2023级', scores: { gpa: 3.2, english: 'CET-4', computer: 'NCRE-2' }, assignedTermId: 'c2', status: 'ASSIGNED' },
    { id: '5', studentId: '20230515', name: '陈杰', major: '部件修理', grade: '2023级', scores: { gpa: 3.7, english: 'CET-4', computer: 'NCRE-3' }, assignedTermId: 'c1', status: 'ASSIGNED' },
    { id: '6', studentId: '20230622', name: '赵敏', major: '飞机维修', grade: '2023级', scores: { gpa: 3.6, english: 'CET-6', computer: 'NCRE-2' }, assignedTermId: null, status: 'PENDING' },
  ]);

  // --- Configuration State ---
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [configs, setConfigs] = useState<AssignConfig[]>([
    { id: 'default', name: '默认规则', weights: { gpa: 50, english: 30, computer: 20 }, priorities: ['gpa', 'english', 'computer'] }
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

  const getEnglishScore = (level: string) => level === 'CET-6' ? 100 : level === 'CET-4' ? 80 : 60;
  const getComputerScore = (level: string) => level === 'NCRE-3' ? 100 : level === 'NCRE-2' ? 80 : 60;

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
      // Update existing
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
      
      const calculated = targetStudents.map(student => {
        const gpaScore = student.scores.gpa * 25; 
        const engScore = getEnglishScore(student.scores.english);
        const compScore = getComputerScore(student.scores.computer);
        const totalScore = 
          (gpaScore * currentConfig.weights.gpa / 100) +
          (engScore * currentConfig.weights.english / 100) +
          (compScore * currentConfig.weights.computer / 100);
        return { ...student, calculatedScore: totalScore };
      });

      // Sort
      calculated.sort((a, b) => (b.calculatedScore || 0) - (a.calculatedScore || 0));

      // Mock Assignment Logic (Fill classes sequentially for simplicity)
      const gradeClasses = classes.filter(c => c.gradeId === selectedGrade?.id);
      
      const assigned = calculated.map((s, i) => {
        // Simple mock: assign to first class if index is even, second if odd
        const targetClass = gradeClasses[i % gradeClasses.length];
        return { ...s, assignedTermId: targetClass.id, status: 'ASSIGNED' as const };
      });

      setPreviewStudents(assigned);
      setIsPreviewMode(true);
      setLoading(false);
      message.info('自动分班完成，请预览结果');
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
    message.success('分班结果已应用');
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

  // --- Main Render ---
  return (
    <div>
      {/* Top Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">分期管理</h1>
          <p className="text-gray-500 mt-1">自动或手动安排学员到各期次培训班</p>
        </div>
        {!['theory-grades', 'practical-grades'].includes(activeMenu) && (
          <Button icon={<Settings className="w-4 h-4"/>} onClick={() => setConfigModalOpen(true)}>分配规则配置</Button>
        )}
      </div>

      {/* 搜索栏 - 固定不动 */}
      {activeMenu !== 'batches' && activeMenu !== 'theory-grades' && activeMenu !== 'practical-grades' && (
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
                {batches.filter(b => b.gradeId === selectedGrade?.id).map(batch => (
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
      )}

      {/* 内容区域 */}
      <div className="border border-gray-200 rounded-lg">
        {/* 批次列表 */}
        {activeMenu === 'batches' && (
          <div className="space-y-4 p-4">
            <h3 className="text-lg font-semibold">批次列表</h3>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                columns={[
                  { title: '批次名称', dataIndex: 'name', width: 400 },
                  { title: '包含期次数', dataIndex: 'termCount', width: 150, render: (count) => `${count}个` },
                  { 
                    title: '操作',
                    width: 150,
                    render: (_, record) => (
                      <Button type="link" onClick={() => { setSelectedBatch(record.id); setActiveMenu('classes'); }}>查看期次</Button>
                    )
                  }
                ]}
                dataSource={batches.filter(b => b.gradeId === selectedGrade?.id)}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 期次列表 */}
        {activeMenu === 'classes' && (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-4">期次列表</h3>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                columns={[
                  { title: '期次名称', dataIndex: 'name', width: 400 },
                  {
                    title: '所属批次',
                    width: 300,
                    render: (_, record) => {
                      const batch = batches.find(b => b.id === record.batchId);
                      return batch ? <Tag color="blue">{batch.name}</Tag> : '-';
                    }
                  },
                  { title: '最大容纳', dataIndex: 'maxStudents', width: 120, render: (count) => `${count}人` },
                  { title: '当前已分配', dataIndex: 'currentStudents', width: 120, render: (count) => `${count}人` },
                  { title: '已获证书', dataIndex: 'certifiedStudents', width: 120, render: (count) => `${count}人` },
                  {
                    title: '状态',
                    width: 120,
                    render: (_, record) => {
                      const ratio = record.currentStudents / record.maxStudents;
                      if (ratio === 1) return <Tag color="green">已满</Tag>;
                      if (ratio > 0.8) return <Tag color="orange">即将满员</Tag>;
                      return <Tag color="blue">招生中</Tag>;
                    }
                  }
                ]}
                dataSource={classes.filter(c => c.gradeId === selectedGrade?.id && (!selectedBatch || c.batchId === selectedBatch))}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 待分配名单 */}
        {activeMenu === 'unassigned' && (
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded">
              <div className="text-sm text-blue-800">
                当前规则：<span className="font-bold">{currentConfig.name}</span> 
                (GPA {currentConfig.weights.gpa}% / 英语 {currentConfig.weights.english}% / 计算机 {currentConfig.weights.computer}%)
              </div>
              <Space>
                <Button icon={<Settings className="w-4 h-4"/>} onClick={() => setConfigModalOpen(true)}>分配规则配置</Button>
                {isPreviewMode ? (
                  <>
                    <Button onClick={cancelPreview} icon={<X className="w-4 h-4"/>}>取消预览</Button>
                    <Button type="primary" onClick={confirmAutoAssign} icon={<Save className="w-4 h-4"/>}>保存结果</Button>
                  </>
                ) : (
                  <Button type="primary" onClick={handleAutoAssign} loading={loading} icon={<RefreshCw className="w-4 h-4"/>}>开始自动分班</Button>
                )}
              </Space>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleBatchAdjust}>批量调整</Button>
            </div>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
                columns={[
                  { title: '学号', dataIndex: 'studentId', width: 150 },
                  { title: '姓名', dataIndex: 'name', width: 120 },
                  { title: '专业', dataIndex: 'major', width: 150 },
                  { 
                    title: '成绩/等级', 
                    width: 280,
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
                    width: 350,
                    render: (_, r) => {
                      const cls = classes.find(c => c.id === r.assignedTermId);
                      return cls ? <Tag color="purple">{cls.name}</Tag> : <Tag>未分配</Tag>;
                    }
                  },
                  {
                    title: isPreviewMode ? '综合分(预览)' : '操作',
                    width: 180,
                    render: (_, r) => {
                      if (isPreviewMode) {
                         const cls = classes.find(c => c.id === r.assignedTermId);
                         return <span className="font-bold text-blue-600">{r.calculatedScore?.toFixed(1)}</span>;
                      }
                      return <Button type="link" size="small" onClick={() => { setSelectedRowKeys([r.id]); setAdjustModalOpen(true); }}>调整</Button>;
                    },
                    sorter: isPreviewMode ? (a, b) => (a.calculatedScore || 0) - (b.calculatedScore || 0) : undefined
                  }
                ]}
                dataSource={getFilteredStudents()}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 已分配名单 */}
        {activeMenu === 'assigned' && (
          <div className="p-4 space-y-4">
            <div className="flex gap-2 justify-end">
              <Button onClick={handleBatchAdjust}>批量调整期次</Button>
            </div>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
                columns={[
                  { title: '学号', dataIndex: 'studentId', width: 150 },
                  { title: '姓名', dataIndex: 'name', width: 120 },
                  { title: '专业', dataIndex: 'major', width: 150 },
                  { 
                    title: '成绩/等级', 
                    width: 280,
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
                    width: 350,
                    render: (_, r) => {
                      const cls = classes.find(c => c.id === r.assignedTermId);
                      return cls ? <Tag color="purple">{cls.name}</Tag> : <Tag>未分配</Tag>;
                    }
                  },
                  {
                    title: '操作',
                    width: 180,
                    render: (_, r) => (
                      <Button type="link" size="small" onClick={() => { setSelectedRowKeys([r.id]); setAdjustModalOpen(true); }}>调整</Button>
                    )
                  }
                ]}
                dataSource={getFilteredStudents()}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 理论课通过名单 */}
        {activeMenu === 'all' && (
          <div className="p-4 space-y-4">
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                columns={[
                  { title: '班级', dataIndex: 'major', width: 150 },
                  { title: '姓名', dataIndex: 'name', width: 120 },
                  { title: '学号', dataIndex: 'studentId', width: 150 },
                  { 
                    title: '理论通过情况',
                    width: 200,
                    render: (_, r) => {
                      // 模拟理论通过情况
                      const gpa = r.scores.gpa;
                      let status = '';
                      let color = 'green';
                      
                      if (gpa >= 3.8) {
                        status = '(一理) 一次性通过';
                      } else if (gpa >= 3.0) {
                        status = '(一理) 补考通过';
                      } else if (gpa >= 2.5) {
                        status = '(一理) 再次补考通过';
                      } else {
                        status = '(一理) 未通过';
                        color = 'red';
                      }
                      
                      return <Tag color={color}>{status}</Tag>;
                    }
                  },
                  { 
                    title: '平均绩点',
                    width: 120,
                    render: (_, r) => r.scores.gpa
                  },
                  { 
                    title: '实操退出',
                    width: 120,
                    render: (_, r) => {
                      // 模拟实操退出情况
                      const hasQuit = r.scores.gpa < 2.5;
                      return <Tag color={hasQuit ? 'red' : 'green'}>{hasQuit ? '已退出' : '未退出'}</Tag>;
                    }
                  },
                  { 
                    title: '实操期次',
                    width: 350,
                    render: (_, r) => {
                      const cls = classes.find(c => c.id === r.assignedTermId);
                      return cls ? <Tag color="purple">{cls.name}</Tag> : <Tag>未分配</Tag>;
                    }
                  },
                  { title: 'M1', width: 100, render: (_, r) => Math.floor(Math.random() * 30 + 70) },
                  { title: 'M2', width: 100, render: (_, r) => Math.floor(Math.random() * 30 + 70) },
                  { title: 'M3', width: 100, render: (_, r) => Math.floor(Math.random() * 30 + 70) },
                  { title: 'M5', width: 100, render: (_, r) => Math.floor(Math.random() * 30 + 70) }
                ]}
                dataSource={getFilteredStudents()}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 理论课成绩管理 */}
        {activeMenu === 'theory-grades' && (
          <div className="p-4 space-y-4">
            <h3 className="text-lg font-semibold mb-4">理论课成绩管理</h3>
            <div className="flex gap-2 justify-end mb-4">
              <Button onClick={() => message.success('正在导入数据，请稍候...')}>导入</Button>
              <Button onClick={() => message.success('正在导出数据，请稍候...')}>导出</Button>
            </div>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                columns={[
                  { title: '班级', dataIndex: 'major', width: 200 },
                  { title: '姓名', dataIndex: 'name', width: 120 },
                  { title: '性别', dataIndex: 'gender', width: 100 },
                  { title: '学号', dataIndex: 'studentId', width: 150 },
                  { title: 'M1', dataIndex: 'M1', width: 100, render: (value) => value || '-' },
                  { title: 'M2', dataIndex: 'M2', width: 100, render: (value) => value || '-' },
                  { title: 'M3', dataIndex: 'M3', width: 100, render: (value) => value || '-' },
                  { title: 'M4', dataIndex: 'M4', width: 100, render: (value) => value || '-' },
                  { title: '补差M1', dataIndex: 'makeupM1', width: 120, render: (value) => value || '-' },
                  { title: '补差M2', dataIndex: 'makeupM2', width: 120, render: (value) => value || '-' },
                  { title: '补差M3', dataIndex: 'makeupM3', width: 120, render: (value) => value || '-' },
                  { title: '补差M4', dataIndex: 'makeupM4', width: 120, render: (value) => value || '-' },
                  { title: '备注', dataIndex: 'remark', width: 200, render: (value) => value || '-' },
                ]}
                dataSource={theoryGrades}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
        
        {/* 实作课成绩管理 */}
        {activeMenu === 'practical-grades' && (
          <div className="p-4 space-y-4">
            <h3 className="text-lg font-semibold mb-4">实作课成绩管理</h3>
            <div className="flex gap-2 justify-end mb-4">
              <Button onClick={() => message.success('正在导入数据，请稍候...')}>导入</Button>
              <Button onClick={() => message.success('正在导出数据，请稍候...')}>导出</Button>
            </div>
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <Table 
                columns={[
                  { title: '班级', dataIndex: 'major', width: 200 },
                  { title: '姓名', dataIndex: 'name', width: 120 },
                  { title: '性别', dataIndex: 'gender', width: 100 },
                  { title: '学号', dataIndex: 'studentId', width: 150 },
                  { title: '实作课成绩', dataIndex: 'practicalScore', width: 150, render: (value) => value || '-' },
                  { title: '备注', dataIndex: 'remark', width: 200, render: (value) => value || '-' },
                ]}
                dataSource={practicalGrades}
                rowKey="id"
                pagination={{ pageSize: 10, placement: 'bottomRight' }}
                scroll={{ x: 'max-content', y: 500 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Config Modal */}
      <Modal
        title="分配规则配置"
        open={configModalOpen}
        onOk={handleSaveConfig}
        onCancel={() => setConfigModalOpen(false)}
        width={600}
      >
        <div className="space-y-6">
          <div className="flex gap-4 items-center">
            <Select 
              className="w-40" 
              value={currentConfig.id} 
              onChange={id => setCurrentConfig(configs.find(c => c.id === id) || configs[0])}
            >
              {configs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
            </Select>
            <Input 
              placeholder="另存为新模版名称..." 
              value={newConfigName} 
              onChange={e => setNewConfigName(e.target.value)} 
              className="flex-1"
            />
          </div>

          <Divider>权重设置 (总和建议100%)</Divider>
          <div className="space-y-4">
            {['gpa', 'english', 'computer'].map(key => (
              <div key={key} className="flex items-center gap-4">
                <span className="w-24 capitalize">{key === 'gpa' ? '平时成绩' : key === 'english' ? '英语等级' : '计算机等级'}</span>
                <InputNumber 
                  min={0} max={100} 
                  value={currentConfig.weights[key as keyof typeof currentConfig.weights]}
                  onChange={v => setCurrentConfig(prev => ({ ...prev, weights: { ...prev.weights, [key]: v || 0 } }))}
                  formatter={v => `${v}%`}
                />
              </div>
            ))}
          </div>

          <Divider>优先级设置</Divider>
          <div className="space-y-2">
            {currentConfig.priorities.map((p, i) => (
              <div key={p} className="flex justify-between items-center border p-2 rounded">
                <span>{p === 'gpa' ? '平时成绩' : p === 'english' ? '英语等级' : '计算机等级'}</span>
                <Space>
                  <Button size="small" icon={<ArrowUp className="w-3 h-3"/>} disabled={i === 0} onClick={() => movePriority(i, 'up')}/>
                  <Button size="small" icon={<ArrowDown className="w-3 h-3"/>} disabled={i === 2} onClick={() => movePriority(i, 'down')}/>
                </Space>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Adjust Modal */}
      <Modal
        title="调整期次"
        open={adjustModalOpen}
        onOk={confirmAdjust}
        onCancel={() => setAdjustModalOpen(false)}
      >
        <p className="mb-4">将选中的 {selectedRowKeys.length} 位学员调整至：</p>
        <Radio.Group className="w-full space-y-2" onChange={e => setTargetTermId(e.target.value)} value={targetTermId}>
          {classes.filter(c => c.gradeId === selectedGrade?.id).map(cls => (
            <div key={cls.id} className="border p-3 rounded hover:bg-gray-50 cursor-pointer">
              <Radio value={cls.id} className="w-full">
                <div className="flex justify-between w-full">
                  <span>{cls.name}</span>
                  <span className="text-gray-500 text-sm">剩余: {cls.maxStudents - cls.currentStudents}</span>
                </div>
              </Radio>
            </div>
          ))}
        </Radio.Group>
      </Modal>
    </div>
  );
};

export default TermAssignment;
