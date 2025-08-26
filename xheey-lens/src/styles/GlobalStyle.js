import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
  }

  body {
    line-height: 1.6;
    color: #333;
  }

  .app {
    min-height: 100vh;
  }
`;

export default GlobalStyle;
