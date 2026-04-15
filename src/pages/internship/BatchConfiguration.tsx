import React, { useState } from 'react';
import { Table, Button, Modal, Form, Select, DatePicker, Tag, message, Card, Space, Input, Drawer, Statistic, Row, Col, Divider, Upload, Tabs } from 'antd';
import { TabsProps } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Edit, Trash2, Search, Filter, Calendar, Briefcase, Building2, Users, FileSpreadsheet } from 'lucide-react';

interface InternshipTerm {
  id: string;
  batchId: string;
  name: string; // e.g., "2023级校外实习（第一批）- 第一期"
  startDate: string;
  endDate: string;
  applicationStart: string;
  applicationEnd: string;
  status: 'planning' | 'open' | 'ongoing' | 'ended';
  quota: number;
  applied: number;
}

interface InternshipBatch {
  id: string;
  name: string;
  year: string; // e.g., "2025届"
  grade: string; // e.g., "2023级"
  startDate: string;
  endDate: string;
  applicationStart: string;
  applicationEnd: string;
  scope: string[]; // majors
  status: 'planning' | 'open' | 'ongoing' | 'ended';
  termCount: number;
  // companies: string[]; // Deprecated in favor of job allocations
}

interface BatchCompany {
  id: string;
  companyId: string;
  companyName: string;
  quota: number; // Opening count for this batch
  applied: number;
}

// Mock System Companies (Available to be associated)
const MOCK_SYSTEM_COMPANIES = [
  { id: '1', name: '中国国际航空公司' },
  { id: '2', name: '东方航空技术有限公司' },
  { id: '3', name: '南方航空机务工程部' },
  { id: '4', name: '深圳航空有限责任公司' },
  { id: '5', name: '厦门航空有限公司' },
  { id: '6', name: '四川航空股份有限公司' },
  { id: '7', name: '海南航空控股股份有限公司' },
  { id: '8', name: '吉祥航空有限公司' },
  { id: '9', name: '春秋航空股份有限公司' },
  { id: '10', name: '首都航空有限公司' },
];

