function UserCard({ user, onUpdate, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl shadow hover:shadow-md transition">
      <div>
        <p className="font-semibold text-gray-800">{user.name}</p>
        <p className="text-gray-500">{user.email}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onUpdate(user.id)}
          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
        >
          Actualizar
        </button>
        <button
          onClick={() => onDelete(user.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default UserCard;
