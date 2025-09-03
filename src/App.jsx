import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import ClientTable from './components/ClientTable';
import ClientForm from './components/ClientForm';
import ClientDetails from './components/ClientDetails';
import { api } from './services/api';

function App() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [viewingClient, setViewingClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch clients from API
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getClients();
      setClients(data);
      setFilteredClients(data);
    } catch (err) {
      setError('Failed to fetch clients. Please check your backend connection.');
      console.error('Error fetching clients:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchTerm) => {
    try {
      if (!searchTerm.trim()) {
        setFilteredClients(clients);
      } else {
        const searchResults = await api.searchClients(searchTerm);
        setFilteredClients(searchResults);
      }
    } catch (err) {
      console.error('Error searching clients:', err);
      // Fallback to local search if API fails
      const filtered = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.job.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredClients(filtered);
    }
  };

  const handleAddClient = () => {
    setEditingClient(null);
    setShowForm(true);
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setShowForm(true);
  };

  const handleDeleteClient = async (clientId) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await api.deleteClient(clientId);
        // Update local state
        const updatedClients = clients.filter(client => client.id !== clientId);
        setClients(updatedClients);
        setFilteredClients(updatedClients);
      } catch (err) {
        setError('Failed to delete client. Please try again.');
        console.error('Error deleting client:', err);
      }
    }
  };

  const handleSubmitClient = async (clientData) => {
    try {
      setError(null);
      if (editingClient) {
        // Update existing client
        const updatedClient = await api.updateClient(editingClient.id, clientData);
        const updatedClients = clients.map(client =>
          client.id === editingClient.id ? updatedClient : client
        );
        setClients(updatedClients);
        setFilteredClients(updatedClients);
      } else {
        // Add new client
        const newClient = await api.createClient(clientData);
        const updatedClients = [...clients, newClient];
        setClients(updatedClients);
        setFilteredClients(updatedClients);
      }
      setShowForm(false);
      setEditingClient(null);
    } catch (err) {
      setError(err.message || 'Failed to save client. Please try again.');
      console.error('Error saving client:', err);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingClient(null);
  };

  const handleViewDetails = (client) => {
    setViewingClient(client);
  };

  const handleCloseDetails = () => {
    setViewingClient(null);
  };

  const handleEditFromDetails = (client) => {
    setViewingClient(null);
    setEditingClient(client);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading clients...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar onSearch={handleSearch} onAddClient={handleAddClient} clients={clients} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gray-900 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-white mb-6">Client Management</h2>
          
          {error && (
            <div className="alert alert-error mb-4 bg-red-600 text-white border-none">
              <span>{error}</span>
              <button 
                className="btn btn-sm btn-ghost text-white"
                onClick={() => setError(null)}
              >
                ×
              </button>
            </div>
          )}
          
          {filteredClients.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                {clients.length === 0 ? 'No clients found. Add your first client!' : 'No clients match your search.'}
              </p>
            </div>
          ) : (
            <ClientTable
              clients={filteredClients}
              onEdit={handleEditClient}
              onDelete={handleDeleteClient}
              onViewDetails={handleViewDetails}
            />
          )}
        </div>
      </div>

      {showForm && (
        <ClientForm
          client={editingClient}
          onSubmit={handleSubmitClient}
          onCancel={handleCancelForm}
        />
      )}

      {viewingClient && (
        <ClientDetails
          client={viewingClient}
          onClose={handleCloseDetails}
          onEdit={handleEditFromDetails}
        />
      )}
    </div>
  );
}

export default App;
