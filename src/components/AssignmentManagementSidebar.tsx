import React from 'react';
import { Layout, Menu, Button, theme } from 'antd';
import { ChevronLeft, LayoutList, UserCheck, Users, Award, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const { Sider } = Layout;

interface MenuItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const AssignmentManagementSidebar: React.FC = () => {
  const navigate = useNavigate();
  const { token } = theme.useToken();

  const menuItems: MenuItem[] = [
    {
      key: 'batches',
      label: '批次列表',
      icon: <LayoutList className="w-4 h-4" />,
      path: '/admin/internship/assignments?view=batches'
    },
    {
      key: 'terms',
      label: '期次列表',
      icon: <LayoutList className="w-4 h-4" />,
      path: '/admin/internship/assignments?view=terms'
    },
    {
      key: 'unassigned',
      label: '待分配名单',
      icon: <UserCheck className="w-4 h-4" />,
      path: '/admin/internship/assignments?view=unassigned'
    },
    {
      key: 'assigned',
      label: '已分配名单',
      icon: <Users className="w-4 h-4" />,
      path: '/admin/internship/assignments?view=assigned'
    },
    {
      key: 'all',
      label: '总名单',
      icon: <Award className="w-4 h-4" />,
      path: '/admin/internship/assignments?view=all'
    }
  ];

  return (
    <Sider
      width={200}
      style={{
        background: token.colorBgContainer,
        boxShadow: '2px 0 8px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="p-4">
        <Button
          type="text"
          icon={<ChevronLeft className="w-4 h-4" />}
          onClick={() => navigate('/admin')}
          className="w-full justify-start mb-4"
        >
          返回管理首页
        </Button>
        <div className="border-t border-gray-200 my-2"></div>
      </div>
      <Menu
        mode="inline"
        theme="light"
        defaultSelectedKeys={['overview']}
        items={menuItems.map(item => ({
          key: item.key,
          label: item.label,
          icon: item.icon,
          onClick: () => navigate(item.path)
        }))}
        style={{
          borderRight: 0,
        }}
      />
    </Sider>
  );
};

export default AssignmentManagementSidebar;