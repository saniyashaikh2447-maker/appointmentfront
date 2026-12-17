import { BrowserRouter, Route, Routes } from 'react-router-dom';

import GuestLayout from './layouts/GuestLayout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';

import UserLayout from './layouts/UserLayout';
import Userdashboard from './pages/Userdashboard';
import Booking from './pages/Booking';
import Mybooking from './pages/Mybooking';

import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';
import Viewusers from './pages/Viewusers';
import ManageAppointments from './pages/ManageAppointments';

import ProtectedRoute from './auth/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<GuestLayout />}>
          <Route index element={<Home />} />
          <Route path="reg" element={<Register />} />
          <Route path="log" element={<Login />} />
        </Route>

        <Route
          path="/user"
          element={
            <ProtectedRoute role="USER">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="udash" element={<Userdashboard />} />
          <Route path="booking" element={<Booking />} />
          <Route path="mybook" element={<Mybooking />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="manageappoint" element={<ManageAppointments />} />
          <Route path="viewuser" element={<Viewusers />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;