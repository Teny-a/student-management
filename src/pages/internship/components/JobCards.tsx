import React from 'react';
import { Card, Progress } from 'antd';
import { AlertTriangle } from 'lucide-react';
import { InternshipJob } from './types';

interface JobCardsProps {
  jobs: InternshipJob[];
}

const JobCards: React.FC<JobCardsProps> = ({ jobs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map(job => {
        const percent = Math.round((job.assignedCount / job.quota) * 100);
        const isFull = job.assignedCount >= job.quota;
        return (
          <Card key={job.id} size="small" title={job.companyName} className="shadow-sm">
            <div className="mb-2 font-medium text-gray-700">{job.jobTitle}</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">名额 / 已分</span>
                <span className="font-medium">{job.quota} / {job.assignedCount}</span>
              </div>
              <Progress percent={percent} status={isFull ? 'exception' : 'active'} size="small" />
              {isFull && <div className="text-xs text-red-500 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 已满员</div>}
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default JobCards;
