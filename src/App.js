import './App.css';

import Navbar from "./Components/Navbar";
import Hero from './Components/Hero';
import Login from './Pages/Login';
import Register from "./Pages/Register";
import Aboutus from "./Pages/Aboutus";
import Events from "./Pages/Events";
import Gallery from "./Pages/Gallery";
import Notices from "./Pages/Notices";
import Contactus from "./Pages/Contactus";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
  path="/test"
  element={<h1 style={{padding:"50px"}}>TEST PAGE</h1>}
/>
        <Route path="/" element={<Hero />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/aboutus" element={<Aboutus />} />

        <Route path="/events" element={<Events />} />

        <Route path="/gallery" element={<Gallery />} />

        <Route path="/notices" element={<Notices />} />

        <Route path="/contact" element={<Contactus />} />

        <Route
  path="/admin"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard"
  element={
    <ProtectedRoute role="student">
      <UserDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </>
  );
}

export default App;