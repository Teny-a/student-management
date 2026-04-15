import React, { useState } from 'react';
import { Card, Steps, Button, Descriptions, Tag, Alert, Table, Tabs, Modal, Space, Empty, Radio, Badge, Input } from 'antd';
import { CheckCircle, Clock, MapPin, User, BookOpen, AlertCircle, Building2, Briefcase, Search, Filter } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  city: string;
  address: string;
  contactPerson: string;
  contactPhone: string;
  description: string;
}

interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  type: string;
  requirements: string;
  quota: number; // Simulated quota from Batch Config
}

interface CityOption {
  id: string;
  name: string;
  companies: Company[];
}

const StudentInternship = () => {
  // --- State to Simulate Process ---
  // 0: Apply (Filling Preferences)
  // 1: Waiting (Submitted, Waiting for Allocation)
  // 2: Success (Allocation Result)
  const [currentStep, setCurrentStep] = useState(0); 
  const [activeTab, setActiveTab] = useState('process');
  
  // Preference State
  const [preferences, setPreferences] = useState<(Company | null)[]>([null, null, null]);
  const [isCitySelectorOpen, setIsCitySelectorOpen] = useState(false);
  const [currentSelectingIndex, setCurrentSelectingIndex] = useState<number | null>(null);
  const [selectedCityId, setSelectedCityId] = useState<string>('');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('');

  // --- Mock Data (Synced with Admin Demo) ---
  const studentInfo = {
    name: '张伟',
    id: '20230101',
    major: '飞机机电设备维修',
    gpa: 3.8,
    english: 'CET-4',
    computer: 'NCRE-2',
  };

  const companies: Company[] = [
    {
      id: '1',
      name: '中国国际航空公司',
      city: '北京市',
      address: '顺义区天竺空港工业区',
      contactPerson: '王经理',
      contactPhone: '010-12345678',
      description: '国航机务工程部，负责国航机队的日常维护与定检工作。',
    },
    {
      id: '2',
      name: '东方航空技术有限公司',
      city: '上海市',
      address: '长宁区虹桥机场',
      contactPerson: '李主管',
      contactPhone: '021-87654321',
      description: '东航技术维修基地，国内领先的航空维修企业。',
    },
    {
      id: '3',
      name: '广州飞机维修工程有限公司 (GAMECO)',
      city: '广州市',
      address: '白云国际机场',
      contactPerson: '陈HR',
      contactPhone: '020-86123456',
      description: '亚洲最大的飞机维修公司之一，合资企业。',
    },
    {
      id: '4',
      name: '深圳航空有限责任公司',
      city: '深圳市',
      address: '宝安区宝安机场',
      contactPerson: '刘经理',
      contactPhone: '0755-87654321',
      description: '深航机务维修中心',
    },
    {
      id: '5',
      name: '厦门航空有限公司',
      city: '厦门市',
      address: '湖里区高崎机场',
      contactPerson: '陈主管',
      contactPhone: '0592-12345678',
      description: '厦航技术维修部',
    },
    {
      id: '6',
      name: '四川航空股份有限公司',
      city: '成都市',
      address: '双流区双流机场',
      contactPerson: '赵经理',
      contactPhone: '028-87654321',
      description: '川航机务工程部',
    },
  ];

  // City options grouped by city
  const cityOptions: CityOption[] = [
    {
      id: '1',
      name: '北京市',
      companies: companies.filter(c => c.city === '北京市'),
    },
    {
      id: '2',
      name: '上海市',
      companies: companies.filter(c => c.city === '上海市'),
    },
    {
      id: '3',
      name: '广州市',
      companies: companies.filter(c => c.city === '广州市'),
    },
    {
      id: '4',
      name: '深圳市',
      companies: companies.filter(c => c.city === '深圳市'),
    },
    {
      id: '5',
      name: '厦门市',
      companies: companies.filter(c => c.city === '厦门市'),
    },
    {
      id: '6',
      name: '成都市',
      companies: companies.filter(c => c.city === '成都市'),
    },
  ];

  const jobs: Job[] = [
    {
      id: '101',
      title: '机务维修实习生',
      companyId: '1',
      companyName: '中国国际航空公司',
      type: '一线维修',
      requirements: '飞机机电设备维修专业，英语CET-4以上，吃苦耐劳。',
      quota: 20,
    },
    {
      id: '102',
      title: '行政助理',
      companyId: '1',
      companyName: '中国国际航空公司',
      type: '行政管理',
      requirements: '熟练使用Office软件，沟通能力强。',
      quota: 5,
    },
    {
      id: '201',
      title: '航材管理助理',
      companyId: '2',
      companyName: '东方航空技术有限公司',
      type: '后勤保障',
      requirements: '细心负责，有一定的英语阅读能力。',
      quota: 10,
    },
    {
      id: '202',
      title: '定检维修实习生',
      companyId: '2',
      companyName: '东方航空技术有限公司',
      type: '一线维修',
      requirements: '机电/电子专业，动手能力强。',
      quota: 15,
    },
    {
      id: '301',
      title: '结构修理实习生',
      companyId: '3',
      companyName: 'GAMECO',
      type: '一线维修',
      requirements: '飞机结构修理专业优先。',
      quota: 8,
    },
  ];

  const [searchCity, setSearchCity] = useState('');

  // --- Handlers ---
  const handleOpenSelector = (index: number) => {
    setCurrentSelectingIndex(index);
    setSelectedCityId(''); // Reset selection inside modal
    setSelectedCompanyId('');
    setSearchCity(''); // Reset filters
    setIsCitySelectorOpen(true);
  };

  const handleConfirmSelection = () => {
    if (currentSelectingIndex !== null && selectedCompanyId) {
      const company = companies.find(c => c.id === selectedCompanyId) || null;
      const newPreferences = [...preferences];
      newPreferences[currentSelectingIndex] = company;
      setPreferences(newPreferences);
    }
    setIsCitySelectorOpen(false);
  };

  const handleSubmit = () => {
    if (!preferences[0]) {
      Modal.warning({ title: '提示', content: '请至少填写第一志愿！' });
      return;
    }
    Modal.confirm({
      title: '确认提交',
      content: '提交后将无法修改志愿，是否确认？',
      onOk: () => {
        setCurrentStep(1);
      }
    });
  };

  const nextStep = () => {
    if (currentStep < 2) setCurrentStep(currentStep + 1);
  };

  const resetStep = () => {
    setCurrentStep(0);
    setPreferences([null, null, null]);
  };

  // --- Renderers ---

  const renderApplyStep = () => (
    <div className="text-center py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">2023级校外实习志愿填报</h2>
        <p className="text-gray-500">请确认个人信息并选择心仪的企业岗位，系统将根据成绩与志愿优先级自动分配。</p>
      </div>
      
      <Card className="max-w-3xl mx-auto mb-8 bg-gray-50 border-gray-200 text-left">
        <Descriptions title="学生基本信息" column={3}>
          <Descriptions.Item label="姓名">{studentInfo.name}</Descriptions.Item>
          <Descriptions.Item label="学号">{studentInfo.id}</Descriptions.Item>
          <Descriptions.Item label="专业">{studentInfo.major}</Descriptions.Item>
          <Descriptions.Item label="GPA">{studentInfo.gpa}</Descriptions.Item>
          <Descriptions.Item label="英语">{studentInfo.english}</Descriptions.Item>
          <Descriptions.Item label="计算机">{studentInfo.computer}</Descriptions.Item>
        </Descriptions>
      </Card>

      <div className="max-w-3xl mx-auto mb-10 text-left">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600"/> 志愿选择
        </h3>
        <div className="space-y-4">
            {preferences.map((pref, index) => (
                <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                    <div className="w-24 font-bold text-gray-500 flex-shrink-0">
                        {index === 0 ? '第一志愿' : index === 1 ? '第二志愿' : '第三志愿'}
                        {index === 0 && <span className="text-red-500 ml-1">*</span>}
                    </div>
                    <div className="flex-1">
                        {pref ? (
                            <div>
                                <div className="font-bold text-lg text-gray-800">{pref.name}</div>
                                <div className="text-gray-600">
                                    <span className="font-medium mr-2">{pref.city}</span>
                                    <Tag>{pref.address}</Tag>
                                </div>
                            </div>
                        ) : (
                            <div className="text-gray-400 italic">未选择</div>
                        )}
                    </div>
                    <Button onClick={() => handleOpenSelector(index)}>
                        {pref ? '重新选择' : '选择城市'}
                    </Button>
                </div>
            ))}
        </div>
      </div>

      <Button type="primary" size="large" onClick={handleSubmit} className="w-48 h-12 text-lg">
        提交志愿申请
      </Button>
    </div>
  );

  const renderWaitingStep = () => (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 text-blue-600">
        <Clock className="w-10 h-10" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-4">志愿已提交，等待分配结果</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-8">
        系统正在根据自动分配规则进行匹配。
        <br/>
        预计将于 2025-05-20 公布最终分配结果。
      </p>
      
      <Card className="max-w-2xl mx-auto text-left bg-gray-50">
         <h4 className="font-bold mb-4 text-gray-700">已提交志愿：</h4>
         <div className="space-y-3">
             {preferences.map((p, i) => p && (
                 <div key={i} className="flex justify-between items-center border-b border-gray-200 pb-2 last:border-0">
                     <span className="text-gray-500">第 {i + 1} 志愿</span>
                     <span className="font-medium">{p.name} ({p.city})</span>
                 </div>
             ))}
         </div>
      </Card>

      <div className="mt-8">
        <Button onClick={nextStep}>模拟分配完成</Button>
      </div>
    </div>
  );

  const renderSuccessStep = () => {
      // Mock result: First preference or fallback
      const resultCompany = preferences[0] || companies[0];

      return (
        <div className="max-w-4xl mx-auto">
          <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-green-800 mb-2">恭喜你，分配成功！</h3>
            <p className="text-green-700 text-lg">
                你已被分配至 <span className="font-bold">{resultCompany.name}</span> 实习。
            </p>
          </div>

          <Card title="企业信息" bordered={false} className="shadow-sm mb-8">
              <Descriptions column={2}>
                  <Descriptions.Item label="企业名称"><span className="font-bold text-lg">{resultCompany.name}</span></Descriptions.Item>
                  <Descriptions.Item label="所在城市">{resultCompany.city}</Descriptions.Item>
                  <Descriptions.Item label="地址">{resultCompany.address}</Descriptions.Item>
                  <Descriptions.Item label="联系人">{resultCompany.contactPerson} ({resultCompany.contactPhone})</Descriptions.Item>
              </Descriptions>
          </Card>

          <div className="mt-8 text-center">
             <Button type="primary" size="large">下载报到通知单</Button>
          </div>
        </div>
      );
  };

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">校外实习管理</h1>
          <p className="text-gray-500 mt-1">志愿填报、分配结果查询</p>
        </div>
        <Button size="small" onClick={resetStep}>重置流程(演示用)</Button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <Steps
          current={currentStep}
          items={[
            { title: '志愿填报', subTitle: currentStep > 0 ? '已完成' : '进行中' },
            { title: '等待分配', subTitle: currentStep > 1 ? '已完成' : currentStep === 1 ? '排队中' : '等待中' },
            { title: '分配成功', subTitle: currentStep === 2 ? '已公示' : '等待中' },
          ]}
        />
      </div>

      {currentStep === 2 ? (
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab} 
          type="card"
          items={[
            { label: '分配结果', key: 'process', children: renderSuccessStep() },
            // Add Process Management / Weekly Reports tab later if needed
          ]}
        />
      ) : (
        <Card variant="borderless" className="shadow-sm rounded-xl min-h-[500px]">
          {currentStep === 0 && renderApplyStep()}
          {currentStep === 1 && renderWaitingStep()}
        </Card>
      )}

      {/* City and Company Selection Modal */}
      <Modal
        title="选择实习企业"
        open={isCitySelectorOpen}
        onOk={handleConfirmSelection}
        onCancel={() => setIsCitySelectorOpen(false)}
        width={800}
        okText="确认选择"
        cancelText="取消"
        okButtonProps={{ disabled: !selectedCompanyId }}
      >
          <div className="mb-4">
             <Input 
                prefix={<MapPin className="w-4 h-4 text-gray-400" />} 
                placeholder="筛选城市" 
                value={searchCity}
                onChange={e => setSearchCity(e.target.value)}
                allowClear
             />
          </div>

          <div className="max-h-[500px] overflow-y-auto">
            {cityOptions
                .filter(city => !searchCity || city.name.includes(searchCity))
                .map(city => (
                    <div key={city.id} className="mb-6">
                        <div className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-blue-600" />
                            {city.name}
                        </div>
                        <div className="space-y-3 pl-2">
                            {city.companies.map(company => (
                                <div 
                                    key={company.id} 
                                    className={`border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors ${selectedCompanyId === company.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
                                    onClick={() => setSelectedCompanyId(company.id)}
                                >
                                    <div className="flex justify-between items-center">
                                        <div className="font-bold text-gray-800">{company.name}</div>
                                        {selectedCompanyId === company.id && (
                                            <Tag color="blue">已选择</Tag>
                                        )}
                                    </div>
                                    <div className="mt-2 text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-gray-400" />
                                            {company.address}
                                        </div>
                                    </div>
                                    <div className="mt-2 text-xs text-gray-400">
                                        拟招聘人数：20 人
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                {cityOptions.filter(city => !searchCity || city.name.includes(searchCity)).length === 0 && (
                    <Empty description="未找到匹配的城市" className="py-8" />
                )}
          </div>
      </Modal>
    </div>
  );
};

export default StudentInternship;
