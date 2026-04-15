import React, { useState } from 'react';
import { Table, Button, Select, Space, Tag, message, Input, Form, Modal, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Download, Upload, Plus, Edit, Delete } from 'lucide-react';

interface CcarPracticalGrade {
  id: string;
  studentId: string;
  name: string;
  gender: string;
  className: string;
  practicalScore: number | null;
  licenseTheoryTerm: string;
  remark: string;
}

const CcarPracticalGrades: React.FC = () => {
  // --- State ---
  const [searchForm] = Form.useForm();
  const [modalForm] = Form.useForm();
  const [searchText, setSearchText] = useState<{
    name?: string;
    studentId?: string;
    className?: string;
    gender?: string;
  }>({});
  const [grades, setGrades] = useState<CcarPracticalGrade[]>([
    { id: '1', studentId: '20230101', name: '张伟', gender: '男', className: '2023级飞机维修1班', practicalScore: 90, licenseTheoryTerm: '第一期', remark: '' },
    { id: '2', studentId: '20230205', name: '李强', gender: '男', className: '2023级电子设备1班', practicalScore: 85, licenseTheoryTerm: '第二期', remark: '操作规范' },
    { id: '3', studentId: '20230312', name: '王磊', gender: '男', className: '2023级结构修理1班', practicalScore: 78, licenseTheoryTerm: '第一期', remark: '需要加强练习' },
    { id: '4', studentId: '20230408', name: '刘洋', gender: '男', className: '2023级通用维修1班', practicalScore: 95, licenseTheoryTerm: '第二期', remark: '优秀' },
    { id: '5', studentId: '20230515', name: '陈杰', gender: '男', className: '2023级部件修理1班', practicalScore: 88, licenseTheoryTerm: '第一期', remark: '' },
  ]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CcarPracticalGrade | null>(null);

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

  const handleAdd = () => {
    setEditingRecord(null);
    modalForm.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: CcarPracticalGrade) => {
    setEditingRecord(record);
    modalForm.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setGrades(prev => prev.filter(item => item.id !== id));
    message.success('删除成功');
  };

  const handleModalOk = () => {
    modalForm.validateFields().then(values => {
      if (editingRecord) {
        setGrades(prev => prev.map(item => item.id === editingRecord.id ? { ...item, ...values } : item));
        message.success('修改成功');
      } else {
        const newRecord: CcarPracticalGrade = {
          id: (grades.length + 1).toString(),
          ...values
        };
        setGrades(prev => [...prev, newRecord]);
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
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
    if (searchText.className) {
      filtered = filtered.filter(s => s.className.includes(searchText.className!));
    }
    if (searchText.gender) {
      filtered = filtered.filter(s => s.gender === searchText.gender!);
    }
    
    return filtered;
  };

  // --- Columns ---
  const columns: ColumnsType<CcarPracticalGrade> = [
    { title: '班级', dataIndex: 'className' },
    { title: '姓名', dataIndex: 'name' },
    { title: '性别', dataIndex: 'gender' },
    { title: '学号', dataIndex: 'studentId' },
    { title: '实作课成绩', dataIndex: 'practicalScore', render: (value) => value || '-' },
    { title: '执照理论期数', dataIndex: 'licenseTheoryTerm', render: (value) => value || '-' },
    { title: '备注', dataIndex: 'remark', render: (value) => value || '-' },
    { 
      title: '操作', 
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small" icon={<Edit className="w-4 h-4" />} onClick={() => handleEdit(record)}>修改</Button>
        </Space>
      )
    }
  ];

  return (
    <div className="p-6">
      {/* Top Header */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">实作课成绩管理</h1>
          <p className="text-gray-500 mt-1">管理学生实作课成绩，支持添加、修改、删除和导入导出</p>
        </div>
        <Space>
          <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={handleAdd}>添加</Button>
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
          <Form.Item name="className" className="!mb-0 !mr-0">
            <Select placeholder="选择班级" style={{ width: 160 }} allowClear>
              <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
              <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
              <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
              <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
              <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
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

      {/* Modal */}
      <Modal
        title={editingRecord ? "修改成绩" : "添加成绩"}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
      >
        <Form form={modalForm} layout="vertical">
          <Form.Item name="className" label="班级" rules={[{ required: true, message: '请输入班级' }]}>
            <Input placeholder="请输入班级" />
          </Form.Item>
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="gender" label="性别" rules={[{ required: true, message: '请选择性别' }]}>
            <Select placeholder="请选择性别">
              <Select.Option value="男">男</Select.Option>
              <Select.Option value="女">女</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="studentId" label="学号" rules={[{ required: true, message: '请输入学号' }]}>
            <Input placeholder="请输入学号" />
          </Form.Item>
          <Form.Item name="practicalScore" label="实作课成绩" rules={[{ required: true, message: '请输入实作课成绩' }]}>
            <Input type="number" placeholder="请输入实作课成绩" />
          </Form.Item>
          <Form.Item name="licenseTheoryTerm" label="执照理论期数">
            <Select placeholder="请选择执照理论期数">
              <Select.Option value="第一期">第一期</Select.Option>
              <Select.Option value="第二期">第二期</Select.Option>
              <Select.Option value="第三期">第三期</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="remark" label="备注">
            <Input.TextArea placeholder="请输入备注" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CcarPracticalGrades;