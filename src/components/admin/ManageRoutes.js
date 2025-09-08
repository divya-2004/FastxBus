import { useState, useEffect } from "react";
import { Container, Card, Button, Modal, Form, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  getAllBusRoute,
  addBusRoute,
  updateBusRoute,
  deleteBusRoute,
} from "../../services/busRouteService";
import {
  addSchedule,
  updateSchedule,
  deleteSchedule,
  getScheduleByRoute,
} from "../../services/scheduleService";
import { getAllBusOperator } from "../../services/busOperatorService";

function ManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState({});
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [routeFormData, setRouteFormData] = useState(emptyRoute());
  const [scheduleFormData, setScheduleFormData] = useState(emptySchedule());
  const [errors, setErrors] = useState({});
  const [operators, setOperators] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  function emptyRoute() {
    return {
      routeId: "",
      operatorId: "",
      busName: "",
      busNumber: "",
      busType: "",
      origin: "",
      destination: "",
      totalSeats: 0,
      fare: 0,
      amenities: "",
    };
  }

  function emptySchedule() {
    return {
      scheduleId: "",
      routeId: "",
      departureDate: "",
      departureTime: "",
      arrivalTime: "",
    };
  }

  useEffect(() => {
    if (!role) {
      navigate("/login");
      return;
    }
    fetchRoutes();
    fetchOperators();
  }, [role, navigate]);

  const fetchRoutes = async () => {
    try {
      const response = await getAllBusRoute();
      const routesData = response.data || [];
      setRoutes(routesData);

      const schedulesData = {};
      await Promise.all(
        routesData.map(async (route) => {
          try {
            const scheduleResponse = await getScheduleByRoute(route.routeId);
            schedulesData[route.routeId] = scheduleResponse.data || [];
          } catch (err) {
            console.error(
              `Error fetching schedules for route ${route.routeId}:`,
              err
            );
            schedulesData[route.routeId] = [];
          }
        })
      );
      setSchedules(schedulesData);
    } catch (err) {
      console.error("Error fetching routes:", err);
      if (err.response?.status === 403) {
        alert("Session expired! Please login again.");
        localStorage.clear();
        navigate("/login");
      }
    }
  };

  const fetchOperators = async () => {
    try {
      const response = await getAllBusOperator();
      setOperators(response.data || []);
    } catch (err) {
      console.error("Error fetching operators:", err);
    }
  };

  const validateRoute = () => {
    let tempErrors = {};
    if (!routeFormData.operatorId) tempErrors.operatorId = "Operator required";
    if (!routeFormData.busName) tempErrors.busName = "Bus name required";
    if (!routeFormData.busNumber) tempErrors.busNumber = "Bus number required";
    if (!routeFormData.busType) tempErrors.busType = "Bus type required";
    if (!routeFormData.origin) tempErrors.origin = "Origin required";
    if (!routeFormData.destination)
      tempErrors.destination = "Destination required";
    if (routeFormData.totalSeats <= 0)
      tempErrors.totalSeats = "Seats must be > 0";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRouteChange = (e) => {
    const { name, value } = e.target;
    setRouteFormData({ ...routeFormData, [name]: value });
  };

  const handleRouteSubmit = async (e) => {
    e.preventDefault();
    if (!validateRoute()) return;
    try {
      if (routeFormData.routeId) {
        await updateBusRoute(routeFormData);
      } else {
        await addBusRoute(routeFormData);
      }
      setShowRouteModal(false);
      setRouteFormData(emptyRoute());
      fetchRoutes();
    } catch (err) {
      console.error("Error saving route:", err);
      alert("Failed to save route. Please try again.");
    }
  };

  const handleScheduleChange = (e) => {
    const { name, value } = e.target;
    setScheduleFormData({ ...scheduleFormData, [name]: value });
  };

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (scheduleFormData.scheduleId) {
        await updateSchedule(scheduleFormData);
      } else {
        await addSchedule(scheduleFormData);
      }
      setShowScheduleModal(false);
      setScheduleFormData(emptySchedule());
      fetchRoutes();
    } catch (err) {
      console.error("Error saving schedule:", err);
      alert("Failed to save schedule. Please try again.");
    }
  };

  const handleDeleteRoute = async (routeId) => {
    if (window.confirm("Are you sure you want to delete this route?")) {
      try {
        await deleteBusRoute(routeId);
        fetchRoutes();
      } catch (err) {
        console.error("Error deleting route:", err);
      }
    }
  };

  const handleDeleteSchedule = async (scheduleId) => {
    if (window.confirm("Are you sure you want to delete this schedule?")) {
      try {
        await deleteSchedule(scheduleId);
        fetchRoutes();
      } catch (err) {
        console.error("Error deleting schedule:", err);
      }
    }
  };

  const isAdmin = role === "Admin";

  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Routes</h2>
        {isAdmin && (
          <Button
            variant="primary"
            onClick={() => {
              setRouteFormData(emptyRoute());
              setShowRouteModal(true);
            }}
          >
            + Add Route
          </Button>
        )}
      </div>

      <div className="d-flex flex-column gap-4">
        {routes.map((route) => (
          <Card key={route.routeId} className="shadow-sm rounded">
            <Card.Header className="bg-light d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-0">{route.busName}</h5>
                <small className="text-muted">{route.busNumber}</small>
              </div>
              <div>
                <Badge bg="info" className="me-2">
                  {route.busType.replace("_", " ")}
                </Badge>
                <Badge bg="secondary">{route.operator?.name}</Badge>
              </div>
            </Card.Header>

            <Card.Body>
              <p>
                <strong>From:</strong> {route.origin} &nbsp;|&nbsp;
                <strong>To:</strong> {route.destination}
              </p>
              <p>
                <strong>Seats:</strong> {route.totalSeats} &nbsp;|&nbsp;
                <strong>Fare:</strong> ₹{route.fare}
              </p>
              <p>
                <strong>Amenities:</strong> {route.amenities || "None"}
              </p>

              {/* Schedules Section */}
              <div className="border-top pt-2 mt-3">
                <h6>Schedules:</h6>
                {schedules[route.routeId]?.length > 0 ? (
                  schedules[route.routeId].map((sch) => (
                    <div
                      key={sch.scheduleId}
                      className="d-flex justify-content-between align-items-center py-1"
                    >
                      <span>
                        {new Date(sch.departureTime).toLocaleString()} -{" "}
                        {new Date(sch.arrivalTime).toLocaleString()}
                      </span>
                      {isAdmin && (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteSchedule(sch.scheduleId)}
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted mb-1">No schedules</p>
                )}
                {isAdmin && (
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    className="mt-2"
                    onClick={() => {
                      setScheduleFormData({
                        routeId: route.routeId,
                        scheduleId: "",
                        departureDate: "",
                        departureTime: "",
                        arrivalTime: "",
                      });
                      setShowScheduleModal(true);
                    }}
                  >
                    + Add Schedule
                  </Button>
                )}
              </div>
            </Card.Body>

            {isAdmin && (
              <Card.Footer className="bg-light d-flex justify-content-end">
                <Button
                  variant="warning"
                  className="me-2"
                  onClick={() => {
                    setRouteFormData({
                      ...route,
                      operatorId: route.operator?.operatorId || "",
                    });
                    setShowRouteModal(true);
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => handleDeleteRoute(route.routeId)}
                >
                  Delete
                </Button>
              </Card.Footer>
            )}
          </Card>
        ))}
      </div>

      {/* Route Modal */}
      <Modal show={showRouteModal} onHide={() => setShowRouteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {routeFormData.routeId ? "Edit Route" : "Add Route"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleRouteSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Operator</Form.Label>
              <Form.Select
                name="operatorId"
                value={routeFormData.operatorId}
                onChange={handleRouteChange}
              >
                <option value="">Select Operator</option>
                {operators.map((op) => (
                  <option key={op.operatorId} value={op.operatorId}>
                    {op.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Bus Name</Form.Label>
              <Form.Control
                type="text"
                name="busName"
                value={routeFormData.busName}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Bus Number</Form.Label>
              <Form.Control
                type="text"
                name="busNumber"
                value={routeFormData.busNumber}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Bus Type</Form.Label>
              <Form.Select
                name="busType"
                value={routeFormData.busType}
                onChange={handleRouteChange}
              >
                <option value="">Select Bus Type</option>
                <option value="Sleeper_AC">Sleeper AC</option>
                <option value="Sleeper_Non_AC">Sleeper Non-AC</option>
                <option value="Seater_AC">Seater AC</option>
                <option value="Seater_Non_AC">Seater Non-AC</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Origin</Form.Label>
              <Form.Control
                type="text"
                name="origin"
                value={routeFormData.origin}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Destination</Form.Label>
              <Form.Control
                type="text"
                name="destination"
                value={routeFormData.destination}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Total Seats</Form.Label>
              <Form.Control
                type="number"
                name="totalSeats"
                value={routeFormData.totalSeats}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Fare</Form.Label>
              <Form.Control
                type="number"
                name="fare"
                value={routeFormData.fare}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amenities</Form.Label>
              <Form.Control
                type="text"
                name="amenities"
                value={routeFormData.amenities}
                onChange={handleRouteChange}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Save
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* ---------- Add/Edit Schedule Modal ---------- */}
      <Modal show={showScheduleModal} onHide={() => setShowScheduleModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {scheduleFormData.scheduleId ? "Edit Schedule" : "Add Schedule"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleScheduleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Departure Date</Form.Label>
              <Form.Control
                type="date"
                name="departureDate"
                value={scheduleFormData.departureDate}
                onChange={handleScheduleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Departure Time</Form.Label>
              <Form.Control
                type="datetime-local"
                name="departureTime"
                value={scheduleFormData.departureTime}
                onChange={handleScheduleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Arrival Date & Time</Form.Label>
              <Form.Control
                type="datetime-local"
                name="arrivalTime"
                value={scheduleFormData.arrivalTime || ""}
                onChange={handleScheduleChange}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Save
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default ManageRoutes;
