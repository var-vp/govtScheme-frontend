import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    background: #fff;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    color: #18216d;
    font-family: 'Open Sans', sans-serif;
  }

  a {
    text-decoration: none;
    outline: none;
    color: #2e186a;
  }

  *:focus {
    outline: none;
  }

  .ant-drawer-body {
    display: flex;
    flex-direction: column;
    padding: 1.25rem;
  }

  .ant-card { 
    background: #fff;
    border-radius: 8px;
    border: none;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  }
`;

export default GlobalStyle;