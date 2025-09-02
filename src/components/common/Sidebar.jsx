import React, { useCallback, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navs } from '../../common/global'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const Sidebar = () => {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  // function to toggle sidebar open
  const handleToggleSidebar = () => {
    setSideBarOpen(!sideBarOpen)
  }

  return (
    <aside className='hidden shadow-md bg-base shadow-gray-100 md:h-screen md:flex md:flex-col md:items-center z-50' style={{
      width: sideBarOpen ? "240px" : "60px",
      transition: "all 400ms ease-in-out"
    }}>
      <div className='p-4 w-full h-fit flex items-center justify-start'>
        <Link to="/" className='text-medium-size font-f-family-1 flex-1'>
          {sideBarOpen ? "Quizza" : "Q"}
        </Link>
        <button type='button'>
          {sideBarOpen ? (
              <FiArrowLeft size={16} className='text-black bg-black/5 rounded-md cursor-pointer' onClick={handleToggleSidebar}/>
          ) : (
            <FiArrowRight className='text-black bg-black/5 rounded-md cursor-pointer' onClick={handleToggleSidebar}/>
          )}
        </button>
      </div>
      <nav className='w-full h-full p-3 pt-10 flex flex-col gap-2'>
        {navs.map(nav => (
          <NavLink
            key={nav.id}
            to={nav.path}
            className='text-small-size text-dark font-f-family-2 flex items-center rounded-md p-2 gap-2 cursor-pointer'
            style={({ isActive }) => ({
              backgroundColor: isActive && "#10b981",
              color: isActive && "#fff",
              justifyContent: sideBarOpen ? "flex-start" : "center"
              })}>{nav.icon}{sideBarOpen ? nav.title : ""}</NavLink>
        ))
        }
      </nav>
    </aside>
  )
}

export default Sidebar
