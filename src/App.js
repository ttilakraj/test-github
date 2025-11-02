import { useEffect, useState } from "react";
import "./App.css";
import Context from "./Context.jsx";
import UserDetails from "./UserDetails.jsx";
import WelcomePage from "./WelcomePage.jsx";
import UserData from "./UserData.json";
import axios from "axios";
import MyForm from "./MyForm.jsx";
import Products from "./Products.jsx";
import UserList from "./UserList.jsx";

function App() {
  return (
    <>
      <Context>
        {/* <WelcomePage /> */}
        {/* <UserDetails /> */}
        <UserList />
        {/* <MyForm /> */}
        {/* <Products/> */}
      </Context>
    </>
  );
}

export default App;
