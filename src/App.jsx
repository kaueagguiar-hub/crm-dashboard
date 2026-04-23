import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [metrics, setMetrics] = useState({});
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    axios.get("https://crm-automation-api.onrender.com/metrics")
      .then((res) => setMetrics(res.data))
      .catch((err) => console.log("Erro metrics:", err));

    axios.get("https://crm-automation-api.onrender.com/leads")
      .then((res) => setLeads(res.data))
      .catch((err) => console.log("Erro leads:", err));
  }, []);

  return (
    <div className="container">
      <h1>CRM Dashboard</h1>

      <div className="cards">
        <div className="card">Total Leads: {metrics.total_leads || 0}</div>
        <div className="card">New: {metrics.new || 0}</div>
        <div className="card">Contacted: {metrics.contacted || 0}</div>
        <div className="card">Qualified: {metrics.qualified || 0}</div>
        <div className="card">Closed: {metrics.closed || 0}</div>
      </div>

      <h2>Leads</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Priority</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.priority}</td>
              <td>{lead.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;