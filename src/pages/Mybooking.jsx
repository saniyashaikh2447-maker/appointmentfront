import React, { useEffect, useState } from 'react'
import api from '../api/api'

export default function Mybooking() {
    var [apps, setApps] = useState([])
    var username = JSON.parse(localStorage.getItem("user")).username

    useEffect(() => {
        api.get("/userappointments/" + username).then(result => {
            setApps(result.data)
            console.log(result.data)
        })
    })
    return (
        <div className='container'>
            <h1 className='text-center display-5'>Your Appointments</h1>
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>Appointment Id</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Complaints</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        apps.map(a => {
                            return <tr key={a.appid}>
                                <td>{a.appid}</td>
                                <td>{a.appdate}</td>
                                <td>{a.apptime}</td>
                                <td>{a.complaints}</td>
                                <td>{a.status}</td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}