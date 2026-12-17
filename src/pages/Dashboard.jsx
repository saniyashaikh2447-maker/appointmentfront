import React, { useEffect, useState } from 'react'
import './Dashboard.css'
import api from '../api/api'

export default function Dashboard() {
  var [acnt, setAcnt] = useState(0)
  var [ucnt, setUcnt] = useState(0)

  useEffect(() => {
    api.get("/appointments").then(result => {
      setAcnt(result.data.length)
    })

    api.get("/users").then(result => {
      setUcnt(result.data.length)
    })
  }, [])

  return (
    <div className='container'>
      <div className='cards'>
        <div className='card'>
          <h2>Appointments</h2>
          <h3>{acnt}</h3>
        </div>
        <div className='card'>
          <h2>Users</h2>
          <h3>{ucnt}</h3>
        </div>
      </div>
    </div>
  )
}