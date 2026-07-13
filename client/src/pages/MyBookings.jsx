import { useEffect, useState } from "react";
import { getMyBookings } from "../services/bookingService";

function MyBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    try {

      const response = await getMyBookings();

      setBookings(response.data.bookings);

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">🚖 My Bookings</h2>

      <table className="table table-bordered">

        <thead>

          <tr>
            <th>Pickup</th>
            <th>Destination</th>
            <th>Cab</th>
            <th>Fare</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {bookings.map((booking) => (

            <tr key={booking._id}>

              <td>{booking.pickup}</td>

              <td>{booking.destination}</td>

              <td>{booking.cabType}</td>

              <td>₹{booking.fare}</td>

              <td>{booking.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default MyBookings;