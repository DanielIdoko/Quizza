import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <aside className='hidden md:w-60 md:bg-amber-500 md:h-full'>
      <div>
          <Link to="/" className=''>
          Quizza
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
