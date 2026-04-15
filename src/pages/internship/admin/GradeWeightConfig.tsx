import React, { useState } from 'react';
import { Card, Button, Modal, Form, InputNumber, Select, Space, message, Table, Input, Divider } from 'antd';
import { Plus, Edit, Trash2, Percent, Settings, PlusCircle, MinusCircle } from 'lucide-react';
import type { GradeWeightConfig, ExtraMetric } from '../components/types';

const GradeWeightConfigPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<GradeWeightConfig | null>(null);
  const [form] = Form.useForm();

  const [configs, setConfigs] = useState<GradeWeightConfig[]>([
    {
      id: '1',
      batchId: '1',
      name: '2023级第一批成绩权重',
      weights: {
        weeklyReport: 40,
        mentorScore: 40,
        attendance: 20
      }
    }
  ]);

  const [extraMetrics, setExtraMetrics] = useState<ExtraMetric[]>([]);

  const columns = [
    {
      title: '配置名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: GradeWeightConfig) => (
        <div>
          <div className="font-medium">{text}</div>
        </div>
      )
    },
    {
      title: '权重配置',
      key: 'weights',
      render: (record: GradeWeightConfig) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">周报成绩:</span>
            <span className="font-medium text-blue-600">{record.weights.weeklyReport}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">导师评分:</span>
            <span className="font-medium text-green-600">{record.weights.mentorScore}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">考勤成绩:</span>
            <span className="font-medium text-orange-600">{record.weights.attendance}%</span>
          </div>
          {Object.entries(record.weights)
            .filter(([key]) => !['weeklyReport', 'mentorScore', 'attendance'].includes(key))
            .map(([key, value]) => (
              <div key={key} className="flex items-center gap-2">
                <span className="text-gray-600">{key}:</span>
                <span className="font-medium text-purple-600">{value}%</span>
              </div>
            ))
          }
        </div>
      )
    },
    {
      title: '总计',
      key: 'total',
      render: (record: GradeWeightConfig) => {
        const total = Object.values(record.weights).reduce((sum, w) => sum + w, 0);
        return (
          <span className={`font-bold ${total === 100 ? 'text-green-600' : 'text-red-600'}`}>
            {total}%
          </span>
        );
      }
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: GradeWeightConfig) => (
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
    setExtraMetrics([]);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record: GradeWeightConfig) => {
    setEditingConfig(record);
    
    const extraMetricList: ExtraMetric[] = [];
    Object.entries(record.weights).forEach(([key, value]) => {
      if (!['weeklyReport', 'mentorScore', 'attendance'].includes(key)) {
        extraMetricList.push({
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          name: key,
          weight: value
        });
      }
    });
    setExtraMetrics(extraMetricList);

    form.setFieldsValue({
      name: record.name,
      batchId: record.batchId,
      weeklyReport: record.weights.weeklyReport,
      mentorScore: record.weights.mentorScore,
      attendance: record.weights.attendance
    });
    setIsModalOpen(true);
  };

  const addExtraMetric = () => {
    setExtraMetrics([
      ...extraMetrics,
      {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: '',
        weight: 0
      }
    ]);
  };

  const removeExtraMetric = (id: string) => {
    setExtraMetrics(extraMetrics.filter(m => m.id !== id));
  };

  const updateExtraMetric = (id: string, field: keyof ExtraMetric, value: any) => {
    setExtraMetrics(extraMetrics.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      const weights: any = {
        weeklyReport: values.weeklyReport,
        mentorScore: values.mentorScore,
        attendance: values.attendance
      };

      extraMetrics.forEach(m => {
        if (m.name) {
          weights[m.name] = m.weight;
        }
      });

      const total = Object.values(weights).reduce((sum: number, w: number) => sum + w, 0);
      if (total !== 100) {
        message.warning(`权重总和必须为 100%，当前为 ${total}%`);
        return;
      }

      const configData: GradeWeightConfig = {
        id: editingConfig ? editingConfig.id : Date.now().toString(),
        name: values.name,
        batchId: values.batchId,
        weights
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
          <h1 className="text-2xl font-bold text-gray-800">成绩权重配置</h1>
          <p className="text-gray-500 mt-1">设置实习总成绩各项指标的权重占比</p>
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
        title={editingConfig ? '编辑成绩权重配置' : '新增成绩权重配置'}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        okText="确认"
        cancelText="取消"
        width={700}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="配置名称"
            rules={[{ required: true, message: '请输入配置名称' }]}
          >
            <Input placeholder="例如：2023级第一批成绩权重" />
          </Form.Item>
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

          <Divider orientation="left">基础指标</Divider>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <Form.Item
              name="weeklyReport"
              label="周报成绩 (%)"
              rules={[{ required: true, message: '请输入' }]}
            >
              <InputNumber min={0} max={100} className="w-full" />
            </Form.Item>
            <Form.Item
              name="mentorScore"
              label="导师评分 (%)"
              rules={[{ required: true, message: '请输入' }]}
            >
              <InputNumber min={0} max={100} className="w-full" />
            </Form.Item>
            <Form.Item
              name="attendance"
              label="考勤成绩 (%)"
              rules={[{ required: true, message: '请输入' }]}
            >
              <InputNumber min={0} max={100} className="w-full" />
            </Form.Item>
          </div>

          <Divider orientation="left">
            <div className="flex items-center gap-2">
              <span>扩展指标</span>
              <Button
                type="text"
                size="small"
                icon={<PlusCircle className="w-4 h-4" />}
                onClick={addExtraMetric}
              >
                添加
              </Button>
            </div>
          </Divider>

          <div className="space-y-3">
            {extraMetrics.map((metric, index) => (
              <div key={metric.id} className="flex gap-3 items-end">
                <div className="flex-1">
                  <Form.Item
                    label={`指标名称 ${index + 1}`}
                    className="mb-1"
                  >
                    <Input
                      value={metric.name}
                      onChange={(e) => updateExtraMetric(metric.id, 'name', e.target.value)}
                      placeholder="请输入指标名称"
                    />
                  </Form.Item>
                </div>
                <div className="w-32">
                  <Form.Item
                    label="权重 (%)"
                    className="mb-1"
                  >
                    <InputNumber
                      min={0}
                      max={100}
                      className="w-full"
                      value={metric.weight}
                      onChange={(value) => updateExtraMetric(metric.id, 'weight', value)}
                    />
                  </Form.Item>
                </div>
                <Button
                  type="text"
                  danger
                  icon={<MinusCircle className="w-4 h-4" />}
                  onClick={() => removeExtraMetric(metric.id)}
                  className="mb-1"
                />
              </div>
            ))}
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default GradeWeightConfigPage;
