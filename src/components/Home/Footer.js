import React from 'react';
import styled from 'styled-components';
import { Layout } from 'antd';
import { Container, Row, Col } from '../common/Container';
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  YoutubeOutlined
} from '@ant-design/icons';

const { Footer: AntFooter } = Layout;

const FooterSection = styled(AntFooter)`
  background: #f8f9ff;
  padding: 60px 0 30px;
`;

const Title = styled.h4`
  font-size: 18px;
  margin-bottom: 16px;
  color: #18216d;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;
  
  a {
    color: #18216d;
    font-size: 20px;
    transition: color 0.3s;
    
    &:hover {
      color: #2e186a;
    }
  }
`;

const Footer = () => {
  return (
    <FooterSection>
      <Container>
        <Row>
          <Col span={8}>
            <Title>About GovSchemes</Title>
            <p>Connecting citizens with government welfare schemes and programs for a better tomorrow.</p>
          </Col>
          <Col span={8}>
            <Title>Contact Us</Title>
            <p>Email: info@govschemes.example</p>
            <p>Phone: +91 11 2345 6789</p>
            <p>Address: New Delhi, India</p>
          </Col>
          <Col span={8}>
            <Title>Follow Us</Title>
            <SocialIcons>
              <a href="https://www.facebook.com/mygovindia" target="_blank" rel="noopener noreferrer" aria-label="facebook"><FacebookOutlined /></a>
              <a href="https://twitter.com/MyGovIndia" target="_blank" rel="noopener noreferrer" aria-label="twitter"><TwitterOutlined /></a>
              <a href="https://www.instagram.com/indian_schemes/" target="_blank" rel="noopener noreferrer" aria-label="instagram"><InstagramOutlined /></a>
              <a href="https://www.youtube.com/user/MyGovIndia" target="_blank" rel="noopener noreferrer" aria-label="youtube"><YoutubeOutlined /></a>
            </SocialIcons>
          </Col>
        </Row>
        <Row style={{ marginTop: 40, textAlign: 'center' }}>
          <Col span={24}>
            <p style={{ color: '#666' }}>© {new Date().getFullYear()} GovSchemes. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </FooterSection>
  );
};

export default Footer;
