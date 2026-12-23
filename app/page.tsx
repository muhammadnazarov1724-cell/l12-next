import Link from 'next/link'
import React from 'react'
import { data } from './data'

export default function page() {
  return (
    <div>
      <Link href='/'>Home</Link>
      <Link href='/About'>About</Link>
      
      {data.map((user) => {
        return <div key={user.id}>
          <p className='text-3xl cursor-pointer'>
            <Link href={`/ProductsById/${user.id}`}></Link>
            {user.name}</p>
        </div>
      })}

    </div>
  )
}
