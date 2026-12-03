import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Demo4KPage from './Demo4KPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo4KPage />
  </StrictMode>
);
