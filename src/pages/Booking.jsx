import React, { useState } from 'react'
import api from '../api/api'
export default function Booking() {

    var [appdate, setAppdate] = useState('')
    var [apptime, setApptime] = useState('')
    var [complaints, setComplaints] = useState('')
    var [status, setStatus] = useState('Pending')
    const today = new Date().toISOString().split("T")[0];
    function handleSubmit(e) {
        e.preventDefault()
        var username = JSON.parse(localStorage.getItem("user")).username
        api.post("/appointments", { username, appdate, apptime, complaints, status }).then(result => {
            if (result != null) {
                alert("Appointment Booked,check my booking for status update")

            }
        }).catch(err => {

        })
    }
    return (
        <div className='container'>
            <h1 className='text-center display-5 text-primary'>Book An Appointment Here</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="appdate" className="form-label">Appointment Date</label>
                    <input type="date" min={today} className="form-control" id="appdate"
                        name="appdate" value={appdate}
                        onChange={(e) => setAppdate(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="apptime" className="form-label">Appointment Time</label>
                    <input type="time" className="form-control" id="apptime" name="apptime"
                     value={apptime}
                        onChange={(e) => setApptime(e.target.value)} required />
                    <input type="hidden" className="form-control" id="status" name="status" 
                    value={status}
                        onChange={(e) => setStatus(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="com" className="form-label">Complaints</label>
                    <textarea className="form-control" id="com" name="complaints" 
                    value={complaints}
                        onChange={(e) => setComplaints(e.target.value)} required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>


        </div>
    )

}