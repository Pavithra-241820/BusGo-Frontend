```jsx
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/home";
import Login from "./pages/login";
import Register from "./pages/register";
import SearchBuses from "./pages/searchbuses";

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
```