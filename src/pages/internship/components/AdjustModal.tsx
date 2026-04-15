import React from 'react';
import { Modal, Radio } from 'antd';
import { InternshipJob } from './types';

interface AdjustModalProps {
  open: boolean;
  jobs: InternshipJob[];
  selectedRowKeys: React.Key[];
  targetJobId: string;
  onClose: () => void;
  onConfirm: () => void;
  onTargetJobChange: (jobId: string) => void;
}

const AdjustModal: React.FC<AdjustModalProps> = ({
  open,
  jobs,
  selectedRowKeys,
  targetJobId,
  onClose,
  onConfirm,
  onTargetJobChange
}) => {
  return (
    <Modal
      title="调整分配岗位"
      open={open}
      onOk={onConfirm}
      onCancel={onClose}
    >
      <p className="mb-4">将选中的 {selectedRowKeys.length} 位学员调整至：</p>
      <Radio.Group className="w-full space-y-2" onChange={e => onTargetJobChange(e.target.value)} value={targetJobId}>
        {jobs.map(job => (
          <div key={job.id} className={`border p-3 rounded cursor-pointer ${job.assignedCount >= job.quota ? 'bg-gray-50' : 'hover:bg-blue-50'}`}>
            <Radio value={job.id} className="w-full" disabled={job.assignedCount >= job.quota}>
              <div className="flex justify-between w-full">
                <span>{job.companyName} - {job.jobTitle}</span>
                <span className={job.assignedCount >= job.quota ? 'text-red-500' : 'text-green-600'}>
                  {job.assignedCount} / {job.quota}
                </span>
              </div>
            </Radio>
          </div>
        ))}
      </Radio.Group>
    </Modal>
  );
};

export default AdjustModal;
