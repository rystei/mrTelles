import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import PrivacyPolicy from './components/PrivacyPolicy';
import './styles/global.css';

const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
const pathname = window.location.pathname;
const pathWithinBase = basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
  ? pathname.slice(basePath.length)
  : pathname;
const normalizedPath = pathWithinBase.replace(/\/+$/, '') || '/';
const page = normalizedPath === '/politica-de-privacidade' ? <PrivacyPolicy /> : <App />;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>{page}</React.StrictMode>,
);
