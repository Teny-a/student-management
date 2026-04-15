import React, { useState } from 'react';
import { Table, Card, Form, Input, Select, Button, Tag, Space, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Filter, Database, RefreshCw, Download } from 'lucide-react';

  // Mock Data Types
  interface StudentGrade {
    id: string;
    serialNumber: number;
    className: string;
    name: string;
    gender: string;
    studentId: string;
    firstSemester: number;
    secondSemester: number;
    thirdSemester: number;
    fourthSemester: number;
    fifthSemester: number;
    totalGPA: number;
    averageGPA: number;
  }

  const GradeManagement: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();

    // Mock Data Generator
    const generateMockData = (): StudentGrade[] => {
      const classNames = ['2023级飞机维修1班', '2023级电子设备1班', '2023级结构修理1班', '2023级通用维修1班', '2023级部件修理1班'];
      const genders = ['男', '女'];
      
      const data: StudentGrade[] = [];
      for (let i = 1; i <= 50; i++) {
        const className = classNames[Math.floor(Math.random() * classNames.length)];
        const gender = genders[Math.floor(Math.random() * genders.length)];
        const firstSemester = Math.floor(Math.random() * (100 - 60) + 60);
        const secondSemester = Math.floor(Math.random() * (100 - 60) + 60);
        const thirdSemester = Math.floor(Math.random() * (100 - 60) + 60);
        const fourthSemester = Math.floor(Math.random() * (100 - 60) + 60);
        const fifthSemester = Math.floor(Math.random() * (100 - 60) + 60);
        const totalGPA = Number(((firstSemester + secondSemester + thirdSemester + fourthSemester + fifthSemester) / 500 * 4).toFixed(2));
        const averageGPA = Number(((firstSemester + secondSemester + thirdSemester + fourthSemester + fifthSemester) / 5).toFixed(2));
        
        data.push({
          id: i.toString(),
          serialNumber: i,
          className: className,
          name: ['张伟', '李强', '王磊', '刘洋', '陈杰', '杨勇', '赵强', '周涛', '吴刚', '郑平'][i % 10] + (Math.floor(i/10) || ''),
          gender: gender,
          studentId: `2023${String(i).padStart(4, '0')}`,
          firstSemester: firstSemester,
          secondSemester: secondSemester,
          thirdSemester: thirdSemester,
          fourthSemester: fourthSemester,
          fifthSemester: fifthSemester,
          totalGPA: totalGPA,
          averageGPA: averageGPA
        });
      }
      return data;
    };

  const [data, setData] = useState<StudentGrade[]>(generateMockData());

  const columns: ColumnsType<StudentGrade> = [
    {
      title: '序号',
      dataIndex: 'serialNumber',
      key: 'serialNumber',
      width: 80,
      fixed: 'left',
    },
    {
      title: '班级',
      dataIndex: 'className',
      key: 'className',
      width: 180,
      fixed: 'left',
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      width: 100,
      fixed: 'left',
      render: (text) => <span className="font-medium">{text}</span>,
    },
    {
      title: '性别',
      dataIndex: 'gender',
      key: 'gender',
      width: 80,
      fixed: 'left',
    },
    {
      title: '学号',
      dataIndex: 'studentId',
      key: 'studentId',
      width: 140,
      fixed: 'left',
    },
    {
      title: '第一学期',
      dataIndex: 'firstSemester',
      key: 'firstSemester',
      width: 120,
      sorter: (a, b) => a.firstSemester - b.firstSemester,
    },
    {
      title: '第二学期',
      dataIndex: 'secondSemester',
      key: 'secondSemester',
      width: 120,
      sorter: (a, b) => a.secondSemester - b.secondSemester,
    },
    {
      title: '第三学期',
      dataIndex: 'thirdSemester',
      key: 'thirdSemester',
      width: 120,
      sorter: (a, b) => a.thirdSemester - b.thirdSemester,
    },
    {
      title: '第四学期',
      dataIndex: 'fourthSemester',
      key: 'fourthSemester',
      width: 120,
      sorter: (a, b) => a.fourthSemester - b.fourthSemester,
    },
    {
      title: '第五学期',
      dataIndex: 'fifthSemester',
      key: 'fifthSemester',
      width: 120,
      sorter: (a, b) => a.fifthSemester - b.fifthSemester,
    },
    {
      title: '总绩点',
      dataIndex: 'totalGPA',
      key: 'totalGPA',
      width: 100,
      sorter: (a, b) => a.totalGPA - b.totalGPA,
    },
    {
      title: '平均绩点',
      dataIndex: 'averageGPA',
      key: 'averageGPA',
      width: 100,
      sorter: (a, b) => a.averageGPA - b.averageGPA,
    },
  ];

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setLoading(false);
    }, 1000);
  };

  const handleDownload = () => {
    message.loading('正在导出成绩数据...', 1).then(() => {
      message.success('成绩导出成功');
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">成绩管理</h1>
          <p className="text-gray-500 mt-1 flex items-center gap-2">
            <Database className="w-4 h-4" />
            当前展示最新教务成绩数据
          </p>
        </div>
        <Space>
           <Button 
            icon={<RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />} 
            onClick={handleRefresh}
          >
            刷新数据
          </Button>
          <Button 
            type="primary"
            icon={<Download className="w-4 h-4" />} 
            onClick={handleDownload}
          >
            导出成绩
          </Button>
        </Space>
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl">
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
          <Form form={form} layout="inline" className="w-full gap-4">
             {/* Grade Filter */}
             <Form.Item name="grade" className="!mb-0 !mr-0" style={{ width: 120 }}>
              <Select placeholder="年级" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
                <Select.Option value="2025级">2025级</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="major" className="!mb-0 !mr-0" style={{ width: 160 }}>
              <Select placeholder="选择专业" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                <Select.Option value="飞机机电设备维修">飞机机电设备维修</Select.Option>
                <Select.Option value="飞机电子设备维修">飞机电子设备维修</Select.Option>
                <Select.Option value="飞机结构修理">飞机结构修理</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="course" className="!mb-0 !mr-0" style={{ width: 140 }}>
              <Select placeholder="选择课程" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                <Select.Option value="M7">M7 维护工作</Select.Option>
                <Select.Option value="M9">M9 人为因素</Select.Option>
                <Select.Option value="M10">M10 航空法规</Select.Option>
              </Select>
            </Form.Item>

            {/* Split Search Boxes */}
             <Form.Item name="studentId" className="!mb-0 !mr-0" style={{ width: 140 }}>
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" />
            </Form.Item>
            <Form.Item name="studentName" className="!mb-0 !mr-0" style={{ width: 120 }}>
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" />
            </Form.Item>

            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary">查询</Button>
                <Button onClick={() => form.resetFields()}>重置</Button>
              </Space>
            </Form.Item>
          </Form>
        </div>

        <Table 
          columns={columns} 
          dataSource={data} 
          rowKey="id" 
          scroll={{ x: 'max-content', y: 500 }} 
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            placement: 'bottomRight'
          }} 
        />
      </Card>
    </div>
  );
};

export default GradeManagement;
