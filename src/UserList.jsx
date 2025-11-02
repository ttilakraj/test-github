import React, { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://dummyjson.com/users");
        if (!response.ok) {
          throw new Error("No response");
        }
        const data = await response.json();
        setUsers(data.users);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error:{error}</div>;
  }
//   Conditional Rendering
//   const userLoggedIn = true;
//   if (userLoggedIn) {
//     return <h1>User is loggedIn already</h1>;
//   }
  return (
    <div>
      {users.map((user) => (
        <li
          key={user.id}
          style={{ color: "white", backgroundColor: "black", margin: "10px" }}
        >
          Full Name:{user.firstName}&nbsp;&nbsp;{user.lastName}
        </li>
      ))}
    </div>
  );
};

export default UserList;
