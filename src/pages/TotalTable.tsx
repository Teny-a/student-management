import React, { useState } from 'react';
import { Tabs, Table, Button, Space, Input, Form, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Search, Download } from 'lucide-react';

interface Student {
  id: string;
  serialNumber: number;
  className: string;
  name: string;
  gender: string;
  studentId: string;
  phone: string;
  totalGPA: number;
  averageGPA: number;
  licensePreRegistration: string;
  licenseTheoryTerm: string;
  theoryQuit: string;
  theoryPassStatus: string;
  practicalBatch: string;
  practicalQuit: string;
  internshipBatch: string;
  expectedInternshipTime: string;
  independentInternship: string;
  theoryCourse: string;
  onCampusPractical: string;
  practicalTerm: string;
  graduationProjectScore: number | null;
  M1: number | null;
  M1Makeup: number | null;
  M2: number | null;
  M2Makeup: number | null;
  M3: number | null;
  M3Makeup: number | null;
  M4: number | null;
  M4Makeup: number | null;
  M5: number | null;
  M5Makeup: number | null;
  totalScore: number | null;
  practicalScore: number | null;
  hometownProvince: string | null;
  internshipLocation: string | null;
  internshipTeacher: string | null;
  teacherContact: string | null;
  isTwoPlusOne: boolean;
  companyName: string | null;
  retiredExemption: boolean;
  internshipRemark: string | null;
  needFinalExam: boolean;
}

