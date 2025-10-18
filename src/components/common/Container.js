import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin-right: auto;
  margin-left: auto;
  padding: 0 60px;

  @media only screen and (max-width: 1024px) {
    padding: 0 30px;
  }

  @media only screen and (max-width: 768px) {
    padding: 0 18px;
  }
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin: 0 -15px;
`;

export const Col = styled.div`
  position: relative;
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  flex: 0 0 ${(props) => props.span ? (100 / 12) * props.span : '100'}%;
  max-width: ${(props) => props.span ? (100 / 12) * props.span : '100'}%;

  @media only screen and (max-width: 768px) {
    flex: 0 0 100%;
    max-width: 100%;
  }
`;