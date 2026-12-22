
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchBuses from "./pages/SearchBuses";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Authentication Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Bus Search Page */}
        <Route path="/search" element={<SearchBuses />} />

        {/* My Bookings Page */}
        <Route
          path="/bookings"
          element={<h2>My Bookings Coming Soon</h2>}
        />
      </Routes>
    </>
  );
}

export default App;

