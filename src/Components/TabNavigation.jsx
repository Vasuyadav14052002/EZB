import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from 'antd';

const tabs = [
    { id: 'clientes', label: 'Clientes', path: '/clientes' },
    { id: 'nuevo', label: 'Nuevo Cliente', path: '/clientes/nuevo' },
    { id: 'editar', label: 'Editar Cliente', path: '/clientes/editar' },
    { id: 'procesar', label: 'Procesar', path: '/clientes/procesar' },
];

const TabNavigation = React.memo(() => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    return (
        <div className="flex flex-wrap gap-2 pb-4 mb-4 border-b">
            {tabs.map((tab) => {
                const isActive = pathname === tab.path;
                return (
                    <Button
                        key={tab.id}
                        type={isActive ? 'primary' : 'default'}
                        onClick={() => navigate(tab.path)}
                        className={`px-4 py-1 rounded 
              ${isActive
                                ? 'bg-[rgb(0,140,255)] text-white border border-[rgb(0,140,255)]'
                                : 'bg-[rgb(153,204,255)] text-white border border-gray-300'} 
              hover:shadow-sm transition`}
                    >
                        {tab.label}
                    </Button>
                );
            })}
        </div>
    );
});

export default TabNavigation;
