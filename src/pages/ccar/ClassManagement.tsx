import React, { useState } from 'react';
import { Table, Button, Modal, Form, Select, DatePicker, Tag, message, Card, Space, Input, InputNumber, Drawer, Tabs, TimePicker, Divider, Upload } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Plus, Edit, Trash2, Search, Filter, BookOpen, Clock, MapPin, User, LayoutList, Calendar, ArrowRight, Download, Upload as UploadIcon } from 'lucide-react';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

interface TrainingBatch {
  id: string;
  name: string;
  grade: string;
  year: string;
  description: string;
  startDate: string;
  endDate: string;
  theoryStartDate: string;
  theoryEndDate: string;
  status: 'active' | 'ended' | 'upcoming';
  classCount: number;
  theoryCourses?: Course[];
}

interface TrainingClass {
  id: string;
  name: string;
  batchId: string;
  grade: string;
  year: string;
  registrationStart: string;
  registrationEnd: string;
  theoryStart: string;
  theoryEnd: string;
  practicalStart: string;
  practicalEnd: string;
  maxStudents: number;
  scope: string[];
  status: 'active' | 'ended' | 'upcoming';
  theoryCourses?: Course[];
  practicalCourses?: Course[];
}

interface Course {
  id: string;
  name: string;
  teacher: string;
  location: string;
  schedule: string; // e.g., "Mon 09:00-11:00"
  type: 'theory' | 'practical';
}

interface StudentGrade {
  id: string;
  class: string;
  name: string;
  gender: string;
  studentId: string;
  m1: number;
  m2: number;
  m3: number;
  m4: number;
  makeupM1?: number;
  makeupM2?: number;
  makeupM3?: number;
  makeupM4?: number;
  remark: string;
}

