import React from 'react'
import Navbar from '../components/common/Navbar'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import BottomNavigation from '../components/common/BottomNavigation'

const Layout = () => {
  return (
    <div className='w-full'>
      <div className='w-full flex justify-start gap-2'>
        <Sidebar />
        <Outlet />
      </div>
      <BottomNavigation />
    </div>
  )
}

export default Layout
