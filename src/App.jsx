import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import Apply from "./pages/Apply";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<Apply />} />
      </Routes>

      <footer className="bg-gray-900 text-white text-center py-6 mt-10">
        <p>© 2026 CareerBridge. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;