import { useEffect, useState, createContext, useContext } from "react";
import instance from "../axios";

const authContext = createContext();

function Auth({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggedInRole, setIsLoggedInRole] = useState(false);

  useEffect(() => {
    checkLoginStatus();
   
  }, []);

  async function checkLoginStatus() {
    try {
      const response = await instance.get("/auth/me");
      if (response.status === 200) {
        setIsLoggedIn(true);
        setIsLoggedInRole(response.data.user.role);
      }
    } catch (error) {
      setIsLoggedIn(false);
      setIsLoggedInRole(null);
    }
  }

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
      value={{
        isLoggedIn,
        isLoggedInRole,
        checkLoginStatus,
        handleLogout,
    
      }}
    >
      {children}
    </authContext.Provider>
  );
}
export function useAuth() {
  return useContext(authContext);
}

export default Auth;
