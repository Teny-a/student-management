import React, { useState } from 'react';
import { Card, Button, Modal, Form, Input, Select, Space, message, Table, Switch, InputNumber, Divider, Checkbox } from 'antd';
import { Plus, Edit, Trash2, FileText, Settings, PlusCircle, MinusCircle } from 'lucide-react';
import type { WeeklyReportConfig } from '../components/types';

const WeeklyReportConfigPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<WeeklyReportConfig | null>(null);
  const [form] = Form.useForm();

  const [configs, setConfigs] = useState<WeeklyReportConfig[]>([
    {
      id: '1',
      batchId: '1',
      submissionCycle: 'WEEKLY',
      allowLateSubmission: true,
      lateSubmissionDeadline: 2,
      latePenalty: true,
      latePenaltyPercentage: 10,
      template: '本周工作内容、下周工作计划、遇到的问题',
      requiredFields: ['本周工作内容', '下周工作计划']
    }
  ]);

  const [requiredFields, setRequiredFields] = useState<string[]>([]);
  const [newField, setNewField] = useState('');

  const columns = [
    {
      title: '关联批次',
      key: 'batch',
      render: (_: any, record: WeeklyReportConfig) => (
        <div className="font-medium">
          {record.batchId === '1' ? '2023级校外实习第一批' : '2023级校外实习第二批'}
        </div>
      )
    },
    {
      title: '提交周期',
      dataIndex: 'submissionCycle',
      key: 'submissionCycle',
      render: (cycle: string) => {
        const labelMap: Record<string, string> = {
          'WEEKLY': '每周',
          'BIWEEKLY': '双周',
          'MONTHLY': '每月'
        };
        return <span>{labelMap[cycle]}</span>;
      }
    },
    {
      title: '补交规则',
      key: 'latePolicy',
      render: (record: WeeklyReportConfig) => (
        <div className="space-y-1">
          <div>允许补交: {record.allowLateSubmission ? '是' : '否'}</div>
          {record.allowLateSubmission && (
            <>
              <div>补交截止: {record.lateSubmissionDeadline}天</div>
              <div>扣分: {record.latePenalty ? `是 (${record.latePenaltyPercentage}%)` : '否'}</div>
            </>
          )}
        </div>
      )
    },
    {
      title: '必填项数量',
      key: 'requiredCount',
      render: (record: WeeklyReportConfig) => (
        <span>{record.requiredFields.length} 项</span>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: WeeklyReportConfig) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            icon={<Edit className="w-4 h-4" />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
        </Space>
      )
    }
  ];

  const handleAdd = () => {
    setEditingConfig(null);
    setRequiredFields([]);
    setNewField('');
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: WeeklyReportConfig) => {
    setEditingConfig(record);
    setRequiredFields([...record.requiredFields]);
    form.setFieldsValue({
      batchId: record.batchId,
      submissionCycle: record.submissionCycle,
      allowLateSubmission: record.allowLateSubmission,
      lateSubmissionDeadline: record.lateSubmissionDeadline,
      latePenalty: record.latePenalty,
      latePenaltyPercentage: record.latePenaltyPercentage,
      template: record.template
    });
    setIsModalOpen(true);
  };

  const addRequiredField = () => {
    if (newField && !requiredFields.includes(newField)) {
      setRequiredFields([...requiredFields, newField]);
      setNewField('');
    }
  };

  const removeRequiredField = (field: string) => {
    setRequiredFields(requiredFields.filter(f => f !== field));
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      if (requiredFields.length === 0) {
        message.warning('请至少添加一个必填项');
        return;
      }

      const configData: WeeklyReportConfig = {
        id: editingConfig ? editingConfig.id : Date.now().toString(),
        batchId: values.batchId,
        submissionCycle: values.submissionCycle,
        allowLateSubmission: values.allowLateSubmission,
        lateSubmissionDeadline: values.allowLateSubmission ? values.lateSubmissionDeadline : 0,
        latePenalty: values.allowLateSubmission ? values.latePenalty : false,
        latePenaltyPercentage: values.allowLateSubmission && values.latePenalty ? values.latePenaltyPercentage : 0,
        template: values.template,
        requiredFields
      };

      if (editingConfig) {
        setConfigs(configs.map(c => c.id === editingConfig.id ? configData : c));
        message.success('更新成功');
      } else {
        setConfigs([...configs, configData]);
        message.success('创建成功');
      }
      setIsModalOpen(false);
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">周报管理设置</h1>
          <p className="text-gray-500 mt-1">配置周报提交规则、补交政策和模板</p>
        </div>
        <Button
          type="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={handleAdd}
        >
          新增配置
        </Button>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <Table
          columns={columns}
          dataSource={configs}
          rowKey="id"
          pagination={false}
        />
      </div>

      <Modal
        title={editingConfig ? '编辑周报配置' : '新增周报配置'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText="确认"
        cancelText="取消"
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="batchId"
            label="关联批次"
            rules={[{ required: true, message: '请选择关联批次' }]}
          >
            <Select placeholder="请选择批次">
              <Select.Option value="1">2023级校外实习第一批</Select.Option>
              <Select.Option value="2">2023级校外实习第二批</Select.Option>
            </Select>
          </Form.Item>

          <Divider orientation="left">提交设置</Divider>

          <Form.Item
            name="submissionCycle"
            label="提交周期"
            rules={[{ required: true, message: '请选择提交周期' }]}
          >
            <Select placeholder="请选择提交周期">
              <Select.Option value="WEEKLY">每周</Select.Option>
              <Select.Option value="BIWEEKLY">双周</Select.Option>
              <Select.Option value="MONTHLY">每月</Select.Option>
            </Select>
          </Form.Item>

          <Divider orientation="left">补交规则</Divider>

          <Form.Item
            name="allowLateSubmission"
            label="允许补交"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item noStyle shouldUpdate={(prev, curr) => prev.allowLateSubmission !== curr.allowLateSubmission}>
            {({ getFieldValue }) =>
              getFieldValue('allowLateSubmission') && (
                <>
                  <Form.Item
                    name="lateSubmissionDeadline"
                    label="补交截止时间 (天)"
                    rules={[{ required: true, message: '请输入' }]}
                  >
                    <InputNumber min={1} max={30} className="w-full" />
                  </Form.Item>

                  <Form.Item
                    name="latePenalty"
                    label="补交扣分"
                    valuePropName="checked"
                  >
                    <Switch />
                  </Form.Item>

                  <Form.Item noStyle shouldUpdate={(prev, curr) => prev.latePenalty !== curr.latePenalty}>
                    {({ getFieldValue }) =>
                      getFieldValue('latePenalty') && (
                        <Form.Item
                          name="latePenaltyPercentage"
                          label="扣分比例 (%)"
                          rules={[{ required: true, message: '请输入' }]}
                        >
                          <InputNumber min={1} max={100} className="w-full" />
                        </Form.Item>
                      )
                    }
                  </Form.Item>
                </>
              )
            }
          </Form.Item>

          <Divider orientation="left">模板设置</Divider>

          <Form.Item
            name="template"
            label="周报模板提示"
          >
            <Input.TextArea rows={3} placeholder="输入周报模板的提示文字，例如：本周工作内容、下周工作计划、遇到的问题" />
          </Form.Item>

          <Form.Item label="必填内容项">
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  value={newField}
                  onChange={(e) => setNewField(e.target.value)}
                  placeholder="输入必填项名称"
                  onPressEnter={addRequiredField}
                />
                <Button type="primary" icon={<PlusCircle className="w-4 h-4" />} onClick={addRequiredField}>
                  添加
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {requiredFields.map((field, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full text-sm"
                  >
                    <span>{field}</span>
                    <button
                      type="button"
                      onClick={() => removeRequiredField(field)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <MinusCircle className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WeeklyReportConfigPage;
