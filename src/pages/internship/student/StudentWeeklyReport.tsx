import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Space, message, Tag, Tabs, Card, Row, Col, Statistic, Progress, Alert, Empty, Divider } from 'antd';
import { Eye, Edit, FileText, Clock, CheckCircle, AlertCircle, Calendar, Award, Send, Save } from 'lucide-react';
import type { WeeklyReport, StudentGrade } from '../components/types';

const StudentWeeklyReport: React.FC = () => {
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<WeeklyReport | null>(null);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('all');
  const [submitting, setSubmitting] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);
  const [lastSavedTime, setLastSavedTime] = useState<string>('');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, any>>({});

  const [reports, setReports] = useState<WeeklyReport[]>([
    {
      id: '1',
      studentId: 's1',
      studentName: '张伟',
      batchId: '1',
      weekNumber: 1,
      submissionDate: '2025-06-08',
      deadline: '2025-06-09',
      status: 'GRADED',
      content: {
        '本周工作内容': '参与了飞机起落架的检查工作，协助师傅完成了日常维护任务。',
        '下周工作计划': '学习发动机维护知识，了解发动机结构和原理。',
        '遇到的问题': '对液压系统的理解还不够深入，需要更多时间学习。'
      },
      score: 90,
      comments: '工作认真负责，学习态度端正，继续保持！',
      gradedBy: '李老师',
      gradedDate: '2025-06-10'
    },
    {
      id: '2',
      studentId: 's1',
      studentName: '张伟',
      batchId: '1',
      weekNumber: 2,
      submissionDate: '2025-06-15',
      deadline: '2025-06-16',
      status: 'SUBMITTED',
      content: {
        '本周工作内容': '学习了发动机基本原理，参与了发动机日常维护工作。',
        '下周工作计划': '深入学习发动机维护，尝试独立完成简单维护任务。',
        '遇到的问题': '无'
      },
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    },
    {
      id: '3',
      studentId: 's1',
      studentName: '张伟',
      batchId: '1',
      weekNumber: 3,
      submissionDate: '',
      deadline: '2025-06-23',
      status: 'PENDING',
      content: {},
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    },
    {
      id: '4',
      studentId: 's1',
      studentName: '张伟',
      batchId: '1',
      weekNumber: 4,
      submissionDate: '',
      deadline: '2025-06-30',
      status: 'PENDING',
      content: {},
      score: null,
      comments: null,
      gradedBy: null,
      gradedDate: null
    }
  ]);

  const studentGrade: StudentGrade = {
    id: 'g1',
    studentId: 's1',
    studentName: '张伟',
    batchId: '1',
    weeklyReportAvg: 88,
    mentorScore: 85,
    attendanceScore: 95,
    extraScores: {},
    totalScore: 89
  };

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string; icon: any }> = {
      'PENDING': { color: 'default', text: '待提交', icon: Clock },
      'SUBMITTED': { color: 'blue', text: '已提交', icon: FileText },
      'LATE': { color: 'orange', text: '迟交', icon: AlertCircle },
      'GRADED': { color: 'green', text: '已评分', icon: CheckCircle }
    };
    const info = statusMap[status] || { color: 'default', text: status, icon: Clock };
    const Icon = info.icon;
    return (
      <Tag color={info.color} className="flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {info.text}
      </Tag>
    );
  };

  const columns = [
    {
      title: '周次',
      dataIndex: 'weekNumber',
      key: 'weekNumber',
      render: (week: number, record: WeeklyReport) => (
        <div>
          <div className="font-medium">第 {week} 周</div>
          {record.status === 'PENDING' && (
            <div className="text-xs text-orange-500">截止: {record.deadline}</div>
          )}
        </div>
      )
    },
    {
      title: '提交时间',
      key: 'submitTime',
      render: (record: WeeklyReport) => (
        <div>
          <div>{record.submissionDate || '-'}</div>
          <div className="text-sm text-gray-500">截止: {record.deadline}</div>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status)
    },
    {
      title: '评分',
      dataIndex: 'score',
      key: 'score',
      render: (score: number | null) => (
        score !== null ? (
          <span className={`font-bold ${score >= 85 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {score} 分
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: WeeklyReport) => (
        <Space size="small">
          {record.status !== 'PENDING' && (
            <Button
              type="link"
              size="small"
              icon={<Eye className="w-4 h-4" />}
              onClick={() => handleView(record)}
            >
              查看
            </Button>
          )}
          {record.status === 'PENDING' && (
            <Button
              type="primary"
              size="small"
              icon={<Edit className="w-4 h-4" />}
              onClick={() => handleSubmit(record)}
            >
              提交
            </Button>
          )}
        </Space>
      )
    }
  ];

  const handleView = (record: WeeklyReport) => {
    setSelectedReport(record);
    setViewModalOpen(true);
  };

  const handleSubmit = (record: WeeklyReport) => {
    setSelectedReport(record);
    const existingDraft = drafts[record.id];
    if (existingDraft) {
      form.setFieldsValue(existingDraft);
    } else {
      form.resetFields();
    }
    setHasUnsavedChanges(false);
    setSubmitModalOpen(true);
  };

  const handleFormChange = () => {
    setHasUnsavedChanges(true);
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    const timer = setTimeout(() => {
      autoSaveDraft();
    }, 3000);
    setAutoSaveTimer(timer);
  };

  const autoSaveDraft = () => {
    if (!selectedReport) return;
    const values = form.getFieldsValue();
    setDrafts(prev => ({
      ...prev,
      [selectedReport.id]: values
    }));
    setLastSavedTime(new Date().toLocaleTimeString());
    setHasUnsavedChanges(false);
    message.info('草稿已自动保存');
  };

  const handleSaveDraft = () => {
    if (!selectedReport) return;
    const values = form.getFieldsValue();
    setDrafts(prev => ({
      ...prev,
      [selectedReport.id]: values
    }));
    setLastSavedTime(new Date().toLocaleTimeString());
    setHasUnsavedChanges(false);
    message.success('草稿已保存');
  };

  const handleSubmitClick = () => {
    form.validateFields().then(() => {
      setConfirmModalOpen(true);
    }).catch(() => {
      message.warning('请先填写完必填项');
    });
  };

  const handleSubmitReport = async () => {
    try {
      setSubmitting(true);
      const values = await form.validateFields();
      
      if (!selectedReport) return;
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedReports = reports.map(r => 
        r.id === selectedReport.id 
          ? {
              ...r,
              content: {
                '本周工作内容': values.content1,
                '下周工作计划': values.content2,
                '遇到的问题': values.content3 || '无'
              },
              submissionDate: new Date().toISOString().split('T')[0],
              status: 'SUBMITTED'
            }
          : r
      );
      setReports(updatedReports);
      
      setDrafts(prev => {
        const newDrafts = { ...prev };
        delete newDrafts[selectedReport.id];
        return newDrafts;
      });
      
      setConfirmModalOpen(false);
      setSubmitModalOpen(false);
      message.success('周报提交成功！');
    } catch (error) {
      console.error('提交失败:', error);
    } finally {
      setSubmitting(false);
    }
  };



  const getFilteredReports = () => {
    let filtered = [...reports];
    if (activeTab !== 'all') {
      filtered = filtered.filter(r => r.status === activeTab.toUpperCase());
    }
    return filtered;
  };

  const tabItems = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '待提交' },
    { key: 'submitted', label: '已提交' },
    { key: 'graded', label: '已评分' }
  ];

  const pendingReports = reports.filter(r => r.status === 'PENDING');
  const hasUrgentPending = pendingReports.length > 0;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">我的实习周报</h1>
        <p className="text-gray-500 mt-1">查看和提交实习周报</p>
      </div>

      {/* 紧急提醒 */}
      {hasUrgentPending && (
        <Alert
          message="周报提醒"
          description={`您有 ${pendingReports.length} 篇周报待提交，请及时完成！`}
          type="warning"
          showIcon
          className="mb-6"
        />
      )}

      {/* 实习进度概览 */}
      <Row gutter={16} className="mb-6">
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="实习周期"
                value="第6周"
                suffix="/ 共24周"
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="已提交"
                value={reports.filter(r => r.status !== 'PENDING').length}
                suffix={`/ ${reports.length}`}
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <Statistic
                title="当前综合成绩"
                value={studentGrade.totalScore}
                suffix="分"
                valueStyle={{ color: '#8B5CF6' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 成绩详情卡片 */}
      <Card title="实习成绩概览" className="shadow-sm mb-6">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">周报平均成绩</span>
              <span className="font-medium">{studentGrade.weeklyReportAvg} 分</span>
            </div>
            <Progress percent={studentGrade.weeklyReportAvg} status="active" strokeColor="#3B82F6" />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">导师评分</span>
              <span className="font-medium">{studentGrade.mentorScore} 分</span>
            </div>
            <Progress percent={studentGrade.mentorScore} status="active" strokeColor="#10B981" />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700">考勤成绩</span>
              <span className="font-medium">{studentGrade.attendanceScore} 分</span>
            </div>
            <Progress percent={studentGrade.attendanceScore} status="active" strokeColor="#F59E0B" />
          </div>
          <Divider />
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-800">综合成绩</span>
            <span className="text-2xl font-bold text-purple-600">{studentGrade.totalScore} 分</span>
          </div>
        </div>
      </Card>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={tabItems}
        className="mb-4"
      />

      {/* 周报列表 */}
      <div className="bg-white rounded-xl shadow-sm">
        <Table
          columns={columns}
          dataSource={getFilteredReports()}
          rowKey="id"
          pagination={false}
          locale={{
            emptyText: <Empty description="暂无周报" />
          }}
        />
      </div>

      {/* 查看周报模态框 */}
      <Modal
        title="查看周报详情"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {selectedReport && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-500">周次：</span>
                <span className="font-medium">第 {selectedReport.weekNumber} 周</span>
              </div>
              <div>
                <span className="text-gray-500">状态：</span>
                {getStatusTag(selectedReport.status)}
              </div>
              <div>
                <span className="text-gray-500">提交时间：</span>
                <span className="font-medium">{selectedReport.submissionDate || '-'}</span>
              </div>
              <div>
                <span className="text-gray-500">截止时间：</span>
                <span className="font-medium">{selectedReport.deadline}</span>
              </div>
            </div>

            <Divider orientation="left">周报内容</Divider>
            
            <div className="space-y-4">
              {Object.entries(selectedReport.content).map(([key, value]) => (
                <div key={key}>
                  <div className="font-medium text-gray-700 mb-2">{key}</div>
                  <div className="bg-gray-50 p-4 rounded-lg text-gray-600 whitespace-pre-wrap">{value}</div>
                </div>
              ))}
            </div>

            {selectedReport.score !== null && (
              <>
                <Divider orientation="left">评分信息</Divider>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-700">评分：</span>
                    <span className="font-bold text-blue-600 text-xl">{selectedReport.score} 分</span>
                  </div>
                  <div className="mb-2">
                    <span className="text-gray-700">评语：</span>
                    <div className="mt-1">{selectedReport.comments}</div>
                  </div>
                  <div className="text-sm text-gray-500">
                    评分人：{selectedReport.gradedBy} | 评分时间：{selectedReport.gradedDate}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* 提交周报模态框 */}
      <Modal
        title={`提交周报 - 第${selectedReport?.weekNumber || ''}周`}
        open={submitModalOpen}
        onCancel={() => {
          if (hasUnsavedChanges) {
            Modal.confirm({
              title: '提示',
              content: '您有未保存的更改，确定要关闭吗？',
              okText: '确定关闭',
              cancelText: '继续编辑',
              onOk: () => {
                setSubmitModalOpen(false);
              }
            });
          } else {
            setSubmitModalOpen(false);
          }
        }}
        width={800}
        footer={[
          <Button key="save" icon={<Save className="w-4 h-4" />} onClick={handleSaveDraft}>
            保存草稿
          </Button>,
          <Button key="cancel" onClick={() => {
            if (hasUnsavedChanges) {
              Modal.confirm({
                title: '提示',
                content: '您有未保存的更改，确定要关闭吗？',
                okText: '确定关闭',
                cancelText: '继续编辑',
                onOk: () => {
                  setSubmitModalOpen(false);
                }
              });
            } else {
              setSubmitModalOpen(false);
            }
          }}>
            取消
          </Button>,
          <Button 
            key="submit" 
            type="primary" 
            icon={<Send className="w-4 h-4" />}
            onClick={handleSubmitClick}
            loading={submitting}
          >
            提交周报
          </Button>
        ]}
      >
        {selectedReport && (
          <div>
            <div className="mb-4 bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div>
                  <div className="font-medium">第 {selectedReport.weekNumber} 周</div>
                  <div className="text-sm text-gray-500">截止时间：{selectedReport.deadline}</div>
                </div>
                <div className="flex items-center gap-2">
                  {lastSavedTime && (
                    <span className="text-xs text-gray-500">
                      上次保存：{lastSavedTime}
                    </span>
                  )}
                  {hasUnsavedChanges && (
                    <Tag color="warning">有未保存更改</Tag>
                  )}
                  <Tag color="orange">待提交</Tag>
                </div>
              </div>
            </div>

            <Form form={form} layout="vertical" onValuesChange={handleFormChange}>
              <Form.Item
                name="content1"
                label="本周工作内容"
                rules={[{ required: true, message: '请输入本周工作内容' }, { min: 50, message: '内容至少需要50个字符' }]}
                tooltip="请详细描述本周完成的工作内容"
              >
                <Input.TextArea 
                  rows={6} 
                  placeholder="请详细描述本周完成的工作内容，包括参与的项目、完成的任务、学习的技能等...（至少50字）"
                  showCount
                  maxLength={1500}
                />
              </Form.Item>

              <Form.Item
                name="content2"
                label="下周工作计划"
                rules={[{ required: true, message: '请输入下周工作计划' }, { min: 30, message: '内容至少需要30个字符' }]}
                tooltip="请描述下周的工作计划和目标"
              >
                <Input.TextArea 
                  rows={4} 
                  placeholder="请描述下周的工作计划和目标，包括拟完成的任务、学习计划等...（至少30字）"
                  showCount
                  maxLength={1000}
                />
              </Form.Item>

              <Form.Item
                name="content3"
                label="遇到的问题"
                tooltip="如有问题请描述，可选填"
              >
                <Input.TextArea 
                  rows={3} 
                  placeholder="请描述本周工作中遇到的问题或困难，以及需要的帮助（选填）..."
                  showCount
                  maxLength={500}
                />
              </Form.Item>
            </Form>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm text-blue-700">
                <strong>💡 提示：</strong>
                <ul className="mt-2 space-y-1">
                  <li>• 请确保所有必填项都已填写</li>
                  <li>• 系统会在您停止输入3秒后自动保存草稿</li>
                  <li>• 提交后将无法修改，请仔细检查后再提交</li>
                  <li>• 周报内容将作为实习成绩的重要依据</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 提交确认模态框 */}
      <Modal
        title="确认提交周报"
        open={confirmModalOpen}
        onOk={handleSubmitReport}
        onCancel={() => setConfirmModalOpen(false)}
        okText="确认提交"
        cancelText="继续编辑"
        confirmLoading={submitting}
        okButtonProps={{ type: 'primary', danger: true }}
      >
        <div className="py-4">
          <Alert
            message="重要提示"
            description="提交后周报将无法修改，请确保内容完整、准确。您确定要提交吗？"
            type="warning"
            showIcon
          />
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600">
              <p><strong>提交内容预览：</strong></p>
              <p className="mt-2">• 第 {selectedReport?.weekNumber} 周周报</p>
              <p>• 提交时间：{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default StudentWeeklyReport;
