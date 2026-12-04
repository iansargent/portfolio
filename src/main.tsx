import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import App from './App';

document.documentElement.style.setProperty(
  '--vdc-outline-image',
  `url("${import.meta.env.BASE_URL}images/decorative/vt_outline.png")`,
);

const theme = createTheme({
  primaryColor: 'navy',
  fontFamily: '"DM Sans", sans-serif',
  headings: { fontFamily: '"Playfair Display", Georgia, serif' },
  colors: {
    navy: [
      '#e8eaf3', '#c8cce0', '#a4acd0', '#808cbd', '#5b6cad',
      '#3b4f9a', '#253d86', '#162d72', '#0b205e', '#000080'
    ],
    tomato: [
      '#fff0ed', '#ffddd6', '#ffc4b8', '#ffa28f', '#ff8068',
      '#ff6347', '#ed4e34', '#d83d26', '#b82d1b', '#941f12'
    ]
  },
  defaultRadius: 'md',
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <HashRouter>
        <App />
      </HashRouter>
    </MantineProvider>
  </React.StrictMode>
);
