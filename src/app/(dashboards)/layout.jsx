import React from 'react'

export default function DashboardLayout({children}) {
  return (
    <div className='grid grid-cols-12'>
        <div className='col-span-3 border '>
            <ul>
                <li>user list</li>
                <li>user list</li>
                <li>user list</li>
            </ul>
        </div>
        <div className='col-span-9'>
            {children}
        </div>
    </div>
  )
}
