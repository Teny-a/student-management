import React, { useState } from 'react';
import { Card, Table, Button, Form, Input, Select, DatePicker, InputNumber, Space, message, Divider } from 'antd';
import { Download, Edit, Save, Plus, Minus } from 'lucide-react';
import type { ColumnsType } from 'antd/es/table';

interface JourneyItem {
  id: string;
  journey: string;
  transport: string;
  seat: string;
  from: string;
  to: string;
  date: string;
  price: number;
  notes: string;
  trainNumber: string;
  transfer: string;
  cost: number;
}

interface ReimbursementRecord {
  id: string;
  className: string;
  name: string;
  batch: string;
  location: string;
  startTime: string;
  endTime: string;
  hometown: string;
  studentId: string;
  idCard: string;
  phone: string;
  bankAccount: string;
  outboundJourneys: JourneyItem[];
  returnJourneys: JourneyItem[];
  totalOutboundCost: number;
  totalReturnCost: number;
  totalCost: number;
}

const ReimbursementForm: React.FC = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState<ReimbursementRecord[]>([
    {
      id: '1',
      className: '23飞机机电设备维修01班',
      name: '张伟',
      batch: '第一批',
      location: '大连',
      startTime: '2025-10-19',
      endTime: '2025-12-19',
      hometown: '广州市',
      studentId: '233101010101',
      idCard: '440101200001010011',
      phone: '13800138000',
      bankAccount: '6222021234567890123',
      outboundJourneys: [
        {
          id: 'o1',
          journey: '1',
          transport: '飞机',
          seat: '经济舱',
          from: '广州',
          to: '大连',
          date: '2025-10-19',
          price: 569,
          notes: '',
          trainNumber: 'T370',
          transfer: '',
          cost: 323,
        },
      ],
      returnJourneys: [],
      totalOutboundCost: 323,
      totalReturnCost: 0,
      totalCost: 323,
    },
  ]);

  const handleAddJourney = (recordId: string, type: 'outbound' | 'return') => {
    setData(prev => prev.map(record => {
      if (record.id === recordId) {
        const newJourney: JourneyItem = {
          id: `${type}-${Date.now()}`,
          journey: (type === 'outbound' ? record.outboundJourneys.length + 1 : record.returnJourneys.length + 1).toString(),
          transport: '',
          seat: '',
          from: '',
          to: '',
          date: '',
          price: 0,
          notes: '',
          trainNumber: '',
          transfer: '',
          cost: 0,
        };
        if (type === 'outbound') {
          return {
            ...record,
            outboundJourneys: [...record.outboundJourneys, newJourney],
            totalOutboundCost: record.totalOutboundCost + newJourney.cost,
            totalCost: record.totalOutboundCost + newJourney.cost + record.totalReturnCost,
          };
        } else {
          return {
            ...record,
            returnJourneys: [...record.returnJourneys, newJourney],
            totalReturnCost: record.totalReturnCost + newJourney.cost,
            totalCost: record.totalOutboundCost + record.totalReturnCost + newJourney.cost,
          };
        }
      }
      return record;
    }));
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      message.success('报销表格已保存');
    });
  };

  const handleExport = () => {
    message.success('正在导出报销表格，请稍候...');
  };

  const columns: ColumnsType<ReimbursementRecord> = [
    { title: '班级', dataIndex: 'className', key: 'className' },
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '实习批次', dataIndex: 'batch', key: 'batch' },
    { title: '实习地点', dataIndex: 'location', key: 'location' },
    { title: '实习时间', key: 'time', render: (_, record) => `${record.startTime} 至 ${record.endTime}` },
    { title: '生源地', dataIndex: 'hometown', key: 'hometown' },
    { title: '学号', dataIndex: 'studentId', key: 'studentId' },
    { title: '身份证', dataIndex: 'idCard', key: 'idCard' },
    { title: '联系电话', dataIndex: 'phone', key: 'phone' },
    { title: '银行账号', dataIndex: 'bankAccount', key: 'bankAccount' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" icon={<Edit className="w-4 h-4" />}>编辑</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">报销表格</h1>
          <p className="text-gray-500 mt-1">实习交通费用报销表格管理</p>
        </div>
        <Space>
          <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>
            导出表格
          </Button>
          <Button type="primary" icon={<Save className="w-4 h-4" />} onClick={handleSave}>
            保存表格
          </Button>
        </Space>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl mb-6">
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          expandable={{
            expandedRowRender: (record) => (
              <div className="space-y-6 pt-4">
                {/* 去程表格 */}
                <div>
                  <h3 className="font-bold text-lg mb-4">去程</h3>
                  <Table
                    columns={[
                      { title: '行程', dataIndex: 'journey', key: 'journey' },
                      { title: '交通工具', dataIndex: 'transport', key: 'transport' },
                      { title: '座次', dataIndex: 'seat', key: 'seat' },
                      { title: '始发站（地）', dataIndex: 'from', key: 'from' },
                      { title: '到达站（地）', dataIndex: 'to', key: 'to' },
                      { title: '始发日期', dataIndex: 'date', key: 'date' },
                      { title: '票面价格（元）', dataIndex: 'price', key: 'price' },
                      { title: '备注', dataIndex: 'notes', key: 'notes' },
                      { title: '普铁硬座车次', dataIndex: 'trainNumber', key: 'trainNumber' },
                      { title: '中转地', dataIndex: 'transfer', key: 'transfer' },
                      { title: '路费（元）', dataIndex: 'cost', key: 'cost' },
                    ]}
                    dataSource={record.outboundJourneys}
                    rowKey="id"
                    pagination={false}
                  />
                  <div className="flex justify-between items-center mt-4">
                    <Button 
                      type="dashed" 
                      icon={<Plus className="w-4 h-4" />}
                      onClick={() => handleAddJourney(record.id, 'outbound')}
                    >
                      添加去程行程
                    </Button>
                    <div className="font-bold text-lg">
                      去程总路费：¥{record.totalOutboundCost}
                    </div>
                  </div>
                </div>

                <Divider />

                {/* 返程表格 */}
                <div>
                  <h3 className="font-bold text-lg mb-4">返程</h3>
                  <Table
                    columns={[
                      { title: '行程', dataIndex: 'journey', key: 'journey' },
                      { title: '交通工具', dataIndex: 'transport', key: 'transport' },
                      { title: '座次', dataIndex: 'seat', key: 'seat' },
                      { title: '始发站（地）', dataIndex: 'from', key: 'from' },
                      { title: '到达站（地）', dataIndex: 'to', key: 'to' },
                      { title: '始发日期', dataIndex: 'date', key: 'date' },
                      { title: '票面价格（元）', dataIndex: 'price', key: 'price' },
                      { title: '备注', dataIndex: 'notes', key: 'notes' },
                      { title: '普铁硬座车次', dataIndex: 'trainNumber', key: 'trainNumber' },
                      { title: '中转地', dataIndex: 'transfer', key: 'transfer' },
                      { title: '路费（元）', dataIndex: 'cost', key: 'cost' },
                    ]}
                    dataSource={record.returnJourneys}
                    rowKey="id"
                    pagination={false}
                  />
                  <div className="flex justify-between items-center mt-4">
                    <Button 
                      type="dashed" 
                      icon={<Plus className="w-4 h-4" />}
                      onClick={() => handleAddJourney(record.id, 'return')}
                    >
                      添加返程行程
                    </Button>
                    <div className="font-bold text-lg">
                      返程总路费：¥{record.totalReturnCost}
                    </div>
                  </div>
                </div>

                <Divider />

                {/* 总计 */}
                <div className="flex justify-end">
                  <div className="font-bold text-xl text-red-600">
                    总费用：¥{record.totalCost}
                  </div>
                </div>
              </div>
            ),
          }}
        />
      </Card>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <h3 className="font-bold text-lg mb-4">新增报销记录</h3>
        <Form form={form} layout="vertical">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Form.Item name="className" label="班级" rules={[{ required: true }]}>
              <Input placeholder="请输入班级" />
            </Form.Item>
            <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
              <Input placeholder="请输入姓名" />
            </Form.Item>
            <Form.Item name="batch" label="实习批次" rules={[{ required: true }]}>
              <Select placeholder="选择批次">
                <Select.Option value="第一批">第一批</Select.Option>
                <Select.Option value="第二批">第二批</Select.Option>
                <Select.Option value="第三批">第三批</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item name="location" label="实习地点" rules={[{ required: true }]}>
              <Input placeholder="请输入实习地点" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <Form.Item name="startTime" label="实习开始时间" rules={[{ required: true }]}>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item name="endTime" label="实习结束时间" rules={[{ required: true }]}>
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item name="hometown" label="生源地" rules={[{ required: true }]}>
              <Input placeholder="请输入生源地" />
            </Form.Item>
            <Form.Item name="studentId" label="学号" rules={[{ required: true }]}>
              <Input placeholder="请输入学号" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <Form.Item name="idCard" label="身份证" rules={[{ required: true }]}>
              <Input placeholder="请输入身份证号" />
            </Form.Item>
            <Form.Item name="phone" label="联系电话" rules={[{ required: true }]}>
              <Input placeholder="请输入联系电话" />
            </Form.Item>
            <Form.Item name="bankAccount" label="银行账号" rules={[{ required: true }]}>
              <Input placeholder="请输入银行账号" />
            </Form.Item>
          </div>

          <div className="flex justify-end gap-4">
            <Button onClick={() => form.resetFields()}>重置</Button>
            <Button type="primary" onClick={handleSave}>添加记录</Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default ReimbursementForm;