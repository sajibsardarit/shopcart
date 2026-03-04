import { AlignLeft } from 'lucide-react'
import React from 'react'

const MobileMenu = () => {
  return (
    <button>
        <AlignLeft className='hover:text-dark md:hidden hover:cursor-pointer'/>
    </button>
  )
}

export default MobileMenu