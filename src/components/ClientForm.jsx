import React, { useState, useEffect } from 'react';

const ClientForm = ({ client, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    job: '',
    role: '',
    status: 'Active'
  });

  useEffect(() => {
    if (client) {
      setFormData(client);
    }
  }, [client]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6">
          {client ? 'Edit Client' : 'Add New Client'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input input-bordered w-full bg-gray-800 text-white border-gray-600 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-white text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input input-bordered w-full bg-gray-800 text-white border-gray-600 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-white text-sm font-medium mb-2">Job</label>
            <input
              type="text"
              name="job"
              value={formData.job}
              onChange={handleChange}
              required
              className="input input-bordered w-full bg-gray-800 text-white border-gray-600 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-white text-sm font-medium mb-2">Role</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="input input-bordered w-full bg-gray-800 text-white border-gray-600 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-white text-sm font-medium mb-2">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="select select-bordered w-full bg-gray-800 text-white border-gray-600 focus:border-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="btn btn-primary flex-1 bg-blue-600 hover:bg-blue-700 border-none"
            >
              {client ? 'Update' : 'Add'} Client
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary flex-1 bg-gray-600 hover:bg-gray-700 border-none"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientForm;
