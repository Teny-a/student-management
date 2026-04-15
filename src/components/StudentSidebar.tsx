import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  GraduationCap, 
  Building2, 
  Wrench, 
  BookOpen, 
  ChevronRight,
  ChevronDown,
  LogOut,
  User,
  ClipboardList,
  FileText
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
    id: 'ccar',
    label: 'CCAR-66R3培训',
    icon: GraduationCap,
    path: '/student/ccar'
  },
  {
    id: 'internship',
    label: '校外实习',
    icon: Building2,
    children: [
      {
        id: 'internship-info',
        label: '校外实习信息',
        icon: Building2,
        path: '/student/internship'
      },
      {
        id: 'internship-process',
        label: '实习信息',
        icon: User,
        path: '/student/internship-process#info'
      },
      {
        id: 'internship-reports',
        label: '周报管理',
        icon: FileText,
        path: '/student/internship-process#reports'
      },
      {
        id: 'internship-grades',
        label: '成绩查询',
        icon: ClipboardList,
        path: '/student/internship-process#grades'
      }
    ]
  },
  {
    id: 'practical',
    label: '校内实训',
    icon: Wrench,
    path: '/student/practical'
  },
  {
    id: 'theory',
    label: '校内理论课',
    icon: BookOpen,
    path: '/student/theory'
  },
];

export default function StudentSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['internship']);

  const handleNavigate = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  const isMenuActive = (item: MenuItem) => {
    if (!item.path) return false;
    const [basePath, hash] = item.path.split('#');
    const currentBasePath = location.pathname;
    const currentHash = location.hash.slice(1);
    
    if (basePath !== currentBasePath) return false;
    if (!hash) return true;
    return hash === currentHash;
  };

  const isChildMenuActive = (child: MenuItem) => {
    if (!child.path) return false;
    const [basePath, hash] = child.path.split('#');
    const currentBasePath = location.pathname;
    const currentHash = location.hash.slice(1);
    
    if (basePath !== currentBasePath) return false;
    if (!hash) return true;
    return hash === currentHash;
  };

  const toggleMenu = (menuId: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuId) 
        ? prev.filter(id => id !== menuId) 
        : [...prev, menuId]
    );
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-2 font-bold text-lg text-gray-800">
          <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-md shadow-green-200">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span>学生服务中心</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {MENU_ITEMS.map(item => {
          const isActive = isMenuActive(item);
          const isExpanded = expandedMenus.includes(item.id);
          const hasChildren = item.children && item.children.length > 0;
          const isChildActive = hasChildren && item.children?.some(child => isChildMenuActive(child));

          return (
            <div key={item.id}>
              <div 
                onClick={() => hasChildren ? toggleMenu(item.id) : handleNavigate(item.path)}
                className={`
                  flex items-center justify-between px-4 py-3 cursor-pointer rounded-xl transition-all duration-200
                  ${isActive || isChildActive
                    ? 'bg-blue-50 text-blue-600 font-semibold' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
                `}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={`w-5 h-5 ${isActive || isChildActive ? 'text-blue-500' : 'text-gray-400'}`} />
                  <span className="text-sm">{item.label}</span>
                </div>
                {hasChildren ? (
                  isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                ) : (
                  isActive && <ChevronRight className="w-4 h-4" />
                )}
              </div>

              {/* Submenu */}
              {hasChildren && isExpanded && (
                <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-100 pl-2">
                  {item.children?.map(child => {
                    const isChildItemActive = isChildMenuActive(child);
                    return (
                      <div
                        key={child.id}
                        onClick={() => handleNavigate(child.path)}
                        className={`
                          flex items-center justify-between px-4 py-2 cursor-pointer rounded-lg transition-all duration-200 text-sm
                          ${isChildItemActive 
                            ? 'text-blue-600 bg-blue-50/50 font-medium' 
                            : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                        `}
                      >
                        <span>{child.label}</span>
                        {isChildItemActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* User Info / Footer */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <User className="w-5 h-5" />
          </div>
          <div className="text-sm">
            <div className="font-bold text-gray-800">张伟</div>
            <div className="text-xs text-gray-500">20230101 | 飞机维修</div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/')}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}
