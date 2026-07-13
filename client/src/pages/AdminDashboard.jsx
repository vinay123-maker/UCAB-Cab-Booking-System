import { useEffect, useState } from "react";

import {
  getDashboard,
  getUsers,
  getDrivers,
  getBookings,
  deleteUser,
  deleteDriver,
  deleteBooking,
} from "../services/adminDashboardService";

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDrivers: 0,
    totalBookings: 0,
  });

  const [users, setUsers] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const dashboard = await getDashboard();
      setStats(dashboard.data);

      const userRes = await getUsers();
      setUsers(userRes.data.users);

      const driverRes = await getDrivers();
      setDrivers(driverRes.data.drivers);

      const bookingRes = await getBookings();
      setBookings(bookingRes.data.bookings);

    } catch (err) {

      alert("Unable to load admin dashboard");

    }

  };

  // ==========================
  // Delete User
  // ==========================
  const handleDeleteUser = async (id) => {

    if (!window.confirm("Delete this user?")) return;

    try {

      await deleteUser(id);

      alert("User Deleted Successfully");

      loadDashboard();

    } catch {

      alert("Unable to delete user");

    }

  };

  // ==========================
  // Delete Driver
  // ==========================
  const handleDeleteDriver = async (id) => {

    if (!window.confirm("Delete this driver?")) return;

    try {

      await deleteDriver(id);

      alert("Driver Deleted Successfully");

      loadDashboard();

    } catch {

      alert("Unable to delete driver");

    }

  };

  // ==========================
  // Delete Booking
  // ==========================
  const handleDeleteBooking = async (id) => {

    if (!window.confirm("Delete this booking?")) return;

    try {

      await deleteBooking(id);

      alert("Booking Deleted Successfully");

      loadDashboard();

    } catch {

      alert("Unable to delete booking");

    }

  };

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        🛠️ UCAB Admin Dashboard
      </h2>

      {/* Dashboard Cards */}

      <div className="row">

        <div className="col-md-4">

          <div className="card bg-primary text-white mb-3">

            <div className="card-body text-center">

              <h2>{stats.totalUsers}</h2>

              <h5>Total Users</h5>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card bg-success text-white mb-3">

            <div className="card-body text-center">

              <h2>{stats.totalDrivers}</h2>

              <h5>Total Drivers</h5>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card bg-warning mb-3">

            <div className="card-body text-center">

              <h2>{stats.totalBookings}</h2>

              <h5>Total Bookings</h5>

            </div>

          </div>

        </div>

      </div>

      <hr />

      {/* Users */}

      <h3>👤 Users</h3>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>Name</th>

            <th>Email</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user._id}>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteUser(user._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <hr />

      {/* Drivers */}

      <h3>🚖 Drivers</h3>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>Name</th>

            <th>Email</th>

            <th>Vehicle</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {drivers.map((driver) => (

            <tr key={driver._id}>

              <td>{driver.name}</td>

              <td>{driver.email}</td>

              <td>{driver.vehicleNumber}</td>

              <td>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteDriver(driver._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <hr />

      {/* Bookings */}

      <h3>📋 Bookings</h3>

      <table className="table table-bordered">

        <thead>

          <tr>

            <th>User</th>

            <th>Pickup</th>

            <th>Destination</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {bookings.map((booking) => (

            <tr key={booking._id}>

              <td>{booking.user?.name}</td>

              <td>{booking.pickup}</td>

              <td>{booking.destination}</td>

              <td>{booking.status}</td>

              <td>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteBooking(booking._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminDashboard;