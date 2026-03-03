import Link from 'next/link'
import React from 'react'

const Logo = () => {
  return (
    <Link href={"/"}>
      <h2 className='font-extrabold text-2xl text-green-600 hover:text-red-600 hoverEffect'>SHOPCAR<span className='text-green-400 hover:text-red-400'>T</span></h2>
    </Link>
  )
}

export default Logo
