import './App.css';
import { Home } from './Home';
import { Department } from './Department';
import { Employee } from './Employee';
import {
  BrowserRouter,
  Route,
  Routes,
  NavLink
} from 'react-router-dom';
import React, { useState } from 'react';
import axios from 'axios';

const App = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const register = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/register", {
        username,
        password
      });

      alert("Registered Successfully");

    } catch (err) {
      alert("Error while registering");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/login", {
        username,
        password
      });

      setUser(res.data.username);

    } catch (err) {
      alert("Invalid credentials");
    }
  };

  const logout = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/logout");

      setUser(null);

    } catch (err) {
      alert("Error while logging out");
    }
  };

  return (
    <BrowserRouter>

      {!user ? (
        <div className="container mt-5">

          <h2>LOGIN / REGISTER</h2>

          <input
            type="text"
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <br /><br />

          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br /><br />

          <button onClick={login}>
            Login
          </button>

          <button onClick={register}>
            Register
          </button>

        </div>

      ) : (

        <div className="App container">

          <h3 className="d-flex justify-content-center m-3">
            React JS Frontend
          </h3>

          <h4>Welcome, {user}</h4>

          <button onClick={logout}>
            Logout
          </button>

          <nav className="navbar navbar-expand-sm bg-light navbar-dark mt-3">

            <ul className="navbar-nav">

              <li className="nav-item m-1">
                <NavLink
                  className="btn btn-light btn-outline-primary"
                  to="/home"
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item m-1">
                <NavLink
                  className="btn btn-light btn-outline-primary"
                  to="/department"
                >
                  Department
                </NavLink>
              </li>

              <li className="nav-item m-1">
                <NavLink
                  className="btn btn-light btn-outline-primary"
                  to="/employee"
                >
                  Employee
                </NavLink>
              </li>

            </ul>

          </nav>

          <Routes>

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/department"
              element={<Department />}
            />

            <Route
              path="/employee"
              element={<Employee />}
            />

          </Routes>

        </div>
      )}

    </BrowserRouter>
  );
};

export default App; 