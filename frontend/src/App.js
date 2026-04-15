import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Student from "./pages/Student";
import Counselor from "./pages/Counselor";
import Admin from "./pages/Admin";
import ForgotPassword from "./pages/ForgotPassword";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<Student />} />
<Route path="/counselor" element={<Counselor />} />
<Route path="/admin" element={<Admin />} />
<Route path="/forgot" element={<ForgotPassword />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
