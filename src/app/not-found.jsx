import Link from 'next/link'
import React from 'react'

export default function Error() {
  return (
    <div className='h-full w-full bg-red-400 '>
        <h1>Not Found 404</h1>
        <Link href={'/'}>Back to Home</Link>
    </div>
  )
}
