import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, Space, message, Tag, Rate, Card, Row, Col, Statistic, Divider } from 'antd';
import { Edit, Eye, Award, Star, CheckCircle, Clock, Search } from 'lucide-react';

interface MentorScore {
  id: string;
  studentId: string;
  studentName: string;
  score: number | null;
  comments: string;
  attitude: number;
  ability: number;
  teamwork: number;
  progress: number;
  status: 'PENDING' | 'SUBMITTED';
  submittedAt: string | null;
}

const MentorScoring: React.FC = () => {
  const [scoreModalOpen, setScoreModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedScore, setSelectedScore] = useState<MentorScore | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [scores, setScores] = useState<MentorScore[]>([
    {
      id: '1',
      studentId: 's1',
      studentName: '张伟',
      score: 88,
      comments: '工作认真负责，学习能力强，团队协作良好',
      attitude: 5,
      ability: 4,
      teamwork: 5,
      progress: 4,
      status: 'SUBMITTED',
      submittedAt: '2025-06-20'
    },
    {
      id: '2',
      studentId: 's2',
      studentName: '李强',
      score: null,
      comments: '',
      attitude: 0,
      ability: 0,
      teamwork: 0,
      progress: 0,
      status: 'PENDING',
      submittedAt: null
    },
    {
      id: '3',
      studentId: 's4',
      studentName: '刘洋',
      score: 92,
      comments: '表现优秀，动手能力强，进步显著',
      attitude: 5,
      ability: 5,
      teamwork: 4,
      progress: 5,
      status: 'SUBMITTED',
      submittedAt: '2025-06-18'
    }
  ]);

  const getStatusTag = (status: string) => {
    const statusMap: Record<string, { color: string; text: string }> = {
      'PENDING': { color: 'default', text: '待评分' },
      'SUBMITTED': { color: 'green', text: '已评分' }
    };
    const info = statusMap[status] || { color: 'default', text: status };
    return <Tag color={info.color}>{info.text}</Tag>;
  };

  const columns = [
    {
      title: '学生',
      key: 'student',
      render: (record: MentorScore) => (
        <div>
          <div className="font-medium">{record.studentName}</div>
        </div>
      )
    },
    {
      title: '工作态度',
      dataIndex: 'attitude',
      key: 'attitude',
      render: (attitude: number) => (
        attitude > 0 ? (
          <Rate disabled value={attitude} allowHalf className="text-yellow-500" />
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '业务能力',
      dataIndex: 'ability',
      key: 'ability',
      render: (ability: number) => (
        ability > 0 ? (
          <Rate disabled value={ability} allowHalf className="text-yellow-500" />
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '团队协作',
      dataIndex: 'teamwork',
      key: 'teamwork',
      render: (teamwork: number) => (
        teamwork > 0 ? (
          <Rate disabled value={teamwork} allowHalf className="text-yellow-500" />
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '综合评分',
      dataIndex: 'score',
      key: 'score',
      render: (score: number | null) => (
        score !== null ? (
          <span className={`font-bold text-lg ${score >= 85 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
            {score} 分
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        )
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => getStatusTag(status)
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: MentorScore) => (
        <Space size="small">
          {record.status === 'SUBMITTED' && (
            <Button
              type="link"
              size="small"
              icon={<Eye className="w-4 h-4" />}
              onClick={() => handleView(record)}
            >
              查看
            </Button>
          )}
          <Button
            type="primary"
            size="small"
            icon={<Edit className="w-4 h-4" />}
            onClick={() => handleScore(record)}
          >
            {record.status === 'SUBMITTED' ? '修改' : '评分'}
          </Button>
        </Space>
      )
    }
  ];

  const handleScore = (record: MentorScore) => {
    setSelectedScore(record);
    form.setFieldsValue({
      attitude: record.attitude,
      ability: record.ability,
      teamwork: record.teamwork,
      progress: record.progress,
      score: record.score,
      comments: record.comments
    });
    setScoreModalOpen(true);
  };

  const handleView = (record: MentorScore) => {
    setSelectedScore(record);
    setViewModalOpen(true);
  };

  const handleSubmitScore = () => {
    form.validateFields().then(values => {
      if (!selectedScore) return;

      const totalScore = Math.round(
        (values.attitude * 25 + values.ability * 25 + values.teamwork * 25 + values.progress * 25) / 5
      );

      const updatedScores = scores.map(s => 
        s.id === selectedScore.id 
          ? {
              ...s,
              attitude: values.attitude,
              ability: values.ability,
              teamwork: values.teamwork,
              progress: values.progress,
              score: values.score || totalScore,
              comments: values.comments,
              status: 'SUBMITTED',
              submittedAt: new Date().toISOString().split('T')[0]
            }
          : s
      );
      setScores(updatedScores);
      setScoreModalOpen(false);
      message.success('评分提交成功');
    });
  };

  const getFilteredScores = () => {
    let filtered = [...scores];
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(s => s.status === statusFilter.toUpperCase());
    }
    
    if (searchText) {
      filtered = filtered.filter(s => 
        s.studentName.includes(searchText)
      );
    }
    
    return filtered;
  };

  const submittedCount = scores.filter(s => s.status === 'SUBMITTED').length;
  const pendingCount = scores.filter(s => s.status === 'PENDING').length;
  const avgScore = submittedCount > 0 
    ? Math.round(scores.filter(s => s.score !== null).reduce((sum, s) => sum + (s.score || 0), 0) / submittedCount)
    : 0;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">导师评分</h1>
          <p className="text-gray-500 mt-1">对所负责学生的综合表现进行评分</p>
        </div>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="学生总数"
                value={scores.length}
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="已评分"
                value={submittedCount}
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={8}>
          <Card className="shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <Statistic
                title="平均分"
                value={avgScore}
                suffix="分"
                valueStyle={{ color: '#F59E0B' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 筛选区域 */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            placeholder="搜索学生姓名"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            options={[
              { value: 'all', label: '全部' },
              { value: 'submitted', label: '已评分' },
              { value: 'pending', label: '待评分' }
            ]}
          />
        </div>
      </div>

      {/* 评分列表 */}
      <div className="bg-white rounded-xl shadow-sm">
        <Table
          columns={columns}
          dataSource={getFilteredScores()}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 名学生`
          }}
        />
      </div>

      {/* 评分模态框 */}
      <Modal
        title={selectedScore?.status === 'SUBMITTED' ? '修改评分' : '导师评分'}
        open={scoreModalOpen}
        onOk={handleSubmitScore}
        onCancel={() => setScoreModalOpen(false)}
        okText="提交评分"
        cancelText="取消"
        width={600}
      >
        {selectedScore && (
          <Form form={form} layout="vertical">
            <div className="mb-4 bg-gray-50 p-4 rounded-lg">
              <div className="text-lg font-medium">{selectedScore.studentName}</div>
            </div>

            <Form.Item
              name="attitude"
              label="工作态度 (25%)"
              rules={[{ required: true, message: '请评分' }]}
            >
              <Rate allowHalf />
            </Form.Item>

            <Form.Item
              name="ability"
              label="业务能力 (25%)"
              rules={[{ required: true, message: '请评分' }]}
            >
              <Rate allowHalf />
            </Form.Item>

            <Form.Item
              name="teamwork"
              label="团队协作 (25%)"
              rules={[{ required: true, message: '请评分' }]}
            >
              <Rate allowHalf />
            </Form.Item>

            <Form.Item
              name="progress"
              label="学习进步 (25%)"
              rules={[{ required: true, message: '请评分' }]}
            >
              <Rate allowHalf />
            </Form.Item>

            <Form.Item
              name="score"
              label="综合评分 (可选，留空自动计算)"
            >
              <InputNumber min={0} max={100} className="w-full" placeholder="0-100" />
            </Form.Item>

            <Form.Item
              name="comments"
              label="评语"
              rules={[{ required: true, message: '请输入评语' }]}
            >
              <Input.TextArea rows={4} placeholder="请输入评语..." />
            </Form.Item>
          </Form>
        )}
      </Modal>

      {/* 查看评分模态框 */}
      <Modal
        title="评分详情"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {selectedScore && (
          <div className="space-y-6">
            <Card title="学生信息" size="small">
              <div className="text-lg font-medium">{selectedScore.studentName}</div>
            </Card>

            <Card title="评分详情" size="small">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">工作态度：</span>
                  <Rate disabled value={selectedScore.attitude} allowHalf className="text-yellow-500" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">业务能力：</span>
                  <Rate disabled value={selectedScore.ability} allowHalf className="text-yellow-500" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">团队协作：</span>
                  <Rate disabled value={selectedScore.teamwork} allowHalf className="text-yellow-500" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">学习进步：</span>
                  <Rate disabled value={selectedScore.progress} allowHalf className="text-yellow-500" />
                </div>
                <Divider />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">综合评分：</span>
                  <span className={`text-2xl font-bold ${selectedScore.score && selectedScore.score >= 85 ? 'text-green-600' : selectedScore.score && selectedScore.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {selectedScore.score} 分
                  </span>
                </div>
              </div>
            </Card>

            <Card title="评语" size="small">
              <div className="text-gray-700">{selectedScore.comments}</div>
              {selectedScore.submittedAt && (
                <div className="text-sm text-gray-400 mt-2">
                  评分时间：{selectedScore.submittedAt}
                </div>
              )}
            </Card>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MentorScoring;