const BatchConfiguration: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCompanyDrawerOpen, setIsCompanyDrawerOpen] = useState(false);
  const [isAddCompanyModalOpen, setIsAddCompanyModalOpen] = useState(false);
  const [isTermDrawerOpen, setIsTermDrawerOpen] = useState(false);
  const [isAddTermModalOpen, setIsAddTermModalOpen] = useState(false);
  const [currentBatch, setCurrentBatch] = useState<InternshipBatch | null>(null);
  const [activeTab, setActiveTab] = useState('batches');
  
  const [form] = Form.useForm();
  const [filterForm] = Form.useForm();
  const [companyForm] = Form.useForm();
  const [termForm] = Form.useForm();

  // Mock Batch Data
  const [data, setData] = useState<InternshipBatch[]>([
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
  const [terms, setTerms] = useState<InternshipTerm[]>([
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

  // Mock Allocated Companies for the current batch
  const [batchCompanies, setBatchCompanies] = useState<BatchCompany[]>([]);

  // Statistics
  const stats = {
    companyCount: batchCompanies.length,
    totalQuota: batchCompanies.reduce((acc, cur) => acc + cur.quota, 0),
    totalApplied: batchCompanies.reduce((acc, cur) => acc + cur.applied, 0),
  };

  const columns: ColumnsType<InternshipBatch> = [
    {
      title: '批次名称',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-medium text-primary">{text}</span>,
    },
    {
      title: '年级',
      dataIndex: 'grade',
      key: 'grade',
      width: 100,
    },
    {
      title: '填报周期',
      key: 'applicationPeriod',
      width: 200,
      render: (_, r) => (
        <div className="text-xs text-gray-500">
          <div>起：{r.applicationStart}</div>
          <div>止：{r.applicationEnd}</div>
        </div>
      ),
    },
    {
      title: '实习周期',
      key: 'internshipPeriod',
      width: 200,
      render: (_, r) => (
        <div className="text-xs text-gray-500">
          <div>起：{r.startDate}</div>
          <div>止：{r.endDate}</div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => {
        const config = {
          planning: { color: 'default', text: '计划中' },
          open: { color: 'green', text: '填报中' },
          ongoing: { color: 'blue', text: '实习中' },
          ended: { color: 'default', text: '已结束' },
        };
        const item = config[status as keyof typeof config];
        return <Tag color={item.color}>{item.text}</Tag>;
      },
    },
    {
      title: '期次数量',
      dataIndex: 'termCount',
      key: 'termCount',
      width: 100,
      render: (count) => <Tag color="blue">{count}个</Tag>,
    },
    {
      title: '操作',
      key: 'action',
      width: 300,
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="link" 
            size="small" 
            icon={<Calendar className="w-3 h-3" />}
            onClick={() => handleOpenTermDrawer(record)}
          >
            期次管理
          </Button>
          <Button 
            type="link" 
            size="small" 
            icon={<Building2 className="w-3 h-3" />}
            onClick={() => handleOpenCompanyDrawer(record)}
          >
            企业设置
          </Button>
          <Button type="link" size="small" icon={<Edit className="w-3 h-3" />}>编辑</Button>
          <Button type="link" danger size="small" icon={<Trash2 className="w-3 h-3" />}>删除</Button>
        </Space>
      ),
    },
  ];

  const companyColumns: ColumnsType<BatchCompany> = [
    { title: '企业名称', dataIndex: 'companyName', key: 'companyName' },
    { title: '招聘人数', dataIndex: 'quota', key: 'quota', render: (text) => <span className="font-bold">{text}</span> },
    { title: '已报名', dataIndex: 'applied', key: 'applied', render: (text) => <Tag color={text > 0 ? 'blue' : 'default'}>{text}</Tag> },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Button type="link" danger size="small" onClick={() => handleRemoveCompany(record.id)}>移除</Button>
      ),
    },
  ];

  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newBatch: InternshipBatch = {
        id: Date.now().toString(),
        name: values.name,
        year: '2026届', // Simplified
        grade: values.grade,
        startDate: values.internshipPeriod[0].format('YYYY-MM-DD'),
        endDate: values.internshipPeriod[1].format('YYYY-MM-DD'),
        applicationStart: values.applicationPeriod[0].format('YYYY-MM-DD'),
        applicationEnd: values.applicationPeriod[1].format('YYYY-MM-DD'),
        scope: values.scope,
        status: 'planning',
      };
      setData([...data, newBatch]);
      setIsModalOpen(false);
      form.resetFields();
      message.success('添加成功');
    });
  };

  const handleOpenCompanyDrawer = (batch: InternshipBatch) => {
    setCurrentBatch(batch);
    // Mock: Load companies for this batch. In real app, fetch from API.
    // Resetting for demo purposes or keeping state if we had a store.
    if (batchCompanies.length === 0) {
        setBatchCompanies([
            { id: '101', companyId: '1', companyName: '中国国际航空公司', quota: 20, applied: 5 },
            { id: '102', companyId: '2', companyName: '东方航空技术有限公司', quota: 10, applied: 2 },
            { id: '103', companyId: '3', companyName: '南方航空机务工程部', quota: 15, applied: 3 },
        ]);
    }
    setIsCompanyDrawerOpen(true);
  };

  const handleAddCompanyToBatch = () => {
    companyForm.validateFields().then((values) => {
      // Handle multiple selection (array of IDs)
      const selectedCompanyIds = Array.isArray(values.companyId) ? values.companyId : [values.companyId];
      const newBatchCompanies: BatchCompany[] = [];

      selectedCompanyIds.forEach((companyId: string) => {
        const selectedCompany = MOCK_SYSTEM_COMPANIES.find(c => c.id === companyId);
        if (selectedCompany) {
            newBatchCompanies.push({
                id: Date.now().toString() + Math.random(), // Unique ID
                companyId: selectedCompany.id,
                companyName: selectedCompany.name,
                quota: parseInt(values.quota),
                applied: 0,
            });
        }
      });

      if (newBatchCompanies.length > 0) {
        setBatchCompanies([...batchCompanies, ...newBatchCompanies]);
        message.success(`已批量关联 ${newBatchCompanies.length} 家企业`);
        setIsAddCompanyModalOpen(false);
        companyForm.resetFields();
      }
    });
  };

  const handleRemoveCompany = (id: string) => {
    setBatchCompanies(batchCompanies.filter(c => c.id !== id));
    message.success('已移除企业');
  };

  const handleImportCompanies = () => {
      message.success('模拟导入成功：已批量添加 5 家企业');
  };

  const handleOpenTermDrawer = (batch: InternshipBatch) => {
    setCurrentBatch(batch);
    setIsTermDrawerOpen(true);
  };

  const handleAddTerm = () => {
    termForm.validateFields().then((values) => {
      if (!currentBatch) return;
      
      const newTerm: InternshipTerm = {
        id: Date.now().toString(),
        batchId: currentBatch.id,
        name: values.name,
        startDate: values.termPeriod[0].format('YYYY-MM-DD'),
        endDate: values.termPeriod[1].format('YYYY-MM-DD'),
        applicationStart: values.applicationPeriod[0].format('YYYY-MM-DD'),
        applicationEnd: values.applicationPeriod[1].format('YYYY-MM-DD'),
        status: 'planning',
        quota: values.quota,
        applied: 0,
      };
      
      setTerms([...terms, newTerm]);
      
      // 更新批次的期次数量
      setData(prev => prev.map(batch => 
        batch.id === currentBatch.id 
          ? { ...batch, termCount: batch.termCount + 1 }
          : batch
      ));
      
      setIsAddTermModalOpen(false);
      termForm.resetFields();
      message.success('期次添加成功');
    });
  };

  const handleRemoveTerm = (id: string, batchId: string) => {
    setTerms(terms.filter(term => term.id !== id));
    
    // 更新批次的期次数量
    setData(prev => prev.map(batch => 
      batch.id === batchId 
        ? { ...batch, termCount: Math.max(0, batch.termCount - 1) }
        : batch
    ));
    
    message.success('期次删除成功');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">实习批次配置</h1>
          <p className="text-gray-500 mt-1">设置校外实习的批次、时间周期及学生范围</p>
        </div>
        <Button 
          type="primary" 
          icon={<Plus className="w-4 h-4" />} 
          size="large"
          onClick={() => setIsModalOpen(true)}
        >
          新增批次
        </Button>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          items={[
            {
              key: 'batches',
              label: '批次管理',
              children: (
                <div>
                  {/* Filters */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <Form form={filterForm} layout="inline" className="w-full">
                      <Form.Item name="grade" className="!mb-0 w-48">
                        <Select placeholder="选择年级" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                          <Select.Option value="2023级">2023级</Select.Option>
                          <Select.Option value="2024级">2024级</Select.Option>
                        </Select>
                      </Form.Item>
                      <Form.Item name="status" className="!mb-0 w-48">
                        <Select placeholder="状态" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                          <Select.Option value="planning">计划中</Select.Option>
                          <Select.Option value="open">填报中</Select.Option>
                          <Select.Option value="ongoing">实习中</Select.Option>
                        </Select>
                      </Form.Item>
                      <Form.Item name="keyword" className="!mb-0 flex-1">
                        <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索批次名称" />
                      </Form.Item>
                      <Form.Item className="!mb-0">
                        <Space>
                          <Button type="primary">查询</Button>
                          <Button onClick={() => filterForm.resetFields()}>重置</Button>
                        </Space>
                      </Form.Item>
                    </Form>
                  </div>

                  <Table 
                    columns={columns} 
                    dataSource={data} 
                    rowKey="id" 
                    pagination={{ defaultPageSize: 10 }} 
                  />
                </div>
              ),
            },
            {
              key: 'terms',
              label: '期次管理',
              children: (
                <div>
                  <div className="mb-6 flex justify-end">
                    <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setIsAddTermModalOpen(true)}>
                      新增期次
                    </Button>
                  </div>
                  <Table 
                    columns={[
                      { title: '期次名称', dataIndex: 'name', key: 'name' },
                      { 
                        title: '所属批次',
                        key: 'batchName',
                        render: (_, record) => {
                          const batch = data.find(b => b.id === record.batchId);
                          return batch ? <Tag color="blue">{batch.name}</Tag> : '-';
                        }
                      },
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
                      { title: '名额', dataIndex: 'quota', key: 'quota' },
                      { title: '已报名', dataIndex: 'applied', key: 'applied', render: (text) => <Tag color={text > 0 ? 'blue' : 'default'}>{text}</Tag> },
                      { 
                        title: '状态', 
                        dataIndex: 'status', 
                        key: 'status',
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
                        key: 'action',
                        render: (_, record) => (
                          <Button type="link" danger size="small" onClick={() => handleRemoveTerm(record.id, record.batchId)}>删除</Button>
                        )
                      }
                    ]}
                    dataSource={terms}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                  />
                </div>
              ),
            },
          ]}
        />
      </Card>

      {/* Add Batch Modal */}
      <Modal
        title={
          <div className="text-lg font-bold border-b pb-3 mb-4 text-gray-800">
            新增实习批次
          </div>
        }
        open={isModalOpen}
        onOk={handleAdd}
        onCancel={() => setIsModalOpen(false)}
        okText="确定"
        cancelText="取消"
        width={650}
        centered
        className="rounded-lg overflow-hidden"
      >
        <Form form={form} layout="vertical" className="px-2">
          <Form.Item name="name" label="批次名称" rules={[{ required: true, message: '请输入批次名称' }]}>
            <Input placeholder="例如：2023级校外实习（第三批）" size="large" />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="grade" label="所属年级" rules={[{ required: true, message: '请选择年级' }]}>
              <Select placeholder="请选择年级" size="large">
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="scope" label="面向专业" rules={[{ required: true, message: '请选择专业' }]}>
              <Select mode="multiple" placeholder="请选择专业" size="large">
                <Select.Option value="飞机机电设备维修">飞机机电设备维修</Select.Option>
                <Select.Option value="飞机电子设备维修">飞机电子设备维修</Select.Option>
                <Select.Option value="飞机结构修理">飞机结构修理</Select.Option>
                <Select.Option value="通用航空器维修">通用航空器维修</Select.Option>
              </Select>
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="applicationPeriod" label="填报时间周期" rules={[{ required: true, message: '请选择填报周期' }]}>
              <DatePicker.RangePicker className="w-full" size="large" placeholder={['开始填报', '截止填报']} />
            </Form.Item>
            <Form.Item name="internshipPeriod" label="实习时间周期" rules={[{ required: true, message: '请选择实习周期' }]}>
              <DatePicker.RangePicker className="w-full" size="large" placeholder={['实习开始', '实习结束']} />
            </Form.Item>
          </div>
        </Form>
      </Modal>

      {/* Company Configuration Drawer */}
      <Drawer
        title={
            <div className="flex justify-between items-center pr-8">
                <span>企业设置 - {currentBatch?.name}</span>
                <Space>
                    <Upload showUploadList={false} beforeUpload={() => false} onChange={handleImportCompanies}>
                        <Button icon={<FileSpreadsheet className="w-4 h-4" />}>导入企业</Button>
                    </Upload>
                    <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setIsAddCompanyModalOpen(true)}>
                        关联企业
                    </Button>
                </Space>
            </div>
        }
        placement="right"
        size="large"
        onClose={() => setIsCompanyDrawerOpen(false)}
        open={isCompanyDrawerOpen}
      >
        <div className="mb-6 bg-gray-50 p-4 rounded-lg">
            <Row gutter={16}>
                <Col span={8}>
                    <Statistic title="参与企业" value={stats.companyCount} prefix={<Building2 className="w-4 h-4 mr-1" />} suffix="家" />
                </Col>
                <Col span={8}>
                    <Statistic title="总招聘人数" value={stats.totalQuota} prefix={<Users className="w-4 h-4 mr-1" />} suffix="人" />
                </Col>
                <Col span={8}>
                    <Statistic title="已报名人数" value={stats.totalApplied} styles={{ content: { color: '#3f8600' } }} suffix="人" />
                </Col>
            </Row>
        </div>

        <Table 
            columns={companyColumns}
            dataSource={batchCompanies}
            rowKey="id"
            pagination={false}
        />
      </Drawer>

      {/* Add Company To Batch Modal */}
      <Modal
        title="关联企业"
        open={isAddCompanyModalOpen}
        onOk={handleAddCompanyToBatch}
        onCancel={() => setIsAddCompanyModalOpen(false)}
        okText="确认添加"
        cancelText="取消"
        width={700}
      >
          <Form form={companyForm} layout="vertical">
              <Form.Item name="companyId" label="选择企业" rules={[{ required: true, message: '请选择企业' }]}>
                  <Select 
                    placeholder="请选择要加入本批次的企业" 
                    mode="multiple"
                    showSearch 
                    optionFilterProp="label"
                    style={{ width: '100%' }}
                  >
                      {MOCK_SYSTEM_COMPANIES.map(company => (
                          <Select.Option key={company.id} value={company.id} label={company.name}>
                              <span>{company.name}</span>
                          </Select.Option>
                      ))}
                  </Select>
              </Form.Item>
              <Form.Item name="quota" label="本批次招聘人数（统一设置）" rules={[{ required: true, message: '请输入人数' }]}>
                  <Input type="number" placeholder="请输入本批次开放的名额" />
              </Form.Item>
              <div className="text-xs text-gray-500 mt-2">
                * 支持多选企业，批量添加后可单独调整人数
              </div>
          </Form>
      </Modal>

      {/* Term Management Drawer */}
      <Drawer
        title={
            <div className="flex justify-between items-center pr-8">
                <span>期次管理 - {currentBatch?.name}</span>
                <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={() => setIsAddTermModalOpen(true)}>
                    新增期次
                </Button>
            </div>
        }
        placement="right"
        size="large"
        onClose={() => setIsTermDrawerOpen(false)}
        open={isTermDrawerOpen}
      >
        <Table 
            columns={[
              { title: '期次名称', dataIndex: 'name', key: 'name' },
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
              { title: '名额', dataIndex: 'quota', key: 'quota' },
              { title: '已报名', dataIndex: 'applied', key: 'applied', render: (text) => <Tag color={text > 0 ? 'blue' : 'default'}>{text}</Tag> },
              { 
                title: '状态', 
                dataIndex: 'status', 
                key: 'status',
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
                key: 'action',
                render: (_, record) => (
                  <Button type="link" danger size="small" onClick={() => handleRemoveTerm(record.id, record.batchId)}>删除</Button>
                )
              }
            ]}
            dataSource={terms.filter(t => t.batchId === currentBatch?.id)}
            rowKey="id"
            pagination={{ pageSize: 10 }}
        />
      </Drawer>

      {/* Add Term Modal */}
      <Modal
        title="新增期次"
        open={isAddTermModalOpen}
        onOk={handleAddTerm}
        onCancel={() => setIsAddTermModalOpen(false)}
        okText="确认添加"
        cancelText="取消"
        width={650}
      >
          <Form form={termForm} layout="vertical">
              <Form.Item name="name" label="期次名称" rules={[{ required: true, message: '请输入期次名称' }]}>
                  <Input placeholder="例如：2023级校外实习（第一批）- 第三期" size="large" />
              </Form.Item>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item name="applicationPeriod" label="报名时间周期" rules={[{ required: true, message: '请选择报名周期' }]}>
                  <DatePicker.RangePicker className="w-full" size="large" placeholder={['开始报名', '截止报名']} />
                </Form.Item>
                <Form.Item name="termPeriod" label="实习时间周期" rules={[{ required: true, message: '请选择实习周期' }]}>
                  <DatePicker.RangePicker className="w-full" size="large" placeholder={['实习开始', '实习结束']} />
                </Form.Item>
              </div>
              <Form.Item name="quota" label="招聘人数" rules={[{ required: true, message: '请输入招聘人数' }]}>
                  <Input type="number" placeholder="请输入招聘人数" size="large" />
              </Form.Item>
          </Form>
      </Modal>
    </div>
  );
};

export default BatchConfiguration;
