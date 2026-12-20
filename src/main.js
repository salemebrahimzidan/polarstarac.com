import { jsx as _jsx } from "react/jsx-runtime";
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './app/App.tsx';
const root = document.getElementById('root');
const app = (_jsx(StrictMode, { children: _jsx(App, {}) }));
if (root.hasChildNodes())
    hydrateRoot(root, app);
else
    createRoot(root).render(app);
