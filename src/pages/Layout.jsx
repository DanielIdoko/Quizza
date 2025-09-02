import React from 'react'
import Navbar from '../components/common/Navbar'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'

const Layout = () => {
  return (
    <div className='w-full flex justify-start'>
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Layout
