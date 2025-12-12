// src/main.tsx (o index.tsx)
import 'antd/dist/reset.css'; // Antd v5: reset.css
// luego el resto de imports
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
