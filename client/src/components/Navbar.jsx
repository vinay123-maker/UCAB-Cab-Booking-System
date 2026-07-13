import { Link, useNavigate } from "react-router-dom";
import { logoutUser, getToken } from "../services/authService";
import { getDriverToken, logoutDriver } from "../services/driverAuthService";
import { getAdminToken, adminLogout } from "../services/adminService";

function Navbar() {
  const navigate = useNavigate();

  const userToken = getToken();
  const driverToken = getDriverToken();
  const adminToken = getAdminToken();

  const logout = () => {
    if (userToken) {
      logoutUser();
      navigate("/login");
      return;
    }

    if (driverToken) {
      logoutDriver();
      navigate("/driver-login");
      return;
    }

    if (adminToken) {
      adminLogout();
      navigate("/admin-login");
      return;
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow"
      style={{
        background: "#0f172a",
        padding: "15px 0",
      }}
    >
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-2 text-warning" to="/">
          🚖 UCAB
        </Link>

        {/* Navbar Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div
          className="collapse navbar-collapse justify-content-between"
          id="navbarContent"
        >

          {/* Center Home */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link
                className="btn btn-outline-light rounded-pill px-4"
                to="/"
              >
                🏠 Home
              </Link>
            </li>
          </ul>

          {/* Right Buttons */}
          <div className="d-flex flex-wrap gap-2">

            {!userToken && !driverToken && !adminToken && (
              <>
                <Link className="btn btn-light rounded-pill" to="/login">
                  👤 User Login
                </Link>

                <Link className="btn btn-warning rounded-pill" to="/register">
                  User Register
                </Link>

                <Link className="btn btn-secondary rounded-pill" to="/driver-login">
                  🚖 Driver Login
                </Link>

                <Link className="btn btn-info rounded-pill" to="/driver-register">
                  Driver Register
                </Link>

                <Link className="btn btn-danger rounded-pill" to="/admin-login">
                  🛠 Admin Login
                </Link>
              </>
            )}

            {userToken && (
              <>
                <Link className="btn btn-primary rounded-pill" to="/book-ride">
                  🚖 Book Ride
                </Link>

                <Link className="btn btn-info rounded-pill" to="/my-bookings">
                  📋 My Bookings
                </Link>

                <Link className="btn btn-success rounded-pill" to="/dashboard">
                  📊 Dashboard
                </Link>

                <button
                  className="btn btn-danger rounded-pill"
                  onClick={logout}
                >
                  🚪 Logout
                </button>
              </>
            )}

            {driverToken && (
              <>
                <Link
                  className="btn btn-secondary rounded-pill"
                  to="/driver-dashboard"
                >
                  🚖 Driver Dashboard
                </Link>

                <button
                  className="btn btn-danger rounded-pill"
                  onClick={logout}
                >
                  🚪 Logout
                </button>
              </>
            )}

            {adminToken && (
              <>
                <Link
                  className="btn btn-dark rounded-pill"
                  to="/admin-dashboard"
                >
                  🛠 Admin Dashboard
                </Link>

                <button
                  className="btn btn-danger rounded-pill"
                  onClick={logout}
                >
                  🚪 Logout
                </button>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;