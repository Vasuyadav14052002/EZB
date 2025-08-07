import React from 'react';
import { Table } from 'antd';
import { clientesData } from '../Data/clientesData';

const columns = [
    { title: 'Cliente', dataIndex: 'cliente', key: 'cliente' },
    { title: 'Services', dataIndex: 'services', key: 'services' },
    {
        title: 'Price',
        dataIndex: 'price',
        key: 'price',
        render: (value) => `$ ${value.toFixed(2)}`,
    },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Last Payment', dataIndex: 'lastPayment', key: 'lastPayment' },
];

const expandedRowRender = (record) => {
    if (!record.details) return null;

    return (
        <div className="p-7 bg-gray-100 rounded-md text-[14px] font-normal">
            {record.details.map((item, index) => (
                <div key={index} className="grid grid-cols-5 gap-4 py-2 border-t border-gray-200">
                    <div className="col-span-1">
                        {index === 0 ? 'Información del Cliente' : ''}
                    </div>
                    <div className="col-span-1">{item.service}</div>
                    <div className="col-span-1">$ {item.price.toFixed(2)}</div>
                    <div className="col-span-1">{item.status}</div>
                    <div className="col-span-1">{item.lastPayment}</div>
                </div>
            ))}
        </div>
    );
};

const ClientesPage = () => {
    return (
        <Table
            columns={columns}
            dataSource={clientesData}
            expandable={{ expandedRowRender }}
            pagination={false}
            bordered
        />
    );
};

export default ClientesPage;
