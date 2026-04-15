import React from 'react';
import { Modal, Select, Input, Divider, InputNumber, Button, Space } from 'antd';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { AssignConfig } from './types';

interface ConfigModalProps {
  open: boolean;
  configs: AssignConfig[];
  currentConfig: AssignConfig;
  newConfigName: string;
  onClose: () => void;
  onSave: () => void;
  onConfigChange: (config: AssignConfig) => void;
  onNewConfigNameChange: (name: string) => void;
}

const ConfigModal: React.FC<ConfigModalProps> = ({
  open,
  configs,
  currentConfig,
  newConfigName,
  onClose,
  onSave,
  onConfigChange,
  onNewConfigNameChange
}) => {
  const movePriority = (index: number, direction: 'up' | 'down') => {
    const newPriorities = [...currentConfig.priorities];
    if (direction === 'up' && index > 0) {
      [newPriorities[index], newPriorities[index - 1]] = [newPriorities[index - 1], newPriorities[index]];
    } else if (direction === 'down' && index < newPriorities.length - 1) {
      [newPriorities[index], newPriorities[index + 1]] = [newPriorities[index + 1], newPriorities[index]];
    }
    onConfigChange({ ...currentConfig, priorities: newPriorities });
  };

  return (
    <Modal
      title="分配规则配置"
      open={open}
      onOk={onSave}
      onCancel={onClose}
      width={600}
    >
      <div className="space-y-6">
        <div className="flex gap-4 items-center">
          <Select 
            className="w-40" 
            value={currentConfig.id} 
            onChange={id => {
              const config = configs.find(c => c.id === id);
              if (config) {
                onConfigChange(config);
              }
            }}
          >
            {configs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
          </Select>
          <Input 
            placeholder="另存为新模版名称..." 
            value={newConfigName} 
            onChange={e => onNewConfigNameChange(e.target.value)} 
            className="flex-1"
          />
        </div>

        <Divider>优先级设置</Divider>
        <div className="space-y-2">
          {currentConfig.priorities.map((p, i) => (
            <div key={p} className="flex justify-between items-center border p-2 rounded">
              <span>{p === 'gpa' ? '平时成绩' : '志愿优先'}</span>
              <Space>
                <Button size="small" icon={<ArrowUp className="w-3 h-3"/>} disabled={i === 0} onClick={() => movePriority(i, 'up')}/>
                <Button size="small" icon={<ArrowDown className="w-3 h-3"/>} disabled={i === 1} onClick={() => movePriority(i, 'down')}/>
              </Space>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default ConfigModal;
