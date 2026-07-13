import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerDriver } from "../services/driverAuthService";

function DriverRegister() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    licenseNumber: "",
    vehicleNumber: "",
    cabType: "Mini",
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

      const response = await registerDriver(formData);

      alert(response.data.message);

      navigate("/driver-login");

    } catch (err) {

      alert(err.response?.data?.message || "Registration Failed");

    }

  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              🚖 Driver Registration
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                className="form-control mb-3"
                placeholder="Driver Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                type="email"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                placeholder="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                placeholder="License Number"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                required
              />

              <input
                className="form-control mb-3"
                placeholder="Vehicle Number"
                name="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={handleChange}
                required
              />

              <select
                className="form-select mb-3"
                name="cabType"
                value={formData.cabType}
                onChange={handleChange}
              >
                <option>Mini</option>
                <option>Sedan</option>
                <option>SUV</option>
                <option>Luxury</option>
              </select>

              <input
                className="form-control mb-3"
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                className="btn btn-primary w-100"
                type="submit"
              >
                Register Driver
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DriverRegister;