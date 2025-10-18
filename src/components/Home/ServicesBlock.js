import React from 'react';
import styled from 'styled-components';
import { Card } from 'antd';
import { Container, Row, Col } from '../common/Container';
import {
  BankOutlined,
  BookOutlined,
  RocketOutlined
} from '@ant-design/icons';

const ServiceSection = styled.section`
  padding: 80px 0;
  background: #fff;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 36px;
  text-align: center;
  margin-bottom: 48px;
  color: #05339C;
`;

const IconWrapper = styled.div`
  font-size: 32px;
  color: #41A67E;
  margin-bottom: 16px;
`;

const StyledCard = styled(Card)`
  height: 100%;
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  h3 {
    color: #1055C9;
    font-size: 22px;
    margin-bottom: 16px;
  }

  .content {
    color: #333;
    font-size: 16px;
    line-height: 1.6;
  }

  .example {
    color: #41A67E;
    margin-top: 16px;
    font-size: 14px;
    padding: 8px;
    border-radius: 6px;
    background: rgba(65, 166, 126, 0.1);
  }
`;

const services = [
  {
    icon: <BankOutlined />,
    title: "Social Welfare and Inclusion",
    content: "Improving quality of life through financial assistance, education, healthcare, and basic services.",
    example: "Pradhan Mantri Jan Dhan Yojana - Financial inclusion and banking services."
  },
  {
    icon: <RocketOutlined />,
    title: "Economic Development",
    content: "Boosting growth through entrepreneurship, skill development, and financial incentives.",
    example: "Startup India Scheme - Funding, mentoring, and tax benefits for new businesses."
  },
  {
    icon: <BookOutlined />,
    title: "Education Enhancement",
    content: "Enhancing literacy, higher education, and vocational skills for workforce competitiveness.",
    example: "PM Scholarship Scheme - Focus on education and employable skills."
  }
];

const ServicesBlock = () => {
  return (
    <ServiceSection>
      <Container>
        <Title>Our Objectives</Title>
        <Row justify="center" align="center" style={{ gap: '24px' }}>
          {services.map((service, index) => (
            <Col key={index} style={{ flex: '0 1 350px', maxWidth: '350px', margin: '0 auto' }}>
              <StyledCard>
                <IconWrapper>{service.icon}</IconWrapper>
                <h3>{service.title}</h3>
                <p className="content">{service.content}</p>
                <p className="example">
                  <strong>Example:</strong><br />{service.example}
                </p>
              </StyledCard>
            </Col>
          ))}
        </Row>
      </Container>
    </ServiceSection>
  );
};

export default ServicesBlock;