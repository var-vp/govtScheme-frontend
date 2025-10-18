import React from "react";
import styled from "styled-components";
import { Tag } from "antd";

const SchemeCard = styled.article`
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 24px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  }
`;

const SchemeHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h3 {
    margin: 0;
    color: #05339C;
    font-size: 24px;
  }
`;

const SchemeDescription = styled.p`
  color: #444;
  font-size: 16px;
  line-height: 1.6;
  margin: 16px 0;
`;

const DetailsList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 16px 0;
  padding: 16px;
  background: rgba(65, 166, 126, 0.1);
  border-radius: 8px;
`;

const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  label {
    font-weight: 500;
    color: #1055C9;
    font-size: 14px;
  }

  span {
    color: #333;
  }
`;

const Benefits = styled.div`
  margin: 16px 0;
  padding: 16px;
  background: rgba(5, 51, 156, 0.1);
  border-radius: 8px;

  h4 {
    color: #05339C;
    margin: 0 0 8px 0;
  }

  p {
    margin: 0;
    color: #333;
  }
`;

const SchemeFooter = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
`;

const ApplyButton = styled.a`
  background: #41A67E;
  color: white;
  padding: 10px 24px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    background: #3a9671;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(65, 166, 126, 0.3);
  }
`;

function SchemeList({ schemes }) {
  if (!schemes.length) return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h3 style={{ color: '#05339C' }}>No matching schemes found</h3>
      <p style={{ color: '#666' }}>Try adjusting your criteria to find more schemes.</p>
    </div>
  );

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      {schemes.map((scheme, index) => (
        <SchemeCard key={index}>
          <SchemeHeader>
            <h3>{scheme.name}</h3>
            <Tag color="#41A67E">{scheme.category}</Tag>
          </SchemeHeader>

          <SchemeDescription>{scheme.description}</SchemeDescription>

          <DetailsList>
            <DetailItem>
              <label>Age Requirement</label>
              <span>
                {scheme.age_min} - {scheme.age_max || 'No upper limit'}
              </span>
            </DetailItem>

            <DetailItem>
              <label>Income Limit</label>
              <span>
                {scheme.income_limit ? `₹${scheme.income_limit.toLocaleString('en-IN')}` : 'No limit'} ({scheme.income_type})
              </span>
            </DetailItem>

            <DetailItem>
              <label>Duration</label>
              <span>{scheme.duration}</span>
            </DetailItem>

            <DetailItem>
              <label>Eligible Gender</label>
              <span>{scheme.gender.join(', ')}</span>
            </DetailItem>

            <DetailItem>
              <label>Education Required</label>
              <span>{scheme.educational_qualification.join(', ')}</span>
            </DetailItem>

            <DetailItem>
              <label>Employment Type</label>
              <span>{scheme.employment_type.join(', ')}</span>
            </DetailItem>

            <DetailItem>
              <label>Available In</label>
              <span>{scheme.state}</span>
            </DetailItem>

            <DetailItem>
              <label>Marital Status</label>
              <span>{scheme.marital_status.join(', ')}</span>
            </DetailItem>
          </DetailsList>

          <Benefits>
            <h4>Benefits</h4>
            <p>{scheme.benefits}</p>
          </Benefits>

          <div style={{ margin: '16px 0' }}>
            <h4 style={{ color: '#1055C9', marginBottom: '8px' }}>Eligibility Criteria</h4>
            <p>{scheme.eligibility_criteria}</p>
          </div>

          <SchemeFooter>
            <div>
              <div style={{ marginBottom: '4px' }}>
                <strong>Contact:</strong> {scheme.contact}
              </div>
              <div style={{ color: '#666', fontSize: '14px' }}>
                Last Updated: {scheme.last_updated}
              </div>
            </div>

            {scheme.apply_link && (
              <ApplyButton
                href={scheme.apply_link}
                target="_blank"
                rel="noreferrer"
              >
                Apply Now
              </ApplyButton>
            )}
          </SchemeFooter>
        </SchemeCard>
      ))}
    </div>
  );
}

export default SchemeList;
