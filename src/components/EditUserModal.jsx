// src/components/EditUserModal.jsx
import { useEffect, useState } from "react";

function EditUserModal({ isOpen, user, onClose, onUpdate }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (isOpen && user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onUpdate({ id: user.id, name, email });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-96 rounded-2xl p-6 shadow-xl">
        <h3 className="text-xl font-bold text-blue-600 mb-4">Editar usuario</h3>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="text"
            placeholder="Nombre del usuario"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUserModal;
