import React from 'react'

export default function ServiceCard({params}) {
    const id = params?.id
  return (
    <div>
        <h1>ServiceCard</h1>
        <p>Id: {id}</p>
    </div>
  )
}
