"use client";
import Image from 'next/image';
import React from 'react';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  {
    name: 'Jan',
    income: 4000,
    expenses: 1400,    
  },
  {
    name: 'Feb',
    income: 3000,
    expenses: 1398,    
  },
  {
    name: 'Mar',
    income: 2000,
    expenses: 1800,    
  },
  {
    name: 'Apr',
    income: 2780,
    expenses: 3908,    
  },
  {
    name: 'May',
    income: 1890,
    expenses: 1000,    
  },
  {
    name: 'Jun',
    income: 2390,
    expenses: 2800,    
  },
  {
    name: 'Jul',
    income: 3490,
    expenses: 1300,    
    },
  {
    name: 'Aug',
    income: 2000,
    expenses: 2400,    
  },
  {
    name: 'Sep',
    income: 2780,
    expenses: 2008,    
  },
  {
    name: 'Oct',
    income: 1890,
    expenses: 4800,    
  },
  {
    name: 'Nov',
    income: 2390,
    expenses: 2100,    
  },
  {
    name: 'Dec',
    income: 3490,
    expenses: 2300,    
  },
];

export default function FinanceChart() {
    return (
        <div className='bg-white rounded-xl w-full h-full py-4'>           
            <div className='flex justify-between items-center'>
                <h1 className='text-lg font-semibold items-center'>Finance</h1>
                <Image src="/moreDark.png" alt="" width={20} height={20} />
            </div>
            <ResponsiveContainer width="100%" height="90%">
      <LineChart
        width={500}
        height={300}
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke='' />
        <XAxis dataKey="name" axisLine={false} tick={{fill:"#d1d5db"}} tickLine={false} tickMargin={10}/>
        <YAxis axisLine={false} tick={{fill:"#d1d5db"}} tickLine={false} tickMargin={10} />
        <Tooltip />
        <Legend align='center' verticalAlign='top' wrapperStyle={{paddingTop:"10px", paddingBottom: "30px"}} />
       
                    <Line type="monotone" dataKey="expenses" stroke="#CFCEFF" strokeWidth={5} />
                     <Line type="monotone" dataKey="income" stroke="#C3EBFA" strokeWidth={5} />
      </LineChart>
    </ResponsiveContainer>

        </div>
    );
};
