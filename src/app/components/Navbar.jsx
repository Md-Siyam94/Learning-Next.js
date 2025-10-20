
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function Navbar() {
    const pathname = usePathname()
    
    // console.log(pathname, pathname.includes('dashboard'));
    if(!pathname.includes('dashboard')){
        return (
            <div>
                <nav className="w-11/12 mx-auto ">
                    <ul className="grid grid-cols-3 gap-10 items-center  text-center">
                        <Link href={'/'}><li>Home</li></Link>
                        <Link href={"/service"}><li> Services</li></Link>
                        <Link href={'/about'}><li>About</li></Link>
                    </ul>
                </nav>
            </div>
        )
    }else{
        return <></>
    }

}
