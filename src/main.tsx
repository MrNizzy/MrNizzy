import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './i18n';
import { PerformanceTierProvider } from './performance/PerformanceTierContext';
import { ThemeProvider } from './theme/ThemeContext';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <PerformanceTierProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </PerformanceTierProvider>
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>,
);
