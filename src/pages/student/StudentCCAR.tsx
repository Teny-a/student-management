import React, { useState } from 'react';
import { Card, Steps, Button, Descriptions, Tag, Alert, Table, Tabs, Badge, Empty, Space } from 'antd';
import { CheckCircle, Clock, MapPin, User, BookOpen, AlertCircle, Users } from 'lucide-react';

const StudentCCAR = () => {
  // --- State to Simulate Process ---
  // 0: Apply (Not Started)
  // 1: Auditing (Submitted)
  // 2: Waiting for Term Assignment (Passed Audit)
  // 3: Theory Course Schedule & Grades (Term Assigned & Theory Completed)
  // 4: Practical Term Completed (Practical Assigned)
  const [currentStep, setCurrentStep] = useState(0); 
  const [activeTab, setActiveTab] = useState('process');

  // --- Mock Data ---
  const studentInfo = {
    name: '张伟',
    id: '20230101',
    major: '飞机机电设备维修',
    gpa: 3.8,
    english: 'CET-4',
    computer: 'NCRE-2',
  };

  const assignedClass = {
    name: '2023级 CCAR-66R3 执照理论培训班（第一期）',
    theoryPeriod: '2025-02-01 ~ 2025-06-30',
    practicalPeriod: '2025-07-01 ~ 2025-08-31',
  };

  const theoryCourses = [
    { id: 't1', name: 'M1.数学', teacher: '王老师', location: 'A-101', schedule: '周一 08:00-10:00' },
    { id: 't2', name: 'M2.物理', teacher: '李老师', location: 'A-102', schedule: '周三 14:00-16:00' },
    { id: 't3', name: 'M3.电工基础', teacher: '张老师', location: 'A-103', schedule: '周五 09:00-11:00' },
    { id: 't4', name: 'M5.航空法规', teacher: '刘老师', location: 'A-104', schedule: '周二 15:00-17:00' },
  ];

  const theoryGrades = [
    { id: 'g1', name: 'M1.数学', score: 85, status: '通过' },
    { id: 'g2', name: 'M2.物理', score: 90, status: '通过' },
    { id: 'g3', name: 'M3.电工基础', score: 88, status: '通过' },
    { id: 'g4', name: 'M5.航空法规', score: 95, status: '通过' },
  ];

  const practicalCourses = [
    { id: 'p1', name: '基本技能实作', teacher: '张工', location: '实训中心B区', schedule: '全天' },
  ];

  // --- Handlers (For Demo Simulation) ---
  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const resetStep = () => {
    setCurrentStep(0);
  };

  // --- Render Functions ---

  const renderApplyStep = () => (
    <div className="text-center py-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">2023级 CCAR-66R3 执照培训报名开启</h2>
        <p className="text-gray-500">请确认你的个人信息并提交报名申请，系统将根据成绩自动分班。</p>
      </div>
      
      <Card className="max-w-2xl mx-auto mb-8 bg-gray-50 border-gray-200 text-left">
        <Descriptions title="确认个人信息" column={2}>
          <Descriptions.Item label="姓名">{studentInfo.name}</Descriptions.Item>
          <Descriptions.Item label="学号">{studentInfo.id}</Descriptions.Item>
          <Descriptions.Item label="专业">{studentInfo.major}</Descriptions.Item>
          <Descriptions.Item label="平时成绩(GPA)">{studentInfo.gpa}</Descriptions.Item>
          <Descriptions.Item label="英语等级">{studentInfo.english}</Descriptions.Item>
          <Descriptions.Item label="计算机等级">{studentInfo.computer}</Descriptions.Item>
        </Descriptions>
      </Card>

      <Button type="primary" size="large" onClick={nextStep} className="w-48 h-12 text-lg">
        立即报名
      </Button>
    </div>
  );

  const renderAuditStep = () => (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 text-blue-600">
        <Clock className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">报名申请已提交，正在审核中...</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-8">
        管理员正在审核你的报名资格。审核通过后，你将进入自动分班队列。请耐心等待。
      </p>
      <Button onClick={nextStep}>模拟管理员审核通过</Button>
    </div>
  );

  const renderWaitingStep = () => (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-6 text-orange-600">
        <Users className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">资格审核通过，等待分期</h2>
      <Button onClick={nextStep}>模拟分期完成</Button>
    </div>
  );

  const renderTheoryScheduleAndGradesStep = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 flex items-start gap-4">
        <BookOpen className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-lg font-bold text-blue-800 mb-1">理论课分期完成！</h3>
          <p className="text-blue-700">
            你已被分配至 <span className="font-bold">{assignedClass.name}</span>。
            请查看下方的理论课课程安排表和成绩。
          </p>
        </div>
      </div>

      <Card title="理论课安排表" variant="borderless" className="shadow-sm rounded-xl mb-8">
        <Table 
          dataSource={theoryCourses} 
          rowKey="id"
          pagination={false}
          columns={[
            { title: '课程名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
            { title: '授课教师', dataIndex: 'teacher', key: 'teacher', render: (t) => <div className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课地点', dataIndex: 'location', key: 'location', render: (t) => <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课时间', dataIndex: 'schedule', key: 'schedule', render: (t) => <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400"/>{t}</div> },
          ]}
        />
      </Card>

      <Card title="理论课成绩" variant="borderless" className="shadow-sm rounded-xl mb-8">
        <Table 
          dataSource={theoryGrades} 
          rowKey="id"
          pagination={false}
          columns={[
            { title: '课程名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
            { title: '成绩', dataIndex: 'score', key: 'score', render: (s) => <span className="font-medium">{s}</span> },
            { 
              title: '状态', 
              dataIndex: 'status', 
              key: 'status', 
              render: (s) => (
                <Tag color={s === '通过' ? 'green' : 'red'}>
                  {s}
                </Tag>
              ) 
            },
          ]}
        />
      </Card>

      <div className="mt-8 text-center">
        <Button type="primary" size="large" onClick={nextStep}>
          模拟实操分期完成
        </Button>
      </div>
    </div>
  );

  const renderPracticalSuccessStep = () => (
    <div className="max-w-4xl mx-auto">
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8 flex items-start gap-4">
        <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-lg font-bold text-green-800 mb-1">实操分期完成！</h3>
          <p className="text-green-700">
            你已完成所有培训课程的学习，请查看下方的实操课程分期结果和课程安排。
          </p>
        </div>
      </div>

      <Descriptions title="实操班次信息" bordered className="bg-white" column={1}>
        <Descriptions.Item label="班次名称">{assignedClass.name}</Descriptions.Item>
        <Descriptions.Item label="实作课周期">{assignedClass.practicalPeriod}</Descriptions.Item>
      </Descriptions>

      <Card title="实作课安排" variant="borderless" className="shadow-sm rounded-xl mt-8">
        <Table 
          dataSource={practicalCourses} 
          rowKey="id"
          pagination={false}
          columns={[
            { title: '课程名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
            { title: '授课教师', dataIndex: 'teacher', key: 'teacher', render: (t) => <div className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课地点', dataIndex: 'location', key: 'location', render: (t) => <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课时间', dataIndex: 'schedule', key: 'schedule', render: (t) => <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400"/>{t}</div> },
          ]}
        />
      </Card>
    </div>
  );

  const renderSchedule = () => (
    <div className="space-y-8">
      <Card title="理论课安排" variant="borderless" className="shadow-sm rounded-xl">
        <Table 
          dataSource={theoryCourses} 
          rowKey="id"
          pagination={false}
          columns={[
            { title: '课程名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
            { title: '授课教师', dataIndex: 'teacher', key: 'teacher', render: (t) => <div className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课地点', dataIndex: 'location', key: 'location', render: (t) => <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课时间', dataIndex: 'schedule', key: 'schedule', render: (t) => <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400"/>{t}</div> },
          ]}
        />
      </Card>

      <Card title="实作课安排" variant="borderless" className="shadow-sm rounded-xl">
        <Table 
          dataSource={practicalCourses} 
          rowKey="id"
          pagination={false}
          columns={[
            { title: '课程名称', dataIndex: 'name', key: 'name', render: (t) => <span className="font-medium">{t}</span> },
            { title: '授课教师', dataIndex: 'teacher', key: 'teacher', render: (t) => <div className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课地点', dataIndex: 'location', key: 'location', render: (t) => <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400"/>{t}</div> },
            { title: '上课时间', dataIndex: 'schedule', key: 'schedule', render: (t) => <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400"/>{t}</div> },
          ]}
        />
      </Card>
    </div>
  );

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">CCAR-66R3 执照培训</h1>
          <p className="text-gray-500 mt-1">查看报名进度、分班结果及课程安排</p>
        </div>
        {/* Debug Tool for Demo */}
        <Button size="small" onClick={resetStep}>重置流程(演示用)</Button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <Steps
          current={currentStep}
          items={[
            { title: '在线报名', subTitle: currentStep > 0 ? '已完成' : '进行中' },
            { title: '资格审核', subTitle: currentStep > 1 ? '已通过' : currentStep === 1 ? '审核中' : '等待中' },
            { title: '等待分期', subTitle: currentStep > 2 ? '已完成' : currentStep === 2 ? '排队中' : '等待中' },
            { title: '理论课课程安排及成绩', subTitle: currentStep > 3 ? '已完成' : currentStep === 3 ? '已安排' : '等待中' },
            { title: '实操分期完成', subTitle: currentStep === 4 ? '已完成' : '等待中' },
          ]}
        />
      </div>

      <Card variant="borderless" className="shadow-sm rounded-xl min-h-[400px]">
        {currentStep === 0 && renderApplyStep()}
        {currentStep === 1 && renderAuditStep()}
        {currentStep === 2 && renderWaitingStep()}
        {currentStep === 3 && renderTheoryScheduleAndGradesStep()}
        {currentStep === 4 && renderPracticalSuccessStep()}
      </Card>
    </div>
  );
};

export default StudentCCAR;
