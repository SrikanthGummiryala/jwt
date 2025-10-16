import React, { useState, createContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Register from "./Register";
import Login from "./Login";
import Myprofile from "./Myprofile";
import Employers from "./Employers";
import "./App.css";

export const store = createContext();

const App = () => {
  const [token, setToken] = useState(null);
  return (
    <>
      <store.Provider value={[token, setToken ]}>
        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/myprofile" element={<Myprofile />} />
          <Route path="/employers" element={<Employers />} />
        </Routes>
      </store.Provider>
    </>
  );
};

export default App;
