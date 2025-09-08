import  { useState, useEffect } from "react";
import { Container, Card, Table, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getAllBooking} from "../../services/bookingService";
import { FaUser, FaBusAlt, FaCalendarAlt } from "react-icons/fa";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (role !== "Admin") {
      navigate("/login");
      return;
    }
    fetchBookings();
  }, [role, navigate]);

  const fetchBookings = async () => {
  try {
    const response = await getAllBooking();
    console.log("Bookings data:", response.data); 
    setBookings(response.data);
  } catch (error) {
    console.error("Error fetching bookings:", error);
  }
};



  const getStatusVariant = (status) => {
    switch (status) {
      case "Confirmed":
        return "success";
      case "Cancelled":
        return "danger";
      default:
        return "secondary";
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4 border-0 rounded-4">
        <h2 className="text-center mb-4">
          <FaBusAlt className="text-primary me-2" /> Manage Bookings
        </h2>

        {bookings.length === 0 ? (
          <p className="text-center text-muted fs-5">No bookings found.</p>
        ) : (
          <Table hover responsive className="align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th><FaUser /> User</th>
                <th>Route</th>
                <th><FaCalendarAlt /> Date</th>
                <th>Booking Status</th>
                <th>Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingId}>
                  <td className="fw-bold text-primary">#{booking.bookingId}</td>
                  <td>{booking.passengerName || "N/A"}</td>
                  <td>{booking.origin || "?"} → {booking.destination || "?"}</td>
                  <td>{booking.departureDate ? new Date(booking.departureDate).toLocaleDateString() : "N/A"}</td>
                  <td>
  {/* Booking Status*/}
  <Badge bg={getStatusVariant(booking.bookingStatus)}>
    {booking.bookingStatus}
  </Badge>
 </td>
<td>
  {/* Payment Status */}
  <Badge
    bg={
      booking.paymentStatus === "Completed"
        ? "success"
        : booking.paymentStatus === "PendingRefund"
        ? "warning"
        : booking.paymentStatus === "Refunded"
        ? "info"
        : "secondary"
    }
    className="mt-1"
  >
    {booking.paymentStatus || "N/A"}
  </Badge>
</td>


                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </Container>
  );
}

export default ManageBookings;
