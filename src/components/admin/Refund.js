import React, { useState, useEffect } from 'react';
import { Container, Card, Table, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { refundPayment, getAllPayment } from '../../services/paymentService';

function Refund() {
  const [payments, setPayments] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (role !== 'Admin') {
      navigate('/login');
      return;
    }
    fetchPayments();
  }, [role, navigate]);
const fetchPayments = async () => {
  try {
    const response = await getAllPayment();
    console.log("All payments:", response.data);
    setPayments(response.data.filter(p => p.paymentStatus === "PendingRefund"));

  } catch (error) {
    console.error('Error fetching payments:', error);
  }
};


const handleRefund = async (paymentId) => {
  try {
    await refundPayment(paymentId); // backend updates paymentStatus & bookingStatus
    alert('Refund processed successfully');
    fetchPayments(); // refresh table
  } catch (error) {
    console.error('Error processing refund:', error);
    alert('Error processing refund');
  }
};


  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">Pending Refund Requests</h2>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Booking ID</th>
              <th>User</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
         <tbody>
  {payments.length === 0 ? (
    <tr>
      <td colSpan="6" className="text-center text-muted">
        No pending refund requests
      </td>
    </tr>
  ) : (
    payments.map((p) => (
      <tr key={p.paymentId}>
        <td>{p.paymentId}</td>
        <td>{p.booking?.bookingId || 'N/A'}</td>
        <td>{p.user?.name || 'N/A'}</td>
        <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
        <td>{p.paymentStatus}</td>
        <td>
          <Button variant="success" onClick={() => handleRefund(p.paymentId)}>
            Process Refund
          </Button>
        </td>
      </tr>
    ))
  )}
</tbody>

        </Table>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Refund Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedPayment && (
            <div>
              <p><strong>Payment ID:</strong> {selectedPayment.paymentId}</p>
              <p><strong>Booking ID:</strong> {selectedPayment.booking?.bookingId || 'N/A'}</p>

              <p><strong>User:</strong> {selectedPayment.user?.name}</p>
              <p><strong>Date:</strong> {new Date(selectedPayment.paymentDate).toLocaleDateString()}</p>
              <p><strong>Status:</strong> {selectedPayment.paymentStatus}</p>
              <Button
                variant="success"
                onClick={() => handleRefund(selectedPayment.paymentId)}
              >
                Process Refund
              </Button>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default Refund;
