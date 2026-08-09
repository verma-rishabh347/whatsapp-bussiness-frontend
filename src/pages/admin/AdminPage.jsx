import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../../components/admin/sidebar/AdminSidebar'
import AdminNavbar from '../../components/admin/navbar/AdminNavbar'

const AdminPage = () => {
  return (
    <div className='flex'>

        <AdminSidebar/>

        <div className='w-full'>
          <AdminNavbar/>
                  <Outlet/>
        </div>





    </div>
  )
}

export default AdminPage