import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/forms.css";
import {
  loginDriver,
  saveDriverLogin,
} from "../services/driverAuthService";

function DriverLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await loginDriver(formData);

      saveDriverLogin(response.data);

      alert("Driver Login Successful");

      navigate("/driver-dashboard");

    } catch (err) {

      alert(err.response?.data?.message || "Login Failed");

    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              🚖 Driver Login
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label>Email</label>

                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label>Password</label>

                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

              </div>

              <button
                className="btn btn-primary w-100"
                type="submit"
              >
                Login as Driver
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DriverLogin;