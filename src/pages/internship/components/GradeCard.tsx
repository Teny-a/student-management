import React from 'react';
import { Card, Button } from 'antd';
import { GradeGroup } from './types';

interface GradeCardProps {
  grade: GradeGroup;
  onGradeClick: (grade: GradeGroup, initialTab?: string) => void;
}

const GradeCard: React.FC<GradeCardProps> = ({ grade, onGradeClick }) => {
  return (
    <Card hoverable className="mb-4 border-l-4 border-l-blue-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{grade.name}</h3>
          <div className="flex gap-6 text-sm">
            <div className="text-gray-500">
              开设批次：<span className="text-gray-800 font-semibold">{grade.batchCount}</span>
            </div>
            <div className="text-gray-500">
              总人数：<span className="text-gray-800 font-semibold">{grade.studentCount}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-8">
          <div className="text-center cursor-pointer p-2 hover:bg-green-50 rounded" onClick={() => onGradeClick(grade, 'assigned')}>
            <div className="text-2xl font-bold text-green-600">{grade.assignedCount}</div>
            <div className="text-xs text-gray-500">已分配</div>
          </div>
          <div className="text-center cursor-pointer p-2 hover:bg-orange-50 rounded" onClick={() => onGradeClick(grade, 'unassigned')}>
            <div className="text-2xl font-bold text-orange-500">{grade.unassignedCount}</div>
            <div className="text-xs text-gray-500">待分配</div>
          </div>
          <Button type="primary" ghost onClick={() => onGradeClick(grade)}>进入管理</Button>
        </div>
      </div>
    </Card>
  );
};

export default GradeCard;
