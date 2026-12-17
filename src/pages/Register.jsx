
import React, { useState } from 'react'
import api from '../api/api'

export default function Register() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const user = {
      username: username,
      password: password,
      role: 'USER'
    }

    api.post('/users', user)
      .then(response => {

        alert('Registration Successful!')

        setUsername('')
        setPassword('')

      })
      .catch(error => {

        console.log('Registration Error:', error)
        console.log('Server Response:', error.response?.data)

        if (error.response?.status === 409) {
          alert('Username already exists. Please use another username.')
        }
        else if (error.response?.status === 400) {
          alert('Please check your registration details.')
        }
        else {
          alert('Registration failed. Please check Spring Boot server and API URL.')
        }

      })
  }

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <h1 className="text-center text-primary mb-4">
            Register Here
          </h1>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">

              <label className="form-label">
                Username
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter username"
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
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
                title="Password must contain 8 characters, uppercase, lowercase, number and special character."
              />

              <small className="text-danger">
                Minimum 8 characters, uppercase, lowercase,
                number and special character required.
              </small>

            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Register
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}
