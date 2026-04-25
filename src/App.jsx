import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function App() {
  const API_URL = "https://crm-automation-api.onrender.com";

  const [metrics, setMetrics] = useState({
    total_leads: 0,
    new: 0,
    contacted: 0,
    qualified: 0,
    closed: 0,
  });

  const [leads, setLeads] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  const fetchData = async () => {
    try {
      const metricsResponse = await axios.get(`${API_URL}/metrics`);
      setMetrics(metricsResponse.data);

      const leadsResponse = await axios.get(`${API_URL}/leads`);
      setLeads(leadsResponse.data);
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateLeadStatus = async (leadId, newStatus) => {
    try {
      await axios.put(`${API_URL}/leads/${leadId}/status`, {
        status: newStatus,
      });
      fetchData();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const statusMatch = statusFilter ? lead.status === statusFilter : true;
    const priorityMatch = priorityFilter ? lead.prioridade === priorityFilter : true;
    return statusMatch && priorityMatch;
  });

  const chartData = [
    { name: "New", total: metrics.new },
    { name: "Contacted", total: metrics.contacted },
    { name: "Qualified", total: metrics.qualified },
    { name: "Closed", total: metrics.closed },
  ];

  return (
    <div className="dashboard">
      <h1>Painel de Controle do CRM</h1>

      <div className="metrics">
        <div className="card">
          <h3>Total de Leads</h3>
          <p>{metrics.total_leads}</p>
        </div>

        <div className="card">
          <h3>Novos</h3>
          <p>{metrics.new}</p>
        </div>

        <div className="card">
          <h3>Contatados</h3>
          <p>{metrics.contacted}</p>
        </div>

        <div className="card">
          <h3>Qualificados</h3>
          <p>{metrics.qualified}</p>
        </div>

        <div className="card">
          <h3>Fechados</h3>
          <p>{metrics.closed}</p>
        </div>
      </div>

      <h2>Funil de Leads</h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <h2>Leads</h2>

      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Todos os Status</option>
          <option value="new">new</option>
          <option value="contacted">contacted</option>
          <option value="qualified">qualified</option>
          <option value="closed">closed</option>
        </select>

        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="">Todas as Prioridades</option>
          <option value="high">high</option>
          <option value="medium">medium</option>
          <option value="low">low</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Prioridade</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeads.length > 0 ? (
            filteredLeads.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.nome}</td>
                <td>{lead.email}</td>
                <td>{lead.prioridade}</td>
                <td>
                  <select
                    value={lead.status}
                    onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                  >
                    <option value="new">new</option>
                    <option value="contacted">contacted</option>
                    <option value="qualified">qualified</option>
                    <option value="closed">closed</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">Nenhum lead encontrado</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;