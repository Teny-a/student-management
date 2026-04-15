import React, { useState } from 'react';
import { Card, Button, Upload, message, Space, Progress, Alert } from 'antd';
import { Upload as UploadIcon, FileText, CheckCircle, Cloud, AlertCircle } from 'lucide-react';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

const ReimbursementUpload: React.FC = () => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleUpload: UploadProps['onChange'] = (info) => {
    if (info.file.status === 'uploading') {
      setUploading(true);
      // Simulate progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }

    if (info.file.status === 'done') {
      setUploading(false);
      setProgress(0);
      message.success(`${info.file.name} 上传成功`);
    } else if (info.file.status === 'error') {
      setUploading(false);
      setProgress(0);
      message.error(`${info.file.name} 上传失败`);
    }

    setFileList([...info.fileList]);
  };

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: true,
    action: 'https://run.mocky.io/v3/435e224c-44fb-4773-9faf-380c5e6a2188',
    onChange: handleUpload,
    maxCount: 10,
    accept: '.jpg,.jpeg,.png,.pdf,.doc,.docx',
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">上传报销资料</h1>
          <p className="text-gray-500 mt-1">上传实习交通费用报销相关凭证和资料</p>
        </div>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl mb-6">
        <Alert
          message="上传说明"
          description="请上传以下资料：1. 交通票据原件照片 2. 实习证明 3. 其他相关凭证"
          type="info"
          showIcon
          className="mb-6"
        />

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload {...uploadProps} fileList={fileList}>
            <div className="flex flex-col items-center justify-center py-12">
              <Cloud className="w-12 h-12 text-gray-400 mb-4" />
              <p className="text-gray-500 mb-2">点击或拖拽文件到此处上传</p>
              <p className="text-xs text-gray-400">支持 JPG、PNG、PDF、DOC 等格式，单个文件不超过10MB</p>
            </div>
          </Upload>
        </div>

        {uploading && (
          <div className="mt-6">
            <Progress percent={progress} status="active" />
            <p className="text-center text-sm text-gray-500 mt-2">上传中，请稍候...</p>
          </div>
        )}

        {fileList.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold text-lg mb-4">已上传文件</h3>
            <div className="space-y-2">
              {fileList.map((file) => (
                <div key={file.uid} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-500" />
                    <span className="font-medium">{file.name}</span>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <Button type="primary" size="large" disabled={fileList.length === 0}>
            确认上传
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ReimbursementUpload;