// src/UsersList.jsx
import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import UserCard from "./components/UserCard.jsx";
import AddUserModal from "./components/AddUserModal.jsx";
import EditUserModal from "./components/EditUserModal.jsx";
import api from "./api.js";

function UsersList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
      setFilteredUsers(res.data);
    } catch (err) {
      console.error("Error al obtener usuarios:", err);
    }
  };

  // === Buscar / Listar ===
  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term.trim()) return setFilteredUsers(users);
    setFilteredUsers(
      users.filter((u) => u.name.toLowerCase().includes(term.toLowerCase()))
    );
  };
  const handleListAll = () => {
    setSearchTerm("");
    setFilteredUsers(users);
  };

  // === Agregar ===
  const handleAddUser = () => setIsAddOpen(true);
  const handleSaveUser = async (payload) => {
    try {
      const { data } = await api.post("/users", payload);
      const updated = [...users, data];
      setUsers(updated);
      setFilteredUsers(updated);
      setIsAddOpen(false);
    } catch (e) {
      console.error("Error al agregar usuario:", e);
      alert("No se pudo agregar el usuario.");
    }
  };

  // === Editar ===
  const openEdit = (user) => {
    setEditingUser(user);
    setIsEditOpen(true);
  };
  const handleUpdateUser = async ({ id, name, email }) => {
    try {
      const { data } = await api.put(`/users/${id}`, { name, email });
      const updated = users.map((u) => (u.id === id ? data : u));
      setUsers(updated);
      // mantener filtro actual
      const curr = searchTerm
        ? updated.filter((u) =>
            u.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : updated;
      setFilteredUsers(curr);
      setIsEditOpen(false);
      setEditingUser(null);
    } catch (e) {
      console.error("Error al actualizar usuario:", e);
      alert("No se pudo actualizar el usuario.");
    }
  };

  // === Eliminar ===
  const handleDelete = async (id) => {
    const ok = window.confirm("¿Seguro que deseas eliminar este usuario?");
    if (!ok) return;
    try {
      await api.delete(`/users/${id}`);
      const updated = users.filter((u) => u.id !== id);
      setUsers(updated);
      const curr = searchTerm
        ? updated.filter((u) =>
            u.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : updated;
      setFilteredUsers(curr);
    } catch (e) {
      console.error("Error al eliminar usuario:", e);
      alert("No se pudo eliminar el usuario.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1128] text-white p-6">
      <h1 className="text-4xl font-extrabold text-center text-blue-500 mb-6">
       
      </h1>

      <div className="flex justify-center mb-8">
        <SearchBar
          searchTerm={searchTerm}
          onSearch={handleSearch}
          onListAll={handleListAll}
          onAddUser={handleAddUser}
        />
      </div>

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">Usuarios</h2>

        {filteredUsers.length ? (
          <ul className="space-y-3">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onUpdate={() => openEdit(user)}
                onDelete={() => handleDelete(user.id)}
              />
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No se encontraron usuarios.</p>
        )}
      </div>

      {/* Modales */}
      <AddUserModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleSaveUser}
      />

      <EditUserModal
        isOpen={isEditOpen}
        user={editingUser}
        onClose={() => setIsEditOpen(false)}
        onUpdate={handleUpdateUser}
      />
    </div>
  );
}

export default UsersList;
