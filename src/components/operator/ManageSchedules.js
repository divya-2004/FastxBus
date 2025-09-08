import React, { useState, useEffect } from "react";
import { Container, Card, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getRoutesByOperator } from "../../services/busRouteService";
import { getScheduleByRoute } from "../../services/scheduleService";

function ManageSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [routes, setRoutes] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (role !== "Operator") navigate("/login");
    fetchData();
  }, [navigate, role]);

  const fetchData = async () => {
    try {
      const operatorId = localStorage.getItem("userId"); // ✅ Get operatorId from localStorage
      const routeResp = await getRoutesByOperator(operatorId);
      const operatorRoutes = routeResp.data;
      setRoutes(operatorRoutes);

      // ✅ Collect schedules only for the operator's routes
      const allSchedules = [];
      for (let route of operatorRoutes) {
        const scheduleResp = await getScheduleByRoute(route.routeId);
        if (Array.isArray(scheduleResp.data)) {
          // Attach route details to each schedule for display
          const mappedSchedules = scheduleResp.data.map((sch) => ({
            ...sch,
            route: route, // so we can display origin/destination
          }));
          allSchedules.push(...mappedSchedules);
        }
      }

      setSchedules(allSchedules);
    } catch (err) {
      console.error("Error fetching schedules:", err);
      alert("Failed to fetch schedules");
    }
  };

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">My Schedules</h2>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Route</th>
              <th>Departure Date</th>
              <th>Departure Time</th>
              <th>Arrival Time</th>
              
            </tr>
          </thead>
          <tbody>
            {schedules.length > 0 ? (
              schedules.map((s) => (
                <tr key={s.scheduleId}>
                  <td>
                    {s.route.origin} → {s.route.destination}
                  </td>
                  <td>{s.departureDate}</td>
                  <td>{s.departureTime}</td>
                  <td>{s.arrivalTime}</td>
                 
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No schedules available for your routes.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}

export default ManageSchedules;
