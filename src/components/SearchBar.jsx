import React from "react";

function SearchBar({ searchTerm, onSearch, onListAll, onAddUser }) {
  return (
    <div className="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-lg">
      <input
        type="text"
        placeholder="Buscar usuario..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 w-64 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={() => {}}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Buscar
      </button>
      <button
        onClick={onListAll}
        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
      >
        Listar
      </button>
      <button
        onClick={onAddUser}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
      >
        Agregar Usuario
      </button>
    </div>
  );
}

export default SearchBar;
