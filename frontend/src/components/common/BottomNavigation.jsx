import React, { useCallback, useState } from 'react'
import { navs } from '../../common/global'
import { NavLink } from 'react-router-dom'



const BottomNavigation = () => {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  // function to toggle sidebar open
  const handleToggleSidebar = useCallback(() => {
    setSideBarOpen(!sideBarOpen)
  }, [sideBarOpen])

  return (
    <nav className='w-full md:hidden h-13 bg-gray-100 fixed bottom-0 flex items-center justify-center gap-20 z-50'>
      {navs.map(nav => (
        <NavLink
          to={nav.path}
          key={nav.id}
          className="text-small-size font-f-family-2 flex flex-col items-center"
          style={({ isActive }) => ({
            color: isActive ? "#10b981" : "#151515",
            fontWeight: isActive && "bold"
          })}>
          {nav.icon}
          {nav.title}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNavigation
