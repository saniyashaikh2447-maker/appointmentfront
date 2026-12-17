import React, { useEffect, useState } from 'react'
import api from '../api/api'

export default function ManageAppointments() {
  var [apps, setApps] = useState([])

  function getdata() {
    api.get("/appointments").then(result => {
      setApps(result.data)
      console.log(result.data)
    })
  }
  useEffect(() => {
    getdata()
  }, [])

  function changestatus(a, sta) {

    try {
      a.status = sta
      api.put("/appointments/" + a.appid, a).then(result => {
        console.log("Inside put=" + result.data)
        getdata()
      })

    }
    catch (err) {
      console.log(err)
    }
  }
  return (
    <div className='container'>
      <h1 className='text-center display-5'> Appointments</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Appointment Id</th>
            <th>Username</th>
            <th>Date</th>
            <th>Time</th>
            <th>Complaints</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            apps.map(a => {
              return <tr key={a.appid}>
                <td>{a.appid}</td>
                <td>{a.username}</td>
                <td>{a.appdate}</td>
                <td>{a.apptime}</td>
                <td>{a.complaints}</td>
                <td>{a.status}</td>
                <td>
                  <button type='button' className='btn btn-success' onClick={(e) => changestatus(a, 'Confirm')}>Confirm</button>
                  <button type='button' className='btn btn-danger ms-1' onClick={(e) => changestatus(a, 'Cancel')}>Cancel</button>
                  <button type='button' className='btn btn-primary ms-1' onClick={(e) => changestatus(a, 'Complete')}>Complete</button>
                </td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}