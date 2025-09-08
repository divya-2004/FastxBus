import React, { useState, useEffect } from 'react';
import { Container, Card, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getRoutesByOperator} from '../../services/busRouteService';

function ManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (role !== 'Operator') navigate('/login');
    fetchRoutes();
  }, [navigate, role]);

  //const fetchRoutes = async () => {
   // try {
     // const response = await getAllBusRoute();
      //setRoutes(response.data); // important: use .data
    //} catch (err) {
      //console.error('Error fetching routes:', err);
    //}
  //};

  const fetchRoutes = async () => {
  try {
    const operatorId = localStorage.getItem('userId'); // assuming you stored operator's ID in localStorage
    const response = await getRoutesByOperator(operatorId);
    setRoutes(response.data);
  } catch (err) {
    console.error('Error fetching routes:', err);
  }
};



  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <h2 className="text-center mb-4">Available Routes</h2>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Origin</th>
              <th>Destination</th>
              
              <th>Bus Type</th>
              <th>Amenities</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(r => (
              <tr key={r.routeId}>
                <td>{r.routeId}</td>
                <td>{r.origin}</td>
                <td>{r.destination}</td>
                
                <td>{r.busType}</td>
                <td>{r.amenities}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}

export default ManageRoutes;
