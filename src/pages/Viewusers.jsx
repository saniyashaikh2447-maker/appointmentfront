import React, { useEffect, useState } from 'react'
import api from '../api/api'

export default function Viewusers() {
  var [users, setUsers] = useState([])
  useEffect(() => {

    api.get("/users").then(result => {
      setUsers(result.data)
    })
  }, [])
  return (
    <div>
      <h1 className='text-center display-5'>All Users</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>User Id</th>
            <th>Username</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {
            users.map(u => {
              return <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.role}</td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}