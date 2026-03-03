import { ShoppingCart } from 'lucide-react'
import React from 'react'

const CartIcon = () => {
  return (
    <div>
      <ShoppingCart className='w-5 h-5 hover:text-shop_light_green cursor-pointer hoverEffect'/>
    </div>
  )
}

export default CartIcon