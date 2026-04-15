import React from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import TeacherSidebar from '../components/TeacherSidebar';

const { Content } = Layout;

const TeacherLayout: React.FC = () => {
  return (
    <Layout className="min-h-screen">
      <TeacherSidebar />
      <Layout className="ml-64">
        <Content className="bg-gray-50 min-h-screen">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default TeacherLayout;
