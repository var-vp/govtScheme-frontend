import React from 'react';
import { Layout, Menu } from 'antd';
import styled from 'styled-components';
import { Container } from '../common/Container';

const { Header: AntHeader } = Layout;

const HeaderSection = styled(AntHeader)`
  background: #fff;
  padding: 0;
  position: fixed;
  width: 100%;
  z-index: 1;
  height: 70px;
  line-height: 70px;
  box-shadow: 0 1px 6px rgba(0,0,0,.05);
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  
  h1 {
    margin: 0;
    font-size: 22px;
    font-weight: 600;
    color: #18216d;
  }
`;

const Header = () => {
  return (
    <HeaderSection>
      <Container>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <LogoContainer>
            <h1>Government of India Welfare Schemes</h1>
          </LogoContainer>
          <Menu mode="horizontal" style={{ border: 'none' }}>
            <Menu.Item key="home">Home</Menu.Item>
            <Menu.Item key="schemes">All Schemes</Menu.Item>
            <Menu.Item key="about">About</Menu.Item>
            <Menu.Item key="contact">Contact</Menu.Item>
          </Menu>
        </div>
      </Container>
    </HeaderSection>
  );
};

export default Header;