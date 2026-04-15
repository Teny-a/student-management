import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  GraduationCap, 
  Building2, 
  Wrench, 
  BookOpen, 
  Receipt,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  UserCheck,
  Award,
  Calendar,
  LogOut,
  Settings
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
  children?: MenuItem[];
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'total-table',
    label: '总表',
    icon: ClipboardList,
    path: '/admin/total-table'
  },
  {
    id: 'overview',
    label: '五件事概览',
    icon: LayoutDashboard,
    path: '/admin/dashboard'
  },
  {
    id: 'ccar',
    label: 'CCAR-66R3执照培训',
    icon: GraduationCap,
    children: [
      { id: 'ccar-class', label: '执照培训班管理', icon: ClipboardList, path: '/admin/ccar/classes' },
      { id: 'ccar-registration', label: '报名管理', icon: UserCheck, path: '/admin/ccar/registration' },
      { id: 'ccar-terms', label: '分期管理', icon: Calendar, path: '/admin/ccar/terms' },
      { id: 'ccar-theory-grades', label: '理论课成绩管理', icon: ClipboardList, path: '/admin/ccar/theory-grades' },
      { id: 'ccar-practical-grades', label: '实作课成绩管理', icon: ClipboardList, path: '/admin/ccar/practical-grades' },
    ]
  },
  {
    id: 'internship',
    label: '校外实习',
    icon: Building2,
    children: [
      { id: 'internship-company', label: '企业管理', icon: ClipboardList, path: '/admin/internship/companies' },
      { id: 'internship-batch', label: '批次配置', icon: ClipboardList, path: '/admin/internship/batches' },
      { id: 'internship-app', label: '学生填报', icon: UserCheck, path: '/admin/internship/applications' },
      { id: 'internship-assign', label: '分配管理', icon: UserCheck, path: '/admin/internship/assignments' },
    ]
  },
  {
    id: 'practical',
    label: '校内实训',
    icon: Wrench,
    path: '/admin/practical/batches'
  },
  {
    id: 'theory',
    label: '校内理论课堂',
    icon: BookOpen,
    children: [
      { id: 'theory-grades', label: '理论课成绩表', icon: ClipboardList, path: '/admin/theory/grades' },
      { id: 'theory-exemption', label: '免修管理', icon: UserCheck, path: '/admin/theory/exemptions' },
    ]
  },
  {
    id: 'graduation-project',
    label: '毕业设计',
    icon: ClipboardList,
    path: '/admin/theory/graduation-project'
  },
  {
    id: 'ccar-grades',
    label: '学生平时成绩查询',
    icon: Award,
    path: '/admin/ccar/grades'
  },
  {
    id: 'reimbursement',
    label: '实习交通费用报销',
    icon: Receipt,
    children: [
      { id: 'reimbursement-upload', label: '上传报销资料', icon: ClipboardList, path: '/admin/reimbursement/upload' },
      { id: 'reimbursement-form', label: '报销表格', icon: ClipboardList, path: '/admin/reimbursement/form' },
    ]
  }
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['ccar']);

  const toggleExpand = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleNavigate = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  const renderMenuItem = (item: MenuItem, depth = 0) => {
    const isExpanded = expandedItems.includes(item.id);
    const isActive = item.path === location.pathname;
    const hasChildren = item.children && item.children.length > 0;
    
    // Check if any child is active to highlight parent
    const isChildActive = item.children?.some(child => child.path === location.pathname);

    return (
      <div key={item.id}>
        <div 
          onClick={() => hasChildren ? toggleExpand(item.id) : handleNavigate(item.path)}
          className={`
            flex items-center justify-between px-4 py-3 cursor-pointer transition-colors
            ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}
            ${isChildActive && !isActive ? 'text-white' : ''}
          `}
          style={{ paddingLeft: `${16 + depth * 16}px` }}
        >
          <div className="flex items-center gap-3">
            <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
            <span className="font-medium text-sm">{item.label}</span>
          </div>
          {hasChildren && (
            isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
          )}
        </div>
        
        {hasChildren && isExpanded && (
          <div className="bg-[#000c17]">
            {item.children?.map(child => renderMenuItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 h-screen bg-[#001529] flex flex-col text-white fixed left-0 top-0 z-50 overflow-y-auto">
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-center border-b border-white/10 shadow-sm bg-[#001529] sticky top-0 z-10">
        <div className="flex items-center gap-2 font-bold text-lg tracking-wide px-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="truncate">大三学生五件事管理</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-4">
        {MENU_ITEMS.map(item => renderMenuItem(item))}
      </div>
      
      {/* User Info / Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-xs">
            Admin
          </div>
          <div className="text-sm">
            <div className="text-white">管理员</div>
            <div className="text-xs text-gray-500">admin@example.com</div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}
