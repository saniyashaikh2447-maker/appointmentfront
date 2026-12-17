
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function AdminLayout() {

  function logout() {
    localStorage.removeItem("user")
    window.location = "/"
  }

  return (
    <div className='mycontainer'>

      <div className='sidebar'>
        <ul>

          <li>
            <Link to="/admin/dashboard">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/admin/manageappoint">
              Manage Appointments
            </Link>
          </li>

          <li>
            <Link to="/admin/viewuser">
              View Users
            </Link>
          </li>

          <li>
            <Link to="/" onClick={logout}>
              Logout
            </Link>
          </li>

        </ul>
      </div>

      <div className='main'>

        <div className='header'>
          Welcome to Admin panel
        </div>

        <div className='childcontainer'>
          <Outlet />
        </div>

      </div>

    </div>
  )
}
