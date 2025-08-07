import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

const TabContentOutlet = () => {
    return (
        <Suspense fallback={<div className="p-4">Loading tab content...</div>}>
            <Outlet />
        </Suspense>
    );
};

export default TabContentOutlet;
