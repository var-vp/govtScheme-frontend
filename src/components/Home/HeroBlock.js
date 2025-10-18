import React from 'react';
import styled from 'styled-components';
import { Button } from 'antd';
import { Container, Row, Col } from '../common/Container';

const HeroSection = styled.section`
  padding: 120px 0;
  position: relative;
  background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('/img3.jpeg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const Content = styled.div`
  padding: 60px 0;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
  color: #ffffff;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  font-size: 20px;
  line-height: 1.7;
  margin-bottom: 32px;
  color: #ffffff;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
`;

const HeroBlock = ({ onFindSchemes }) => {
  return (
    <HeroSection>
      <Container>
        <Content>
          <Title>Government Scheme Recommendation System</Title>
          <Subtitle>
            Discover various government schemes and programs designed to support citizens
            across different categories including farmers, students, entrepreneurs, and more.
          </Subtitle>
          <Button 
            type="primary" 
            size="large"
            onClick={onFindSchemes}
            style={{ 
              height: '48px', 
              fontSize: '16px', 
              padding: '0 32px',
              background: '#41A67E',
              borderColor: '#41A67E',
              boxShadow: '0 4px 12px rgba(65, 166, 126, 0.3)'
            }}
          >
            Find Eligible Schemes
          </Button>
        </Content>
      </Container>
    </HeroSection>
  );
};

export default HeroBlock;