import React, { useState, useEffect, useRef } from 'react';

const Navbar = ({ onSearch, onAddClient, clients }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    // Filter suggestions based on search term
    if (searchTerm.trim()) {
      const filtered = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5); // Limit to 5 suggestions
      setFilteredSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setFilteredSuggestions([]);
    }
  }, [searchTerm, clients]);

  useEffect(() => {
    // Close suggestions when clicking outside
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (client) => {
    setSearchTerm(client.name);
    onSearch(client.name);
    setShowSuggestions(false);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="navbar bg-black text-white shadow-lg px-6">
      <div className="navbar-start w-1/4">
        <h1 className="text-2xl font-bold text-white">Clients</h1>
      </div>
      
      <div className="navbar-center w-2/4 px-6">
        <form onSubmit={handleSearch} className="w-full relative" ref={searchRef}>
          <div className="relative">
            <input
              type="text"
              placeholder="Search clients"
              value={searchTerm}
              onChange={handleInputChange}
              className="input input-bordered w-full pl-12 pr-4 bg-gray-800 text-white border-gray-600 focus:border-blue-500 text-lg h-12"
            />
            <button
              type="submit"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          
          {/* Search Suggestions Dropdown */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
              {filteredSuggestions.map((client) => (
                <div
                  key={client.id}
                  onClick={() => handleSuggestionClick(client)}
                  className="px-4 py-3 hover:bg-gray-800 cursor-pointer border-b border-gray-700 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-white font-medium">{client.name}</div>
                      <div className="text-gray-400 text-sm">{client.email}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-gray-300 text-sm">{client.job}</div>
                      <div className="text-gray-500 text-xs">{client.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </form>
      </div>
      
      <div className="navbar-end w-1/4">
        <button 
          onClick={onAddClient}
          className="btn btn-primary bg-blue-600 hover:bg-blue-700 border-none"
        >
          Add Client
        </button>
      </div>
    </div>
  );
};

export default Navbar;
