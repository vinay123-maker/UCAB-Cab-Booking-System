import { useState } from "react";
import { createBooking } from "../services/bookingService";
import cabs from "../data/cabs";
import CabCard from "../components/CabCard";

function BookRide() {
  const [booking, setBooking] = useState({
    pickup: "",
    destination: "",
    cabType: "Mini",
    fare: 200,
  });

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleCabSelect = (cab) => {
    setBooking({
      ...booking,
      cabType: cab.type,
      fare: cab.price,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await createBooking(booking);

      alert(response.data.message);

      setBooking({
        pickup: "",
        destination: "",
        cabType: "Mini",
        fare: 200,
      });

    } catch (error) {
      alert(error.response?.data?.message || "Booking Failed");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          🚖 Book Your Ride
        </h2>

        <form onSubmit={handleSubmit}>

          {/* Pickup */}
          <div className="mb-3">
            <label className="form-label">Pickup Location</label>

            <input
              type="text"
              className="form-control"
              name="pickup"
              value={booking.pickup}
              onChange={handleChange}
              placeholder="Enter Pickup Location"
              required
            />
          </div>

          {/* Destination */}
          <div className="mb-4">
            <label className="form-label">Destination</label>

            <input
              type="text"
              className="form-control"
              name="destination"
              value={booking.destination}
              onChange={handleChange}
              placeholder="Enter Destination"
              required
            />
          </div>

          {/* Cab Cards */}
          <h4 className="mb-3">Choose Your Cab</h4>

          {cabs.map((cab) => (
            <CabCard
              key={cab.id}
              cab={cab}
              selectedCab={booking.cabType}
              onSelect={handleCabSelect}
            />
          ))}

          {/* Selected Cab */}
          <div className="alert alert-success mt-4">

            <h5>
              Selected Cab: {booking.cabType}
            </h5>

            <h4>
              Estimated Fare: ₹{booking.fare}
            </h4>

          </div>

          {/* Book Button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Book Ride
          </button>

        </form>

      </div>

    </div>
  );
}

export default BookRide;