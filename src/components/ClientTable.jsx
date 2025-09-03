import React from 'react';

const ClientTable = ({ clients, onEdit, onDelete, onViewDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="table w-full bg-gray-900 text-white">
        <thead>
          <tr className="bg-gray-800">
            <th className="text-left text-white p-4">Name</th>
            <th className="text-left text-white p-4">Email</th>
            <th className="text-left text-white p-4">Job</th>
            <th className="text-left text-white p-4">Role</th>
            <th className="text-left text-white p-4">Status</th>
            <th className="text-center text-white p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} className="border-b border-gray-700 hover:bg-gray-800">
              <td className="p-4">{client.name}</td>
              <td className="p-4">{client.email}</td>
              <td className="p-4">{client.job}</td>
              <td className="p-4">{client.role}</td>
              <td className="p-4">
                <span className={`badge ${
                  client.status === 'Active' ? 'badge-success' : 
                  client.status === 'Inactive' ? 'badge-error' : 'badge-warning'
                }`}>
                  {client.status}
                </span>
              </td>
              <td className="p-4 text-center">
                <div className="flex justify-center space-x-2">
                  <button
                    onClick={() => onViewDetails(client)}
                    className="btn btn-sm btn-success bg-green-600 hover:bg-green-700 border-none"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(client)}
                    className="btn btn-sm btn-info bg-blue-600 hover:bg-blue-700 border-none"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => onDelete(client.id)}
                    className="btn btn-sm btn-error bg-red-600 hover:bg-red-700 border-none"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientTable;
