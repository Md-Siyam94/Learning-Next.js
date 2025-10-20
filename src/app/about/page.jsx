'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function About() {
    // conditional routing
    const router = useRouter();
    const logedIn = false;
    const handleNavigation =()=>{
        if(logedIn){
            router.push('/about/details')
        }else{
            router.push('/')
        }
    }
    return (
        <div >
            <h1>This is about page</h1>
            <p><button className='py-2 px-6 border rounded-full'> <Link href={'/about/details'}>Details page </Link></button></p>
            {/* conditional routing */}
            <button className='py-2 px-6 border rounded-full' onClick={handleNavigation} type='button'>details page</button>
        </div>
    )
}
