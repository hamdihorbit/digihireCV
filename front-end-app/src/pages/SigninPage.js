import React, { useState } from 'react';
import axios from 'axios';
import '../SigninPage.css'; // Assuming custom CSS for enhancements

export default function SigninPage() {
  const [inputValue, setInputValue] = useState(""); // For the "repeat password" field
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState({}); // To store form validation errors

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRepeatPasswordChange = (e) => {
    setInputValue(e.target.value); // Handle change for repeat password
  };

  const validateForm = () => {
    let formErrors = {};
    if (!formData.firstName) formErrors.firstName = "First name is required";
    if (!formData.lastName) formErrors.lastName = "Last name is required";
    if (!formData.email) formErrors.email = "Email is required";
    if (!formData.password) formErrors.password = "Password is required";
    if (formData.password !== inputValue) formErrors.passwordMatch = "Passwords do not match";
    if (!formData.role) formErrors.role = "Role is required";
    return formErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form before submitting
    const formErrors = validateForm();
    setErrors(formErrors);

    // If there are any errors, prevent form submission
    if (Object.keys(formErrors).length > 0) {
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/users/", formData);
      
      console.log("Response:", response.data);
      alert("Signup successful!");
    } catch (error) {
      console.error("Error:", error);
      alert("Signup failed!");
    }
  };

  return (
    <section className="vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="container">
        <div className="row justify-content-center align-items-center h-100">
          <div className="col-lg-7 col-xl-6">
            <div className="card shadow-lg border-0 rounded-4 p-4">
              <h1 className="text-center text-primary mb-4">Sign Up</h1>
              <form className="mx-1 mx-md-4" onSubmit={handleSubmit}>
                {/* First name input */}
                <div className="mb-4">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="form-control form-control-lg rounded-pill"
                    placeholder="Your First Name"
                  />
                  {errors.firstName && <small className="text-danger">{errors.firstName}</small>}
                </div>

                {/* Last name input */}
                <div className="mb-4">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="form-control form-control-lg rounded-pill"
                    placeholder="Your Last Name"
                  />
                  {errors.lastName && <small className="text-danger">{errors.lastName}</small>}
                </div>

                {/* Email input */}
                <div className="mb-4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control form-control-lg rounded-pill"
                    placeholder="Your Email"
                  />
                  {errors.email && <small className="text-danger">{errors.email}</small>}
                </div>

                {/* Password input */}
                <div className="mb-4">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-control form-control-lg rounded-pill"
                    placeholder="Password"
                  />
                  {errors.password && <small className="text-danger">{errors.password}</small>}
                </div>

                {/* Repeat password input */}
                <div className="mb-4">
                  <input
                    type="password"
                    value={inputValue}
                    onChange={handleRepeatPasswordChange}
                    className="form-control form-control-lg rounded-pill"
                    placeholder="Repeat your password"
                  />
                  {errors.passwordMatch && <small className="text-danger">{errors.passwordMatch}</small>}
                </div>

                {/* Role selection */}
                <div className="mb-4">
                  <select
                    className="form-select form-select-lg rounded-pill"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    aria-label="Role selection"
                  >
                    <option value="">Select your role</option>
                    <option value="recruteur">Recruiter</option>
                    <option value="candidate">Candidate</option>
                    <option value="admin">Admin</option>
                  </select>
                  {errors.role && <small className="text-danger">{errors.role}</small>}
                </div>

                {/* Terms and conditions */}
                <div className="form-check d-flex justify-content-center mb-4">
                  <input
                    className="form-check-input me-2"
                    type="checkbox"
                    value=""
                    id="termsCheckbox"
                  />
                  <label className="form-check-label" htmlFor="termsCheckbox">
                    I agree to all <a href="#terms">Terms of Service</a>
                  </label>
                </div>

                {/* Submit button */}
                <div className="d-flex justify-content-center">
                  <button type="submit" className="btn btn-primary btn-lg rounded-pill w-75">
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
