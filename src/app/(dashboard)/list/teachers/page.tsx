import Pagination from '@/components/pagination'
import Table from '@/components/Table'
import TableSearch from '@/components/TableSearch'
import { role, teachersData } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

type Teacher = {
    
    id: number;
    teacherId: string;
    name: string;   
    email: string;
    photo: string;
    phone: string;    
    subjects: string[];
    classes: string[];
    address: string;
    gender: string;
    dob: Date;
};  

const columns = [
    { header: 'Info', accessor: 'info' },
    { header: 'Teacher ID', accessor: 'teacherId', className: 'hidden md:table-cell' },
    { header: 'Subjects', accessor: 'subjects', className: 'hidden md:table-cell' },
    { header: 'Classes', accessor: 'classes', className: 'hidden md:table-cell' },
    { header: 'Email', accessor: 'email', className: 'hidden lg:table-cell' },
    { header: 'Gender', accessor: 'gender', className: 'hidden lg:table-cell' },
    { header: 'DOB', accessor: 'dob', className: 'hidden lg:table-cell' },
    { header: 'Address', accessor: 'address', className: 'hidden lg:table-cell' },    
    { header: 'Actions', accessor: 'action'},
]

export default function TeacherListPage() {

    const renderRow = ( item: Teacher ) => (
        <tr key={item.id} className='border-b border-gray-200 even:bg-slate-50 text-sm hover:bg-lamaPurpleLight'>
            <td className='flex items-center gap-4 p-4'>
                <Image
                    src={item.photo}
                    alt={item.name}
                    width={40}
                    height={40}
                    className='md:hidden xl:block w-10 h-10 rounded-full object-cover' />
                <div className='flex flex-col'>
                    <h3 className='font-semibold'>{item.name}</h3>
                    <p className='text-xs text-gray-500'>{item.phone}</p>
                </div>
            </td>
            <td className="hidden md:table-cell">{item.teacherId}</td>
            <td className="hidden md:table-cell">{item.subjects.join(",")}</td>
            <td className="hidden md:table-cell">{item.classes.join(",")}</td>
            <td className="hidden lg:table-cell">{item.email}</td>
            <td className="hidden lg:table-cell">{item.gender}</td>
            <td
                className={`hidden lg:table-cell ${
                new Date(item.dob).toDateString() === new Date().toDateString()
                ? "text-green-600 font-semibold"
                : ""
            }`}
            >
                {new Date(item.dob).toLocaleDateString("en-GB",{
                day:"numeric", month:"short", year:"numeric"
                })}
            </td>
            <td className='hidden lg:table-cell'>{item.address}</td>
            <td>
                <div className='flex items-center gap-2'>
                    <Link href={`/list/teachers/${item.id}`}>
                        <button className='w-7 h-7 flex items-center justify-center rounded-full bg-lamaSky'>
                            <Image src="/view.png" alt="view" width={16} height={16} />
                        </button>    
                    </Link>
                    { role === 'admin' && (
                        <button className='w-7 h-7 flex items-center justify-center rounded-full bg-lamaPurple'>
                        <Image src="/delete.png" alt="view" width={16} height={16} />
                        </button>
                    )} 
                </div>
            </td>
        </tr>
    ) 


    return (
        <div className='bg-white p-4 rounded-md flex-1 m-4 mt-0'>
          {/* TOP */}
            <div className='flex items-center justify-between'>
                <h1 className="hidden md:block text-lg font-semibold">All Teachers</h1>
                <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
                    <TableSearch />
                    <div className='flex items-center gap-4 self-end'>
                    <button className='w-8 h-8 flex  items-center justify-center rounded-full bg-lamaYellow'>
                        <Image src="/filter.png" alt="filter" width={20} height={20} />
                        </button> 
                    <button className='w-8 h-8 flex   items-center justify-center rounded-full bg-lamaYellow'>
                        <Image src="/sort.png" alt="filter" width={20} height={20} />
                        </button> 
                        {role === "admin" && (
                            <button className='w-8 h-8 flex  items-center justify-center rounded-full bg-lamaYellow'>
                                <Image src="/plus.png" alt="filter" width={20} height={20} />
                            </button>
                        )}        
                </div>
                </div>
            </div>
          {/*List  */}
           <Table columns = {columns} renderRow = {renderRow} data={teachersData} />
          {/* Pagination */}
           <Pagination />
        </div>
)
}
