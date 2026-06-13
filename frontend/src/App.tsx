import { Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Volunteers from "./pages/Volunteers";
import Events from "./pages/Events";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">
          NGO Portal
        </h1>

        <nav className="flex flex-col gap-4">
          <Link
            to="/"
            className="hover:bg-blue-600 p-3 rounded"
          >
            Dashboard
          </Link>

          <Link
            to="/volunteers"
            className="hover:bg-blue-600 p-3 rounded"
          >
            Volunteers
          </Link>

          <Link
            to="/events"
            className="hover:bg-blue-600 p-3 rounded"
          >
            Events
          </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </main>

    </div>
  );
}

export default App;