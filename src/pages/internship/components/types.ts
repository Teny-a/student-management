// 年级组接口
export interface GradeGroup {
  id: string;
  name: string; // e.g., "2023级"
  studentCount: number;
  assignedCount: number;
  unassignedCount: number;
  batchCount: number;
}

// 实习岗位接口
export interface InternshipJob {
  id: string;
  companyName: string;
  jobTitle: string;
  quota: number;
  assignedCount: number;
}

// 学生接口
export interface Student {
  id: string;
  studentId: string;
  name: string;
  major: string;
  grade: string;
  className: string; // 班级
  mentor: string | null; // 导师姓名
  gpa: number;
  english: string;
  computer: string;
  preferences: string[]; // 岗位ID或名称
  assignedJobId: string | null;
  status: 'PENDING' | 'ASSIGNED';
  calculatedScore?: number;
}

// 分配配置接口
export interface AssignConfig {
  id: string;
  name: string;
  weights: {
    gpa: number;
    intent: number; // 志愿优先
  };
  priorities: ('gpa' | 'intent')[];
}

// 实习批次接口
export interface InternshipBatch {
  id: string;
  name: string;
  grade: string;
  startDate: string;
  endDate: string;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED';
}

// 成绩权重配置接口
export interface GradeWeightConfig {
  id: string;
  batchId: string;
  name: string;
  weights: {
    weeklyReport: number;
    mentorScore: number;
    attendance: number;
    [key: string]: number; // 支持扩展其他指标
  };
}

// 额外评估指标接口
export interface ExtraMetric {
  id: string;
  name: string;
  weight: number;
}

// 周报配置接口
export interface WeeklyReportConfig {
  id: string;
  batchId: string;
  submissionCycle: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';
  allowLateSubmission: boolean;
  lateSubmissionDeadline: number; // 天数
  latePenalty: boolean;
  latePenaltyPercentage: number;
  template: string;
  requiredFields: string[];
}

// 权限矩阵接口
export interface Permission {
  role: 'ADMIN' | 'TEACHER' | 'STUDENT';
  permissions: {
    [key: string]: boolean;
  };
}

// 周报接口
export interface WeeklyReport {
  id: string;
  studentId: string;
  studentName: string;
  batchId: string;
  weekNumber: number;
  submissionDate: string;
  deadline: string;
  status: 'PENDING' | 'SUBMITTED' | 'LATE' | 'GRADED';
  content: {
    [key: string]: string;
  };
  score: number | null;
  comments: string | null;
  gradedBy: string | null;
  gradedDate: string | null;
}

// 学生实习成绩接口
export interface StudentGrade {
  id: string;
  studentId: string;
  studentName: string;
  batchId: string;
  weeklyReportAvg: number;
  mentorScore: number;
  attendanceScore: number;
  extraScores: {
    [key: string]: number;
  };
  totalScore: number;
}

// 统计数据接口
export interface StatisticsData {
  onTimeRate: number;
  lateRate: number;
  unsubmittedRate: number;
  gradeDistribution: {
    [range: string]: number;
  };
  progressData: {
    week: number;
    submitted: number;
    total: number;
  }[];
}
