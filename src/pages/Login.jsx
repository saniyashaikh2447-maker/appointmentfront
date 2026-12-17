
import React, { useState } from 'react'
import api from '../api/api'

export default function Login() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    api.post("/login", { username, password })
      .then(result => {

        if (result.data != null) {

          alert("Login Successfully")

          console.log(result.data)

          localStorage.setItem(
            "user",
            JSON.stringify(result.data)
          )

          if (result.data.role === 'USER') {
            window.location.href = "/user/udash"
          }
          else if (result.data.role === 'ADMIN') {
            window.location.href = "/admin/dashboard"
          }

        }

      })
      .catch(err => {
        console.log(err)
        alert("Invalid Username or Password")
      })
  }

  return (
    <div className="container mt-5">

      <h1 className="text-center display-5 text-primary">
        Login Here
      </h1>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">
            Username
          </label>

          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Password
          </label>

          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Login
        </button>

      </form>
    </div>
  )
}
