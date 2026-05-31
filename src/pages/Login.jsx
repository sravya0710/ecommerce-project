import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function Login() {
  const [loginData, setLoginData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response =
        await api.post(
          "/auth/login",
          loginData
        );

      alert(response.data);
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="form-container">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button type="submit">
            Login
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Login;