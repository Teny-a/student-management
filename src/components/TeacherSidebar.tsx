import { 
  LayoutDashboard, 
  Users,
  FileText,
  TrendingUp,
  Award,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path?: string;
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'students',
    label: '学生管理',
    icon: Users,
    path: '/teacher/dashboard#students'
  },
  {
    id: 'reports',
    label: '周报批阅',
    icon: FileText,
    path: '/teacher/dashboard#reports'
  },
  {
    id: 'statistics',
    label: '统计分析',
    icon: TrendingUp,
    path: '/teacher/dashboard#statistics'
  },
  {
    id: 'mentor',
    label: '导师评分',
    icon: Award,
    path: '/teacher/dashboard#mentor'
  },
];

export default function TeacherSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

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

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">
      {/* Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-2 font-bold text-lg text-gray-800">
          <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center shadow-md shadow-purple-200">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span>教师工作台</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-6 px-3 space-y-1">
        {MENU_ITEMS.map(item => {
          const isActive = isMenuActive(item);
          return (
            <div 
              key={item.id}
              onClick={() => handleNavigate(item.path)}
              className={`
                flex items-center justify-between px-4 py-3 cursor-pointer rounded-xl transition-all duration-200
                ${isActive 
                  ? 'bg-purple-50 text-purple-600 font-semibold' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${isActive ? 'text-purple-500' : 'text-gray-400'}`} />
                <span className="text-sm">{item.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <Users className="w-5 h-5 text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">李老师</p>
            <p className="text-xs text-gray-500 truncate">校外实习导师</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors duration-200"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}