import React, { useState, useEffect } from 'react';
import { 
  ChevronRight,
  Users,
  BookOpen,
  Briefcase,
  GraduationCap,
  Clock,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Circle,
  ChevronDown
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';
import { useNavigate } from 'react-router-dom';

// --- Colors ---
const COLORS = {
  primary: '#1677FF',
  success: '#27C24C',
  warning: '#FF9F43',
  danger: '#FF4D4F',
  bgCard: '#FFFFFF',
  textPrimary: '#606266',
  textSecondary: '#909399',
  textDark: '#303133',
  borderLight: '#E5E7EB',
  r3: '#52C41A',
  r3Alt: '#EB2F96',
  nonR3: '#1890FF',
  theory: '#FA8C16',
  practical: '#13C2C2',
  internship: '#722ED1'
};

// --- Mock Data ---
const GRADE_SPECIFIC_DATA = {
  '全部年级': {
    totalStudents: 1100,
    r3Participation: 700,
    r3Rate: 63.6,
    internshipCompleted: 330,
    internshipInProgress: 520,
    internshipPending: 250,
    ringData: [
      { name: '已参与CCAR-66R3', value: 700, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 400, fill: '#E8F7FF' }
    ],
    // 异常学生数据
    abnormalStudents: [
      { type: '考试不通过', count: 45 },
      { type: '中途退出', count: 25 },
      { type: '其他原因', count: 10 }
    ],
    // 学生当前状态分布
    studentStatus: {
      internship: 520,
      practical: 400,
      theory: 380,
      graduationProject: 250
    }
  },
  '2021级': {
    totalStudents: 380,
    r3Participation: 240,
    r3Rate: 63.2,
    internshipCompleted: 180,
    internshipInProgress: 150,
    internshipPending: 50,
    ringData: [
      { name: '已参与CCAR-66R3', value: 240, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 140, fill: '#E8F7FF' }
    ],
    abnormalStudents: [
      { type: '考试不通过', count: 15 },
      { type: '中途退出', count: 8 },
      { type: '其他原因', count: 3 }
    ],
    studentStatus: {
      internship: 150,
      practical: 0,
      theory: 0,
      graduationProject: 180
    }
  },
  '2022级': {
    totalStudents: 360,
    r3Participation: 230,
    r3Rate: 63.9,
    internshipCompleted: 150,
    internshipInProgress: 120,
    internshipPending: 90,
    ringData: [
      { name: '已参与CCAR-66R3', value: 230, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 130, fill: '#E8F7FF' }
    ],
    abnormalStudents: [
      { type: '考试不通过', count: 12 },
      { type: '中途退出', count: 7 },
      { type: '其他原因', count: 2 }
    ],
    studentStatus: {
      internship: 120,
      practical: 10,
      theory: 0,
      graduationProject: 100
    }
  },
  '2023级': {
    totalStudents: 360,
    r3Participation: 230,
    r3Rate: 63.9,
    internshipCompleted: 0,
    internshipInProgress: 250,
    internshipPending: 110,
    ringData: [
      { name: '已参与CCAR-66R3', value: 230, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 130, fill: '#E8F7FF' }
    ],
    abnormalStudents: [
      { type: '考试不通过', count: 10 },
      { type: '中途退出', count: 6 },
      { type: '其他原因', count: 2 }
    ],
    studentStatus: {
      internship: 0,
      practical: 130,
      theory: 0,
      graduationProject: 0
    }
  },
  '2024级': {
    totalStudents: 320,
    r3Participation: 180,
    r3Rate: 56.3,
    internshipCompleted: 0,
    internshipInProgress: 0,
    internshipPending: 320,
    ringData: [
      { name: '已参与CCAR-66R3', value: 180, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 140, fill: '#E8F7FF' }
    ],
    abnormalStudents: [
      { type: '考试不通过', count: 5 },
      { type: '中途退出', count: 3 },
      { type: '其他原因', count: 2 }
    ],
    studentStatus: {
      internship: 0,
      practical: 0,
      theory: 140,
      graduationProject: 0
    }
  },
  '2025级': {
    totalStudents: 280,
    r3Participation: 0,
    r3Rate: 0,
    internshipCompleted: 0,
    internshipInProgress: 0,
    internshipPending: 280,
    ringData: [
      { name: '已参与CCAR-66R3', value: 0, fill: COLORS.r3 },
      { name: '未参与CCAR-66R3', value: 280, fill: '#E8F7FF' }
    ],
    abnormalStudents: [
      { type: '考试不通过', count: 0 },
      { type: '中途退出', count: 0 },
      { type: '其他原因', count: 0 }
    ],
    studentStatus: {
      internship: 0,
      practical: 0,
      theory: 280,
      graduationProject: 0
    }
  }
};

const PATH_STAGES = [
  { id: 'non-r3', name: '非CCAR-66R3路径', stages: [
    { name: '校内实训', count: 400, progress: 85, status: 'completed', color: COLORS.practical, route: '/admin/practical/batches' },
    { name: '理论课', count: 380, progress: 70, status: 'active', color: COLORS.theory, route: '/admin/theory/batches' },
    { name: '校外实习', count: 250, progress: 40, status: 'pending', color: COLORS.internship, route: '/admin/internship/batches' },
    { name: '毕业设计', count: 200, progress: 20, status: 'pending', color: COLORS.danger, route: '/admin/graduation/project' }
  ] },
  { id: 'r3', name: 'CCAR-66R3路径', stages: [
    { name: '校内实训', count: 580, progress: 60, status: 'active', color: COLORS.practical, route: '/admin/practical/batches' },
    { name: '理论课', count: 700, progress: 90, status: 'completed', color: COLORS.r3, route: '/admin/ccar/classes' },
    { name: '校外实习', count: 420, progress: 45, status: 'pending', color: COLORS.internship, route: '/admin/internship/batches' },
    { name: '毕业设计', count: 180, progress: 15, status: 'pending', color: COLORS.danger, route: '/admin/graduation/project' }
  ] },
  { id: 'r3-abnormal', name: 'CCAR-66R3异常学生路径', stages: [
    { name: '校内实训', count: 120, progress: 30, status: 'pending', color: COLORS.practical, route: '/admin/practical/batches' },
    { name: '理论课', count: 80, progress: 20, status: 'pending', color: COLORS.r3, route: '/admin/ccar/classes' },
    { name: '校外实习', count: 60, progress: 15, status: 'pending', color: COLORS.internship, route: '/admin/internship/batches' },
    { name: '毕业设计', count: 40, progress: 10, status: 'pending', color: COLORS.danger, route: '/admin/graduation/project' }
  ] }
];

const MODULE_NAV = [
  { 
    id: 'ccar', 
    name: 'CCAR-66R3 执照培训', 
    icon: BookOpen, 
    color: COLORS.r3,
    todos: [
      { label: '待审核报名', count: 12, route: '/admin/ccar/registration' },
      { label: '待分配期次', count: 8, route: '/admin/ccar/terms' }
    ],
    mainRoute: '/admin/ccar/classes'
  },
  { 
    id: 'internship', 
    name: '校外实习', 
    icon: Briefcase, 
    color: COLORS.internship,
    todos: [
      { label: '待分配企业', count: 24, route: '/admin/internship/assignments' },
      { label: '岗位超员提醒', count: 5, route: '/admin/internship/jobs' }
    ],
    mainRoute: '/admin/internship/batches'
  },
  { 
    id: 'practical', 
    name: '校内实训', 
    icon: GraduationCap, 
    color: COLORS.practical,
    todos: [
      { label: '待分组', count: 18, route: '/admin/practical/groups' },
      { label: '容量超限', count: 3, route: '/admin/practical/batches' }
    ],
    mainRoute: '/admin/practical/batches'
  },
  { 
    id: 'theory', 
    name: '校内理论课堂', 
    icon: Users, 
    color: COLORS.theory,
    todos: [
      { label: '免修申请', count: 6, route: '/admin/theory/exemptions' },
      { label: '待排课', count: 15, route: '/admin/theory/batches' }
    ],
    mainRoute: '/admin/theory/batches'
  }
];

// --- Components ---

const Card = ({ title, children, className = '' }: { title?: string, children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 ${className} transition-all duration-300 hover:shadow-lg hover:border-gray-200 hover:-translate-y-1 w-full`}>
    {title && (
      <>
        <h3 className="text-lg font-semibold text-text-dark mb-2">{title}</h3>
        <div className="h-0.5 w-20 bg-gradient-to-r from-primary to-blue-200 rounded-full mb-4"></div>
      </>
    )}
    {children}
  </div>
);

const StatCard = ({ title, value, subtitle, icon: Icon, color, trend }: any) => (
  <Card className="flex items-center h-full">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4`} style={{ backgroundColor: `${color}15` }}>
      <Icon className="w-6 h-6" style={{ color }} />
    </div>
    <div>
      <div className="text-3xl font-bold text-text-dark">{value} 人</div>
      <div className="text-text-secondary text-sm">{title}</div>
      {subtitle && <div className="text-xs text-gray-400">{subtitle}</div>}
    </div>
  </Card>
);

const StatusIcon = ({ status }: { status: string }) => {
  if (status === 'completed') return <CheckCircle2 className="w-4 h-4 text-green-500" />;
  if (status === 'active') return <PlayCircle className="w-4 h-4 text-blue-500" />;
  return <Circle className="w-4 h-4 text-gray-300" />;
};

const PathStage = ({ stage, onClick }: { stage: any; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="w-full"
  >
    <div 
      className="p-4 rounded-xl border border-gray-200 hover:border-primary/30 bg-white transition-all cursor-pointer hover:shadow-md hover:translate-y-[-2px] w-full"
      style={{ borderLeftWidth: '4px', borderLeftColor: stage.color }}
    >
      <div className="flex items-center mb-2">
        <span className="font-medium text-text-dark text-sm">{stage.name}</span>
      </div>
      <div className="text-2xl font-bold" style={{ color: stage.color }}>{stage.count}</div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-text-secondary">{stage.progress}%</span>
        <div className="flex-1 mx-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${stage.progress}%`, backgroundColor: stage.color }}
          />
        </div>
      </div>
    </div>
  </button>
);

const ModuleNavItem = ({ module, onNavigate }: { module: any; onNavigate: (route: string) => void }) => {
  const Icon = module.icon;
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${module.color}15` }}>
          <Icon className="w-4 h-4" style={{ color: module.color }} />
        </div>
        <h4 className="font-semibold text-text-dark text-sm">{module.name}</h4>
      </div>
      <div className="space-y-2 mb-3">
        {module.todos.map((todo: any, idx: number) => (
          <button
            key={idx}
            onClick={() => onNavigate(todo.route)}
            className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-gray-50 transition-colors text-left text-xs"
          >
            <span className="text-text-secondary">{todo.label}</span>
            <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{todo.count}</span>
          </button>
        ))}
      </div>
      <button
        onClick={() => onNavigate(module.mainRoute)}
        className="w-full py-1.5 text-center text-xs font-medium text-primary hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
      >
        进入管理 →
      </button>
    </div>
  );
};

// 学生当前状态分布卡片
const StudentStatusCard = ({ data, totalStudents, onNavigate }: { data: any; totalStudents: number; onNavigate: (route: string) => void }) => {
  const statusItems = [
    {
      key: 'internship',
      name: '校外实习',
      icon: Briefcase,
      color: COLORS.internship,
      count: data.internship,
      route: '/admin/internship/batches'
    },
    {
      key: 'practical',
      name: '校内实训',
      icon: GraduationCap,
      color: COLORS.practical,
      count: data.practical,
      route: '/admin/practical/batches'
    },
    {
      key: 'theory',
      name: '校内理论课堂',
      icon: Users,
      color: COLORS.theory,
      count: data.theory,
      route: '/admin/theory/batches'
    },
    {
      key: 'graduationProject',
      name: '毕业设计',
      icon: GraduationCap,
      color: COLORS.danger,
      count: data.graduationProject,
      route: '/admin/graduation/project'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {statusItems.map((item) => {
        const Icon = item.icon;
        const percentage = totalStudents > 0 ? ((item.count / totalStudents) * 100).toFixed(1) : '0';
        return (
          <button
            key={item.key}
            onClick={() => onNavigate(item.route)}
            className="p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 hover:border-gray-200 cursor-pointer bg-white text-left"
            style={{ borderLeftWidth: '3px', borderLeftColor: item.color }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <Icon className="w-4 h-4" style={{ color: item.color }} />
              </div>
              <span className="text-xs font-medium text-text-secondary">{item.name}</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-2xl font-bold" style={{ color: item.color }}>{item.count}</div>
                <div className="text-xs text-text-secondary">人</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold" style={{ color: item.color }}>{percentage}%</div>
                <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

const CCAR66R3Card = ({ data }: { data: any }) => (
  <Card className="h-full">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="flex flex-col justify-center">
        <h3 className="text-lg font-semibold text-text-dark mb-2">CCAR-66R3执照培训情况</h3>
        <div className="h-0.5 w-16 bg-primary rounded-full mb-4"></div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-text-secondary">参与率</span>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-50 text-green-600">+2.3%</span>
          </div>
          <div className="text-4xl font-bold text-text-dark">{data.r3Rate}%</div>
        </div>
      </div>
      <div className="relative h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={[
              { name: '已参与', value: data.r3Participation },
              { name: '未参与', value: data.totalStudents - data.r3Participation },
              { name: '异常学生', value: Math.floor(data.r3Participation * 0.1) }
            ]}
            margin={{ top: 10, right: 10, left: 10, bottom: 30 }}
            barSize={25}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false}
              tick={{ fill: '#666', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false}
              tick={{ fill: '#666', fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #f0f0f0',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }} 
              formatter={(value) => [`${value} 人`, '人数']}
            />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]} 
              animationDuration={1500}
              animationEasing="ease-out"
            >
              <Cell 
                fill={COLORS.r3} 
                style={{ 
                  boxShadow: '0 4px 12px rgba(82, 196, 26, 0.3)'
                }}
              />
              <Cell 
                fill="#E8F7FF" 
                style={{ 
                  boxShadow: '0 4px 12px rgba(232, 247, 255, 0.5)'
                }}
              />
              <Cell 
                fill={COLORS.danger} 
                style={{ 
                  boxShadow: '0 4px 12px rgba(255, 77, 79, 0.3)'
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    
    <div className="mt-6">
      <h4 className="text-sm font-semibold text-text-dark mb-3">异常学生类型分布</h4>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                异常类型
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                人数
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                占比
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.abnormalStudents.map((item: any, index: number) => (
              <tr key={index}>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-text-dark">
                  {item.type}
                </td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-text-dark">
                  {item.count}
                </td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-text-dark">
                  {data.r3Participation > 0 ? ((item.count / data.r3Participation) * 100).toFixed(1) : '0.0'}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </Card>
);

export default function Dashboard() {
  const [selectedGrade, setSelectedGrade] = useState('全部年级');
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  const gradeOptions = ['全部年级', '2021级', '2022级', '2023级', '2024级', '2025级'];

  const handleNavigate = (route: string) => {
    navigate(route);
  };

  const formatDateTime = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  // 获取当前年级的数据
  const currentData = GRADE_SPECIFIC_DATA[selectedGrade as keyof typeof GRADE_SPECIFIC_DATA];

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      {/* Top Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[24px] font-bold text-text-dark mb-1">概览</h1>
          <div className="flex items-center text-sm text-text-secondary">
            <span>五件事模块</span>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span className="text-text-primary">管理员首页</span>
          </div>
        </div>
      </div>

      {/* Time Info */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-3">
        <Clock className="w-5 h-5 text-blue-600" />
        <div>
          <div className="text-sm text-blue-800 font-medium">数据更新时间</div>
          <div className="text-xs text-blue-600">截止 {formatDateTime(currentTime)}</div>
        </div>
      </div>

      {/* Grade Filter */}
      <div className="mb-6">
        <div className="relative w-48">
          <select 
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="appearance-none w-full bg-white border border-gray-200 rounded-lg pl-4 pr-10 py-2 text-sm text-text-primary focus:outline-none focus:border-primary shadow-sm"
          >
            {gradeOptions.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none" />
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-12 gap-4 mb-6">
        {/* Stat 1: Total Students */}
        <div className="col-span-3">
          <StatCard 
            title="学生总人数"
            value={currentData.totalStudents}
            subtitle="在校学生总数"
            icon={Users}
            color={COLORS.primary}
          />
        </div>

        {/* Stat 2: CCAR-66R3 Training */}
        <div className="col-span-9">
          <CCAR66R3Card data={currentData} />
        </div>
      </div>

      {/* Student Status Distribution */}
      <Card title="状态看板" className="mb-6">
        <StudentStatusCard 
          data={currentData.studentStatus} 
          totalStudents={currentData.totalStudents}
          onNavigate={handleNavigate}
        />
      </Card>

      {/* Middle Section: Module Navigation */}
      <Card title="核心模块导航" className="mb-6">
        <div className="grid grid-cols-4 gap-4">
          {MODULE_NAV.map((module) => (
            <ModuleNavItem key={module.id} module={module} onNavigate={handleNavigate} />
          ))}
        </div>
      </Card>

      {/* Bottom Section: Path Visualization */}
      <Card title="培养路径可视化">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PATH_STAGES.map((path) => (
            <div key={path.id} className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ 
                    backgroundColor: path.id === 'r3' ? COLORS.r3 : 
                    path.id === 'r3-abnormal' ? COLORS.danger : 
                    COLORS.nonR3 
                  }}
                />
                <h4 className="font-semibold text-text-dark">{path.name}</h4>
              </div>
              <div className="space-y-4">
                {path.stages.map((stage, idx) => (
                  <div key={idx} className="w-full">
                    <PathStage stage={stage} onClick={() => handleNavigate(stage.route)} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