const TotalTable: React.FC = () => {
  const [activeKey, setActiveKey] = useState('total');
  
  // 为每个表格创建独立的表单和筛选状态
  const [totalForm] = Form.useForm();
  const [licenseForm] = Form.useForm();
  const [internshipForm] = Form.useForm();
  const [practicalForm] = Form.useForm();
  const [theoryForm] = Form.useForm();
  const [graduationForm] = Form.useForm();
  
  // 高级筛选展开状态
  const [advancedFilters, setAdvancedFilters] = useState<{
    total: boolean;
    license: boolean;
    internship: boolean;
    practical: boolean;
    theory: boolean;
    graduation: boolean;
  }>({
    total: false,
    license: false,
    internship: false,
    practical: false,
    theory: false,
    graduation: false
  });
  
  // 筛选文本状态
  const [searchText, setSearchText] = useState<{
    total?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      phone?: string;
      totalGPA?: number;
      averageGPA?: number;
      licensePreRegistration?: string;
      licenseTheoryTerm?: string;
      theoryQuit?: string;
      theoryPassStatus?: string;
      practicalBatch?: string;
      practicalQuit?: string;
      internshipBatch?: string;
      expectedInternshipTime?: string;
      independentInternship?: string;
      theoryCourse?: string;
      onCampusPractical?: string;
      practicalTerm?: string;
      graduationProjectScore?: number;
    };
    license?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      totalGPA?: number;
      averageGPA?: number;
      licensePreRegistration?: string;
      licenseTheoryTerm?: string;
      theoryQuit?: string;
      theoryPassStatus?: string;
      practicalBatch?: string;
      practicalQuit?: string;
      M1?: number;
      M1Makeup?: number;
      M2?: number;
      M2Makeup?: number;
      M3?: number;
      M3Makeup?: number;
      M4?: number;
      M4Makeup?: number;
      M5?: number;
      M5Makeup?: number;
      totalScore?: number;
      practicalScore?: number;
    };
    internship?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      totalGPA?: number;
      averageGPA?: number;
      hometownProvince?: string;
      internshipBatch?: string;
      internshipLocation?: string;
      expectedInternshipTime?: string;
      internshipTeacher?: string;
      teacherContact?: string;
      isTwoPlusOne?: boolean;
      companyName?: string;
      independentInternship?: string;
      retiredExemption?: boolean;
      internshipRemark?: string;
    };
    practical?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      practicalBatch?: string;
      practicalQuit?: string;
      onCampusPractical?: string;
      practicalTerm?: string;
      practicalScore?: number;
    };
    theory?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      totalGPA?: number;
      averageGPA?: number;
      needFinalExam?: boolean;
      M1?: number;
      M1Makeup?: number;
      M2?: number;
      M2Makeup?: number;
      M3?: number;
      M3Makeup?: number;
      M5?: number;
      M5Makeup?: number;
      totalScore?: number;
    };
    graduation?: {
      name?: string;
      studentId?: string;
      className?: string;
      gender?: string;
      graduationProjectScore?: number;
    };
  }>({});

  // --- Mock Data ---
  const [students] = useState<Student[]>([
    {
      id: '1',
      serialNumber: 1,
      className: '2023级飞机维修1班',
      name: '张伟',
      gender: '男',
      studentId: '20230101',
      phone: '13800138001',
      totalGPA: 3.9,
      averageGPA: 3.9,
      licensePreRegistration: '已报名',
      licenseTheoryTerm: '第一期',
      theoryQuit: '否',
      theoryPassStatus: '(二理)补考通过',
      practicalBatch: '第一批次',
      practicalQuit: '否',
      internshipBatch: '2023年夏季',
      expectedInternshipTime: '2024-07-01',
      independentInternship: '否',
      theoryCourse: '已完成',
      onCampusPractical: '已完成',
      practicalTerm: '第一期',
      graduationProjectScore: 92,
      M1: 85,
      M1Makeup: null,
      M2: 90,
      M2Makeup: null,
      M3: 88,
      M3Makeup: null,
      M4: 92,
      M4Makeup: null,
      M5: 95,
      M5Makeup: null,
      totalScore: 450,
      practicalScore: 95,
      hometownProvince: '北京',
      internshipLocation: '北京首都国际机场',
      internshipTeacher: '王老师',
      teacherContact: '13900139001',
      isTwoPlusOne: true,
      companyName: '北京航空维修工程有限公司',
      retiredExemption: false,
      internshipRemark: '表现优秀',
      needFinalExam: false
    },
    {
      id: '2',
      serialNumber: 2,
      className: '2023级电子设备1班',
      name: '李强',
      gender: '男',
      studentId: '20230205',
      phone: '13800138002',
      totalGPA: 3.5,
      averageGPA: 3.5,
      licensePreRegistration: '已报名',
      licenseTheoryTerm: '第二期',
      theoryQuit: '否',
      theoryPassStatus: '(一理)09月补考通过',
      practicalBatch: '第二批次',
      practicalQuit: '否',
      internshipBatch: '2024年春季',
      expectedInternshipTime: '2024-02-01',
      independentInternship: '是',
      theoryCourse: '已完成',
      onCampusPractical: '已完成',
      practicalTerm: '第二期',
      graduationProjectScore: 85,
      M1: 75,
      M1Makeup: 82,
      M2: 80,
      M2Makeup: null,
      M3: 78,
      M3Makeup: 85,
      M4: 85,
      M4Makeup: null,
      M5: 88,
      M5Makeup: null,
      totalScore: 418,
      practicalScore: 88,
      hometownProvince: '上海',
      internshipLocation: '上海浦东国际机场',
      internshipTeacher: '李老师',
      teacherContact: '13900139002',
      isTwoPlusOne: false,
      companyName: null,
      retiredExemption: false,
      internshipRemark: '自主联系实习单位',
      needFinalExam: true
    },
    {
      id: '3',
      serialNumber: 3,
      className: '2023级结构修理1班',
      name: '王磊',
      gender: '男',
      studentId: '20230312',
      phone: '13800138003',
      totalGPA: 2.8,
      averageGPA: 2.8,
      licensePreRegistration: '未报名',
      licenseTheoryTerm: '-',
      theoryQuit: '-',
      theoryPassStatus: '',
      practicalBatch: '-',
      practicalQuit: '-',
      internshipBatch: '2024年夏季',
      expectedInternshipTime: '2024-07-01',
      independentInternship: '否',
      theoryCourse: '已完成',
      onCampusPractical: '未完成',
      practicalTerm: '第一期',
      graduationProjectScore: 78,
      M1: null,
      M1Makeup: null,
      M2: null,
      M2Makeup: null,
      M3: null,
      M3Makeup: null,
      M4: null,
      M4Makeup: null,
      M5: null,
      M5Makeup: null,
      totalScore: null,
      practicalScore: null,
      hometownProvince: '广东',
      internshipLocation: '广州白云国际机场',
      internshipTeacher: '张老师',
      teacherContact: '13900139003',
      isTwoPlusOne: true,
      companyName: '广州飞机维修工程有限公司',
      retiredExemption: false,
      internshipRemark: '需要加强理论学习',
      needFinalExam: true
    },
    {
      id: '4',
      serialNumber: 4,
      className: '2023级通用维修1班',
      name: '刘洋',
      gender: '男',
      studentId: '20230408',
      phone: '13800138004',
      totalGPA: 3.2,
      averageGPA: 3.2,
      licensePreRegistration: '已报名',
      licenseTheoryTerm: '第一期',
      theoryQuit: '否',
      theoryPassStatus: '(二理)理论未通过',
      practicalBatch: '第一批次',
      practicalQuit: '否',
      internshipBatch: '2024年春季',
      expectedInternshipTime: '2024-02-01',
      independentInternship: '否',
      theoryCourse: '已完成',
      onCampusPractical: '已完成',
      practicalTerm: '第一期',
      graduationProjectScore: 90,
      M1: 65,
      M1Makeup: 72,
      M2: 68,
      M2Makeup: 75,
      M3: 62,
      M3Makeup: 70,
      M4: 60,
      M4Makeup: 68,
      M5: 65,
      M5Makeup: 72,
      totalScore: 375,
      practicalScore: 82,
      hometownProvince: '四川',
      internshipLocation: '成都双流国际机场',
      internshipTeacher: '刘老师',
      teacherContact: '13900139004',
      isTwoPlusOne: false,
      companyName: null,
      retiredExemption: true,
      internshipRemark: '退役士兵免实习',
      needFinalExam: true
    },
    {
      id: '5',
      serialNumber: 5,
      className: '2023级部件修理1班',
      name: '陈杰',
      gender: '男',
      studentId: '20230515',
      phone: '13800138005',
      totalGPA: 3.7,
      averageGPA: 3.7,
      licensePreRegistration: '已报名',
      licenseTheoryTerm: '第二期',
      theoryQuit: '否',
      theoryPassStatus: '通过',
      practicalBatch: '第二批次',
      practicalQuit: '否',
      internshipBatch: '2024年夏季',
      expectedInternshipTime: '2024-07-01',
      independentInternship: '否',
      theoryCourse: '已完成',
      onCampusPractical: '已完成',
      practicalTerm: '第二期',
      graduationProjectScore: 88,
      M1: 90,
      M1Makeup: null,
      M2: 85,
      M2Makeup: null,
      M3: 88,
      M3Makeup: null,
      M4: 92,
      M4Makeup: null,
      M5: 90,
      M5Makeup: null,
      totalScore: 445,
      practicalScore: 92,
      hometownProvince: '浙江',
      internshipLocation: '杭州萧山国际机场',
      internshipTeacher: '陈老师',
      teacherContact: '13900139005',
      isTwoPlusOne: true,
      companyName: '杭州飞机维修工程有限公司',
      retiredExemption: false,
      internshipRemark: '表现良好',
      needFinalExam: false
    }
  ]);

  // --- Handlers ---
  const handleSearch = (values: any) => {
    setSearchText(prev => ({
      ...prev,
      [activeKey]: values
    }));
  };

  const handleResetSearch = () => {
    const formMap = {
      total: totalForm,
      license: licenseForm,
      internship: internshipForm,
      practical: practicalForm,
      theory: theoryForm,
      graduation: graduationForm
    };
    
    formMap[activeKey as keyof typeof formMap]?.resetFields();
    setSearchText(prev => ({
      ...prev,
      [activeKey]: {}
    }));
  };

  const handleExport = () => {
    console.log('导出数据');
  };

  const toggleAdvancedFilter = () => {
    setAdvancedFilters(prev => ({
      ...prev,
      [activeKey]: !prev[activeKey as keyof typeof prev]
    }));
  };

  // --- Helper Functions ---
  const getFilteredStudents = () => {
    let filtered = [...students];
    
    const currentSearch = searchText[activeKey as keyof typeof searchText];
    
    if (currentSearch) {
      // 通用筛选条件
      if (currentSearch.name) {
        filtered = filtered.filter(s => s.name.includes(currentSearch.name!));
      }
      if (currentSearch.studentId) {
        filtered = filtered.filter(s => s.studentId.includes(currentSearch.studentId!));
      }
      if (currentSearch.className) {
        filtered = filtered.filter(s => s.className.includes(currentSearch.className!));
      }
      if (currentSearch.gender) {
        filtered = filtered.filter(s => s.gender === currentSearch.gender);
      }
      
      // 表格特定筛选条件
      if (activeKey === 'total') {
        if (currentSearch.phone) {
          filtered = filtered.filter(s => s.phone.includes(currentSearch.phone!));
        }
        if (currentSearch.totalGPA !== undefined) {
          filtered = filtered.filter(s => s.totalGPA === currentSearch.totalGPA);
        }
        if (currentSearch.averageGPA !== undefined) {
          filtered = filtered.filter(s => s.averageGPA === currentSearch.averageGPA);
        }
        if (currentSearch.licensePreRegistration) {
          filtered = filtered.filter(s => s.licensePreRegistration === currentSearch.licensePreRegistration);
        }
        if (currentSearch.licenseTheoryTerm) {
          filtered = filtered.filter(s => s.licenseTheoryTerm === currentSearch.licenseTheoryTerm);
        }
        if (currentSearch.theoryQuit) {
          filtered = filtered.filter(s => s.theoryQuit === currentSearch.theoryQuit);
        }
        if (currentSearch.theoryPassStatus) {
          filtered = filtered.filter(s => s.theoryPassStatus.includes(currentSearch.theoryPassStatus!));
        }
        if (currentSearch.practicalBatch) {
          filtered = filtered.filter(s => s.practicalBatch === currentSearch.practicalBatch);
        }
        if (currentSearch.practicalQuit) {
          filtered = filtered.filter(s => s.practicalQuit === currentSearch.practicalQuit);
        }
        if (currentSearch.internshipBatch) {
          filtered = filtered.filter(s => s.internshipBatch === currentSearch.internshipBatch);
        }
        if (currentSearch.expectedInternshipTime) {
          filtered = filtered.filter(s => s.expectedInternshipTime === currentSearch.expectedInternshipTime);
        }
        if (currentSearch.independentInternship) {
          filtered = filtered.filter(s => s.independentInternship === currentSearch.independentInternship);
        }
        if (currentSearch.theoryCourse) {
          filtered = filtered.filter(s => s.theoryCourse === currentSearch.theoryCourse);
        }
        if (currentSearch.onCampusPractical) {
          filtered = filtered.filter(s => s.onCampusPractical === currentSearch.onCampusPractical);
        }
        if (currentSearch.practicalTerm) {
          filtered = filtered.filter(s => s.practicalTerm === currentSearch.practicalTerm);
        }
        if (currentSearch.graduationProjectScore !== undefined) {
          filtered = filtered.filter(s => s.graduationProjectScore === currentSearch.graduationProjectScore);
        }
      } else if (activeKey === 'license') {
        if (currentSearch.totalGPA !== undefined) {
          filtered = filtered.filter(s => s.totalGPA === currentSearch.totalGPA);
        }
        if (currentSearch.averageGPA !== undefined) {
          filtered = filtered.filter(s => s.averageGPA === currentSearch.averageGPA);
        }
        if (currentSearch.licensePreRegistration) {
          filtered = filtered.filter(s => s.licensePreRegistration === currentSearch.licensePreRegistration);
        }
        if (currentSearch.licenseTheoryTerm) {
          filtered = filtered.filter(s => s.licenseTheoryTerm === currentSearch.licenseTheoryTerm);
        }
        if (currentSearch.theoryQuit) {
          filtered = filtered.filter(s => s.theoryQuit === currentSearch.theoryQuit);
        }
        if (currentSearch.theoryPassStatus) {
          filtered = filtered.filter(s => s.theoryPassStatus.includes(currentSearch.theoryPassStatus!));
        }
        if (currentSearch.practicalBatch) {
          filtered = filtered.filter(s => s.practicalBatch === currentSearch.practicalBatch);
        }
        if (currentSearch.practicalQuit) {
          filtered = filtered.filter(s => s.practicalQuit === currentSearch.practicalQuit);
        }
        if (currentSearch.M1 !== undefined) {
          filtered = filtered.filter(s => s.M1 === currentSearch.M1);
        }
        if (currentSearch.M1Makeup !== undefined) {
          filtered = filtered.filter(s => s.M1Makeup === currentSearch.M1Makeup);
        }
        if (currentSearch.M2 !== undefined) {
          filtered = filtered.filter(s => s.M2 === currentSearch.M2);
        }
        if (currentSearch.M2Makeup !== undefined) {
          filtered = filtered.filter(s => s.M2Makeup === currentSearch.M2Makeup);
        }
        if (currentSearch.M3 !== undefined) {
          filtered = filtered.filter(s => s.M3 === currentSearch.M3);
        }
        if (currentSearch.M3Makeup !== undefined) {
          filtered = filtered.filter(s => s.M3Makeup === currentSearch.M3Makeup);
        }
        if (currentSearch.M4 !== undefined) {
          filtered = filtered.filter(s => s.M4 === currentSearch.M4);
        }
        if (currentSearch.M4Makeup !== undefined) {
          filtered = filtered.filter(s => s.M4Makeup === currentSearch.M4Makeup);
        }
        if (currentSearch.M5 !== undefined) {
          filtered = filtered.filter(s => s.M5 === currentSearch.M5);
        }
        if (currentSearch.M5Makeup !== undefined) {
          filtered = filtered.filter(s => s.M5Makeup === currentSearch.M5Makeup);
        }
        if (currentSearch.totalScore !== undefined) {
          filtered = filtered.filter(s => s.totalScore === currentSearch.totalScore);
        }
        if (currentSearch.practicalScore !== undefined) {
          filtered = filtered.filter(s => s.practicalScore === currentSearch.practicalScore);
        }
      } else if (activeKey === 'internship') {
        if (currentSearch.totalGPA !== undefined) {
          filtered = filtered.filter(s => s.totalGPA === currentSearch.totalGPA);
        }
        if (currentSearch.averageGPA !== undefined) {
          filtered = filtered.filter(s => s.averageGPA === currentSearch.averageGPA);
        }
        if (currentSearch.hometownProvince) {
          filtered = filtered.filter(s => s.hometownProvince === currentSearch.hometownProvince);
        }
        if (currentSearch.internshipBatch) {
          filtered = filtered.filter(s => s.internshipBatch === currentSearch.internshipBatch);
        }
        if (currentSearch.internshipLocation) {
          filtered = filtered.filter(s => s.internshipLocation?.includes(currentSearch.internshipLocation!));
        }
        if (currentSearch.expectedInternshipTime) {
          filtered = filtered.filter(s => s.expectedInternshipTime === currentSearch.expectedInternshipTime);
        }
        if (currentSearch.internshipTeacher) {
          filtered = filtered.filter(s => s.internshipTeacher?.includes(currentSearch.internshipTeacher!));
        }
        if (currentSearch.teacherContact) {
          filtered = filtered.filter(s => s.teacherContact?.includes(currentSearch.teacherContact!));
        }
        if (currentSearch.isTwoPlusOne !== undefined) {
          filtered = filtered.filter(s => s.isTwoPlusOne === currentSearch.isTwoPlusOne);
        }
        if (currentSearch.companyName) {
          filtered = filtered.filter(s => s.companyName?.includes(currentSearch.companyName!));
        }
        if (currentSearch.independentInternship) {
          filtered = filtered.filter(s => s.independentInternship === currentSearch.independentInternship);
        }
        if (currentSearch.retiredExemption !== undefined) {
          filtered = filtered.filter(s => s.retiredExemption === currentSearch.retiredExemption);
        }
        if (currentSearch.internshipRemark) {
          filtered = filtered.filter(s => s.internshipRemark?.includes(currentSearch.internshipRemark!));
        }
      } else if (activeKey === 'practical') {
        if (currentSearch.practicalBatch) {
          filtered = filtered.filter(s => s.practicalBatch === currentSearch.practicalBatch);
        }
        if (currentSearch.practicalQuit) {
          filtered = filtered.filter(s => s.practicalQuit === currentSearch.practicalQuit);
        }
        if (currentSearch.onCampusPractical) {
          filtered = filtered.filter(s => s.onCampusPractical === currentSearch.onCampusPractical);
        }
        if (currentSearch.practicalTerm) {
          filtered = filtered.filter(s => s.practicalTerm === currentSearch.practicalTerm);
        }
        if (currentSearch.practicalScore !== undefined) {
          filtered = filtered.filter(s => s.practicalScore === currentSearch.practicalScore);
        }
      } else if (activeKey === 'theory') {
        if (currentSearch.totalGPA !== undefined) {
          filtered = filtered.filter(s => s.totalGPA === currentSearch.totalGPA);
        }
        if (currentSearch.averageGPA !== undefined) {
          filtered = filtered.filter(s => s.averageGPA === currentSearch.averageGPA);
        }
        if (currentSearch.needFinalExam !== undefined) {
          filtered = filtered.filter(s => s.needFinalExam === currentSearch.needFinalExam);
        }
        if (currentSearch.M1 !== undefined) {
          filtered = filtered.filter(s => s.M1 === currentSearch.M1);
        }
        if (currentSearch.M1Makeup !== undefined) {
          filtered = filtered.filter(s => s.M1Makeup === currentSearch.M1Makeup);
        }
        if (currentSearch.M2 !== undefined) {
          filtered = filtered.filter(s => s.M2 === currentSearch.M2);
        }
        if (currentSearch.M2Makeup !== undefined) {
          filtered = filtered.filter(s => s.M2Makeup === currentSearch.M2Makeup);
        }
        if (currentSearch.M3 !== undefined) {
          filtered = filtered.filter(s => s.M3 === currentSearch.M3);
        }
        if (currentSearch.M3Makeup !== undefined) {
          filtered = filtered.filter(s => s.M3Makeup === currentSearch.M3Makeup);
        }
        if (currentSearch.M5 !== undefined) {
          filtered = filtered.filter(s => s.M5 === currentSearch.M5);
        }
        if (currentSearch.M5Makeup !== undefined) {
          filtered = filtered.filter(s => s.M5Makeup === currentSearch.M5Makeup);
        }
        if (currentSearch.totalScore !== undefined) {
          filtered = filtered.filter(s => s.totalScore === currentSearch.totalScore);
        }
      } else if (activeKey === 'graduation') {
        if (currentSearch.graduationProjectScore !== undefined) {
          filtered = filtered.filter(s => s.graduationProjectScore === currentSearch.graduationProjectScore);
        }
      }
    }
    
    return filtered;
  };

  // --- Columns ---  
  const totalColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '联系电话', dataIndex: 'phone', width: 160 },
    { title: '总绩点', dataIndex: 'totalGPA', width: 100 },
    { title: '平均绩点', dataIndex: 'averageGPA', width: 100 },
    { title: '执照预报名', dataIndex: 'licensePreRegistration', width: 120 },
    { title: '执照理论期数', dataIndex: 'licenseTheoryTerm', width: 140 },
    { title: '理论退出', dataIndex: 'theoryQuit', width: 100 },
    { title: '理论通过情况', dataIndex: 'theoryPassStatus', width: 140 },
    { title: '实操批次', dataIndex: 'practicalBatch', width: 120 },
    { title: '实操退出', dataIndex: 'practicalQuit', width: 100 },
    { title: '实习批次', dataIndex: 'internshipBatch', width: 120 },
    { title: '预计实习时间', dataIndex: 'expectedInternshipTime', width: 160 },
    { title: '自主实习', dataIndex: 'independentInternship', width: 100 },
    { title: '理论课', dataIndex: 'theoryCourse', width: 100 },
    { title: '校内实训', dataIndex: 'onCampusPractical', width: 120 },
    { title: '实训期次', dataIndex: 'practicalTerm', width: 120 },
    { title: '毕业设计成绩', dataIndex: 'graduationProjectScore', width: 140, render: (value) => value || '-' },
  ];

  const licenseColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '总绩点', dataIndex: 'totalGPA', width: 100 },
    { title: '平均绩点', dataIndex: 'averageGPA', width: 100 },
    { title: '执照预报名', dataIndex: 'licensePreRegistration', width: 120 },
    { title: '执照理论期数', dataIndex: 'licenseTheoryTerm', width: 140 },
    { title: '理论退出', dataIndex: 'theoryQuit', width: 100 },
    {
      title: '理论通过情况',
      dataIndex: 'theoryPassStatus',
      width: 200,
      render: (value) => {
        if (!value) return '-';
        
        let color = 'green';
        if (value.includes('未通过')) {
          color = 'red';
        } else if (value.includes('补考')) {
          color = 'orange';
        }
        
        return <span style={{ color }}>{value}</span>;
      }
    },
    { title: '实操批次', dataIndex: 'practicalBatch', width: 120 },
    { title: '实操退出', dataIndex: 'practicalQuit', width: 100 },
    { title: 'M1', dataIndex: 'M1', width: 80, render: (value) => value || '-' },
    { title: 'M1补考', dataIndex: 'M1Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M2', dataIndex: 'M2', width: 80, render: (value) => value || '-' },
    { title: 'M2补考', dataIndex: 'M2Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M3', dataIndex: 'M3', width: 80, render: (value) => value || '-' },
    { title: 'M3补考', dataIndex: 'M3Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M4', dataIndex: 'M4', width: 80, render: (value) => value || '-' },
    { title: 'M4补考', dataIndex: 'M4Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M5', dataIndex: 'M5', width: 80, render: (value) => value || '-' },
    { title: 'M5补考', dataIndex: 'M5Makeup', width: 100, render: (value) => value || '-' },
    { title: '总分', dataIndex: 'totalScore', width: 100, render: (value) => value || '-' },
    { title: '实操分数', dataIndex: 'practicalScore', width: 120, render: (value) => value || '-' },
  ];

  const internshipColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '总绩点', dataIndex: 'totalGPA', width: 100 },
    { title: '平均绩点', dataIndex: 'averageGPA', width: 100 },
    { title: '生源地省份', dataIndex: 'hometownProvince', width: 120, render: (value) => value || '-' },
    { title: '实习批次', dataIndex: 'internshipBatch', width: 120 },
    { title: '实习地', dataIndex: 'internshipLocation', width: 150, render: (value) => value || '-' },
    { title: '预计实习时间', dataIndex: 'expectedInternshipTime', width: 160 },
    { title: '实习带队老师', dataIndex: 'internshipTeacher', width: 150, render: (value) => value || '-' },
    { title: '带队老师联系方式', dataIndex: 'teacherContact', width: 180, render: (value) => value || '-' },
    { title: '2+1企业', dataIndex: 'isTwoPlusOne', width: 100, render: (value) => value ? '是' : '否' },
    { title: '企业要求实习的企业名称', dataIndex: 'companyName', width: 200, render: (value) => value || '-' },
    { title: '自主实习', dataIndex: 'independentInternship', width: 100 },
    { title: '退役免实习', dataIndex: 'retiredExemption', width: 120, render: (value) => value ? '是' : '否' },
    { title: '实习备注', dataIndex: 'internshipRemark', width: 200, render: (value) => value || '-' },
  ];

  const practicalColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '实操批次', dataIndex: 'practicalBatch', width: 120 },
    { title: '实操退出', dataIndex: 'practicalQuit', width: 100 },
    { title: '校内实训', dataIndex: 'onCampusPractical', width: 120 },
    { title: '实训期次', dataIndex: 'practicalTerm', width: 120 },
    { title: '实训成绩', dataIndex: 'practicalScore', width: 120, render: (value) => value || '-' },
  ];

  const theoryColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '总绩点', dataIndex: 'totalGPA', width: 100 },
    { title: '平均绩点', dataIndex: 'averageGPA', width: 100 },
    { title: '是否需要参加12月31日理论期末考试', dataIndex: 'needFinalExam', width: 220, render: (value) => value ? '是' : '否' },
    { title: 'M1', dataIndex: 'M1', width: 80, render: (value) => value || '-' },
    { title: 'M1补考', dataIndex: 'M1Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M2', dataIndex: 'M2', width: 80, render: (value) => value || '-' },
    { title: 'M2补考', dataIndex: 'M2Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M3', dataIndex: 'M3', width: 80, render: (value) => value || '-' },
    { title: 'M3补考', dataIndex: 'M3Makeup', width: 100, render: (value) => value || '-' },
    { title: 'M5', dataIndex: 'M5', width: 80, render: (value) => value || '-' },
    { title: 'M5补考', dataIndex: 'M5Makeup', width: 100, render: (value) => value || '-' },
    { title: '总分', dataIndex: 'totalScore', width: 100, render: (value) => value || '-' },
  ];

  const graduationColumns: ColumnsType<Student> = [
    { title: '序号', dataIndex: 'serialNumber', width: 80, fixed: 'left' },
    { title: '班级', dataIndex: 'className', width: 180, fixed: 'left' },
    { title: '姓名', dataIndex: 'name', width: 100, fixed: 'left' },
    { title: '学号', dataIndex: 'studentId', width: 140, fixed: 'left' },
    { title: '性别', dataIndex: 'gender', width: 80 },
    { title: '毕业设计成绩', dataIndex: 'graduationProjectScore', width: 140, render: (value) => value || '-' },
  ];

  return (
    <div className="p-6" style={{ width: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6" style={{ width: '100%', overflow: 'hidden' }}>
        <h1 className="text-2xl font-bold">总表</h1>
      </div>

      {/* Search Bar */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-100" style={{ width: '100%', overflow: 'hidden' }}>
        {activeKey === 'total' && (
          <Form form={totalForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.total && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="phone" className="!mb-0 !mr-0">
                  <Input placeholder="联系电话" allowClear style={{ width: 180 }} />
                </Form.Item>
                <Form.Item name="totalGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="averageGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="平均绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="licensePreRegistration" className="!mb-0 !mr-0">
                  <Select placeholder="执照预报名" style={{ width: 120 }} allowClear>
                    <Select.Option value="已报名">已报名</Select.Option>
                    <Select.Option value="未报名">未报名</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="licenseTheoryTerm" className="!mb-0 !mr-0">
                  <Select placeholder="执照理论期数" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一期">第一期</Select.Option>
                    <Select.Option value="第二期">第二期</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="theoryQuit" className="!mb-0 !mr-0">
                  <Select placeholder="理论退出" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="theoryPassStatus" className="!mb-0 !mr-0">
                  <Input placeholder="理论通过情况" allowClear style={{ width: 180 }} />
                </Form.Item>
                <Form.Item name="practicalBatch" className="!mb-0 !mr-0">
                  <Select placeholder="实操批次" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一批次">第一批次</Select.Option>
                    <Select.Option value="第二批次">第二批次</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalQuit" className="!mb-0 !mr-0">
                  <Select placeholder="实操退出" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="internshipBatch" className="!mb-0 !mr-0">
                  <Select placeholder="实习批次" style={{ width: 150 }} allowClear>
                    <Select.Option value="2023年夏季">2023年夏季</Select.Option>
                    <Select.Option value="2024年春季">2024年春季</Select.Option>
                    <Select.Option value="2024年夏季">2024年夏季</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="expectedInternshipTime" className="!mb-0 !mr-0">
                  <Input placeholder="预计实习时间" allowClear style={{ width: 160 }} />
                </Form.Item>
                <Form.Item name="independentInternship" className="!mb-0 !mr-0">
                  <Select placeholder="自主实习" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="theoryCourse" className="!mb-0 !mr-0">
                  <Select placeholder="理论课" style={{ width: 120 }} allowClear>
                    <Select.Option value="已完成">已完成</Select.Option>
                    <Select.Option value="未完成">未完成</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="onCampusPractical" className="!mb-0 !mr-0">
                  <Select placeholder="校内实训" style={{ width: 120 }} allowClear>
                    <Select.Option value="已完成">已完成</Select.Option>
                    <Select.Option value="未完成">未完成</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalTerm" className="!mb-0 !mr-0">
                  <Select placeholder="实训期次" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一期">第一期</Select.Option>
                    <Select.Option value="第二期">第二期</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="graduationProjectScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="毕业设计成绩" allowClear style={{ width: 120 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.total ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
        
        {activeKey === 'license' && (
          <Form form={licenseForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.license && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="totalGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="averageGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="平均绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="licensePreRegistration" className="!mb-0 !mr-0">
                  <Select placeholder="执照预报名" style={{ width: 120 }} allowClear>
                    <Select.Option value="已报名">已报名</Select.Option>
                    <Select.Option value="未报名">未报名</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="licenseTheoryTerm" className="!mb-0 !mr-0">
                  <Select placeholder="执照理论期数" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一期">第一期</Select.Option>
                    <Select.Option value="第二期">第二期</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="theoryQuit" className="!mb-0 !mr-0">
                  <Select placeholder="理论退出" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="theoryPassStatus" className="!mb-0 !mr-0">
                  <Input placeholder="理论通过情况" allowClear style={{ width: 180 }} />
                </Form.Item>
                <Form.Item name="practicalBatch" className="!mb-0 !mr-0">
                  <Select placeholder="实操批次" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一批次">第一批次</Select.Option>
                    <Select.Option value="第二批次">第二批次</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalQuit" className="!mb-0 !mr-0">
                  <Select placeholder="实操退出" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="M1" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M1" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M1Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M1补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M2" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M2" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M2Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M2补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M3" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M3" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M3Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M3补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M4" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M4" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M4Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M4补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M5" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M5" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M5Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M5补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="totalScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总分" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="practicalScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="实操分数" allowClear style={{ width: 120 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.license ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
        
        {activeKey === 'internship' && (
          <Form form={internshipForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.internship && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="totalGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="averageGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="平均绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="hometownProvince" className="!mb-0 !mr-0">
                  <Input placeholder="生源地省份" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="internshipBatch" className="!mb-0 !mr-0">
                  <Select placeholder="实习批次" style={{ width: 150 }} allowClear>
                    <Select.Option value="2023年夏季">2023年夏季</Select.Option>
                    <Select.Option value="2024年春季">2024年春季</Select.Option>
                    <Select.Option value="2024年夏季">2024年夏季</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="internshipLocation" className="!mb-0 !mr-0">
                  <Input placeholder="实习地" allowClear style={{ width: 150 }} />
                </Form.Item>
                <Form.Item name="expectedInternshipTime" className="!mb-0 !mr-0">
                  <Input placeholder="预计实习时间" allowClear style={{ width: 160 }} />
                </Form.Item>
                <Form.Item name="internshipTeacher" className="!mb-0 !mr-0">
                  <Input placeholder="实习带队老师" allowClear style={{ width: 150 }} />
                </Form.Item>
                <Form.Item name="teacherContact" className="!mb-0 !mr-0">
                  <Input placeholder="带队老师联系方式" allowClear style={{ width: 180 }} />
                </Form.Item>
                <Form.Item name="isTwoPlusOne" className="!mb-0 !mr-0">
                  <Select placeholder="2+1企业" style={{ width: 120 }} allowClear>
                    <Select.Option value={true}>是</Select.Option>
                    <Select.Option value={false}>否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="companyName" className="!mb-0 !mr-0">
                  <Input placeholder="企业要求实习的企业名称" allowClear style={{ width: 200 }} />
                </Form.Item>
                <Form.Item name="independentInternship" className="!mb-0 !mr-0">
                  <Select placeholder="自主实习" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="retiredExemption" className="!mb-0 !mr-0">
                  <Select placeholder="退役免实习" style={{ width: 120 }} allowClear>
                    <Select.Option value={true}>是</Select.Option>
                    <Select.Option value={false}>否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="internshipRemark" className="!mb-0 !mr-0">
                  <Input placeholder="实习备注" allowClear style={{ width: 200 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.internship ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
        
        {activeKey === 'practical' && (
          <Form form={practicalForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.practical && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalBatch" className="!mb-0 !mr-0">
                  <Select placeholder="实操批次" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一批次">第一批次</Select.Option>
                    <Select.Option value="第二批次">第二批次</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalQuit" className="!mb-0 !mr-0">
                  <Select placeholder="实操退出" style={{ width: 120 }} allowClear>
                    <Select.Option value="是">是</Select.Option>
                    <Select.Option value="否">否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="onCampusPractical" className="!mb-0 !mr-0">
                  <Select placeholder="校内实训" style={{ width: 120 }} allowClear>
                    <Select.Option value="已完成">已完成</Select.Option>
                    <Select.Option value="未完成">未完成</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalTerm" className="!mb-0 !mr-0">
                  <Select placeholder="实训期次" style={{ width: 120 }} allowClear>
                    <Select.Option value="第一期">第一期</Select.Option>
                    <Select.Option value="第二期">第二期</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="practicalScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="实训成绩" allowClear style={{ width: 120 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.practical ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
        
        {activeKey === 'theory' && (
          <Form form={theoryForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.theory && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="totalGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="averageGPA" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="平均绩点" allowClear style={{ width: 120 }} />
                </Form.Item>
                <Form.Item name="needFinalExam" className="!mb-0 !mr-0">
                  <Select placeholder="是否需要参加期末考试" style={{ width: 180 }} allowClear>
                    <Select.Option value={true}>是</Select.Option>
                    <Select.Option value={false}>否</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="M1" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M1" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M1Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M1补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M2" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M2" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M2Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M2补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M3" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M3" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M3Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M3补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="M5" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M5" allowClear style={{ width: 80 }} />
                </Form.Item>
                <Form.Item name="M5Makeup" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="M5补考" allowClear style={{ width: 100 }} />
                </Form.Item>
                <Form.Item name="totalScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="总分" allowClear style={{ width: 100 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.theory ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
        
        {activeKey === 'graduation' && (
          <Form form={graduationForm} layout="inline" onFinish={handleSearch} className="w-full gap-4">
            <Form.Item name="name" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="姓名" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="studentId" className="!mb-0 !mr-0">
              <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="学号" allowClear style={{ width: 220 }} />
            </Form.Item>
            <Form.Item name="className" className="!mb-0 !mr-0">
              <Select placeholder="选择班级" style={{ width: 180 }} allowClear>
                <Select.Option value="2023级飞机维修1班">2023级飞机维修1班</Select.Option>
                <Select.Option value="2023级电子设备1班">2023级电子设备1班</Select.Option>
                <Select.Option value="2023级结构修理1班">2023级结构修理1班</Select.Option>
                <Select.Option value="2023级通用维修1班">2023级通用维修1班</Select.Option>
                <Select.Option value="2023级部件修理1班">2023级部件修理1班</Select.Option>
              </Select>
            </Form.Item>
            
            {advancedFilters.graduation && (
              <>
                <Form.Item name="gender" className="!mb-0 !mr-0">
                  <Select placeholder="性别" style={{ width: 120 }} allowClear>
                    <Select.Option value="男">男</Select.Option>
                    <Select.Option value="女">女</Select.Option>
                  </Select>
                </Form.Item>
                <Form.Item name="graduationProjectScore" className="!mb-0 !mr-0">
                  <Input type="number" placeholder="毕业设计成绩" allowClear style={{ width: 120 }} />
                </Form.Item>
              </>
            )}
            
            <Form.Item className="!mb-0">
              <Space>
                <Button type="primary" htmlType="submit">查询</Button>
                <Button onClick={handleResetSearch}>重置</Button>
                <Button type="default" onClick={toggleAdvancedFilter}>
                  {advancedFilters.graduation ? '收起筛选' : '高级筛选'}
                </Button>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleExport}>导出</Button>
              </Space>
            </Form.Item>
          </Form>
        )}
      </div>

      {/* Tabs */}
      <Tabs 
        activeKey={activeKey} 
        onChange={setActiveKey} 
        className="mb-4"
        items={[
          {
            key: 'total',
            label: '总表',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={totalColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
          {
            key: 'license',
            label: '执照培训',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={licenseColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
          {
            key: 'internship',
            label: '校外实习',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={internshipColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
          {
            key: 'practical',
            label: '校内实训',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={practicalColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
          {
            key: 'theory',
            label: '理论课堂',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={theoryColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
          {
            key: 'graduation',
            label: '毕业设计',
            children: (
              <div className="table-scroll-container">
                <Table 
                  columns={graduationColumns}
                  dataSource={getFilteredStudents()}
                  rowKey="id"
                  pagination={{ 
                    pageSize: 10,
                    placement: 'bottomRight'
                  }}
                  scroll={{ x: 'max-content', y: 500 }}
                />
              </div>
            ),
          },
        ]}
      />
      
      {/* Global Styles */}
      <style>{`
        /* 表格滚动容器 */
        .table-scroll-container {
          width: 100%;
          overflow-x: auto;
          max-width: calc(100vw - 300px); /* 减去左侧导航栏宽度，右侧留更多空间 */
          margin-bottom: 20px;
        }
        
        /* 确保所有标签页的表格容器都有相同的样式 */
        .ant-tabs-content {
          width: 100%;
          overflow: hidden;
        }
        
        /* 表格样式 */
        .table-scroll-container .ant-table {
          table-layout: auto;
          min-width: 100%;
        }
        
        /* 表格滚动条美化 */
        .table-scroll-container::-webkit-scrollbar {
          height: 8px;
        }
        .table-scroll-container::-webkit-scrollbar-track {
          background: #f5f5f5;
          border-radius: 4px;
        }
        .table-scroll-container::-webkit-scrollbar-thumb {
          background: #d9d9d9;
          border-radius: 4px;
        }
        .table-scroll-container::-webkit-scrollbar-thumb:hover {
          background: #bfbfbf;
        }
        
        /* 强制表格列不换行 */
        .table-scroll-container .ant-table-thead > tr > th,
        .table-scroll-container .ant-table-tbody > tr > td {
          white-space: nowrap;
        }
        
        /* 确保非表格区域不滚动 */
        .ant-tabs-nav {
          width: 100%;
          overflow: hidden;
        }
        
        /* 确保搜索栏不滚动 */
        .ant-form-inline {
          width: 100%;
          overflow: hidden;
        }
        
        /* 确保整个页面不滚动 */
        body {
          overflow-x: hidden;
        }
        
        /* 确保页面内容区域不滚动 */
        .ant-layout-content {
          overflow-x: hidden;
        }
      `}</style>
    </div>
  );
}

export default TotalTable;