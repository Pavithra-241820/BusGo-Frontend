import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar.jsx";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import SearchBuses from "./pages/searchbuses.jsx";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/search" element={<SearchBuses />} />

        <Route
          path="/bookings"
          element={<h2>My Bookings Coming Soon</h2>}
        />
      </Routes>
    </>
  );
}

export default App;