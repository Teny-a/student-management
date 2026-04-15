import React from 'react';
import { Input, Button, Space, Checkbox } from 'antd';
import { Search, Download, Settings, RefreshCw, X, Save } from 'lucide-react';
import { AssignConfig } from './types';

interface SearchBarProps {
  searchText: string;
  onSearchChange: (text: string) => void;
  filterNoMentor: boolean;
  onFilterNoMentorChange: (checked: boolean) => void;
  activeTab: string;
  isPreviewMode: boolean;
  loading: boolean;
  currentConfig: AssignConfig;
  onConfigModalOpen: () => void;
  onAutoAssign: () => void;
  onCancelPreview: () => void;
  onConfirmAutoAssign: () => void;
  onBatchAssignMentor: () => void;
  onManualAdjust: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchText,
  onSearchChange,
  filterNoMentor,
  onFilterNoMentorChange,
  activeTab,
  isPreviewMode,
  loading,
  currentConfig,
  onConfigModalOpen,
  onAutoAssign,
  onCancelPreview,
  onConfirmAutoAssign,
  onBatchAssignMentor,
  onManualAdjust
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <Input 
          prefix={<Search className="w-4 h-4 text-gray-400" />} 
          placeholder="搜索姓名/学号" 
          style={{ width: 250 }}
          value={searchText}
          onChange={e => onSearchChange(e.target.value)}
        />
        <Button type="primary">查询</Button>
        <Button icon={<Download className="w-4 h-4"/>}>导出名单</Button>
        <Checkbox checked={filterNoMentor} onChange={e => onFilterNoMentorChange(e.target.checked)}>
          只看未分配导师
        </Checkbox>
      </div>
      <Space>
        {activeTab === 'unassigned' && !isPreviewMode && (
          <>
            <Button onClick={onConfigModalOpen} icon={<Settings className="w-4 h-4"/>}>
              规则配置
            </Button>
            <Button type="primary" onClick={onAutoAssign} loading={loading} icon={<RefreshCw className="w-4 h-4"/>}>
              自动分配
            </Button>
          </>
        )}
        {isPreviewMode && (
          <>
            <Button onClick={onCancelPreview} icon={<X className="w-4 h-4"/>}>取消预览</Button>
            <Button type="primary" onClick={onConfirmAutoAssign} icon={<Save className="w-4 h-4"/>}>保存结果</Button>
          </>
        )}
        <Button onClick={onBatchAssignMentor}>分配导师</Button>
        <Button onClick={onManualAdjust}>批量调整</Button>
      </Space>
    </div>
  );
};

export default SearchBar;
