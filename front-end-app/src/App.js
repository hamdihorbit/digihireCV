import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavComp from "./components/NavComp";
import AccPage from "./pages/AccPage";
import LoginPage from "./pages/LoginPage";
import SigninPage from "./pages/SigninPage";
import FooterComp from "./components/FooterComp";

import Dashboard from "./pages/DashboardAdmin";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardRecruteur from "./pages/DashboardRecruteur";
import DashbordCandidat from "./pages/DashboardCandidat";



function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <div className="main-content">
          <Routes>
            <Route path="/" element={<AccPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signin" element={<SigninPage />} />
            <Route path="/dashboardAdmin" element={<DashboardAdmin />} />
            <Route path="/dashboardRecruteur" element={<DashboardRecruteur />} />
            <Route path="/dashboardCandidat" element={<DashbordCandidat />} />
          </Routes>
        </div>
      </div>
     
    </BrowserRouter>
  );
}


export default App;