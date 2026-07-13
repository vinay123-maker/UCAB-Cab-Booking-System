import { useEffect, useState } from "react";
import {
  getPendingRides,
  acceptRide,
  completeRide,
} from "../services/driverService";

function DriverDashboard() {
  const [rides, setRides] = useState([]);

  const loadRides = async () => {
    try {
      const response = await getPendingRides();
      setRides(response.data.rides);
    } catch (err) {
      alert("Unable to load rides");
    }
  };

  useEffect(() => {
    loadRides();
  }, []);

  const handleAccept = async (id) => {
    try {
      await acceptRide(id);
      alert("Ride Accepted Successfully");
      loadRides();
    } catch (err) {
      alert("Failed to accept ride");
    }
  };

  const handleComplete = async (id) => {
    try {
      await completeRide(id);
      alert("Ride Completed Successfully");
      loadRides();
    } catch (err) {
      alert("Failed to complete ride");
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4 text-center">
        🚖 Driver Dashboard
      </h2>

      {rides.length === 0 ? (
        <div className="alert alert-warning text-center">
          No Rides Available
        </div>
      ) : (
        rides.map((ride) => (
          <div className="card shadow mb-3" key={ride._id}>

            <div className="card-body">

              <h5>
                📍 {ride.pickup} ➜ {ride.destination}
              </h5>

              <p>
                <strong>Passenger:</strong>{" "}
                {ride.user?.name || "N/A"}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {ride.user?.phone || "N/A"}
              </p>

              <p>
                <strong>Cab:</strong> {ride.cabType}
              </p>

              <p>
                <strong>Fare:</strong> ₹{ride.fare}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="badge bg-dark">
                  {ride.status}
                </span>
              </p>

              {ride.status === "Pending" && (
                <button
                  className="btn btn-success me-2"
                  onClick={() => handleAccept(ride._id)}
                >
                  Accept Ride
                </button>
              )}

              {ride.status === "Accepted" && (
                <button
                  className="btn btn-primary"
                  onClick={() => handleComplete(ride._id)}
                >
                  Complete Ride
                </button>
              )}

              {ride.status === "Completed" && (
                <button
                  className="btn btn-secondary"
                  disabled
                >
                  ✅ Ride Completed
                </button>
              )}

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default DriverDashboard;