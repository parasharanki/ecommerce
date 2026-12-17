import { useEffect, useState, createContext, useContext } from "react";
import instance from "../axios";

const authContext = createContext();

function Auth({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
 const [isLoggedInRole, setIsLoggedInRole] = useState(false);
  const [isLoginRoleIsAdmin, setIsloginRoleIsAdmin] = useState(false);
  const [isLoginRoleIsUser, setIsloginRoleIsUser] = useState(false);
  useEffect(() => {
    checkLoginStatus();
    checkLoginRole();
  }, []);

  async function checkLoginStatus() {
    try {
      const response = await instance.get("/auth/me");
      if (response.status === 200) setIsLoggedIn(true);
    } catch (error) {
      setIsLoggedIn(false);
    }
  }
   async function checkLoginRole() {
    try {
      const response = await instance.get("/auth/me");
      if (response.role === user) setIsLoggedInRole(true) 
    } catch (error) {
      setIsLoggedInRole(false);
     
    }
  }
   async function loginRoleIsAdmin() {
    try {
      const response = await instance.get("/auth/me");
      if (response.role !== user) setIsloginRoleIsAdmin(true);
    } catch (error) {
    setIsloginRoleIsAdmin(false);
    }
  }
  //  async function loginRoleIsUser() {
  //   try {
  //     const response = await instance.get("/auth/me");
  //     if (response.role === user) setIsloginRoleIsUser(true);
  //   } catch (error) {
  //   setIsloginRoleIsUser(false);
  //   }
  // }
  async function handleLogout() {
    try {
      await instance.post("/auth/logout", {
        withCredentials: true,
      });
      setIsLoggedIn(false);
      window.location.href = "/";
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <authContext.Provider
      value={{ isLoggedIn, checkLoginStatus, handleLogout,checkLoginRole,loginRoleIsAdmin,}}
    >
      {children}
    </authContext.Provider>
  );
}
export function useAuth() {
  return useContext(authContext);
}

export default Auth;