const ClassManagement: React.FC = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<TrainingClass | null>(null);
  const [form] = Form.useForm();
  const [filterForm] = Form.useForm();

  // --- Batch Management State ---
  const [activeTab, setActiveTab] = useState<'batches' | 'classes'>('batches');
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<TrainingBatch | null>(null);
  const [batchForm] = Form.useForm();

  // --- Course Config State ---
  const [isCourseDrawerOpen, setIsCourseDrawerOpen] = useState(false);
  const [currentClass, setCurrentClass] = useState<TrainingClass | null>(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [courseForm] = Form.useForm();
  const [activeCourseTab, setActiveCourseTab] = useState('theory');

  // --- Theory Course Config State ---
  const [isTheoryCourseDrawerOpen, setIsTheoryCourseDrawerOpen] = useState(false);
  const [currentBatch, setCurrentBatch] = useState<TrainingBatch | null>(null);
  const [isTheoryCourseModalOpen, setIsTheoryCourseModalOpen] = useState(false);
  const [editingTheoryCourse, setEditingTheoryCourse] = useState<Course | null>(null);
  const [theoryCourseForm] = Form.useForm();

  // --- Grade Management State ---
  const [activeGradeTab, setActiveGradeTab] = useState<'classes' | 'grades'>('classes');
  const [studentGrades, setStudentGrades] = useState<StudentGrade[]>([
    {
      id: 'g1',
      class: '23飞机机电设备维修01班',
      name: '鲍灿石',
      gender: '男',
      studentId: '233101010101',
      m1: 85,
      m2: 90,
      m3: 88,
      m4: 92,
      makeupM1: 90,
      remark: 'M1补考'
    },
    {
      id: 'g2',
      class: '23飞机机电设备维修01班',
      name: '边巴罗布',
      gender: '男',
      studentId: '233101010102',
      m1: 75,
      m2: 80,
      m3: 78,
      m4: 82,
      remark: '成绩良好'
    },
    {
      id: 'g3',
      class: '23飞机机电设备维修01班',
      name: '陈聪',
      gender: '男',
      studentId: '233101010103',
      m1: 90,
      m2: 85,
      m3: 92,
      m4: 88,
      remark: '优秀学生'
    }
  ]);
  const [gradeFilterForm] = Form.useForm();

  // Mock Data
  const [batches, setBatches] = useState<TrainingBatch[]>([
    {
      id: 'b1',
      name: '2023级 CCAR-66R3 执照培训（第一年度）',
      grade: '2023级',
      year: '2025学年',
      description: '2023级学生的第一年度执照培训',
      startDate: '2025-01-01',
      endDate: '2025-10-31',
      theoryStartDate: '2025-02-01',
      theoryEndDate: '2025-06-30',
      status: 'active',
      classCount: 3,
      theoryCourses: [
        { id: 't1', name: 'M1.数学', teacher: '王老师', location: 'A-101', schedule: '周一 08:00-10:00', type: 'theory' },
        { id: 't2', name: 'M2.物理', teacher: '李老师', location: 'A-102', schedule: '周三 14:00-16:00', type: 'theory' },
        { id: 't3', name: 'M3.电工基础', teacher: '张老师', location: 'A-103', schedule: '周五 09:00-11:00', type: 'theory' },
      ],
    },
    {
      id: 'b2',
      name: '2023级 CCAR-66R3 执照培训（第二年度）',
      grade: '2023级',
      year: '2025学年',
      description: '2023级学生的第二年度执照培训',
      startDate: '2025-04-01',
      endDate: '2026-01-31',
      theoryStartDate: '2025-05-01',
      theoryEndDate: '2025-09-30',
      status: 'upcoming',
      classCount: 2,
      theoryCourses: [],
    },
  ]);

  const [data, setData] = useState<TrainingClass[]>([
    {
      id: '1',
      name: '2023级 CCAR-66R3 执照理论培训班（第一期）',
      batchId: 'b1',
      grade: '2023级',
      year: '2025学年',
      registrationStart: '2025-01-01',
      registrationEnd: '2025-01-15',
      theoryStart: '2025-02-01',
      theoryEnd: '2025-06-30',
      practicalStart: '2025-07-01',
      practicalEnd: '2025-08-31',
      maxStudents: 50,
      scope: ['飞机机电设备维修', '飞机电子设备维修', '飞机结构修理'],
      status: 'active',
      theoryCourses: [
        { id: 't1', name: 'M1.数学', teacher: '王老师', location: 'A-101', schedule: '周一 08:00-10:00', type: 'theory' },
        { id: 't2', name: 'M2.物理', teacher: '李老师', location: 'A-102', schedule: '周三 14:00-16:00', type: 'theory' },
      ],
      practicalCourses: [
         { id: 'p1', name: '基本技能实作', teacher: '张工', location: '实训中心B区', schedule: '全天', type: 'practical' },
      ],
    },
    {
      id: '2',
      name: '2023级 CCAR-66R3 执照理论培训班（第二期）',
      batchId: 'b1',
      grade: '2023级',
      year: '2025学年',
      registrationStart: '2025-03-01',
      registrationEnd: '2025-03-15',
      theoryStart: '2025-04-01',
      theoryEnd: '2025-08-31',
      practicalStart: '2025-09-01',
      practicalEnd: '2025-10-31',
      maxStudents: 45,
      scope: ['飞机机电设备维修', '飞机电子设备维修', '飞机结构修理'],
      status: 'upcoming',
      theoryCourses: [],
      practicalCourses: [],
    },
  ]);

  // --- Batch Table Columns ---
  const batchColumns: ColumnsType<TrainingBatch> = [
    {
      title: '年度开班名称',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (text) => <span className="font-medium text-primary">{text}</span>,
    },
    {
      title: '年级',
      dataIndex: 'grade',
      key: 'grade',
      width: 90,
    },
    {
      title: '培训周期',
      key: 'period',
      width: 180,
      render: (_, record) => (
        <div className="flex flex-col text-xs">
           <div className="flex items-center gap-1">
             <Tag color="blue" className="mr-0 scale-90 origin-left">总周期</Tag>
             <span>{record.startDate} ~ {record.endDate}</span>
           </div>
           <div className="flex items-center gap-1 mt-1">
             <Tag color="cyan" className="mr-0 scale-90 origin-left">理论</Tag>
             <span>{record.theoryStartDate} ~ {record.theoryEndDate}</span>
           </div>
        </div>
      ),
    },
    {
      title: '包含期次',
      dataIndex: 'classCount',
      key: 'classCount',
      width: 90,
      render: (count) => <Tag>{count}个</Tag>
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 90,
      render: (status) => {
        const color = status === 'active' ? 'green' : status === 'upcoming' ? 'blue' : 'default';
        const text = status === 'active' ? '进行中' : status === 'upcoming' ? '未开始' : '已结束';
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 250,
      render: (_, record) => (
        <div className="flex gap-1">
          <Button 
            type="link" 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<BookOpen className="w-3 h-3" />} 
            onClick={() => handleOpenTheoryCourseConfig(record)}
          >
            理论课设置
          </Button>
          <Button 
            type="link" 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<Edit className="w-3 h-3" />} 
            onClick={() => handleEditBatch(record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            danger 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<Trash2 className="w-3 h-3" />}
            onClick={() => handleDeleteBatch(record.id)}
          >
            删除
          </Button>
        </div>
      ),
    },
  ];

  // --- Class Table Columns ---
  const columns: ColumnsType<TrainingClass> = [
    {
      title: '期次名称',
      dataIndex: 'name',
      key: 'name',
      width: 250,
      render: (text) => <span className="font-medium text-primary">{text}</span>,
    },
    {
      title: '所属年度',
      key: 'batch',
      width: 150,
      render: (_, record) => {
        const batch = batches.find(b => b.id === record.batchId);
        return batch ? <Tag color="blue">{batch.name}</Tag> : '-';
      },
    },
    {
      title: '年级',
      dataIndex: 'grade',
      key: 'grade',
      width: 90,
    },
    {
      title: '报名周期',
      key: 'period',
      width: 180,
      render: (_, record) => (
        <div className="flex flex-col text-xs text-gray-500">
           <span>{record.registrationStart}</span>
           <span>至 {record.registrationEnd}</span>
        </div>
      ),
    },
    {
      title: '教学周期',
      key: 'teachingPeriod',
      width: 180,
      render: (_, record) => (
        <div className="flex flex-col text-xs">
           <div className="flex items-center gap-1">
             <Tag color="purple" className="mr-0 scale-90 origin-left">实作</Tag>
             <span>{record.practicalStart} ~ {record.practicalEnd}</span>
           </div>
        </div>
      ),
    },
    {
      title: '最大分配人数',
      dataIndex: 'maxStudents',
      key: 'maxStudents',
      width: 90,
      render: (c) => <Tag>{c}人</Tag>
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      render: (_, record) => (
        <div className="flex gap-1">
          <Button 
            type="link" 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<BookOpen className="w-3 h-3" />} 
            onClick={() => handleOpenCourseConfig(record)}
          >
            课程配置
          </Button>
          <Button 
            type="link" 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<Edit className="w-3 h-3" />} 
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
          <Button 
            type="link" 
            danger 
            size="small"
            style={{ padding: '0 4px' }}
            icon={<Trash2 className="w-3 h-3" />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </div>
      ),
    },
  ];

  // --- Course Table Columns ---
  const courseColumns: ColumnsType<Course> = [
    { title: '课程名称', dataIndex: 'name', key: 'name', width: 150, render: (t) => <span className="font-medium">{t}</span> },
    { title: '授课教师', dataIndex: 'teacher', key: 'teacher', width: 100, render: (t) => <div className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400"/>{t}</div> },
    { title: '上课地点', dataIndex: 'location', key: 'location', width: 120, render: (t) => <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-gray-400"/>{t}</div> },
    { title: '上课时间', dataIndex: 'schedule', key: 'schedule', render: (t) => <div className="flex items-center gap-1"><Clock className="w-3 h-3 text-gray-400"/>{t}</div> },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space size="small">
           <Button type="link" size="small" onClick={() => handleEditCourse(record)}>编辑</Button>
           <Button type="link" danger size="small" onClick={() => handleDeleteCourse(record.id)}>删除</Button>
        </Space>
      )
    }
  ];

  // --- Handlers: Main ---

  const handleEdit = (record: TrainingClass) => {
    setEditingClass(record);
    form.setFieldsValue({
      ...record,
      registrationPeriod: [dayjs(record.registrationStart), dayjs(record.registrationEnd)],
      theoryPeriod: [dayjs(record.theoryStart), dayjs(record.theoryEnd)],
      practicalPeriod: [dayjs(record.practicalStart), dayjs(record.practicalEnd)],
    });
    setIsModalOpen(true);
  };



  // --- Batch Management Handlers ---

  const handleEditBatch = (record: TrainingBatch) => {
    setEditingBatch(record);
    batchForm.setFieldsValue({
      ...record,
      period: [dayjs(record.startDate), dayjs(record.endDate)],
      theoryPeriod: [dayjs(record.theoryStartDate), dayjs(record.theoryEndDate)],
    });
    setIsBatchModalOpen(true);
  };

  const handleDeleteBatch = (id: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个培训批次吗？此操作无法撤销。',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        setBatches(prev => prev.filter(item => item.id !== id));
        // 同时删除该批次下的所有班次
        setData(prev => prev.filter(item => item.batchId !== id));
        message.success('删除成功');
      }
    });
  };

  const handleSaveBatch = () => {
    batchForm.validateFields().then((values) => {
      const formattedValues = {
        name: values.name,
        grade: values.grade,
        year: values.year,
        description: values.description,
        startDate: values.period[0].format('YYYY-MM-DD'),
        endDate: values.period[1].format('YYYY-MM-DD'),
        theoryStartDate: values.theoryPeriod[0].format('YYYY-MM-DD'),
        theoryEndDate: values.theoryPeriod[1].format('YYYY-MM-DD'),
        status: values.status || 'upcoming',
      };

      if (editingBatch) {
        setBatches(prev => prev.map(item => 
          item.id === editingBatch.id 
            ? { ...item, ...formattedValues, classCount: item.classCount }
            : item
        ));
        message.success('更新成功');
      } else {
        const newBatch: TrainingBatch = {
          id: Date.now().toString(),
          ...formattedValues,
          status: 'upcoming',
          classCount: 0,
        };
        setBatches([...batches, newBatch]);
        message.success('添加成功');
      }
      setIsBatchModalOpen(false);
      batchForm.resetFields();
      setEditingBatch(null);
    });
  };

  const handleCreateBatch = () => {
    setEditingBatch(null);
    batchForm.resetFields();
    setIsBatchModalOpen(true);
  };

  // --- Class Management Handlers ---

  const handleSave = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        name: values.name,
        batchId: values.batchId,
        grade: values.grade,
        year: values.year,
        registrationStart: values.registrationPeriod[0].format('YYYY-MM-DD'),
        registrationEnd: values.registrationPeriod[1].format('YYYY-MM-DD'),
        theoryStart: values.theoryPeriod[0].format('YYYY-MM-DD'),
        theoryEnd: values.theoryPeriod[1].format('YYYY-MM-DD'),
        practicalStart: values.practicalPeriod[0].format('YYYY-MM-DD'),
        practicalEnd: values.practicalPeriod[1].format('YYYY-MM-DD'),
        maxStudents: values.maxStudents,
        scope: values.scope,
        status: values.status || 'upcoming',
      };

      if (editingClass) {
        // 如果批次发生变化，需要更新原批次和新批次的班次数量
        if (editingClass.batchId !== formattedValues.batchId) {
          setBatches(prev => prev.map(item => {
            if (item.id === editingClass.batchId) {
              return { ...item, classCount: Math.max(0, item.classCount - 1) };
            }
            if (item.id === formattedValues.batchId) {
              return { ...item, classCount: item.classCount + 1 };
            }
            return item;
          }));
        }
        
        setData(prev => prev.map(item => 
          item.id === editingClass.id 
            ? { ...item, ...formattedValues, theoryCourses: item.theoryCourses, practicalCourses: item.practicalCourses }
            : item
        ));
        message.success('更新成功');
      } else {
        const newClass: TrainingClass = {
          id: Date.now().toString(),
          ...formattedValues,
          status: 'upcoming',
          theoryCourses: [],
          practicalCourses: []
        };
        setData([...data, newClass]);
        // 更新批次的班次数量
        setBatches(prev => prev.map(item => 
          item.id === formattedValues.batchId 
            ? { ...item, classCount: item.classCount + 1 }
            : item
        ));
        message.success('添加成功');
      }
      setIsModalOpen(false);
      form.resetFields();
      setEditingClass(null);
    });
  };

  const handleCreate = () => {
    setEditingClass(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    const classToDelete = data.find(item => item.id === id);
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个培训班吗？此操作无法撤销。',
      okText: '确认',
      cancelText: '取消',
      onOk: () => {
        setData(prev => prev.filter(item => item.id !== id));
        // 更新批次的班次数量
        if (classToDelete) {
          setBatches(prev => prev.map(item => 
            item.id === classToDelete.batchId 
              ? { ...item, classCount: Math.max(0, item.classCount - 1) }
              : item
          ));
        }
        message.success('删除成功');
      }
    });
  };

  // --- Handlers: Course Config ---

  const handleOpenCourseConfig = (record: TrainingClass) => {
    setCurrentClass(record);
    setIsCourseDrawerOpen(true);
  };

  const handleAddCourse = () => {
    setEditingCourse(null);
    courseForm.resetFields();
    courseForm.setFieldValue('type', activeCourseTab);
    setIsCourseModalOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    courseForm.setFieldsValue(course);
    setIsCourseModalOpen(true);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (!currentClass) return;
    const isTheory = activeCourseTab === 'theory';
    const updatedClass = { ...currentClass };
    
    if (isTheory) {
        updatedClass.theoryCourses = (updatedClass.theoryCourses || []).filter(c => c.id !== courseId);
    } else {
        updatedClass.practicalCourses = (updatedClass.practicalCourses || []).filter(c => c.id !== courseId);
    }

    // Update local state and global data
    setCurrentClass(updatedClass);
    setData(prev => prev.map(c => c.id === updatedClass.id ? updatedClass : c));
    message.success('课程已删除');
  };

  const handleSaveCourse = () => {
    courseForm.validateFields().then(values => {
      if (!currentClass) return;

      const newCourse: Course = {
        id: editingCourse ? editingCourse.id : Date.now().toString(),
        ...values
      };

      const updatedClass = { ...currentClass };
      const isTheory = values.type === 'theory';

      if (isTheory) {
        const list = updatedClass.theoryCourses || [];
        updatedClass.theoryCourses = editingCourse 
            ? list.map(c => c.id === editingCourse.id ? newCourse : c)
            : [...list, newCourse];
      } else {
        const list = updatedClass.practicalCourses || [];
        updatedClass.practicalCourses = editingCourse 
            ? list.map(c => c.id === editingCourse.id ? newCourse : c)
            : [...list, newCourse];
      }

      setCurrentClass(updatedClass);
      setData(prev => prev.map(c => c.id === updatedClass.id ? updatedClass : c));
      
      message.success(editingCourse ? '课程更新成功' : '课程添加成功');
      setIsCourseModalOpen(false);
    });
  };

  // --- Handlers: Theory Course Config ---

  const handleOpenTheoryCourseConfig = (record: TrainingBatch) => {
    setCurrentBatch(record);
    setIsTheoryCourseDrawerOpen(true);
  };

  const handleAddTheoryCourse = () => {
    setEditingTheoryCourse(null);
    theoryCourseForm.resetFields();
    theoryCourseForm.setFieldValue('type', 'theory');
    setIsTheoryCourseModalOpen(true);
  };

  const handleEditTheoryCourse = (course: Course) => {
    setEditingTheoryCourse(course);
    theoryCourseForm.setFieldsValue(course);
    setIsTheoryCourseModalOpen(true);
  };

  const handleDeleteTheoryCourse = (courseId: string) => {
    if (!currentBatch) return;
    const updatedBatch = { ...currentBatch };
    updatedBatch.theoryCourses = (updatedBatch.theoryCourses || []).filter(c => c.id !== courseId);

    // Update local state and global data
    setCurrentBatch(updatedBatch);
    setBatches(prev => prev.map(b => b.id === updatedBatch.id ? updatedBatch : b));
    message.success('课程已删除');
  };

  const handleSaveTheoryCourse = () => {
    theoryCourseForm.validateFields().then(values => {
      if (!currentBatch) return;

      const newCourse: Course = {
        id: editingTheoryCourse ? editingTheoryCourse.id : Date.now().toString(),
        ...values
      };

      const updatedBatch = { ...currentBatch };
      const list = updatedBatch.theoryCourses || [];
      updatedBatch.theoryCourses = editingTheoryCourse 
          ? list.map(c => c.id === editingTheoryCourse.id ? newCourse : c)
          : [...list, newCourse];

      setCurrentBatch(updatedBatch);
      setBatches(prev => prev.map(b => b.id === updatedBatch.id ? updatedBatch : b));
      
      message.success(editingTheoryCourse ? '课程更新成功' : '课程添加成功');
      setIsTheoryCourseModalOpen(false);
    });
  };

  const handleBatchImport = () => {
    // 这里实现批量导入逻辑
    message.success('批量导入功能已触发');
  };

  const handleDownloadTemplate = () => {
    // 这里实现下载模板逻辑
    message.success('模板下载功能已触发');
  };

  // --- Handlers: Grade Management ---

  const handleGradeBatchImport = () => {
    // 这里实现成绩批量导入逻辑
    message.success('成绩批量导入功能已触发');
  };

  const handleGradeDownloadTemplate = () => {
    // 这里实现成绩模板下载逻辑
    message.success('成绩模板下载功能已触发');
  };

  const handleGradeExport = () => {
    // 这里实现成绩导出逻辑
    message.success('成绩导出功能已触发');
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">CCAR-66R3执照培训管理</h1>
          <p className="text-gray-500 mt-1">管理各年级CCAR-66R3执照培训的年度开班与期次设置</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 'batches' ? (
            <Button 
              type="primary" 
              icon={<Plus className="w-4 h-4" />} 
              size="large"
              onClick={handleCreateBatch}
              className="bg-blue-600 shadow-md hover:shadow-lg transition-all"
            >
              增加年度开班
            </Button>
          ) : (
            <Button 
              type="primary" 
              icon={<Plus className="w-4 h-4" />} 
              size="large"
              onClick={handleCreate}
              className="bg-blue-600 shadow-md hover:shadow-lg transition-all"
            >
              增加期次
            </Button>
          )}
        </div>
      </div>

      {/* Tabs for Batch and Class Management */}
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'batches',
            label: (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>年度开班管理</span>
              </div>
            ),
            children: (
              <Card variant="borderless" className="shadow-sm rounded-xl">
                {/* Batch Filters */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <Form form={filterForm} layout="inline" className="w-full flex gap-4">
                     <Form.Item name="batchKeyword" className="!mb-0 !mr-0" style={{ width: 300 }}>
                      <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索批次名称" />
                    </Form.Item>
                     <Form.Item name="batchGrade" className="!mb-0 !mr-0" style={{ width: 120 }}>
                      <Select placeholder="年级" allowClear>
                        <Select.Option value="2023级">2023级</Select.Option>
                        <Select.Option value="2024级">2024级</Select.Option>
                        <Select.Option value="2025级">2025级</Select.Option>
                      </Select>
                    </Form.Item>
                    <Form.Item name="batchYear" className="!mb-0 !mr-0" style={{ width: 120 }}>
                      <Select placeholder="选择学年" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                        <Select.Option value="2025学年">2025学年</Select.Option>
                        <Select.Option value="2024学年">2024学年</Select.Option>
                      </Select>
                    </Form.Item>
                    <Form.Item name="batchStatus" className="!mb-0 !mr-0" style={{ width: 120 }}>
                      <Select placeholder="状态" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                        <Select.Option value="active">进行中</Select.Option>
                        <Select.Option value="upcoming">未开始</Select.Option>
                        <Select.Option value="ended">已结束</Select.Option>
                      </Select>
                    </Form.Item>
                    <Form.Item className="!mb-0">
                      <Space>
                        <Button type="primary" onClick={() => message.success('查询成功')}>查询</Button>
                        <Button onClick={() => filterForm.resetFields()}>重置</Button>
                      </Space>
                    </Form.Item>
                  </Form>
                </div>

                <Table 
                  columns={batchColumns} 
                  dataSource={batches} 
                  rowKey="id" 
                  pagination={{
                    defaultPageSize: 10,
                    showSizeChanger: true,
                    showTotal: (total) => `共 ${total} 条`,
                  }} 
                  scroll={{ x: true }}
                />
              </Card>
            ),
          },
          {
            key: 'classes',
            label: (
              <div className="flex items-center gap-2">
                  <LayoutList className="w-4 h-4" />
                  <span>分期及成绩管理</span>
                </div>
            ),
            children: (
              <Card variant="borderless" className="shadow-sm rounded-xl">
                <Tabs
                  activeKey={activeGradeTab}
                  onChange={setActiveGradeTab}
                  items={[
                    {
                      key: 'classes',
                      label: '期次管理',
                      children: (
                        <>
                          {/* Class Filters */}
                          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <Form form={filterForm} layout="inline" className="w-full flex gap-4">
                               <Form.Item name="keyword" className="!mb-0 !mr-0" style={{ width: 300 }}>
                                <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索班次名称" />
                              </Form.Item>
                               <Form.Item name="grade" className="!mb-0 !mr-0" style={{ width: 120 }}>
                                <Select placeholder="年级" allowClear>
                                  <Select.Option value="2023级">2023级</Select.Option>
                                  <Select.Option value="2024级">2024级</Select.Option>
                                  <Select.Option value="2025级">2025级</Select.Option>
                                </Select>
                              </Form.Item>
                              <Form.Item name="batch" className="!mb-0 !mr-0" style={{ width: 200 }}>
                                <Select placeholder="选择批次" allowClear>
                                  {batches.map(batch => (
                                    <Select.Option key={batch.id} value={batch.id}>{batch.name}</Select.Option>
                                  ))}
                                </Select>
                              </Form.Item>
                              <Form.Item name="year" className="!mb-0 !mr-0" style={{ width: 120 }}>
                                <Select placeholder="选择学年" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                                  <Select.Option value="2025学年">2025学年</Select.Option>
                                  <Select.Option value="2024学年">2024学年</Select.Option>
                                </Select>
                              </Form.Item>
                              <Form.Item name="status" className="!mb-0 !mr-0" style={{ width: 120 }}>
                                <Select placeholder="状态" allowClear suffixIcon={<Filter className="w-4 h-4 text-gray-400" />}>
                                  <Select.Option value="active">报名中</Select.Option>
                                  <Select.Option value="upcoming">未开始</Select.Option>
                                  <Select.Option value="ended">已结束</Select.Option>
                                </Select>
                              </Form.Item>
                              <Form.Item className="!mb-0">
                                <Space>
                                  <Button type="primary" onClick={() => message.success('查询成功')}>查询</Button>
                                  <Button onClick={() => filterForm.resetFields()}>重置</Button>
                                </Space>
                              </Form.Item>
                            </Form>
                          </div>

                          <Table 
                            columns={columns} 
                            dataSource={data} 
                            rowKey="id" 
                            pagination={{
                              defaultPageSize: 10,
                              showSizeChanger: true,
                              showTotal: (total) => `共 ${total} 条`,
                            }} 
                            scroll={{ x: true }}
                          />
                        </>
                      )
                    },
                    {
                      key: 'grades',
                      label: '理论课成绩管理',
                      children: (
                        <>
                          {/* Grade Filters */}
                          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="text-lg font-semibold">理论课成绩管理</h3>
                              <Space>
                                <Button icon={<Download className="w-4 h-4" />} onClick={handleGradeDownloadTemplate}>
                                  下载模板
                                </Button>
                                <Upload.Dragger name="file" beforeUpload={() => false} onDrop={handleGradeBatchImport}>
                                  <Button icon={<UploadIcon className="w-4 h-4" />}>
                                    批量导入
                                  </Button>
                                </Upload.Dragger>
                                <Button type="primary" icon={<Download className="w-4 h-4" />} onClick={handleGradeExport}>
                                  导出成绩
                                </Button>
                              </Space>
                            </div>
                            <Form form={gradeFilterForm} layout="inline" className="w-full flex gap-4">
                               <Form.Item name="gradeKeyword" className="!mb-0 !mr-0" style={{ width: 300 }}>
                                <Input prefix={<Search className="w-4 h-4 text-gray-400" />} placeholder="搜索学生姓名或学号" />
                              </Form.Item>
                               <Form.Item name="gradeClass" className="!mb-0 !mr-0" style={{ width: 200 }}>
                                <Select placeholder="班级" allowClear>
                                  <Select.Option value="23飞机机电设备维修01班">23飞机机电设备维修01班</Select.Option>
                                  <Select.Option value="23飞机机电设备维修02班">23飞机机电设备维修02班</Select.Option>
                                  <Select.Option value="23飞机机电设备维修03班">23飞机机电设备维修03班</Select.Option>
                                </Select>
                              </Form.Item>
                              <Form.Item name="gradeGender" className="!mb-0 !mr-0" style={{ width: 100 }}>
                                <Select placeholder="性别" allowClear>
                                  <Select.Option value="男">男</Select.Option>
                                  <Select.Option value="女">女</Select.Option>
                                </Select>
                              </Form.Item>
                              <Form.Item className="!mb-0">
                                <Space>
                                  <Button type="primary" onClick={() => message.success('查询成功')}>查询</Button>
                                  <Button onClick={() => gradeFilterForm.resetFields()}>重置</Button>
                                </Space>
                              </Form.Item>
                            </Form>
                          </div>

                          <Table 
                            columns={[
                              { title: '班级', dataIndex: 'class', key: 'class', width: 150 },
                              { title: '姓名', dataIndex: 'name', key: 'name', width: 100 },
                              { title: '性别', dataIndex: 'gender', key: 'gender', width: 60 },
                              { title: '学号', dataIndex: 'studentId', key: 'studentId', width: 120 },
                              { title: 'M1', dataIndex: 'm1', key: 'm1', width: 80 },
                              { title: 'M2', dataIndex: 'm2', key: 'm2', width: 80 },
                              { title: 'M3', dataIndex: 'm3', key: 'm3', width: 80 },
                              { title: 'M4', dataIndex: 'm4', key: 'm4', width: 80 },
                              { title: '补差M1', dataIndex: 'makeupM1', key: 'makeupM1', width: 80, render: (val) => val || '-' },
                              { title: '补差M2', dataIndex: 'makeupM2', key: 'makeupM2', width: 80, render: (val) => val || '-' },
                              { title: '补差M3', dataIndex: 'makeupM3', key: 'makeupM3', width: 80, render: (val) => val || '-' },
                              { title: '补差M4', dataIndex: 'makeupM4', key: 'makeupM4', width: 80, render: (val) => val || '-' },
                              { title: '备注', dataIndex: 'remark', key: 'remark' }
                            ]} 
                            dataSource={studentGrades} 
                            rowKey="id" 
                            pagination={{
                              defaultPageSize: 10,
                              showSizeChanger: true,
                              showTotal: (total) => `共 ${total} 条`,
                            }} 
                            scroll={{ x: true }}
                          />
                        </>
                      )
                    }
                  ]}
                />
              </Card>
            ),
          },
        ]}
      />


      {/* Batch Edit Modal */}
      <Modal
        title={
          <div className="text-lg font-bold border-b pb-3 mb-4 text-gray-800">
            {editingBatch ? '编辑年度开班' : '增加CCAR-66R3执照培训年度开班'}
          </div>
        }
        open={isBatchModalOpen}
        onOk={handleSaveBatch}
        onCancel={() => setIsBatchModalOpen(false)}
        okText="确定"
        cancelText="取消"
        width={700}
        centered
        className="rounded-lg overflow-hidden"
      >
        <Form form={batchForm} layout="vertical" className="px-2">
          <Form.Item name="name" label="批次名称" rules={[{ required: true, message: '请输入批次名称' }]}>
            <Input placeholder="请输入批次名称，如：2023级 CCAR-66R3 执照培训（第一批次）" size="large" />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
             <Form.Item name="grade" label="年级" rules={[{ required: true, message: '请选择年级' }]}>
               <Select placeholder="选择年级" size="large">
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
                <Select.Option value="2025级">2025级</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="year" label="所属学年" rules={[{ required: true, message: '请选择学年' }]}>
               <Select placeholder="请选择学年" size="large">
                <Select.Option value="2023学年">2023学年</Select.Option>
                <Select.Option value="2024学年">2024学年</Select.Option>
                <Select.Option value="2025学年">2025学年</Select.Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item name="description" label="批次描述" rules={[{ required: true, message: '请输入批次描述' }]}>
            <Input.TextArea placeholder="请输入批次描述，如：2023级学生的第一批次执照培训" size="large" rows={3} />
          </Form.Item>

          <Form.Item name="period" label="培训周期" rules={[{ required: true, message: '请选择时间周期' }]}>
             <DatePicker.RangePicker className="w-full" size="large" />
          </Form.Item>

          <Form.Item name="theoryPeriod" label="理论课时间" rules={[{ required: true, message: '请选择理论课时间' }]}>
             <DatePicker.RangePicker className="w-full" size="large" />
          </Form.Item>
        </Form>
      </Modal>

      {/* Class Edit Modal */}
      <Modal
        title={
          <div className="text-lg font-bold border-b pb-3 mb-4 text-gray-800">
            {editingClass ? '编辑期次' : '增加CCAR-66R3执照培训期次'}
          </div>
        }
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText="确定"
        cancelText="取消"
        width={700}
        centered
        className="rounded-lg overflow-hidden"
      >
        <Form form={form} layout="vertical" className="px-2">
          <Form.Item name="name" label="期次名称" rules={[{ required: true, message: '请输入期次名称' }]}>
            <Input placeholder="请输入期次名称，如：CCAR-66R3 理论学习班" size="large" />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
             <Form.Item name="grade" label="年级" rules={[{ required: true, message: '请选择年级' }]}>
               <Select placeholder="选择年级" size="large">
                <Select.Option value="2023级">2023级</Select.Option>
                <Select.Option value="2024级">2024级</Select.Option>
                <Select.Option value="2025级">2025级</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="year" label="所属学年" rules={[{ required: true, message: '请选择学年' }]}>
               <Select placeholder="请选择学年" size="large">
                <Select.Option value="2023学年">2023学年</Select.Option>
                <Select.Option value="2024学年">2024学年</Select.Option>
                <Select.Option value="2025学年">2025学年</Select.Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item name="batchId" label="所属年度" rules={[{ required: true, message: '请选择所属年度' }]}>
            <Select placeholder="选择所属年度" size="large">
              {batches.map(batch => (
                <Select.Option key={batch.id} value={batch.id}>{batch.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <div className="grid grid-cols-2 gap-4">
             <Form.Item name="maxStudents" label="最大分配人数" rules={[{ required: true, message: '请输入人数' }]}>
                <InputNumber min={1} className="w-full" size="large" placeholder="如：50" />
             </Form.Item>
             <Form.Item name="registrationPeriod" label="报名时间周期" rules={[{ required: true, message: '请选择时间周期' }]}>
                <DatePicker.RangePicker className="w-full" size="large" />
             </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="theoryPeriod" label="理论课学习周期" rules={[{ required: true, message: '请选择时间' }]}>
               <DatePicker.RangePicker className="w-full" size="large" />
            </Form.Item>
            <Form.Item name="practicalPeriod" label="实作课学习周期" rules={[{ required: true, message: '请选择时间' }]}>
               <DatePicker.RangePicker className="w-full" size="large" />
            </Form.Item>
          </div>

          <Form.Item name="scope" label="报名学生范围" rules={[{ required: true, message: '请选择学生范围' }]}>
            <Select mode="multiple" placeholder="请选择专业" size="large">
              <Select.Option value="飞机机电设备维修">飞机机电设备维修</Select.Option>
              <Select.Option value="飞机电子设备维修">飞机电子设备维修</Select.Option>
              <Select.Option value="飞机结构修理">飞机结构修理</Select.Option>
              <Select.Option value="通用航空器维修">通用航空器维修</Select.Option>
              <Select.Option value="飞机部件修理">飞机部件修理</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* Course Config Drawer */}
      <Drawer
        title={`课程配置 - ${currentClass?.name}`}
        size="large"
        open={isCourseDrawerOpen}
        onClose={() => setIsCourseDrawerOpen(false)}
        extra={
            <Space>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleDownloadTemplate}>
                    下载模板
                </Button>
                <Upload.Dragger name="file" beforeUpload={() => false} onDrop={handleBatchImport}>
                    <Button icon={<UploadIcon className="w-4 h-4" />}>
                        批量导入
                    </Button>
                </Upload.Dragger>
                <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={handleAddCourse}>
                    新增课程
                </Button>
            </Space>
        }
      >
        <Tabs
            activeKey={activeCourseTab}
            onChange={setActiveCourseTab}
            items={[
                {
                    key: 'theory',
                    label: '理论课配置',
                    children: (
                        <Table 
                            columns={courseColumns}
                            dataSource={currentClass?.theoryCourses || []}
                            rowKey="id"
                            pagination={false}
                        />
                    )
                },
                {
                    key: 'practical',
                    label: '实作课配置',
                    children: (
                        <Table 
                            columns={courseColumns}
                            dataSource={currentClass?.practicalCourses || []}
                            rowKey="id"
                            pagination={false}
                        />
                    )
                }
            ]}
        />
      </Drawer>

      {/* Course Edit Modal */}
      <Modal
        title={editingCourse ? '编辑课程' : '新增课程'}
        open={isCourseModalOpen}
        onOk={handleSaveCourse}
        onCancel={() => setIsCourseModalOpen(false)}
      >
        <Form form={courseForm} layout="vertical">
             <Form.Item name="type" hidden><Input /></Form.Item>
             <Form.Item name="name" label="课程名称" rules={[{ required: true }]}>
                 <Input placeholder="例如：M1.数学" />
             </Form.Item>
             <div className="grid grid-cols-2 gap-4">
                <Form.Item name="teacher" label="授课教师" rules={[{ required: true }]}>
                    <Input placeholder="教师姓名" />
                </Form.Item>
                <Form.Item name="location" label="上课地点" rules={[{ required: true }]}>
                    <Input placeholder="教室/实训室" />
                </Form.Item>
             </div>
             <Form.Item name="schedule" label="上课时间" rules={[{ required: true }]}>
                 <Input placeholder="例如：每周一 09:00-11:00" />
             </Form.Item>
        </Form>
      </Modal>

      {/* Theory Course Config Drawer */}
      <Drawer
        title={`理论课课程设置 - ${currentBatch?.name}`}
        size="large"
        open={isTheoryCourseDrawerOpen}
        onClose={() => setIsTheoryCourseDrawerOpen(false)}
        extra={
            <Space>
                <Button icon={<Download className="w-4 h-4" />} onClick={handleDownloadTemplate}>
                    下载模板
                </Button>
                <Upload.Dragger name="file" beforeUpload={() => false} onDrop={handleBatchImport}>
                    <Button icon={<UploadIcon className="w-4 h-4" />}>
                        批量导入
                    </Button>
                </Upload.Dragger>
                <Button type="primary" icon={<Plus className="w-4 h-4" />} onClick={handleAddTheoryCourse}>
                    新增课程
                </Button>
            </Space>
        }
      >
        <Table 
            columns={courseColumns}
            dataSource={currentBatch?.theoryCourses || []}
            rowKey="id"
            pagination={false}
        />
      </Drawer>

      {/* Theory Course Edit Modal */}
      <Modal
        title={editingTheoryCourse ? '编辑理论课' : '新增理论课'}
        open={isTheoryCourseModalOpen}
        onOk={handleSaveTheoryCourse}
        onCancel={() => setIsTheoryCourseModalOpen(false)}
      >
        <Form form={theoryCourseForm} layout="vertical">
             <Form.Item name="type" hidden><Input /></Form.Item>
             <Form.Item name="name" label="课程名称" rules={[{ required: true }]}>
                 <Input placeholder="例如：M1.数学" />
             </Form.Item>
             <div className="grid grid-cols-2 gap-4">
                <Form.Item name="teacher" label="授课教师" rules={[{ required: true }]}>
                    <Input placeholder="教师姓名" />
                </Form.Item>
                <Form.Item name="location" label="上课地点" rules={[{ required: true }]}>
                    <Input placeholder="教室/实训室" />
                </Form.Item>
             </div>
             <Form.Item name="schedule" label="上课时间" rules={[{ required: true }]}>
                 <Input placeholder="例如：每周一 09:00-11:00" />
             </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ClassManagement;
