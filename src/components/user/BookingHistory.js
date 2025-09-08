import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Button, Row, Col, Badge } from "react-bootstrap";
import { getBookingsByUser, cancelBooking } from "../../services/bookingService";
import { FaBusAlt, FaMapMarkerAlt, FaCalendarAlt, FaChair, FaRupeeSign, FaTicketAlt, FaTimesCircle } from "react-icons/fa";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await getBookingsByUser(userId);
      setBookings(response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  
const handleCancel = async (bookingId) => {
  if (window.confirm("Are you sure you want to cancel this booking?")) {
    try {
      const response = await cancelBooking(bookingId); 
      console.log("Cancelled Booking Response:", response.data);
      await fetchBookings();

      alert("Refund request sent. Your refund is being processed.");
    } catch (error) {
      console.error("Cancel error:", error);
      alert("Error cancelling booking");
    }
  }
};


  const getStatusVariant = (status) => {
    switch (status) {
      case "Confirmed": return "success";
      case "Pending": return "warning";
      case "Cancelled": return "danger";
      default: return "secondary";
    }
  };

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">
        <FaTicketAlt className="me-2 text-primary" /> Booking History
      </h2>

      {bookings.length === 0 ? (
        <div className="text-center text-muted">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="No Bookings"
            width="180"
            className="mb-3"
          />
          <p className="fs-5">No bookings found. Start your first journey!</p>
          <Button variant="primary" onClick={() => navigate("/search-buses")}>
            Book Now
          </Button>
        </div>
      ) : (
        <Row>
          {bookings.map((b) => (
            <Col md={6} lg={4} key={b.bookingId} className="mb-4">
              <Card className="shadow border-0 rounded-4 h-100 hover-card">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-bold text-primary">
                      <FaBusAlt className="me-2" /> #{b.bookingId}
                    </span>
                    <Badge
                      bg={getStatusVariant(b.bookingStatus)}
                      className="px-3 py-2 rounded-pill"
                    >
                      {b.bookingStatus === "Pending" ? "Refund Processing" : b.bookingStatus}
                    </Badge>
                  </div>
<div className="mb-2">
  <strong>Payment:</strong>{" "}
  <span className={b.paymentStatus === "PendingRefund" ? "text-warning" :
                   b.paymentStatus === "Refunded" ? "text-success" : "text-muted"}>
    {b.paymentStatus}
  </span>
</div>
                  <div className="mb-2 text-muted small">
                    <FaMapMarkerAlt className="me-2 text-danger" />
                    <strong>{b.origin || "?"}</strong> → <strong>{b.destination || "?"}</strong>
                  </div>

                  <div className="mb-2">
                    <FaCalendarAlt className="me-2 text-info" />
                    {b.departureDate ? new Date(b.departureDate).toLocaleDateString() : "N/A"}
                  </div>

                  <div className="mb-2">
                    <FaChair className="me-2 text-warning" /> Seat:{" "}
                    <strong>{b.seatNumber || "N/A"}</strong>
                  </div>

                  <div className="mb-3">
                    <FaRupeeSign className="me-2 text-success" />{" "}
                    <strong>{b.totalAmount}</strong>
                  </div>

                  {b.bookingStatus === "Confirmed" && (
                    <Button
                      variant="outline-danger"
                      className="mt-auto d-flex align-items-center justify-content-center gap-2"
                      onClick={() => handleCancel(b.bookingId)}
                    >
                      <FaTimesCircle /> Cancel & Request Refund
                    </Button>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <style>
        {`
          .hover-card {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .hover-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 16px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </Container>
  );
}

export default BookingHistory;
