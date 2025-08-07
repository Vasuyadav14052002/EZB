import React from 'react';
import { Card } from 'antd';
import TabNavigation from '../Components/TabNavigation';
import TabContentOutlet from '../Components/TabContentOutlet';

const MainLayout = () => {
    return (
        <div className="p-6">
            <h1 className="inline-block p-3 my-2 text-sm text-white rounded bg-[rgb(0,140,255)]">
                Clientes
            </h1>
            <Card className="shadow-md">
                <TabNavigation />
                <TabContentOutlet />
            </Card>
        </div>
    );
};

export default MainLayout;
