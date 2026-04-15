import React from 'react';
import { Card, Descriptions, Tag, Progress, Row, Col, Statistic, Timeline, Alert, List, Badge, Divider } from 'antd';
import { Calendar, Building2, Briefcase, User, MapPin, Clock, CheckCircle, Award, FileText, AlertCircle, Bell, BookOpen } from 'lucide-react';

const StudentInternshipInfo: React.FC = () => {
  const studentInfo = {
    name: '张伟',
    studentId: '20230101',
    major: '飞机维修',
    grade: '2023级',
    className: '机务1班',
    mentor: '李老师'
  };

  const internshipInfo = {
    companyName: '中国国际航空公司',
    jobTitle: '机务维修实习生',
    startDate: '2025-06-01',
    endDate: '2025-12-31',
    address: '北京市顺义区天竺空港工业区',
    contactPerson: '王经理',
    contactPhone: '010-12345678'
  };

  const progress = 25;
  const currentWeek = 6;
  const totalWeeks = 24;

  const weeklyReportStats = {
    total: 6,
    submitted: 5,
    graded: 4,
    pending: 1,
    avgScore: 88
  };

  const attendanceStats = {
    totalDays: 30,
    presentDays: 29,
    lateDays: 1,
    absentDays: 0,
    attendanceRate: 96.7
  };

  const importantDates = [
    {
      date: '2025-06-23',
      title: '第3周周报截止',
      type: 'urgent',
      description: '请在本周日之前提交第3周实习周报'
    },
    {
      date: '2025-06-30',
      title: '第4周周报截止',
      type: 'normal',
      description: '第4周实习周报提交截止日期'
    },
    {
      date: '2025-07-15',
      title: '中期考核',
      type: 'important',
      description: '实习中期考核，请提前做好准备'
    }
  ];

  const recentActivities = [
    {
      time: '2025-06-15 14:30',
      title: '第2周周报已提交',
      type: 'success'
    },
    {
      time: '2025-06-12 09:00',
      title: '第1周周报评分已公布',
      type: 'info'
    },
    {
      time: '2025-06-10 16:45',
      title: '导师留言已回复',
      type: 'info'
    }
  ];

  const timelineItems = [
    {
      color: 'green',
      children: (
        <div>
          <div className="font-medium">实习开始</div>
          <div className="text-sm text-gray-500">2025-06-01</div>
        </div>
      )
    },
    {
      color: 'green',
      children: (
        <div>
          <div className="font-medium">第1-4周：岗位培训</div>
          <div className="text-sm text-gray-500">已完成</div>
        </div>
      )
    },
    {
      color: 'blue',
      children: (
        <div>
          <div className="font-medium">第5-8周：跟岗学习</div>
          <div className="text-sm text-gray-500">进行中</div>
        </div>
      )
    },
    {
      color: 'gray',
      children: (
        <div>
          <div className="font-medium">第9-20周：独立工作</div>
          <div className="text-sm text-gray-500">待开始</div>
        </div>
      )
    },
    {
      color: 'gray',
      children: (
        <div>
          <div className="font-medium">实习结束</div>
          <div className="text-sm text-gray-500">2025-12-31</div>
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">个人实习信息中心</h1>
        <p className="text-gray-500 mt-1">查看个人实习基本信息、时间安排及当前进度</p>
      </div>

      {/* 重要提醒 */}
      {importantDates.some(d => d.type === 'urgent') && (
        <Alert
          message="重要提醒"
          description={importantDates.find(d => d.type === 'urgent')?.description}
          type="warning"
          showIcon
          icon={<AlertCircle className="w-5 h-5" />}
          className="mb-6"
        />
      )}

      {/* 进度概览 */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <Statistic
                title="实习周期"
                value={`第${currentWeek}周`}
                suffix={`/ 共${totalWeeks}周`}
                valueStyle={{ color: '#3B82F6' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <Statistic
                title="实习进度"
                value={progress}
                suffix="%"
                valueStyle={{ color: '#10B981' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-full">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <Statistic
                title="周报提交"
                value={weeklyReportStats.submitted}
                suffix={`/ ${weeklyReportStats.total}`}
                valueStyle={{ color: '#F59E0B' }}
              />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-full">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <Statistic
                title="当前成绩"
                value={87}
                suffix="分"
                valueStyle={{ color: '#8B5CF6' }}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 进度条 */}
      <Card className="shadow-sm mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-700 font-medium">实习总体进度</span>
          <span className="text-gray-500">{internshipInfo.startDate} ~ {internshipInfo.endDate}</span>
        </div>
        <Progress 
          percent={progress} 
          status="active" 
          strokeColor={{
            '0%': '#10B981',
            '100%': '#3B82F6'
          }}
        />
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <span className="text-gray-500">已完成：</span>
            <span className="font-medium">{currentWeek - 1} 周</span>
          </div>
          <div>
            <span className="text-gray-500">剩余：</span>
            <span className="font-medium">{totalWeeks - currentWeek + 1} 周</span>
          </div>
        </div>
      </Card>

      <Row gutter={16}>
        {/* 个人信息 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                个人信息
              </div>
            }
            className="shadow-sm mb-6"
          >
            <Descriptions column={1} bordered>
              <Descriptions.Item label="姓名">{studentInfo.name}</Descriptions.Item>
              <Descriptions.Item label="学号">{studentInfo.studentId}</Descriptions.Item>
              <Descriptions.Item label="专业">{studentInfo.major}</Descriptions.Item>
              <Descriptions.Item label="年级">{studentInfo.grade}</Descriptions.Item>
              <Descriptions.Item label="班级">{studentInfo.className}</Descriptions.Item>
              <Descriptions.Item label="导师">
                <Tag color="blue">{studentInfo.mentor}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        {/* 实习岗位信息 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                实习岗位信息
              </div>
            }
            className="shadow-sm mb-6"
          >
            <Descriptions column={1} bordered>
              <Descriptions.Item label="企业名称">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  {internshipInfo.companyName}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="岗位名称">{internshipInfo.jobTitle}</Descriptions.Item>
              <Descriptions.Item label="实习时间">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {internshipInfo.startDate} ~ {internshipInfo.endDate}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="企业地址">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {internshipInfo.address}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="企业联系人">
                {internshipInfo.contactPerson} ({internshipInfo.contactPhone})
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>

      <Row gutter={16} className="mb-6">
        {/* 重要日期 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                重要日期提醒
              </div>
            }
            className="shadow-sm"
          >
            <List
              dataSource={importantDates}
              renderItem={(item) => (
                <List.Item>
                  <div className="w-full">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {item.type === 'urgent' && <Badge status="error" />}
                          {item.type === 'important' && <Badge status="warning" />}
                          {item.type === 'normal' && <Badge status="success" />}
                          {item.title}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">{item.description}</div>
                      </div>
                      <Tag color={item.type === 'urgent' ? 'red' : item.type === 'important' ? 'orange' : 'blue'}>
                        {item.date}
                      </Tag>
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 最近活动 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                最近动态
              </div>
            }
            className="shadow-sm"
          >
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <div className="w-full">
                    <div className="flex justify-between items-center">
                      <span className={item.type === 'success' ? 'text-green-600' : 'text-blue-600'}>
                        {item.title}
                      </span>
                      <span className="text-xs text-gray-400">{item.time}</span>
                    </div>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} className="mb-6">
        {/* 周报统计 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                周报统计
              </div>
            }
            className="shadow-sm"
          >
            <Row gutter={16}>
              <Col span={12}>
                <Statistic title="已提交" value={weeklyReportStats.submitted} suffix="篇" valueStyle={{ color: '#10B981' }} />
              </Col>
              <Col span={12}>
                <Statistic title="已评分" value={weeklyReportStats.graded} suffix="篇" valueStyle={{ color: '#3B82F6' }} />
              </Col>
            </Row>
            <Divider />
            <Row gutter={16}>
              <Col span={12}>
                <Statistic title="待提交" value={weeklyReportStats.pending} suffix="篇" valueStyle={{ color: '#F59E0B' }} />
              </Col>
              <Col span={12}>
                <Statistic title="平均得分" value={weeklyReportStats.avgScore} suffix="分" valueStyle={{ color: '#8B5CF6' }} />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* 考勤统计 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                考勤统计
              </div>
            }
            className="shadow-sm"
          >
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700">出勤率</span>
                <span className="font-medium text-green-600">{attendanceStats.attendanceRate}%</span>
              </div>
              <Progress percent={attendanceStats.attendanceRate} status="active" strokeColor="#10B981" />
            </div>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic title="出勤" value={attendanceStats.presentDays} suffix="天" valueStyle={{ color: '#10B981' }} />
              </Col>
              <Col span={8}>
                <Statistic title="迟到" value={attendanceStats.lateDays} suffix="天" valueStyle={{ color: '#F59E0B' }} />
              </Col>
              <Col span={8}>
                <Statistic title="缺勤" value={attendanceStats.absentDays} suffix="天" valueStyle={{ color: '#EF4444' }} />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        {/* 个人信息 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                个人信息
              </div>
            }
            className="shadow-sm mb-6"
          >
            <Descriptions column={1} bordered>
              <Descriptions.Item label="姓名">{studentInfo.name}</Descriptions.Item>
              <Descriptions.Item label="学号">{studentInfo.studentId}</Descriptions.Item>
              <Descriptions.Item label="专业">{studentInfo.major}</Descriptions.Item>
              <Descriptions.Item label="年级">{studentInfo.grade}</Descriptions.Item>
              <Descriptions.Item label="班级">{studentInfo.className}</Descriptions.Item>
              <Descriptions.Item label="导师">
                <Tag color="blue">{studentInfo.mentor}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        {/* 实习岗位信息 */}
        <Col span={12}>
          <Card
            title={
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                实习岗位信息
              </div>
            }
            className="shadow-sm mb-6"
          >
            <Descriptions column={1} bordered>
              <Descriptions.Item label="企业名称">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  {internshipInfo.companyName}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="岗位名称">{internshipInfo.jobTitle}</Descriptions.Item>
              <Descriptions.Item label="实习时间">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {internshipInfo.startDate} ~ {internshipInfo.endDate}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="企业地址">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {internshipInfo.address}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="企业联系人">
                {internshipInfo.contactPerson} ({internshipInfo.contactPhone})
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>

      {/* 实习时间线 */}
      <Card
        title={
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            实习进度时间线
          </div>
        }
        className="shadow-sm"
      >
        <Timeline items={timelineItems} />
      </Card>
    </div>
  );
};

export default StudentInternshipInfo;
