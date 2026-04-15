import React from 'react';
import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import CcarTermsSidebar from '../components/CcarTermsSidebar';

const { Content } = Layout;

const CcarTermsLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <CcarTermsSidebar />
      <Layout style={{ flex: 1 }}>
        <Content style={{ padding: '24px' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default CcarTermsLayout;