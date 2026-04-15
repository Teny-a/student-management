import React, { useState } from 'react';
import { Card, Button, Form, Input, DatePicker, Select, Row, Col, message, Spin, Upload, Image, Descriptions, Divider } from 'antd';
import { Camera, Upload as UploadIcon, ScanLine, FileText, CheckCircle, Save } from 'lucide-react';
import type { UploadFile } from 'antd/es/upload/interface';

interface TicketInfo {
  name: string;
  from: string;
  to: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  trainNumber: string; // Train or Flight No.
  price: number;
}

const ReimbursementEntry: React.FC = () => {
  const [form] = Form.useForm();
  const [scanning, setScanning] = useState(false);
  const [ticketInfo, setTicketInfo] = useState<TicketInfo | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewImage, setPreviewImage] = useState<string>('');

  // Mock High-Speed Scanner / OCR Process
  const handleScan = () => {
    // Check if image is uploaded
    if (fileList.length === 0) {
      message.warning('请先连接高拍仪拍摄或上传凭证图片！');
      return;
    }

    setScanning(true);
    // Simulate OCR delay
    setTimeout(() => {
      setScanning(false);
      // Mock identified data
      const mockData: TicketInfo = {
        name: '张伟',
        from: '北京西',
        to: '广州南',
        date: '2025-06-30',
        time: '09:00',
        trainNumber: 'G71',
        price: 862.5,
      };
      setTicketInfo(mockData);
      form.setFieldsValue({
        ...mockData,
        date: mockData.date, // Need moment object in real app, but string for mock display ok? Antd needs dayjs
      });
      message.success('OCR 识别成功！请核对信息。');
    }, 2000);
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      message.success('凭证及信息已保存入库！');
      // Reset
      setTicketInfo(null);
      setFileList([]);
      form.resetFields();
    });
  };

  const handleUploadChange = ({ fileList: newFileList }: any) => {
    setFileList(newFileList);
    if (newFileList.length > 0 && newFileList[0].originFileObj) {
      // Create preview URL
      const url = URL.createObjectURL(newFileList[0].originFileObj);
      setPreviewImage(url);
    } else {
      setPreviewImage('');
    }
  };

  // Mock Camera Trigger
  const triggerCamera = () => {
    message.info('正在连接高拍仪设备...');
    setTimeout(() => {
      message.success('拍摄成功！');
      // Simulate adding a file
      const mockFile = {
        uid: '-1',
        name: 'ticket_scan.jpg',
        status: 'done',
        url: 'https://via.placeholder.com/800x400?text=Train+Ticket+Scan',
      };
      setFileList([mockFile as any]);
      setPreviewImage('https://via.placeholder.com/800x400?text=Train+Ticket+Scan');
    }, 1000);
  };

  return (
    <div className="p-6 h-[calc(100vh-64px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">凭证采集与入库</h1>
        <p className="text-gray-500 mt-1">连接高拍仪拍摄报销凭证，系统自动识别关键信息</p>
      </div>

      <Row gutter={24} className="flex-1">
        {/* Left: Image Preview & Capture */}
        <Col span={10} className="h-full flex flex-col">
          <Card 
            variant="borderless" 
            className="shadow-sm rounded-xl h-full flex flex-col justify-between"
            bodyStyle={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-gray-700 flex items-center gap-2">
                <Camera className="w-5 h-5 text-blue-500" />
                凭证影像
              </h3>
              <Button type="primary" icon={<Camera className="w-4 h-4" />} onClick={triggerCamera}>
                启动高拍仪拍摄
              </Button>
            </div>

            <div className="flex-1 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative group">
              {previewImage ? (
                <Image src={previewImage} className="object-contain max-h-full" />
              ) : (
                <div className="text-center text-gray-400">
                  <ScanLine className="w-16 h-16 mx-auto mb-2 opacity-50" />
                  <p>暂无影像，请拍摄或上传</p>
                </div>
              )}
              
              {/* Overlay Upload (Fallback) */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Upload 
                  fileList={fileList} 
                  onChange={handleUploadChange} 
                  beforeUpload={() => false} 
                  maxCount={1}
                  showUploadList={false}
                >
                  <Button icon={<UploadIcon className="w-4 h-4" />}>本地上传</Button>
                </Upload>
              </div>
            </div>

            <div className="mt-6">
              <Button 
                type="primary" 
                size="large" 
                block 
                icon={scanning ? <ScanLine className="animate-spin w-4 h-4" /> : <ScanLine className="w-4 h-4" />}
                onClick={handleScan}
                loading={scanning}
                disabled={!fileList.length}
                className="h-12 text-lg"
              >
                {scanning ? '正在智能识别...' : '识别凭证信息'}
              </Button>
            </div>
          </Card>
        </Col>

        {/* Right: Info Form */}
        <Col span={14} className="h-full">
          <Card variant="borderless" className="shadow-sm rounded-xl h-full overflow-y-auto">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b">
              <FileText className="w-5 h-5 text-green-600" />
              <h3 className="font-bold text-lg text-gray-700">识别结果录入</h3>
            </div>

            <Form form={form} layout="vertical" className="px-2">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
                    <Input size="large" placeholder="自动识别" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="studentId" label="学号">
                    <Input size="large" placeholder="请输入或关联学号" />
                  </Form.Item>
                </Col>
              </Row>

              <Divider dashed />

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="from" label="出发站" rules={[{ required: true }]}>
                    <Input size="large" placeholder="自动识别" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="to" label="到达站" rules={[{ required: true }]}>
                    <Input size="large" placeholder="自动识别" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="date" label="出发日期" rules={[{ required: true }]}>
                    <Input size="large" placeholder="YYYY-MM-DD" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="time" label="出发时间" rules={[{ required: true }]}>
                    <Input size="large" placeholder="HH:mm" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="trainNumber" label="车次/航班号" rules={[{ required: true }]}>
                    <Input size="large" placeholder="例如：G1024" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="price" label="票价 (元)" rules={[{ required: true }]}>
                    <Input size="large" prefix="¥" className="text-red-500 font-bold" />
                  </Form.Item>
                </Col>
              </Row>

              {ticketInfo && (
                <div className="bg-green-50 p-4 rounded-lg mb-6 border border-green-100 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="text-sm text-green-800">
                    <div className="font-bold mb-1">OCR 识别置信度: 98.5%</div>
                    <div>信息已自动填充，请人工二次核对无误后保存入库。</div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex justify-end gap-4">
                <Button size="large" onClick={() => form.resetFields()}>重置</Button>
                <Button 
                  type="primary" 
                  size="large" 
                  icon={<Save className="w-4 h-4" />} 
                  onClick={handleSave}
                  className="px-8"
                >
                  确认入库
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ReimbursementEntry;
