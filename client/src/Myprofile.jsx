// import React, { useState, useContext, useEffect } from "react";
// import { store } from "./App";
// import { Navigate } from "react-router-dom";
// import axios from "axios";

// const myprofile = () => {
//   const [token, setToken] = useContext(store);
//   const [data, setData] = useState(null);
//   useEffect(() => {
//     axios.get("http://localhost:5000/myprofile"),
//       {
//         headers: {
//           "x-token": token,
//         },
//       };
//   }).then((res) => setData(res.data.token))
//     .catch((err) => console.log(err), []);
//   if (!token) {
//     return <Navigate to="/login" />;
//   }
//   return <div>{data && <center>welcome to dashboard <br />
//     <p> welcome user : {data.name}</p>
//     </center>}</div>;
// };

// export default myprofile;


import React, { useState, useContext, useEffect } from "react";
import { store } from "./App";
import { Navigate, Link } from "react-router-dom";
import axios from "axios";

const MyProfile = () => {
  const [token, setToken] = useContext(store);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (token) {
      axios
        .get("http://localhost:5000/myprofile", {
          headers: {
            "x-token": token,
          },
        })
        .then((res) => setData(res.data))
        .catch((err) => console.error(err));
    }
  }, [token]);

  // if no token, redirect to login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div>
      {data ? (
        <center>
          <h2>Welcome to Dashboard</h2>
          <p>Welcome user: {data.name}</p>
          <button onClick = {() => setToken(null)}>
            Logout
          </button>
          <Link to="/employers"><button>Employers</button></Link>
        </center>
      ) : (
        <center>Loading...</center>
      )}
    </div>
  );
};

export default MyProfile;
