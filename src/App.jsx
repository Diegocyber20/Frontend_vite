import Users from "./UsersList";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-400 mb-6">
        Lista de usuarios registrados
      </h1>
      <Users />
    </div>
  );
}

export default App;     