import  { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { makePayment } from "../../services/paymentService";
import { FaRupeeSign, FaRoute, FaCreditCard, FaWallet, FaUniversity, FaQrcode } from "react-icons/fa";
import { Card, Button } from "react-bootstrap";


export default function MakePayment() {
  const location = useLocation();
  const navigate = useNavigate();

  const fare = location.state?.fare || 0;
  const selectedSeats = location.state?.selectedSeats || [];
  const seatIds = location.state?.seatIds || [];
  const bookingIds = location.state?.bookingIds || [];

  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePayment = async () => {
    const userId = parseInt(localStorage.getItem("userId"));
    if (!userId) {
      alert("You must be logged in to book tickets.");
      navigate("/login");
      return;
    }

    if (!bookingIds.length) {
      alert("No bookings found. Go back and select seats.");
      navigate(-1);
      return;
    }

    try {
      const paymentDto = {
        userId,
        seatIds,
        bookingIds,
        amount: fare,
        paymentStatus: "Completed",
        paymentDate: new Date().toISOString(),//current
        transactionId: `TXN-${Date.now()}`,
        paymentMethod,
      };

      console.log("Sending PaymentDto:", paymentDto);
      await makePayment(paymentDto);

      alert(`✅ Payment of ₹${fare} successful! Seats: ${selectedSeats.join(", ")}`);
      navigate("/user");
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Check console for details.");
    }
  };

  return (
    <div className="container mt-4">
      <Card className="mb-4 shadow-lg text-center">
        <Card.Body>
          <h3 className="fw-bold">
            <FaRoute className="me-2 text-primary" /> Make Payment
          </h3>
          <p><strong>Selected Seats:</strong> {selectedSeats.join(", ") || "None"}</p>
          <h4 className="text-success">
            <FaRupeeSign className="me-1" /> {fare}
          </h4>
        </Card.Body>
      </Card>
      <h5 className="mb-3 text-center">Choose a Payment Method</h5>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        {[
          { key: "credit-card", icon: <FaCreditCard size={28} />, label: "Card" },
          { key: "upi", icon: <FaQrcode size={28} />, label: "UPI" },
          { key: "netbanking", icon: <FaUniversity size={28} />, label: "NetBank" },
          { key: "wallet", icon: <FaWallet size={28} />, label: "Wallet" },
        ].map((method) => (
          <Card
            key={method.key}
            className={`text-center shadow-sm p-2 payment-option ${paymentMethod === method.key ? "border-primary" : ""}`}
            style={{ width: "120px", cursor: "pointer" }}
            onClick={() => setPaymentMethod(method.key)}
          >
            <Card.Body className="p-2">
              <div className="mb-2">{method.icon}</div>
              <small className="fw-bold">{method.label}</small>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Pay Button */}
      {paymentMethod && (
        <div className="text-center mt-4">
          <Button variant="primary" size="lg" onClick={handlePayment}>
            Pay <FaRupeeSign /> {fare}
          </Button>
        </div>
      )}
    </div>
  );
}
