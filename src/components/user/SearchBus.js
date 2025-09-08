import React, { useState, useEffect } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { getAllBusRoute } from "../../services/busRouteService";
import { getScheduleByRoute } from "../../services/scheduleService";
import { FaBus, FaClock, FaMoneyBillWave, FaCalendarAlt } from "react-icons/fa";

function SearchBus() {
  const [results, setResults] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem("role");

  const query = new URLSearchParams(location.search);
  const from = query.get("from") || "";
  const to = query.get("to") || "";
  const date = query.get("date") || "";

  useEffect(() => {
    if (!role) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const routeResp = await getAllBusRoute();
        const allRoutes = Array.isArray(routeResp.data) ? routeResp.data : [];
        setRoutes(allRoutes);

        const scheduleData = {};
        await Promise.all(
          allRoutes.map(async (r) => {
            const resp = await getScheduleByRoute(r.routeId);
            scheduleData[r.routeId] = Array.isArray(resp.data) ? resp.data : [];
          })
        );
        setSchedules(scheduleData);

        let combined = [];
        allRoutes.forEach((r) => {
          const routeSchedules = scheduleData[r.routeId] || [];
          routeSchedules.forEach((s) => {
            if (!date || s.departureDate === date) {
              if (
                (!from || r.origin.toLowerCase().includes(from.toLowerCase())) &&
                (!to || r.destination.toLowerCase().includes(to.toLowerCase()))
              ) {
                combined.push({ ...s, route: r });
              }
            }
          });
        });

        setResults(combined);
      } catch (err) {
        console.error("Error fetching buses:", err);
        setResults([]);
      }
    };

    fetchData();
  }, [from, to, date, navigate, role]);

  // ✅ Helper to format date & time nicely
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString("en-IN", {
       day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Available Buses</h2>
      {results.length === 0 ? (
        <Card className="shadow-sm p-4 text-center">
          <p>
            No buses found for {from || "any origin"} → {to || "any destination"}{" "}
            {date ? `on ${date}` : ""}
          </p>
        </Card>
      ) : (
        results.map((item) => (
          <Card key={item.scheduleId} className="mb-4 shadow-sm border-0 rounded-3">
            <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4">
              {/* Left Side - Route Details */}
              <div className="mb-3 mb-md-0">
                <h5 className="mb-3 d-flex align-items-center">
                  <FaBus color="#0d6efd" className="me-2" />
                  {item.route?.origin} → {item.route?.destination}
                </h5>

                {/* 🗓 Show Date */}
                <p className="mb-3">
                  <FaCalendarAlt color="#6f42c1" className="me-2" />
                  <strong>{formatDate(item.departureTime)}</strong>
                </p>
{/* 🗓 Departure Date & Time */}
<p className="mb-2">
  <FaClock color="#b16921ff" className="me-2" />
  Departure: <strong>{formatDateTime(item.departureTime)}</strong>
</p>

{/* 🗓 Arrival Date & Time */}
<p className="mb-2">
  <FaClock color="#48a82bff" className="me-2" />
  Arrival: <strong>{formatDateTime(item.arrivalTime)}</strong>
</p>


                <p className="mb-0">
                  <FaMoneyBillWave color="#ffc107" className="me-2" />
                  Fare: <strong>₹{item.route?.fare || "N/A"}</strong>
                </p>
              </div>

              {/* Right Side - Button */}
              {role === "User" && (
                <div className="text-md-end">
                  <Button
                    variant="success"
                    size="lg"
                    className="px-4 py-2 fw-bold rounded-pill shadow-sm"
                    onClick={() =>
                      navigate(`/user/select-seats/${item.scheduleId}`)
                    }
                  >
                    🎟 Select Seats
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
}

export default SearchBus;
