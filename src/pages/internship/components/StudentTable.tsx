import React from 'react';
import { Table, Tag, Space, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Student, InternshipJob } from './types';

interface StudentTableProps {
  students: Student[];
  jobs: InternshipJob[];
  selectedRowKeys: React.Key[];
  onSelectedRowKeysChange: (keys: React.Key[]) => void;
  isPreviewMode: boolean;
  onAssignMentor: (studentId: string) => void;
  onAdjustJob: (studentId: string) => void;
}

const StudentTable: React.FC<StudentTableProps> = ({
  students,
  jobs,
  selectedRowKeys,
  onSelectedRowKeysChange,
  isPreviewMode,
  onAssignMentor,
  onAdjustJob
}) => {
  const getJobName = (id: string | null) => {
    const job = jobs.find(j => j.id === id);
    return job ? `${job.companyName} - ${job.jobTitle}` : '未分配';
  };

  const columns: ColumnsType<Student> = [
    {
      title: '学号',
      dataIndex: 'studentId'
    },
    {
      title: '姓名',
      dataIndex: 'name'
    },
    {
      title: '班级',
      dataIndex: 'className'
    },
    {
      title: '综合成绩',
      key: 'score',
      render: (_, r) => (
        <div className="text-xs">
          <div>GPA: {r.gpa}</div>
          <div>英语: {r.english}</div>
        </div>
      )
    },
    {
      title: '志愿预览',
      dataIndex: 'preferences',
      render: (prefs: string[]) => (
        <div className="flex gap-1 flex-wrap max-w-[200px]">
          {prefs.map((pid, i) => {
            const j = jobs.find(job => job.id === pid);
            return <Tag key={i} className="mr-0 text-xs">{i+1}. {j?.companyName || pid}</Tag>;
          })}
        </div>
      )
    },
    {
      title: isPreviewMode ? '拟分配岗位' : '分配岗位',
      dataIndex: 'assignedJobId',
      render: (id, r) => {
        if (isPreviewMode && r.calculatedScore) {
          return (
            <div>
              <div className="text-xs text-gray-500 mb-1">分: {r.calculatedScore.toFixed(1)}</div>
              {id ? <Tag color="blue">{getJobName(id)}</Tag> : <Tag color="red">未分配</Tag>}
            </div>
          );
        }
        return id ? <Tag color="green">{getJobName(id)}</Tag> : <Tag>未分配</Tag>;
      }
    },
    {
      title: '实习导师',
      dataIndex: 'mentor',
      render: (mentor) => mentor ? <Tag color="purple">{mentor}</Tag> : <span className="text-gray-400">-</span>
    },
    {
      title: '操作',
      key: 'action',
      render: (_, r) => (
        <Space size="small">
          <Button type="link" size="small" onClick={() => onAssignMentor(r.id)}>分配导师</Button>
          <Button type="link" size="small" onClick={() => onAdjustJob(r.id)}>调整岗位</Button>
        </Space>
      )
    }
  ];

  return (
    <Table
      rowSelection={{ selectedRowKeys, onChange: onSelectedRowKeysChange }}
      dataSource={students}
      rowKey="id"
      pagination={{ defaultPageSize: 10 }}
      columns={columns}
    />
  );
};

export default StudentTable;
