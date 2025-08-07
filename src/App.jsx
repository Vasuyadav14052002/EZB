import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'antd/dist/reset.css';
import './index.css';

const MainLayout = lazy(() => import('./Layout/MainLayout'));
const ClientesPage = lazy(() => import('./Pages/ClientsPage'));
const NewClientPage = lazy(() => import('./Pages/NewClientPage'));
const EditClientPage = lazy(() => import('./Pages/EditClientPage'));
const ProcessClientPage = lazy(() => import('./Pages/ProcessClientPage'));

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white font-quicksand text-[rgb(52,49,76)] text-sm">
        <Suspense fallback={<div className="p-4">Loading app...</div>}>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Navigate to="/clientes" replace />} />
              <Route path="clientes" element={<ClientesPage />} />
              <Route path="clientes/nuevo" element={<NewClientPage />} />
              <Route path="clientes/editar" element={<EditClientPage />} />
              <Route path="clientes/procesar" element={<ProcessClientPage />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;
