import React, { useEffect, useState } from "react";
import axios from "axios";

const Employers = () => {
  const [employers, setEmployers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/get")
      .then((res) => {
        setEmployers(res.data); // assuming backend sends an array of employers
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching employers:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <center>Loading employers...</center>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>All Employers</h2>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
          </tr>
        </thead>
        <tbody>
          {employers.length > 0 ? (
            employers.map((emp, index) => (
              <tr key={index}>
                <td>{emp._id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.password}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No employers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Employers;
