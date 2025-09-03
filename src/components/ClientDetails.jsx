import React from 'react';

const ClientDetails = ({ client, onClose, onEdit }) => {
  if (!client) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Client Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1">Name</label>
            <div className="text-white text-lg font-medium">{client.name}</div>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1">Email</label>
            <div className="text-white text-lg">{client.email}</div>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1">Job</label>
            <div className="text-white text-lg">{client.job}</div>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1">Role</label>
            <div className="text-white text-lg">{client.role}</div>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-1">Status</label>
            <div className="flex items-center">
              <span className={`badge ${
                client.status === 'Active' ? 'badge-success' : 
                client.status === 'Inactive' ? 'badge-error' : 'badge-warning'
              }`}>
                {client.status}
              </span>
            </div>
          </div>
          
          {client.created_at && (
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1">Created</label>
              <div className="text-gray-300 text-sm">
                {new Date(client.created_at).toLocaleDateString()}
              </div>
            </div>
          )}
          
          {client.updated_at && client.updated_at !== client.created_at && (
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-1">Last Updated</label>
              <div className="text-gray-300 text-sm">
                {new Date(client.updated_at).toLocaleDateString()}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex space-x-3 pt-6">
          <button
            onClick={() => onEdit(client)}
            className="btn btn-primary flex-1 bg-blue-600 hover:bg-blue-700 border-none"
          >
            Edit Client
          </button>
          <button
            onClick={onClose}
            className="btn btn-secondary flex-1 bg-gray-600 hover:bg-gray-700 border-none"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;
