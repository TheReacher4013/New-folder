import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import BuyCar from "./pages/BuyCar";
import SellCar from "./pages/SellCar";

const App = () => {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="flex justify-between px-6 py-4 shadow">
        <h1 className="text-xl font-bold text-pink-600">Spinny</h1>

        <div className="flex gap-6">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-pink-600" : ""}>
            Home
          </NavLink>
          <NavLink to="/buy" className={({ isActive }) => isActive ? "text-pink-600" : ""}>
            Buy Car
          </NavLink>
          <NavLink to="/sell" className={({ isActive }) => isActive ? "text-pink-600" : ""}>
            Sell Car
          </NavLink>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<BuyCar />} />
        <Route path="/sell" element={<SellCar />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
