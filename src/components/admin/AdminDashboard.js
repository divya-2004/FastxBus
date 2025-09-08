import React, { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaRoute,
  FaClipboardList,
  FaUsers,
  FaUserTie,
  FaMoneyCheckAlt,
} from "react-icons/fa";
import ManageRoutes from "./ManageRoutes";
import ManageBookings from "./ManageBookings";
import ManageUsers from "./ManageUsers";
import ManageOperators from "./ManageOperators";
import Refund from "./Refund";

function AdminDashboard() {
  const role = localStorage.getItem("role");
  const [activeModule, setActiveModule] = useState(""); 

  if (role !== "Admin") {
    window.location.href = "/login";
  }

  const renderModule = () => {
    switch (activeModule) {
      case "routes":
        return <ManageRoutes />;
      case "bookings":
        return <ManageBookings />;
      case "users":
        return <ManageUsers />;
      case "operators":
        return <ManageOperators />;
      case "refunds":
        return <Refund />;
      default:
        return null; 
    }
  };

  return (
    <Container fluid className="p-4" style={{ minHeight: "100vh" }}>
      {!activeModule && (
        <>
          <h2 className="text-center mb-4 fw-bold">⚡ Admin Dashboard</h2>
          <Row className="g-4 justify-content-center">
            <Col md={3}>
              <Card
                className="shadow text-center p-3 h-100"
                role="button"
                onClick={() => setActiveModule("routes")}
              >
                <FaRoute size={40} className="text-primary mb-3" />
                <Card.Title>Manage Routes</Card.Title>
                <Card.Text className="text-muted">
                  Create, update, and view bus routes
                </Card.Text>
              </Card>
            </Col>

            <Col md={3}>
              <Card
                className="shadow text-center p-3 h-100"
                role="button"
                onClick={() => setActiveModule("bookings")}
              >
                <FaClipboardList size={40} className="text-success mb-3" />
                <Card.Title>Manage Bookings</Card.Title>
                <Card.Text className="text-muted">
                  View and manage customer bookings
                </Card.Text>
              </Card>
            </Col>
            <Col md={3}>
              <Card
                className="shadow text-center p-3 h-100"
                role="button"
                onClick={() => setActiveModule("users")}
              >
                <FaUsers size={40} className="text-info mb-3" />
                <Card.Title>Manage Users</Card.Title>
                <Card.Text className="text-muted">
                  View registered users and their info
                </Card.Text>
              </Card>
            </Col></Row><br/>
            <Row className="g-4 justify-content-center">
            <Col md={3}>
              <Card
                className="shadow text-center p-3 h-100"
                role="button"
                onClick={() => setActiveModule("operators")}
              >
                <FaUserTie size={40} className="text-warning mb-3" />
                <Card.Title>Manage Operators</Card.Title>
                <Card.Text className="text-muted">
                  Add or manage bus operators
                </Card.Text>
              </Card>
            </Col>
            <Col md={3}>
              <Card
                className="shadow text-center p-3 h-100"
                role="button"
                onClick={() => setActiveModule("refunds")}
              >
                <FaMoneyCheckAlt size={40} className="text-danger mb-3" />
                <Card.Title>Process Refunds</Card.Title>
                <Card.Text className="text-muted">
                  View & Approve refund requests
                </Card.Text>
              </Card>
            </Col>
          </Row>
        </>
      )}

      {activeModule && (
        <div className="mt-4">
          <button
            className="btn btn-secondary mb-3"
            onClick={() => setActiveModule("")}
          >
            ←
          </button>
          {renderModule()}
        </div>
      )}
    </Container>
  );
}

export default AdminDashboard;
