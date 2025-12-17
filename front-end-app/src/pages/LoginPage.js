import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../LoginPage.css";
const AdminDashboard =require("../pages/DashboardAdmin");


export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  
  const [error, setError] = useState(""); // State for storing error messages

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const { email, password } = formData;
    if (!email || !password) {
      return "Email and password are required.";
    }
    // You can add more validations here like checking the email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message on each submit

    const validationError = validateForm();
    if (validationError) {
      setError(validationError); // Set error if validation fails
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/auth/login", formData);
      console.log("Response:", response.data);
      if(response.data.connectedUser.role === "admin"){
        navigate("/dashboardAdmin");
      }else if(response.data.connectedUser.role === "recruteur"){
        navigate("/dashboardRecruteur");
      } else if(response.data.connectedUser.role === "candidate"){
        navigate("/dashboardCandidat");
      }
     
    } catch (error) {
      console.error("Error:", error);
      alert("Login failed!");
    }
  };

  return (
    <section className="vh-100 d-flex justify-content-center align-items-center">
    <div className="container-fluid mt-5 h-custom">
      <div className="row d-flex justify-content-center align-items-center h-100">
        {/* Image Section */}
        <div className="col-md-9 col-lg-6 col-xl-5">
          <img
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
            className="img-fluid rounded-4 shadow-lg"
            alt="Login Illustration"
          />
        </div>

        {/* Form Section */}
        <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
          <form onSubmit={handleSubmit} className="login-form">
            <div className="text-center mb-4">
              <p className="lead fw-bold" style={{ color: 'black' }}>Sign in</p>
            </div>

            {/* Email Field */}
            <div className="form-outline mb-4">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                id="emailInput"
                className="form-control form-control-lg rounded-4 shadow-sm"
                placeholder="Enter a valid email address"
              />
            </div>

            {/* Password Field */}
            <div className="form-outline mb-4">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                id="passwordInput"
                className="form-control form-control-lg rounded-4 shadow-sm"
                placeholder="Enter your password"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="alert alert-danger text-center" role="alert">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center mt-4">
              <button
                type="submit"
                className="btn btn-primary btn-lg rounded-5 px-4 py-2 w-100 shadow"
              >
                Login
              </button>
            </div>

            {/* Register Link */}
            <p className="text-center mt-2" style={{ color: 'black' }}>
              Don't have an account?{" "}
              <a href="/signin" className="text-danger fw-bold" style={{ color: 'red' }}>Register</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
  );
}
