'use client'
import Link from 'next/link'
import React from 'react'

export default function Services() {
    const data =
        [
  {
    "_id": "67125fa3c4a2b8e43a92b101",
    "name": "Samsung Galaxy A55",
    "img": "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-5g-1.jpg",
    "details": "Samsung Galaxy A55 features a 6.6-inch Super AMOLED display, Exynos 1480 chipset, 5000mAh battery, and a 50MP triple rear camera setup."
  },
  {
    "_id": "67125fa3c4a2b8e43a92b102",
    "name": "Xiaomi Redmi Note 13 Pro",
    "img": "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-13-pro-1.jpg",
    "details": "The Redmi Note 13 Pro offers a 6.67-inch AMOLED display, Snapdragon 7s Gen 2 processor, 200MP main camera, and 5100mAh battery with 67W fast charging."
  },
  {
    "_id": "67125fa3c4a2b8e43a92b103",
    "name": "Realme 12 Pro+",
    "img": "https://fdn2.gsmarena.com/vv/pics/realme/realme-12-pro-plus-1.jpg",
    "details": "Realme 12 Pro+ comes with a 6.7-inch curved OLED screen, Snapdragon 7s Gen 2 chipset, 64MP periscope camera, and 5000mAh battery with 67W fast charge."
  },
  {
    "_id": "67125fa3c4a2b8e43a92b104",
    "name": "Infinix Zero 30 5G",
    "img": "https://fdn2.gsmarena.com/vv/pics/infinix/infinix-zero-30-5g-1.jpg",
    "details": "Infinix Zero 30 5G features a 6.78-inch AMOLED display, Dimensity 8020 processor, 108MP camera, and a 5000mAh battery with 68W fast charging."
  },
  {
    "_id": "67125fa3c4a2b8e43a92b105",
    "name": "Vivo V30",
    "img": "https://fdn2.gsmarena.com/vv/pics/vivo/vivo-v30-1.jpg",
    "details": "Vivo V30 is powered by the Snapdragon 7 Gen 3, with a 6.78-inch AMOLED display, 50MP dual camera, and 5000mAh battery with 80W fast charging."
  }
]

    
     console.log(data);
  return (
    <div>
        <h1 className='mb-5'>Services page</h1>
        <div className='gap-6 grid grid-cols-3'>
            {
                data.map((d, index)=>{
                    return  (<div className='py-3 px-6 border rounded-xl ' key={index}>
                    <Link href={`/service/${d?._id}`}>
                    <h2>{d?.name}</h2>
                    </Link>
                </div>)
                })
            }
        </div>
    </div>
  )
}
