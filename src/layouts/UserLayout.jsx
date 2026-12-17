
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function GuestLayout() {

  return (
    <div>

      <nav style={{
        backgroundColor: '#0d6efd',
        padding: '15px 25px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>

        <Link
          to="/"
          style={{
            color: 'white',
            fontSize: '22px',
            fontWeight: 'bold',
            textDecoration: 'none'
          }}
        >
          Appointment Booking System
        </Link>

        <div style={{
          display: 'flex',
          gap: '25px',
          alignItems: 'center'
        }}>

          <Link to="/" style={linkStyle}>Home</Link>

          <Link to="/reg" style={linkStyle}>Register</Link>

          <Link to="/log" style={linkStyle}>Login</Link>

        </div>

      </nav>

      <Outlet />

    </div>
  )
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '17px',
  fontWeight: 'bold'
}
